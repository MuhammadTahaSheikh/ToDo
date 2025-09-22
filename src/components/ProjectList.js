import React from 'react';
import Project from './Project';

const ProjectList = ({ projects, onDeleteProject, onUpdateProject }) => {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <h3>No projects yet</h3>
        <p>Create your first project to get started!</p>
      </div>
    );
  }

  return (
    <div className="projects-container">
      {projects.map(project => (
        <Project
          key={project.id}
          project={project}
          onDeleteProject={onDeleteProject}
          onUpdateProject={onUpdateProject}
        />
      ))}
    </div>
  );
};

export default ProjectList;
