import React, { useState, useEffect } from "react";
import MonacoEditor from "@monaco-editor/react";
import { Sandpack } from "@codesandbox/sandpack-react";
import FolderManager from "./components/FolderManager";
import ProjectManager from "./components/ProjectManager";

const defaultTree = {
  "App.js": `import React from 'react';\nexport default function App() {\n  return <h1>Hello CipherStudio!</h1>;\n}`,
  "index.js": `import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App';\nconst root = createRoot(document.getElementById('root'));\nroot.render(<App />);`
};

function flattenFiles(obj, prefix = "") {
  let files = {};
  Object.entries(obj).forEach(([key, value]) => {
    if (typeof value === "string") {
      files[`/${prefix}${key}`] = value;
    } else {
      Object.assign(files, flattenFiles(value, `${prefix}${key}/`));
    }
  });
  return files;
}

export default function App() {
  const [tree, setTree] = useState(() => {
    const saved = localStorage.getItem("cipherstudio-autosave");
    return saved ? JSON.parse(saved) : defaultTree;
  });
  const [selectedFile, setSelectedFile] = useState("App.js");
  const [theme, setTheme] = useState("vs-dark");
  const files = flattenFiles(tree);

  // Auto-save feature
  useEffect(() => {
    localStorage.setItem("cipherstudio-autosave", JSON.stringify(tree));
  }, [tree]);

  // Responsive layout
  const containerStyle = {
    display: "flex",
    flexDirection: "row",
    height: "100vh",
    fontFamily: "sans-serif"
  };
  const mobile = window.innerWidth < 700;

  return (
    <div style={mobile ? { flexDirection: "column", ...containerStyle } : containerStyle}>
      <div style={{ width: mobile ? "100%" : 220, borderRight: mobile ? "none" : "1px solid #ddd", padding: 16 }}>
        <button onClick={() => setTheme(theme === "vs-dark" ? "light" : "vs-dark")}>Toggle Theme</button>
        <ProjectManager files={files} setFiles={newFiles => setTree(newFiles)} />
        <FolderManager
          tree={tree}
          setTree={setTree}
          selectedFile={selectedFile}
          setSelectedFile={setSelectedFile}
        />
      </div>
      <div style={{ flex: 1, borderRight: mobile ? "none" : "1px solid #ddd", padding: 16 }}>
        <h2>Code Editor</h2>
        <MonacoEditor
          height={mobile ? "40vh" : "80vh"}
          defaultLanguage="javascript"
          path={selectedFile.replace("/","")}
          value={files[`/${selectedFile}`] || ""}
          onChange={value => setTree(prev => {
            // Update file in tree
            const update = (obj, file) => {
              for (const key in obj) {
                if (key === file && typeof obj[key] === "string") {
                  obj[key] = value;
                } else if (typeof obj[key] === "object") {
                  update(obj[key], file);
                }
              }
            };
            const newTree = JSON.parse(JSON.stringify(prev));
            update(newTree, selectedFile.split("/").pop());
            return newTree;
          })}
          theme={theme}
        />
      </div>
      <div style={{ flex: 1, padding: 16 }}>
        <h2>Live Preview</h2>
        <Sandpack
          template="react"
          files={files}
        />
      </div>
    </div>
  );
}
