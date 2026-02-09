<template>
  <div class="dashboard">
    <a-spin
      v-if="loading"
      size="large"
      style="display: block; margin: 50px auto"
    />

    <a-alert
      v-else-if="error"
      message="Error"
      :description="error"
      type="error"
      show-icon
      closable
      @close="error = null"
    />

    <div v-else>
      <div class="control-panel">
        <div class="left-controls">
          <a-button
            type="primary"
            @click="showDrawer(null)"
            style="margin-right: 8px"
          >
            <template #icon><user-add-outlined /></template>
            Add Employee
          </a-button>

          <a-switch
            v-model:checked="showArchived"
            checked-children="Archived"
            un-checked-children="Active"
            @change="toggleView"
            style="margin-right: 16px"
          />

          <a-radio-group
            v-model:value="viewMode"
            button-style="solid"
            style="margin-right: 16px"
          >
            <a-radio-button value="table">
              <template #icon><table-outlined /></template>
              Table
            </a-radio-button>
            <a-radio-button value="card">
              <template #icon><appstore-outlined /></template>
              Cards
            </a-radio-button>
          </a-radio-group>

          <span style="margin-right: 8px">Items per page:</span>
          <a-select
            v-model:value="pageSize"
            style="width: 100px"
            @change="handlePageSizeChange"
          >
            <a-select-option value="5">5</a-select-option>
            <a-select-option value="8">8</a-select-option>
            <a-select-option value="10">10</a-select-option>
            <a-select-option value="20">20</a-select-option>
            <a-select-option value="50">50</a-select-option>
          </a-select>
        </div>

        <SearchBar @search="handleSearch" />
      </div>

      <FilterPanel
        :departments="departments"
        @filter="handleFilter"
        @reset="resetFilters"
      />

      <div class="content-area">
        <a-empty
          v-if="filteredEmployees.length === 0"
          image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
          :image-style="{ height: '200px' }"
          style="margin: 100px 0"
        >
          <template #description>
            <span>No employees found matching your criteria</span>
            <br />
            <a-button type="primary" @click="resetFilters"
              >Clear Filters</a-button
            >
          </template>
        </a-empty>

        <EmployeeTable
          v-else-if="viewMode === 'table'"
          :employees="paginatedEmployees"
          :loading="false"
          @edit="showDrawer"
          @delete="handleDelete"
          @sort="handleSort"
        />

        <EmployeeCard
          v-else
          :employees="paginatedEmployees"
          @edit="showDrawer"
          @delete="handleDelete"
        />
      </div>

      <div class="pagination" v-if="filteredEmployees.length > 0">
        <a-pagination
          v-model:current="currentPage"
          v-model:pageSize="pageSize"
          :total="filteredEmployees.length"
          :show-size-changer="false"
          :show-total="showTotal"
          :page-size-options="['5', '8', '10', '20', '50']"
          @change="handlePageChange"
        />
      </div>
    </div>

    <a-drawer
      v-model:open="drawerVisible"
      :title="isEditing ? 'Edit Employee' : 'Add New Employee'"
      width="600"
      placement="right"
      @close="closeDrawer"
    >
      <EmployeeForm
        :employee="selectedEmployee"
        :isEditing="isEditing"
        @submit="handleSubmit"
        @save-continue="handleSaveContinue"
        @cancel="closeDrawer"
      />
    </a-drawer>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from "vue";
import { message, notification } from "ant-design-vue";
import {
  UserAddOutlined,
  TableOutlined,
  AppstoreOutlined,
} from "@ant-design/icons-vue";

import EmployeeTable from "../components/EmployeeTable.vue";
import EmployeeCard from "../components/EmployeeCard.vue";
import EmployeeForm from "../components/EmployeeForm.vue";
import FilterPanel from "../components/FilterPanel.vue";
import SearchBar from "../components/SearchBar.vue";
import api from "../services/api";

const employees = ref([]);
const filteredEmployees = ref([]);
const loading = ref(false);
const error = ref(null);
const drawerVisible = ref(false);
const selectedEmployee = ref(null);
const isEditing = ref(false);
const showArchived = ref(false);
const viewMode = ref("table");
const currentPage = ref(1);
const pageSize = ref(8);
const searchQuery = ref("");
const filters = ref({});
const sortConfig = ref({});

const departments = computed(() => {
  const depts = [...new Set(employees.value.map((emp) => emp.department))];
  return depts.map((dept) => ({ value: dept, label: dept }));
});

const paginatedEmployees = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value;
  const end = start + pageSize.value;
  return filteredEmployees.value.slice(start, end);
});

const showTotal = (total, range) => {
  if (range[0] === range[1]) {
    return `Showing ${range[0]} of ${total} employees`;
  }
  return `Showing ${range[0]}-${range[1]} of ${total} employees`;
};

const fetchEmployees = async () => {
  loading.value = true;
  try {
    employees.value = await api.getEmployees();
    applyFilters();
  } catch (err) {
    error.value = "Failed to load employees. Please try again.";
    console.error(err);
  } finally {
    loading.value = false;
  }
};

const applyFilters = () => {
  let result = employees.value;

  result = result.filter((emp) => emp.archived === showArchived.value);

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(
      (emp) =>
        emp.name.toLowerCase().includes(query) ||
        emp.department.toLowerCase().includes(query) ||
        emp.role.toLowerCase().includes(query) ||
        emp.status.toLowerCase().includes(query),
    );
  }

  if (filters.value.department) {
    result = result.filter(
      (emp) => emp.department === filters.value.department,
    );
  }

  if (filters.value.status) {
    result = result.filter((emp) => emp.status === filters.value.status);
  }

  if (filters.value.dateRange && filters.value.dateRange.length === 2) {
    const [start, end] = filters.value.dateRange;
    result = result.filter((emp) => {
      const joinDate = new Date(emp.joiningDate);
      return joinDate >= start && joinDate <= end;
    });
  }

  if (sortConfig.value.key) {
    result.sort((a, b) => {
      const aVal = a[sortConfig.value.key];
      const bVal = b[sortConfig.value.key];

      if (sortConfig.value.key === "joiningDate") {
        return sortConfig.value.direction === "ascend"
          ? new Date(aVal) - new Date(bVal)
          : new Date(bVal) - new Date(aVal);
      }

      if (aVal < bVal) return sortConfig.value.direction === "ascend" ? -1 : 1;
      if (aVal > bVal) return sortConfig.value.direction === "ascend" ? 1 : -1;
      return 0;
    });
  }

  filteredEmployees.value = result;
  currentPage.value = 1;
};

const showDrawer = (employee) => {
  selectedEmployee.value = employee;
  isEditing.value = !!employee;
  drawerVisible.value = true;
};

const closeDrawer = () => {
  drawerVisible.value = false;
  selectedEmployee.value = null;
};

const handleSubmit = async (employeeData) => {
  console.log("Submitting employee data:", employeeData);
  try {
    if (isEditing.value) {
      const updatedEmployee = await api.updateEmployee(
        selectedEmployee.value.id,
        employeeData,
      );
      message.success("Employee updated successfully!");

      const index = employees.value.findIndex(
        (emp) => emp.id === selectedEmployee.value.id,
      );
      if (index !== -1) {
        employees.value[index] = {
          ...employees.value[index],
          ...updatedEmployee,
        };
      }
    } else {
      const newEmployee = await api.createEmployee(employeeData);
      message.success("Employee added successfully!");

      employees.value.unshift(newEmployee);
    }

    applyFilters();
    closeDrawer();
  } catch (err) {
    console.error("Error saving employee:", err);
    notification.error({
      message: "Error",
      description: "Failed to save employee. Please try again.",
    });
  }
};

const handleSaveContinue = async (employeeData) => {
  console.log("Save & Continue:", employeeData);
  try {
    if (isEditing.value) {
      const updatedEmployee = await api.updateEmployee(
        selectedEmployee.value.id,
        employeeData,
      );
      message.success("Employee updated successfully!");

      const index = employees.value.findIndex(
        (emp) => emp.id === selectedEmployee.value.id,
      );
      if (index !== -1) {
        employees.value[index] = {
          ...employees.value[index],
          ...updatedEmployee,
        };
      }

      selectedEmployee.value = {
        ...selectedEmployee.value,
        ...updatedEmployee,
        joiningDate: employeeData.joiningDate,
      };
    } else {
      const newEmployee = await api.createEmployee(employeeData);
      message.success("Employee added successfully!");

      employees.value.unshift(newEmployee);

      resetForm();
    }

    applyFilters();
  } catch (err) {
    console.error("Error in save & continue:", err);
    notification.error({
      message: "Error",
      description: "Failed to save employee. Please try again.",
    });
  }
};

const resetForm = () => {
  selectedEmployee.value = null;
  isEditing.value = false;
};

const handleDelete = async (employee) => {
  console.log("Archiving employee:", employee.id);
  try {
    const updatedEmployee = await api.archiveEmployee(employee.id);
    message.success(
      `Employee ${employee.archived ? "restored" : "archived"} successfully!`,
    );

    const index = employees.value.findIndex((emp) => emp.id === employee.id);
    if (index !== -1) {
      employees.value[index] = {
        ...employees.value[index],
        ...updatedEmployee,
      };
    }

    applyFilters();
  } catch (err) {
    console.error("Error archiving employee:", err);
    notification.error({
      message: "Error",
      description: "Failed to update employee status.",
    });
  }
};

const handleSearch = (query) => {
  searchQuery.value = query;
  applyFilters();
};

const handleFilter = (newFilters) => {
  filters.value = newFilters;
  applyFilters();
};

const resetFilters = () => {
  searchQuery.value = "";
  filters.value = {};
  sortConfig.value = {};
  applyFilters();
};

const handleSort = (sorter) => {
  sortConfig.value = {
    key: sorter.field,
    direction: sorter.order,
  };
  applyFilters();
};

const toggleView = () => {
  applyFilters();
};

const handlePageChange = (page) => {
  currentPage.value = page;
};

const handlePageSizeChange = (size) => {
  pageSize.value = size;
  currentPage.value = 1;
};

onMounted(() => {
  fetchEmployees();

  const savedViewMode = localStorage.getItem("viewMode");
  if (savedViewMode) viewMode.value = savedViewMode;

  const savedPageSize = localStorage.getItem("pageSize");
  if (savedPageSize) {
    pageSize.value = parseInt(savedPageSize);
  }

  const savedSort = localStorage.getItem("sortConfig");
  if (savedSort) sortConfig.value = JSON.parse(savedSort);
});

watch(viewMode, (val) => {
  localStorage.setItem("viewMode", val);
});

watch(pageSize, (val) => {
  localStorage.setItem("pageSize", val);
});

watch(
  sortConfig,
  (val) => {
    localStorage.setItem("sortConfig", JSON.stringify(val));
  },
  { deep: true },
);
</script>

<style scoped>
.dashboard {
  max-width: 1400px;
  margin: 0 auto;
}

.control-panel {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  flex-wrap: wrap;
  gap: 16px;
}

.left-controls {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}

.content-area {
  margin: 24px 0;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 24px;
}

@media (max-width: 768px) {
  .control-panel {
    flex-direction: column;
    align-items: stretch;
  }

  .left-controls {
    justify-content: center;
  }
}
</style>
