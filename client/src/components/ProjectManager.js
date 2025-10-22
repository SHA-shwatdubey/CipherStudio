import React, { useState } from "react";

export default function ProjectManager({ files, setFiles }) {
  const [projectId, setProjectId] = useState("");

  // Save project to localStorage
  const handleSave = () => {
    const id = projectId || `project_${Date.now()}`;
    localStorage.setItem(id, JSON.stringify(files));
    setProjectId(id);
    alert(`Project saved with ID: ${id}`);
  };

  // Load project from localStorage
  const handleLoad = () => {
    if (!projectId) return alert("Enter a Project ID to load");
    const saved = localStorage.getItem(projectId);
    if (saved) {
      setFiles(JSON.parse(saved));
      alert("Project loaded!");
    } else {
      alert("No project found with this ID");
    }
  };

  return (
    <div style={{ marginBottom: 16 }}>
      <h3>Project Save/Load</h3>
      <input
        type="text"
        placeholder="Project ID"
        value={projectId}
        onChange={e => setProjectId(e.target.value)}
        style={{ marginRight: 8 }}
      />
      <button onClick={handleSave} style={{ marginRight: 8 }}>Save Project</button>
      <button onClick={handleLoad}>Load Project</button>
    </div>
  );
}
