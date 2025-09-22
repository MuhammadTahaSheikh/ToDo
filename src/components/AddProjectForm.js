import React, { useState } from 'react';

const AddProjectForm = ({ onAddProject }) => {
  const [projectName, setProjectName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (projectName.trim()) {
      onAddProject(projectName.trim());
      setProjectName('');
    }
  };

  return (
    <div className="add-project-form">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="projectName">Create New Project</label>
          <input
            type="text"
            id="projectName"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Enter project name..."
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">
          ➕ Add Project
        </button>
      </form>
    </div>
  );
};

export default AddProjectForm;
