import React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import TreeNode from "../TreeNode";
import { TreeNode as TreeNodeType } from "../../types/tree";

interface SortableTreeNodeProps {
  node: TreeNodeType;
  level: number;
  onToggle: (nodeId: string) => void;
  onAddChild: (parentId: string) => void;
  onDelete: (nodeId: string) => void;
  onEditStart: (nodeId: string) => void;
  onEditSave: (nodeId: string, name: string) => void;
  children?: React.ReactNode;
}

export const SortableTreeNode: React.FC<SortableTreeNodeProps> = ({
  node,
  level,
  onToggle,
  onAddChild,
  onDelete,
  onEditStart,
  onEditSave,
  children,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: node.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div ref={setNodeRef} style={style}>
      <TreeNode
        node={node}
        level={level}
        onToggle={onToggle}
        onAddChild={onAddChild}
        onDelete={onDelete}
        onEditStart={onEditStart}
        onEditSave={onEditSave}
        isDragging={isDragging}
        dragHandleProps={{ ...attributes, ...listeners }}
      />
      {children}
    </div>
  );
};
