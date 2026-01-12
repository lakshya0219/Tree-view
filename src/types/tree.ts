export interface TreeNode {
  id: string;
  name: string;
  children?: TreeNode[];
  isExpanded?: boolean;
  isEditing?: boolean;
  isLoading?: boolean;
  level?: number;
}

export type TreeData = TreeNode[];

export interface AddNodeParams {
  parentId: string | null;
  name: string;
}

export interface MoveNodeParams {
  nodeId: string;
  targetParentId: string | null;
  index: number;
}
