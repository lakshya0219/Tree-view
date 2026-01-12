import React, { useState } from "react";
import TreeView from "./components/TreeView";
import { initialTreeData } from "./utils/mockData";
import { TreeData } from "./types/tree";

function App() {
  const [treeData, setTreeData] = useState<TreeData>(initialTreeData);

  const handleDataChange = (newData: TreeData) => {
    setTreeData(newData);
    console.log("Tree data updated:", newData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4">
          <h1 className="text-3xl font-bold text-gray-900">
            Interactive Tree View Component
          </h1>
          <p className="mt-2 text-gray-600">
            A fully functional tree view with drag & drop, lazy loading, and
            CRUD operations
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6">
        <div className="px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <TreeView data={treeData} onDataChange={handleDataChange} />
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Features
              </h3>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                  <span>
                    <strong>Expand/Collapse:</strong> Click on arrows to toggle
                    nodes
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                  <span>
                    <strong>Add Node:</strong> Use + button to add child nodes
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                  <span>
                    <strong>Delete Node:</strong> Click trash icon (with
                    confirmation)
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                  <span>
                    <strong>Drag & Drop:</strong> Use handle to reorder/move
                    nodes
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                  <span>
                    <strong>Lazy Loading:</strong> Children load on first expand
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3"></div>
                  <span>
                    <strong>Inline Editing:</strong> Double-click or edit icon
                  </span>
                </li>
              </ul>

              <div className="mt-6 p-4 bg-gray-50 rounded">
                <h4 className="font-medium text-gray-700 mb-2">
                  Current Tree Structure
                </h4>
                <pre className="text-xs bg-gray-800 text-gray-100 p-3 rounded overflow-auto">
                  {JSON.stringify(treeData, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-white shadow-inner mt-12">
        <div className="max-w-7xl mx-auto py-4 px-4 text-center text-gray-500 text-sm">
          <p>
            Tree View Component • Built with React + TypeScript + Tailwind CSS +
            @dnd-kit
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
