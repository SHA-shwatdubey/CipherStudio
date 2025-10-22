import React, { useState } from "react";

function renderTree(tree, setSelectedFile, handleDelete, handleRename, selectedFile) {
  return Object.entries(tree).map(([name, value]) => {
    if (typeof value === "string") {
      // File
      return (
        <li key={name} style={{ marginBottom: 4 }}>
          <button onClick={() => setSelectedFile(name)} style={{ fontWeight: selectedFile === name ? "bold" : "normal" }}>{name}</button>
          <button onClick={() => handleDelete(name)} style={{ marginLeft: 8, color: "red" }}>Delete</button>
          <button onClick={() => handleRename(name)} style={{ marginLeft: 8 }}>Rename</button>
        </li>
      );
    } else {
      // Folder
      return (
        <li key={name} style={{ marginBottom: 4 }}>
          <strong>{name}/</strong>
          <ul style={{ marginLeft: 16 }}>
            {renderTree(value, setSelectedFile, handleDelete, handleRename, selectedFile)}
          </ul>
        </li>
      );
    }
  });
}

export default function FolderManager({ tree, setTree, selectedFile, setSelectedFile }) {
  const [newFileName, setNewFileName] = useState("");
  const [newFolderName, setNewFolderName] = useState("");
  const [renameTarget, setRenameTarget] = useState("");
  const [renameValue, setRenameValue] = useState("");

  // Helper to add file
  const handleCreateFile = () => {
    if (newFileName && !tree[newFileName]) {
      setTree({ ...tree, [newFileName]: "" });
      setSelectedFile(newFileName);
      setNewFileName("");
    }
  };

  // Helper to add folder
  const handleCreateFolder = () => {
    if (newFolderName && !tree[newFolderName]) {
      setTree({ ...tree, [newFolderName]: {} });
      setNewFolderName("");
    }
  };
    // Helper to delete file/folder
    const handleDelete = (name) => {
      const updated = { ...tree };
      delete updated[name];
      setTree(updated);
      if (selectedFile === name) setSelectedFile("");
    };

    // Helper to rename file
    const handleRename = (name) => {
      setRenameTarget(name);
      setRenameValue(name);
    };

    const handleRenameSubmit = () => {
      if (renameTarget && renameValue && !tree[renameValue]) {
        const updated = { ...tree };
        updated[renameValue] = updated[renameTarget];
        delete updated[renameTarget];
        setTree(updated);
        setSelectedFile(renameValue);
        setRenameTarget("");
        setRenameValue("");
      }
    };

    return (
      <div style={{ marginBottom: 16 }}>
        <h3>File Explorer</h3>
        <ul>
          {renderTree(tree, setSelectedFile, handleDelete, handleRename, selectedFile)}
        </ul>
        <input
          type="text"
          placeholder="New file name (e.g. App.js)"
          value={newFileName}
          onChange={e => setNewFileName(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <button onClick={handleCreateFile}>Create File</button>
        <br />
        <input
          type="text"
          placeholder="New folder name"
          value={newFolderName}
          onChange={e => setNewFolderName(e.target.value)}
          style={{ marginRight: 8, marginTop: 8 }}
        />
        <button onClick={handleCreateFolder}>Create Folder</button>
        {renameTarget && (
          <div style={{ marginTop: 8 }}>
            <input
              type="text"
              value={renameValue}
              onChange={e => setRenameValue(e.target.value)}
              style={{ marginRight: 8 }}
            />
            <button onClick={handleRenameSubmit}>Rename</button>
            <button onClick={() => setRenameTarget("")}>Cancel</button>
          </div>
        )}
      </div>
    );
  }

  // ...existing code...
