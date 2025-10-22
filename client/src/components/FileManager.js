import React, { useState } from "react";

export default function FileManager({ files, setFiles, selectedFile, setSelectedFile }) {
  const [newFileName, setNewFileName] = useState("");

  const handleCreateFile = () => {
    if (newFileName && !files[newFileName]) {
      setFiles({ ...files, [newFileName]: "" });
      setSelectedFile(newFileName);
      setNewFileName("");
    }
  };

  const handleDeleteFile = (file) => {
    const updatedFiles = { ...files };
    delete updatedFiles[file];
    setFiles(updatedFiles);
    if (selectedFile === file) setSelectedFile(Object.keys(updatedFiles)[0] || "");
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <h3>Files</h3>
      <ul>
        {Object.keys(files).map((file) => (
          <li key={file} style={{ marginBottom: 4 }}>
            <button onClick={() => setSelectedFile(file)} style={{ fontWeight: selectedFile === file ? "bold" : "normal" }}>
              {file}
            </button>
            <button onClick={() => handleDeleteFile(file)} style={{ marginLeft: 8, color: "red" }}>Delete</button>
          </li>
        ))}
      </ul>
      <input
        type="text"
        placeholder="New file name (e.g. App.js)"
        value={newFileName}
        onChange={e => setNewFileName(e.target.value)}
        style={{ marginRight: 8 }}
      />
      <button onClick={handleCreateFile}>Create File</button>
    </div>
  );
}
