import React, { useState } from 'react';

const AddFileForm = ({ onAddFile }) => {
  const [fileName, setFileName] = useState('');
  const [fileContent, setFileContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (fileName.trim() && fileContent.trim()) {
      onAddFile(fileName.trim(), fileContent.trim());
      setFileName('');
      setFileContent('');
    }
  };

  return (
    <div className="add-file-form">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={fileName}
          onChange={(e) => setFileName(e.target.value)}
          placeholder="File name..."
          required
        />
        <textarea
          value={fileContent}
          onChange={(e) => setFileContent(e.target.value)}
          placeholder="File content..."
          required
        />
        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="submit" className="btn btn-primary">
            💾 Save File
          </button>
          <button 
            type="button" 
            className="btn btn-secondary"
            onClick={() => {
              setFileName('');
              setFileContent('');
            }}
          >
            🧹 Clear
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddFileForm;
