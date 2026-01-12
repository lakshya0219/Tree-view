import React from "react";
import { GripVertical } from "lucide-react";

interface DragHandleProps {
  attributes: any;
  listeners: any;
}

export const DragHandle: React.FC<DragHandleProps> = ({
  attributes,
  listeners,
}) => {
  return (
    <button
      className="p-1 hover:bg-gray-200 rounded cursor-grab active:cursor-grabbing"
      {...attributes}
      {...listeners}
    >
      <GripVertical size={16} />
    </button>
  );
};
