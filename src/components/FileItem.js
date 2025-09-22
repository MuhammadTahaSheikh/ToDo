import React, { useState } from 'react';

const FileItem = ({ file, onUpdateFile, onDeleteFile, onToggleCompletion }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(file.name);
  const [editContent, setEditContent] = useState(file.content);

  const handleSave = () => {
    if (editName.trim() && editContent.trim()) {
      onUpdateFile(file.id, {
        name: editName.trim(),
        content: editContent.trim()
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditName(file.name);
    setEditContent(file.content);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`file-item ${file.completed ? 'completed' : ''}`}>
      <div className="file-header">
        <div className="checkbox-container">
          <input
            type="checkbox"
            className="checkbox"
            checked={file.completed}
            onChange={() => onToggleCompletion(file.id)}
          />
          {isEditing ? (
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="form-group input"
              style={{ margin: 0, flex: 1 }}
            />
          ) : (
            <h3 className="file-title">{file.name}</h3>
          )}
        </div>
        <div className="file-actions">
          {isEditing ? (
            <>
              <button
                className="btn btn-success"
                onClick={handleSave}
                style={{ fontSize: '0.8rem', padding: '6px 12px' }}
              >
                💾 Save
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleCancel}
                style={{ fontSize: '0.8rem', padding: '6px 12px' }}
              >
                ❌ Cancel
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-primary"
                onClick={() => setIsEditing(true)}
                style={{ fontSize: '0.8rem', padding: '6px 12px' }}
              >
                ✏️ Edit
              </button>
              <button
                className="btn btn-danger"
                onClick={() => onDeleteFile(file.id)}
                style={{ fontSize: '0.8rem', padding: '6px 12px' }}
              >
                🗑️ Delete
              </button>
            </>
          )}
        </div>
      </div>

      {isEditing ? (
        <textarea
          value={editContent}
          onChange={(e) => setEditContent(e.target.value)}
          className="form-group input"
          style={{ margin: 0, minHeight: '100px' }}
        />
      ) : (
        <div className="file-content">{file.content}</div>
      )}

      <div className="file-meta">
        <span>Created: {formatDate(file.createdAt)}</span>
        <span>{file.completed ? '✅ Completed' : '⏳ Pending'}</span>
      </div>
    </div>
  );
};

export default FileItem;
