import React, { useState, useEffect, useCallback } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { arrayMove } from "@dnd-kit/sortable";
import { TreeNode as TreeNodeType, TreeData } from "../types/tree";
import TreeNode from "./TreeNode";
import { loadChildren, generateId } from "../utils/mockData";
import { SortableTreeNode } from "./drag-and-drop/SortableTreeNode";
import { ChevronRight, Edit2 } from "lucide-react";

interface TreeViewProps {
  data?: TreeData;
  onDataChange?: (data: TreeData) => void;
}

const TreeView: React.FC<TreeViewProps> = ({
  data: externalData,
  onDataChange,
}) => {
  const [internalData, setInternalData] = useState<TreeData>(
    externalData || []
  );
  const data = externalData || internalData;

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const findNode = useCallback(
    (nodes: TreeData, id: string): TreeNodeType | null => {
      for (const node of nodes) {
        if (node.id === id) return node;
        if (node.children) {
          const found = findNode(node.children, id);
          if (found) return found;
        }
      }
      return null;
    },
    []
  );

  const findNodePath = useCallback(
    (
      nodes: TreeData,
      id: string,
      path: TreeNodeType[] = []
    ): TreeNodeType[] | null => {
      for (const node of nodes) {
        if (node.id === id) return [...path, node];
        if (node.children) {
          const found = findNodePath(node.children, id, [...path, node]);
          if (found) return found;
        }
      }
      return null;
    },
    []
  );

  const updateTreeData = useCallback(
    (nodes: TreeData, id: string, updates: Partial<TreeNodeType>): TreeData => {
      return nodes.map((node) => {
        if (node.id === id) {
          return { ...node, ...updates };
        }
        if (node.children) {
          return {
            ...node,
            children: updateTreeData(node.children, id, updates),
          };
        }
        return node;
      });
    },
    []
  );

  const addChildToTree = useCallback(
    (
      nodes: TreeData,
      parentId: string | null,
      newNode: TreeNodeType
    ): TreeData => {
      if (parentId === null) {
        return [...nodes, newNode];
      }

      return nodes.map((node) => {
        if (node.id === parentId) {
          const children = node.children || [];
          return {
            ...node,
            children: [...children, newNode],
            isExpanded: true,
          };
        }
        if (node.children) {
          return {
            ...node,
            children: addChildToTree(node.children, parentId, newNode),
          };
        }
        return node;
      });
    },
    []
  );

  const removeFromTree = useCallback(
    (nodes: TreeData, id: string): TreeData => {
      return nodes
        .filter((node) => node.id !== id)
        .map((node) => {
          if (node.children) {
            return {
              ...node,
              children: removeFromTree(node.children, id),
            };
          }
          return node;
        });
    },
    []
  );

  const moveNodeInTree = useCallback(
    (
      nodes: TreeData,
      nodeId: string,
      targetParentId: string | null,
      index: number
    ): TreeData => {
      const node = findNode(nodes, nodeId);
      if (!node) return nodes;

      const withoutNode = removeFromTree(nodes, nodeId);

      if (targetParentId === null) {
        const newNodes = [...withoutNode];
        newNodes.splice(index, 0, node);
        return newNodes;
      } else {
        return withoutNode.map((parentNode) => {
          if (parentNode.id === targetParentId) {
            const children = parentNode.children || [];
            const newChildren = [...children];
            newChildren.splice(index, 0, node);
            return {
              ...parentNode,
              children: newChildren,
              isExpanded: true,
            };
          }
          if (parentNode.children) {
            return {
              ...parentNode,
              children: moveNodeInTree(
                parentNode.children,
                nodeId,
                targetParentId,
                index
              ),
            };
          }
          return parentNode;
        });
      }
    },
    [findNode, removeFromTree]
  );

  const handleToggle = useCallback(
    async (nodeId: string) => {
      const node = findNode(data, nodeId);
      if (!node) return;

      const newExpandedState = !node.isExpanded;

      let newData = updateTreeData(data, nodeId, {
        isExpanded: newExpandedState,
      });

      if (newExpandedState && (!node.children || node.children.length === 0)) {
        newData = updateTreeData(newData, nodeId, { isLoading: true });
        setInternalData(newData);
        if (onDataChange) onDataChange(newData);

        try {
          const children = await loadChildren(nodeId);
          newData = updateTreeData(newData, nodeId, {
            children,
            isLoading: false,
          });
        } catch (error) {
          newData = updateTreeData(newData, nodeId, {
            isLoading: false,
          });
        }
      }

      setInternalData(newData);
      if (onDataChange) onDataChange(newData);
    },
    [data, findNode, updateTreeData, onDataChange]
  );

  const handleAddChild = useCallback(
    (parentId: string) => {
      const newName = prompt("Enter node name:");
      if (!newName) return;

      const newNode: TreeNodeType = {
        id: generateId(),
        name: newName,
        children: [],
      };

      const newData = addChildToTree(data, parentId, newNode);
      setInternalData(newData);
      if (onDataChange) onDataChange(newData);
    },
    [data, addChildToTree, onDataChange]
  );

  const handleDelete = useCallback(
    (nodeId: string) => {
      const newData = removeFromTree(data, nodeId);
      setInternalData(newData);
      if (onDataChange) onDataChange(newData);
    },
    [data, removeFromTree, onDataChange]
  );

  const handleEditStart = useCallback(
    (nodeId: string) => {
      const newData = updateTreeData(data, nodeId, { isEditing: true });
      setInternalData(newData);
      if (onDataChange) onDataChange(newData);
    },
    [data, updateTreeData, onDataChange]
  );

  const handleEditSave = useCallback(
    (nodeId: string, name: string) => {
      const newData = updateTreeData(data, nodeId, {
        name,
        isEditing: false,
      });
      setInternalData(newData);
      if (onDataChange) onDataChange(newData);
    },
    [data, updateTreeData, onDataChange]
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over || active.id === over.id) return;

      const activeId = active.id as string;
      const overId = over.id as string;

      const activeNode = findNode(data, activeId);
      const overNode = findNode(data, overId);

      if (!activeNode || !overNode) return;

      const overNodePath = findNodePath(data, overId);
      if (!overNodePath) return;

      const overParent =
        overNodePath.length > 1 ? overNodePath[overNodePath.length - 2] : null;
      const targetParentId = overParent ? overParent.id : null;

      const siblings = targetParentId
        ? findNode(data, targetParentId)?.children || data
        : data;

      const overIndex = siblings.findIndex((node) => node.id === overId);

      const newData = moveNodeInTree(data, activeId, targetParentId, overIndex);
      setInternalData(newData);
      if (onDataChange) onDataChange(newData);
    },
    [data, findNode, findNodePath, moveNodeInTree, onDataChange]
  );

  const renderTree = useCallback(
    (nodes: TreeData, level: number = 0) => {
      return nodes.map((node) => (
        <SortableTreeNode
          key={node.id}
          node={node}
          level={level}
          onToggle={handleToggle}
          onAddChild={handleAddChild}
          onDelete={handleDelete}
          onEditStart={handleEditStart}
          onEditSave={handleEditSave}
        >
          {node.isExpanded &&
            node.children &&
            renderTree(node.children, level + 1)}
        </SortableTreeNode>
      ));
    },
    [
      handleToggle,
      handleAddChild,
      handleDelete,
      handleEditStart,
      handleEditSave,
    ]
  );

  const handleAddRootNode = () => {
    const newName = prompt("Enter root node name:");
    if (!newName) return;

    const newNode: TreeNodeType = {
      id: generateId(),
      name: newName,
      children: [],
    };

    const newData = [...data, newNode];
    setInternalData(newData);
    if (onDataChange) onDataChange(newData);
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-gray-800">Tree View</h2>
            <button
              onClick={handleAddRootNode}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 flex items-center space-x-2"
            >
              <span>+ Add Root Node</span>
            </button>
          </div>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={data.map((node) => node.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="divide-y divide-gray-100">{renderTree(data)}</div>
          </SortableContext>
        </DndContext>

        <div className="p-4 border-t border-gray-200 text-sm text-gray-500">
          <div className="flex space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
              <span>Drag handle</span>
            </div>
            <div className="flex items-center space-x-2">
              <ChevronRight size={16} />
              <span>Click to expand/collapse</span>
            </div>
            <div className="flex items-center space-x-2">
              <Edit2 size={16} />
              <span>Double-click to edit</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TreeView;
