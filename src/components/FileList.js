import React from 'react';
import FileItem from './FileItem';

const FileList = ({ files, onUpdateFile, onDeleteFile, onToggleCompletion }) => {
  if (files.length === 0) {
    return (
      <div className="empty-state">
        <h3>No files yet</h3>
        <p>Add your first file to this project!</p>
      </div>
    );
  }

  return (
    <div className="files-container">
      {files.map(file => (
        <FileItem
          key={file.id}
          file={file}
          onUpdateFile={onUpdateFile}
          onDeleteFile={onDeleteFile}
          onToggleCompletion={onToggleCompletion}
        />
      ))}
    </div>
  );
};

export default FileList;
