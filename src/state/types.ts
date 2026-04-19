export type BlockType = "header" | "richText" | "markdown" | "image";

export type HeaderLevel = 1 | 2 | 3;

export type BuilderBlock = {
  id: string;
  type: BlockType;
  meta: {
    label: string;
    description: string;
  };
  props: {
    text?: string;
    markdown?: string;
    imageUrl?: string;
    alt?: string;
    level?: HeaderLevel;
  };
};

export type BuilderState = {
  blocks: BuilderBlock[];
  selectedBlockId: string | null;
};

export type BuilderAction =
  | { type: "ADD_BLOCK"; payload: { blockType: BlockType } }
  | { type: "UPDATE_BLOCK"; payload: { id: string; props: Partial<BuilderBlock["props"]> } }
  | { type: "SELECT_BLOCK"; payload: { id: string | null } }
  | { type: "DELETE_BLOCK"; payload: { id: string } }
  | { type: "DUPLICATE_BLOCK"; payload: { id: string } }
  | { type: "MOVE_BLOCK"; payload: { blocks: BuilderBlock[] } }
  | { type: "RESET_LAYOUT" }
  | { type: "LOAD_STATE"; payload: BuilderState };
