# Multi-Project Todo List App

A comprehensive React-based todo list application that allows you to create multiple projects, add files to each project, and manage tasks with full CRUD operations and persistent data storage.

## Features

### 🎯 Project Management
- Create multiple projects
- Delete projects
- Each project maintains its own set of files

### 📄 File Management
- Add files to any project
- Edit file names and content
- Delete files
- Mark files as completed/uncompleted
- Visual progress tracking per project

### 💾 Data Persistence
- All data is automatically saved to localStorage
- Data persists across browser sessions
- No data loss on page refresh

### 🎨 Modern UI
- Responsive design that works on all devices
- Beautiful gradient background
- Smooth animations and transitions
- Intuitive user interface

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd /Users/muhammadtaha/Desktop/todo
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open your browser and go to `http://localhost:3000`

## How to Use

### Creating Projects
1. Enter a project name in the "Create New Project" form
2. Click "Add Project" to create the project
3. The project will appear as a card in the main view

### Managing Files
1. Click "Add File" on any project card
2. Enter a file name and content
3. Click "Save File" to add it to the project
4. Use the checkbox to mark files as completed
5. Click "Edit" to modify file name or content
6. Click "Delete" to remove files

### Project Management
- Each project shows progress (completed files / total files)
- Delete entire projects using the "Delete" button
- All changes are automatically saved

## Project Structure

```
src/
├── components/
│   ├── AddFileForm.js      # Form for adding new files
│   ├── AddProjectForm.js   # Form for adding new projects
│   ├── FileItem.js         # Individual file component
│   ├── FileList.js         # List of files in a project
│   ├── Project.js          # Individual project component
│   └── ProjectList.js      # List of all projects
├── App.js                  # Main application component
├── index.js                # Application entry point
└── index.css               # Global styles
```

## Data Storage

The application uses browser localStorage to persist data. Your projects and files will be saved automatically and restored when you reload the page or return to the application.

## Browser Compatibility

This application works in all modern browsers that support:
- ES6+ JavaScript features
- localStorage API
- CSS Grid and Flexbox

## Future Enhancements

Potential features that could be added:
- Drag and drop file reordering
- File categories/tags
- Due dates for files
- Search functionality
- Export/import data
- Dark mode toggle
- File attachments
- Collaboration features
