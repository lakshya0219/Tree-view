import { TreeNode } from "../types/tree";

export const simulateApiCall = (delay = 500): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, delay));
};

export const initialTreeData: TreeNode[] = [
  {
    id: "1",
    name: "Documents",
    isExpanded: true,
    children: [
      {
        id: "2",
        name: "Work",
        children: [
          { id: "3", name: "Reports" },
          { id: "4", name: "Presentations" },
        ],
      },
      {
        id: "5",
        name: "Personal",
        children: [
          { id: "6", name: "Photos" },
          { id: "7", name: "Videos" },
        ],
      },
    ],
  },
  {
    id: "8",
    name: "Applications",
    isExpanded: false,
    children: [],
  },
  {
    id: "9",
    name: "Desktop",
    isExpanded: true,
    children: [{ id: "10", name: "Shortcuts" }],
  },
];

export const loadChildren = async (parentId: string): Promise<TreeNode[]> => {
  await simulateApiCall();

  const mockChildren: Record<string, TreeNode[]> = {
    "3": [
      { id: "11", name: "Q1 Report" },
      { id: "12", name: "Q2 Report" },
    ],
    "4": [
      { id: "13", name: "Team Meeting" },
      { id: "14", name: "Client Demo" },
    ],
    "8": [
      { id: "15", name: "Visual Studio Code" },
      { id: "16", name: "Google Chrome" },
      { id: "17", name: "Figma" },
    ],
    "10": [
      { id: "18", name: "Recycle Bin" },
      { id: "19", name: "My Computer" },
    ],
  };

  return mockChildren[parentId] || [];
};

let idCounter = 20;
export const generateId = (): string => {
  return `node_${idCounter++}`;
};
