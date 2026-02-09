<template>
  <div class="filter-panel">
    <a-form layout="inline" :model="formState" @finish="handleSubmit">
      <a-form-item label="Department">
        <a-select
          v-model:value="formState.department"
          placeholder="All Departments"
          style="width: 150px"
          allow-clear
          :options="props.departments"
        />
      </a-form-item>

      <a-form-item label="Status">
        <a-select
          v-model:value="formState.status"
          placeholder="All Status"
          style="width: 150px"
          allow-clear
        >
          <a-select-option value="Active">Active</a-select-option>
          <a-select-option value="On Leave">On Leave</a-select-option>
          <a-select-option value="Inactive">Inactive</a-select-option>
        </a-select>
      </a-form-item>

      <a-form-item label="Joining Date">
        <a-range-picker
          v-model:value="formState.dateRange"
          style="width: 250px"
          :placeholder="['Start Date', 'End Date']"
        />
      </a-form-item>

      <a-form-item>
        <a-space>
          <a-button type="primary" html-type="submit"> Apply Filters </a-button>
          <a-button @click="handleReset"> Reset </a-button>
        </a-space>
      </a-form-item>
    </a-form>
  </div>
</template>

<script setup>
import { reactive, watch } from "vue";

const props = defineProps({
  departments: Array,
});

const emit = defineEmits(["filter", "reset"]);

const formState = reactive({
  department: undefined,
  status: undefined,
  dateRange: undefined,
});

const handleSubmit = () => {
  const filters = {
    department: formState.department,
    status: formState.status,
    dateRange: formState.dateRange,
  };
  emit("filter", filters);
};

const handleReset = () => {
  formState.department = undefined;
  formState.status = undefined;
  formState.dateRange = undefined;
  emit("reset");
};

watch(
  () => props.departments,
  () => {
    if (formState.department && props.departments) {
      const exists = props.departments.some(
        (dept) => dept.value === formState.department,
      );
      if (!exists) {
        formState.department = undefined;
      }
    }
  },
);
</script>

<style scoped>
.filter-panel {
  background: #fafafa;
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  border: 1px solid #f0f0f0;
}

@media (max-width: 768px) {
  .filter-panel {
    padding: 12px;
  }

  :deep(.ant-form-item) {
    margin-bottom: 8px;
  }
}
</style>
