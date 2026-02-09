<template>
  <a-config-provider>
    <div id="app">
      <a-layout>
        <a-layout-header
          style="background: #001529; color: white; padding: 0 24px"
        >
          <div
            style="
              display: flex;
              justify-content: space-between;
              align-items: center;
            "
          >
            <div style="display: flex; align-items: center; gap: 12px;">
              <div
                style="
                  width: 36px;
                  height: 36px;
                  background: #1890ff;
                  border-radius: 8px;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                "
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path
                    d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
                  />
                </svg>
              </div>
              <h2 style="color: white; margin: 0; margin-right: 24px">
                Employee Dashboard
              </h2>
            </div>
          </div>
        </a-layout-header>
        <a-layout-content style="padding: 24px; min-height: calc(100vh - 64px)">
          <Dashboard />
        </a-layout-content>
        <a-layout-footer style="text-align: center; background: #f0f2f5">
          Employee Management System ©2026
        </a-layout-footer>
      </a-layout>
    </div>
  </a-config-provider>
</template>

<script setup>
import Dashboard from "./views/Dashboard.vue";
</script>

<style>
#app {
  font-family:
    -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue",
    Arial, sans-serif;
}
</style>
