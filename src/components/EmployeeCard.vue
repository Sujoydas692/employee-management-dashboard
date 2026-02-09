<template>
  <div class="card-grid">
    <a-card
      v-for="employee in employees"
      :key="employee.id"
      :title="employee.name"
      class="employee-card"
      :class="{ archived: employee.archived }"
    >
      <template #extra>
        <a-space>
          <a-button type="link" size="small" @click="$emit('edit', employee)">
            <template #icon><edit-outlined /></template>
          </a-button>
          <a-button
            type="link"
            size="small"
            danger
            @click="$emit('delete', employee)"
          >
            <template #icon>
              <delete-outlined v-if="!employee.archived" />
              <undo-outlined v-else />
            </template>
          </a-button>
        </a-space>
      </template>

      <div class="card-content">
        <div class="employee-info">
          <div class="info-row">
            <span class="label">Department:</span>
            <span class="value">{{ employee.department }}</span>
          </div>
          <div class="info-row">
            <span class="label">Role:</span>
            <span class="value">{{ employee.role }}</span>
          </div>
          <div class="info-row">
            <span class="label">Status:</span>
            <a-tag :color="getStatusColor(employee.status)">
              {{ employee.status }}
            </a-tag>
          </div>
          <div class="info-row">
            <span class="label">Join Date:</span>
            <span class="value">{{ formatDate(employee.joiningDate) }}</span>
          </div>
          <div class="info-row">
            <span class="label">Performance:</span>
            <div style="flex: 1">
              <a-progress
                :percent="employee.performance"
                :stroke-color="getPerformanceColor(employee.performance)"
                size="small"
              />
            </div>
          </div>
        </div>
      </div>

      <template #actions>
        <div class="card-footer">
          <div class="contact-info-horizontal">
            <a-tooltip :title="employee.email">
              <div
                class="contact-item-horizontal"
                @click="copyToClipboard(employee.email, 'Email copied!')"
              >
                <mail-two-tone two-tone-color="#1890ff" />
                <span class="contact-text-horizontal">{{
                  employee.email
                }}</span>
                <span class="copy-hint-horizontal">Copy</span>
              </div>
            </a-tooltip>

            <a-tooltip :title="employee.phone || 'Phone not available'">
              <div
                class="contact-item-horizontal"
                @click="copyToClipboard(employee.phone, 'Phone copied!')"
                :class="{ disabled: !employee.phone }"
              >
                <phone-two-tone two-tone-color="#52c41a" />
                <span class="contact-text-horizontal">{{
                  employee.phone || "N/A"
                }}</span>
                <span class="copy-hint-horizontal">{{
                  employee.phone ? "Copy" : "N/A"
                }}</span>
              </div>
            </a-tooltip>
          </div>
        </div>
      </template>
    </a-card>
  </div>
</template>

<script setup>
import {
  EditOutlined,
  DeleteOutlined,
  UndoOutlined,
  MailTwoTone,
  PhoneTwoTone,
} from "@ant-design/icons-vue";
import { message } from "ant-design-vue";

defineProps({
  employees: Array,
});

defineEmits(["edit", "delete"]);

const getStatusColor = (status) => {
  const colors = {
    Active: "green",
    "On Leave": "orange",
    Probation: "blue",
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

const copyToClipboard = (text, successMessage) => {
  if (!text) {
    message.warning("No content to copy");
    return;
  }

  navigator.clipboard
    .writeText(text)
    .then(() => {
      message.success(successMessage);
    })
    .catch((err) => {
      console.error("Failed to copy:", err);
      message.error("Failed to copy to clipboard");
    });
};
</script>

<style scoped>
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 16px;
}

.employee-card {
  transition: all 0.3s ease;
}

.employee-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

.card-content {
  display: flex;
  gap: 16px;
  align-items: flex-start;
  margin: 16px 0;
}

.employee-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.info-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.label {
  font-weight: 500;
  color: #666;
  margin-right: 8px;
}

.value {
  color: #333;
  font-weight: 400;
}

.card-footer {
  padding: 8px 0;
}

.contact-info-horizontal {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: space-between;
}

.contact-item-horizontal {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s;
  border: 1px solid #f0f0f0;
  flex: 1;
  min-width: 0;
}

.contact-item-horizontal:hover {
  background-color: #f5f5f5;
  border-color: #d9d9d9;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.contact-item-horizontal.disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.contact-item-horizontal.disabled:hover {
  background-color: transparent;
  border-color: #f0f0f0;
  transform: none;
  box-shadow: none;
}

.contact-text-horizontal {
  font-size: 12px;
  color: #555;
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.copy-hint-horizontal {
  font-size: 10px;
  color: #888;
  padding: 1px 4px;
  background-color: #f0f0f0;
  border-radius: 2px;
  white-space: nowrap;
}

.contact-item-horizontal:hover .copy-hint-horizontal {
  background-color: #e6f7ff;
  color: #1890ff;
}

.contact-item-horizontal.disabled .copy-hint-horizontal {
  background-color: #fafafa;
  color: #999;
}

:deep(.ant-tooltip-inner) {
  font-size: 12px;
  max-width: 200px;
  word-break: break-all;
}

@media (max-width: 768px) {
  .card-grid {
    grid-template-columns: 1fr;
  }

  .contact-info-horizontal {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
