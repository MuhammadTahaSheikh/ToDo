import React, { useState, useEffect } from 'react';
import ProjectList from './components/ProjectList';
import AddProjectForm from './components/AddProjectForm';
import { saveToLocalStorage, loadFromLocalStorage } from './utils/localStorage';

function App() {
  const [projects, setProjects] = useState([]);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedProjects = loadFromLocalStorage('todoProjects', []);
    setProjects(savedProjects);
  }, []);

  // Save data to localStorage whenever projects change
  useEffect(() => {
    if (projects.length > 0) {
      saveToLocalStorage('todoProjects', projects);
    }
  }, [projects]);

  const addProject = (projectName) => {
    const newProject = {
      id: Date.now().toString(),
      name: projectName,
      files: [],
      createdAt: new Date().toISOString()
    };
    setProjects([...projects, newProject]);
  };

  const deleteProject = (projectId) => {
    setProjects(projects.filter(project => project.id !== projectId));
  };

  const updateProject = (projectId, updatedProject) => {
    setProjects(projects.map(project => 
      project.id === projectId ? { ...project, ...updatedProject } : project
    ));
  };

  return (
    <div className="container">
      <div className="header">
        <h1>📝 Multi-Project Todo List</h1>
        <p>Organize your tasks across multiple projects</p>
      </div>
      
      <AddProjectForm onAddProject={addProject} />
      
      <ProjectList 
        projects={projects}
        onDeleteProject={deleteProject}
        onUpdateProject={updateProject}
      />
    </div>
  );
}

export default App;
