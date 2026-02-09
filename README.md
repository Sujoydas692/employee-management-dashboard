# 🏢 Employee Dashboard

A modern, feature-rich Employee Management Dashboard built with Vue.js 3, Ant Design Vue, and JSON Server. This admin panel provides full CRUD operations with advanced filtering, sorting, and real-time data management capabilities.

## ✨ Features

### 📊 Core CRUD Operations
- **Create**: Add new employees with form validation
- **Read**: View employees in table or card layouts
- **Update**: Edit employee details using a drawer interface
- **Delete**: Soft delete (archive) employees with toggle view

### 🔍 Advanced Search & Filter
- **Debounced Search**: Real-time search across name (500ms delay)
- **Multi-Filter System**: Combine department, status, and date range filters
- **Column Sorting**: Sort by name, department, joining date, and performance score
- **Persistent State**: Filters and sort preferences saved in localStorage

### 🎨 UI/UX Features
- **Responsive Design**: Adapts to desktop, tablet, and mobile screens
- **Dual View Mode**: Toggle between table view and card view
- **Empty States**: Friendly messages when no data matches filters
- **Toast Notifications**: Success/error notifications for all actions

### 📋 Form & Validation
- **Drawer-based Forms**: Edit employees in slide-out drawers
- **Save & Continue**: Unique "Save & Continue Editing" button
- **Form Validation**: Comprehensive validation with Ant Design rules
- **Performance Score**: Interactive slider + input field with visual feedback

### 📱 Technical Features
- **Mock API**: JSON Server backend with persistent db.json
- **Pagination**: Configurable items per page (5, 8, 10, 20, 50)
- **Performance Metrics**: Visual progress bars for employee performance
- **Contact Copy**: Click-to-copy email and phone with tooltips

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn

### Installation
```bash
git clone <your-repo-url>
cd employee-dashboard
npm install
npm run dev:full