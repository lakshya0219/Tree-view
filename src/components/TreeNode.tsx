import React, { useState } from "react";
import { TreeNode as TreeNodeType } from "../types/tree";
import {
  ChevronRight,
  ChevronDown,
  Folder,
  FolderOpen,
  File,
  Edit2,
  Trash2,
  Plus,
} from "lucide-react";

interface TreeNodeProps {
  node: TreeNodeType;
  level: number;
  onToggle: (nodeId: string) => void;
  onAddChild: (parentId: string) => void;
  onDelete: (nodeId: string) => void;
  onEditStart: (nodeId: string) => void;
  onEditSave: (nodeId: string, name: string) => void;
  isDragging?: boolean;
  dragHandleProps?: any;
}

const TreeNode: React.FC<TreeNodeProps> = ({
  node,
  level,
  onToggle,
  onAddChild,
  onDelete,
  onEditStart,
  onEditSave,
  isDragging,
  dragHandleProps,
}) => {
  const [newName, setNewName] = useState(node.name);
  const hasChildren = node.children && node.children.length > 0;
  const isFolder = node.children !== undefined;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onEditSave(node.id, newName);
    } else if (e.key === "Escape") {
      setNewName(node.name);
      onEditSave(node.id, node.name);
    }
  };

  const handleDelete = () => {
    if (
      window.confirm(
        `Are you sure you want to delete "${node.name}" and all its children?`
      )
    ) {
      onDelete(node.id);
    }
  };

  return (
    <div
      className={`tree-node py-2 px-4 border-b border-gray-100 ${
        isDragging ? "opacity-50 bg-blue-50" : ""
      }`}
      style={{ paddingLeft: `${level * 24 + 8}px` }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 flex-1">
          {dragHandleProps && (
            <div {...dragHandleProps}>
              <div className="cursor-grab p-1 hover:bg-gray-200 rounded">
                <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              </div>
            </div>
          )}

          {isFolder ? (
            <button
              onClick={() => onToggle(node.id)}
              className="p-1 hover:bg-gray-200 rounded"
            >
              {node.isExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
          ) : (
            <div className="w-6"></div>
          )}

          <div className="text-gray-600">
            {isFolder ? (
              node.isExpanded ? (
                <FolderOpen size={18} />
              ) : (
                <Folder size={18} />
              )
            ) : (
              <File size={18} />
            )}
          </div>

          {node.isEditing ? (
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={() => onEditSave(node.id, newName)}
              className="border border-gray-300 rounded px-2 py-1 text-sm flex-1"
              autoFocus
            />
          ) : (
            <span
              className="flex-1 cursor-text"
              onDoubleClick={() => onEditStart(node.id)}
            >
              {node.name}
            </span>
          )}
        </div>

        <div className="flex items-center space-x-2">
          {node.isLoading && (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
          )}

          <button
            onClick={() => onAddChild(node.id)}
            className="p-1 hover:bg-blue-100 rounded text-blue-600"
            title="Add Child"
          >
            <Plus size={16} />
          </button>

          <button
            onClick={() => onEditStart(node.id)}
            className="p-1 hover:bg-gray-100 rounded text-gray-600"
            title="Edit"
          >
            <Edit2 size={16} />
          </button>

          <button
            onClick={handleDelete}
            className="p-1 hover:bg-red-100 rounded text-red-600"
            title="Delete"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TreeNode;
