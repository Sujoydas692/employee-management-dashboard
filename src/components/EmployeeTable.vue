<template>
  <a-table
    :data-source="employees"
    :columns="columns"
    :pagination="false"
    :loading="loading"
    :row-key="(record) => record.id"
    @change="handleTableChange"
  >
    <template #bodyCell="{ column, record }">
      <template v-if="column.key === 'name'">
        <div style="display: flex; align-items: center; gap: 8px">
          <div>
            <div style="font-weight: 500">{{ record.name }}</div>
            <div style="font-size: 12px; color: #666">{{ record.email }}</div>
            <div style="font-size: 12px; color: #666">{{ record.phone }}</div>
          </div>
        </div>
      </template>

      <template v-if="column.key === 'status'">
        <a-tag :color="getStatusColor(record.status)">
          {{ record.status }}
        </a-tag>
      </template>

      <template v-if="column.key === 'joiningDate'">
        <div>
          {{ formatDate(record.joiningDate) }}
        </div>
      </template>

      <template v-if="column.key === 'performance'">
        <a-progress
          :percent="record.performance"
          :stroke-color="getPerformanceColor(record.performance)"
          size="small"
        />
      </template>

      <template v-if="column.key === 'actions'">
        <a-space>
          <a-button type="link" size="small" @click="$emit('edit', record)">
            <template #icon><edit-outlined /></template>
          </a-button>
          <a-button
            type="link"
            size="small"
            danger
            @click="$emit('delete', record)"
          >
            <template #icon>
              <delete-outlined v-if="!record.archived" />
              <undo-outlined v-else />
            </template>
          </a-button>
        </a-space>
      </template>
    </template>
  </a-table>
</template>

<script setup>
import { computed } from "vue";
import {
  EditOutlined,
  DeleteOutlined,
  UndoOutlined,
} from "@ant-design/icons-vue";

const props = defineProps({
  employees: Array,
  loading: Boolean,
});

const emit = defineEmits(["edit", "delete", "sort"]);

const columns = computed(() => [
  {
    title: "Name",
    dataIndex: "name",
    key: "name",
    sorter: true,
    sortDirections: ["ascend", "descend"],
  },
  {
    title: "Department",
    dataIndex: "department",
    key: "department",
    sorter: true,
    sortDirections: ["ascend", "descend"],
  },
  {
    title: "Role",
    dataIndex: "role",
    key: "role",
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
  },
  {
    title: "Joining Date",
    dataIndex: "joiningDate",
    key: "joiningDate",
    sorter: true,
    sortDirections: ["ascend", "descend"],
  },
  {
    title: "Performance",
    dataIndex: "performance",
    key: "performance",
    sorter: true,
    sortDirections: ["ascend", "descend"],
  },
  {
    title: "Actions",
    key: "actions",
    width: 100,
  },
]);

const getStatusColor = (status) => {
  const colors = {
    Active: "green",
    "On Leave": "orange",
    Inactive: "red",
  };
  return colors[status] || "default";
};

const getPerformanceColor = (score) => {
  if (score >= 80) return "#52c41a";
  if (score >= 60) return "#1890ff";
  if (score >= 40) return "#faad14";
  return "#ff4d4f";
};

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

const handleTableChange = (pagination, filters, sorter) => {
  emit("sort", sorter);
};
</script>
