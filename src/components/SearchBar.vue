<template>
  <div class="search-bar">
    <a-input-search
      v-model:value="searchValue"
      placeholder="Search employees..."
      style="width: 300px"
      allow-clear
      @search="handleSearch"
      @change="handleChange"
    >
      <template #prefix>
        <search-outlined />
      </template>
    </a-input-search>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { SearchOutlined } from "@ant-design/icons-vue";

const searchValue = ref("");
const emit = defineEmits(["search"]);

let timeout;

const handleSearch = () => {
  emit("search", searchValue.value);
};

const handleChange = () => {
  if (timeout) {
    clearTimeout(timeout);
  }

  timeout = setTimeout(() => {
    handleSearch();
  }, 500);
};

watch(
  () => searchValue.value,
  () => {
    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  },
);
</script>

<style scoped>
.search-bar {
  display: flex;
  justify-content: flex-end;
}

@media (max-width: 768px) {
  .search-bar {
    width: 100%;
  }

  .search-bar :deep(.ant-input-search) {
    width: 100%;
  }
}
</style>
