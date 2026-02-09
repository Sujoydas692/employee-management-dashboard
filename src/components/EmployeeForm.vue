<template>
  <a-form
    ref="formRef"
    :model="formState"
    :rules="rules"
    layout="vertical"
    @finish="handleFormFinish"
  >
    <a-form-item label="Full Name" name="name">
      <a-input v-model:value="formState.name" placeholder="Enter full name" />
    </a-form-item>

    <a-form-item label="Email" name="email">
      <a-input v-model:value="formState.email" placeholder="Enter email" />
    </a-form-item>

    <a-form-item label="Phone" name="phone">
      <a-input
        v-model:value="formState.phone"
        placeholder="Enter phone number"
      />
    </a-form-item>

    <a-row :gutter="16">
      <a-col :span="12">
        <a-form-item label="Department" name="department">
          <a-select
            v-model:value="formState.department"
            placeholder="Select department"
            :options="departmentOptions"
          />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="Role" name="role">
          <a-input v-model:value="formState.role" placeholder="Enter role" />
        </a-form-item>
      </a-col>
    </a-row>

    <a-row :gutter="16">
      <a-col :span="12">
        <a-form-item label="Status" name="status">
          <a-select
            v-model:value="formState.status"
            placeholder="Select status"
            :options="statusOptions"
          />
        </a-form-item>
      </a-col>
      <a-col :span="12">
        <a-form-item label="Joining Date" name="joiningDate">
          <a-date-picker
            v-model:value="formState.joiningDate"
            style="width: 100%"
            format="YYYY-MM-DD"
            :disabled-date="disabledDate"
          />
        </a-form-item>
      </a-col>
    </a-row>

    <a-form-item name="performance">
      <template #label>
        <div
          style="
            display: flex;
            gap: 8px;
            align-items: center;
            justify-content: space-between;
            width: 100%;
          "
        >
          <span style="font-weight: 500">Performance Score</span>
          <div style="display: flex; align-items: center; gap: 8px">
            <a-input-number
              v-model:value="formState.performance"
              :min="1"
              :max="100"
              style="width: 100px"
              addon-after="%"
            />
          </div>
        </div>
      </template>
      <a-slider
        v-model:value="formState.performance"
        :min="1"
        :max="100"
        :marks="{ 0: '0', 25: '25', 50: '50', 75: '75', 100: '100' }"
        :tooltip="{ formatter: (value) => `${value}` }"
        :track-style="{
          backgroundColor: getPerformanceColor(formState.performance),
        }"
      />
    </a-form-item>

    <div class="form-actions">
      <a-space>
        <a-button @click="$emit('cancel')">Cancel</a-button>
        <a-button type="primary" @click="handleFormSaveContinue">
          Save & Continue
        </a-button>
        <a-button type="primary" html-type="submit"> Save & Close </a-button>
      </a-space>
    </div>
  </a-form>
</template>

<script setup>
import { ref, reactive, watch } from "vue";
import dayjs from "dayjs";

const validateJoiningDate = async (rule, value) => {
  if (!value) {
    return Promise.reject("Please select joining date");
  }

  if (value > dayjs()) {
    return Promise.reject("Joining date cannot be in the future");
  }

  return Promise.resolve();
};

const disabledDate = (current) => {
  return current && current > dayjs().endOf("day");
};

const getPerformanceColor = (score) => {
  if (score >= 80) return "#52c41a";
  if (score >= 60) return "#1890ff";
  if (score >= 40) return "#faad14";
  return "#ff4d4f";
};

const props = defineProps({
  employee: Object,
  isEditing: Boolean,
});

const emit = defineEmits(["submit", "save-continue", "cancel"]);

const formRef = ref();
const formState = reactive({
  name: "",
  email: "",
  phone: "",
  department: "",
  role: "",
  status: "Active",
  performance: 75,
  joiningDate: dayjs(),
  archived: false,
});

const departmentOptions = [
  { value: "IT", label: "IT" },
  { value: "Engineering", label: "Engineering" },
  { value: "Marketing", label: "Marketing" },
  { value: "Sales", label: "Sales" },
  { value: "HR", label: "HR" },
  { value: "Finance", label: "Finance" },
  { value: "Operations", label: "Operations" },
];

const statusOptions = [
  { value: "Active", label: "Active" },
  { value: "On Leave", label: "On Leave" },
  { value: "Inactive", label: "Inactive" },
];

const rules = {
  name: [
    { required: true, message: "Please enter employee name" },
    { min: 2, message: "Name must be at least 2 characters" },
  ],
  email: [
    { required: true, message: "Please enter email" },
    { type: "email", message: "Please enter valid email" },
  ],
  department: [{ required: true, message: "Please select department" }],
  role: [{ required: true, message: "Please enter role" }],
  status: [{ required: true, message: "Please select status" }],
  joiningDate: [
    { required: true, message: "Please select joining date" },
    { validator: validateJoiningDate },
  ],
  performance: [
    {
      required: true,
      message: "Please enter performance score",
    },
  ],
};

const handleFormFinish = async () => {
  try {
    await formRef.value.validate();
    const data = {
      ...formState,
      joiningDate: formState.joiningDate.format("YYYY-MM-DD"),
    };
    console.log("Form data to submit:", data);
    emit("submit", data);
  } catch (error) {
    console.error("Validation failed:", error);
  }
};

const handleFormSaveContinue = async () => {
  try {
    await formRef.value.validate();
    const data = {
      ...formState,
      joiningDate: formState.joiningDate.format("YYYY-MM-DD"),
    };
    console.log("Save & Continue data:", data);
    emit("save-continue", data);

    if (!props.isEditing) {
      resetForm();
    }
  } catch (error) {
    console.error("Validation failed:", error);
  }
};

const resetForm = () => {
  formState.name = "";
  formState.email = "";
  formState.phone = "";
  formState.department = "";
  formState.role = "";
  formState.status = "Active";
  formState.performance = 75;
  formState.joiningDate = dayjs();
  formState.archived = false;

  if (formRef.value) {
    formRef.value.clearValidate();
  }
};

watch(
  () => props.employee,
  (newEmployee) => {
    if (newEmployee) {
      console.log("Editing employee:", newEmployee);
      formState.name = newEmployee.name || "";
      formState.email = newEmployee.email || "";
      formState.phone = newEmployee.phone || "";
      formState.department = newEmployee.department || "";
      formState.role = newEmployee.role || "";
      formState.status = newEmployee.status || "Active";
      formState.performance = newEmployee.performance || 75;
      formState.joiningDate = newEmployee.joiningDate
        ? dayjs(newEmployee.joiningDate)
        : dayjs();
      formState.archived = newEmployee.archived || false;
    } else {
      console.log("Resetting form for new employee");
      resetForm();
    }
  },
  { immediate: true },
);
</script>

<style scoped>
.form-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}
</style>
