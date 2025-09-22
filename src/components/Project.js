import React, { useState } from 'react';
import FileList from './FileList';
import AddFileForm from './AddFileForm';

const Project = ({ project, onDeleteProject, onUpdateProject }) => {
  const [showAddFile, setShowAddFile] = useState(false);

  const addFile = (fileName, fileContent) => {
    const newFile = {
      id: Date.now().toString(),
      name: fileName,
      content: fileContent,
      completed: false,
      createdAt: new Date().toISOString()
    };
    
    const updatedProject = {
      ...project,
      files: [...project.files, newFile]
    };
    
    onUpdateProject(project.id, updatedProject);
    setShowAddFile(false);
  };

  const updateFile = (fileId, updatedFile) => {
    const updatedFiles = project.files.map(file =>
      file.id === fileId ? { ...file, ...updatedFile } : file
    );
    
    onUpdateProject(project.id, { ...project, files: updatedFiles });
  };

  const deleteFile = (fileId) => {
    const updatedFiles = project.files.filter(file => file.id !== fileId);
    onUpdateProject(project.id, { ...project, files: updatedFiles });
  };

  const toggleFileCompletion = (fileId) => {
    const updatedFiles = project.files.map(file =>
      file.id === fileId ? { ...file, completed: !file.completed } : file
    );
    
    onUpdateProject(project.id, { ...project, files: updatedFiles });
  };

  const completedCount = project.files.filter(file => file.completed).length;
  const totalCount = project.files.length;

  return (
    <div className="project-card">
      <div className="project-header">
        <h2 className="project-title">{project.name}</h2>
        <div className="project-actions">
          <button
            className="btn btn-success"
            onClick={() => setShowAddFile(!showAddFile)}
          >
            {showAddFile ? '❌ Cancel' : '📄 Add File'}
          </button>
          <button
            className="btn btn-danger"
            onClick={() => onDeleteProject(project.id)}
          >
            🗑️ Delete
          </button>
        </div>
      </div>

      {totalCount > 0 && (
        <div className="file-progress">
          <p>Progress: {completedCount}/{totalCount} files completed</p>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{
                width: `${totalCount > 0 ? (completedCount / totalCount) * 100 : 0}%`
              }}
            ></div>
          </div>
        </div>
      )}

      {showAddFile && (
        <AddFileForm onAddFile={addFile} />
      )}

      <FileList
        files={project.files}
        onUpdateFile={updateFile}
        onDeleteFile={deleteFile}
        onToggleCompletion={toggleFileCompletion}
      />
    </div>
  );
};

export default Project;
