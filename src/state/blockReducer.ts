import { BuilderAction, BuilderState } from "./types";
import { cloneBlock, createBlock, findBlockById } from "./utils";
import { loadBuilderState } from "./storage";

const defaultState: BuilderState = {
  blocks: [createBlock("header"), createBlock("richText"), createBlock("markdown")],
  selectedBlockId: null,
};

export function createInitialState(): BuilderState {
  return loadBuilderState() ?? defaultState;
}

export function blockReducer(state: BuilderState, action: BuilderAction): BuilderState {
  switch (action.type) {
    case "ADD_BLOCK": {
      const nextBlock = createBlock(action.payload.blockType);

      return {
        blocks: [...state.blocks, nextBlock],
        selectedBlockId: nextBlock.id,
      };
    }

    case "UPDATE_BLOCK": {
      return {
        ...state,
        blocks: state.blocks.map((block) =>
          block.id === action.payload.id
            ? {
                ...block,
                props: {
                  ...block.props,
                  ...action.payload.props,
                },
              }
            : block,
        ),
      };
    }

    case "SELECT_BLOCK": {
      return {
        ...state,
        selectedBlockId: action.payload.id,
      };
    }

    case "DELETE_BLOCK": {
      const nextBlocks = state.blocks.filter((block) => block.id !== action.payload.id);

      return {
        blocks: nextBlocks,
        selectedBlockId:
          state.selectedBlockId === action.payload.id ? nextBlocks[0]?.id ?? null : state.selectedBlockId,
      };
    }

    case "DUPLICATE_BLOCK": {
      const target = findBlockById(state.blocks, action.payload.id);

      if (!target) {
        return state;
      }

      const nextBlock = cloneBlock(target);
      const sourceIndex = state.blocks.findIndex((block) => block.id === action.payload.id);
      const nextBlocks = [...state.blocks];
      nextBlocks.splice(sourceIndex + 1, 0, nextBlock);

      return {
        blocks: nextBlocks,
        selectedBlockId: nextBlock.id,
      };
    }

    case "MOVE_BLOCK": {
      return {
        ...state,
        blocks: action.payload.blocks,
      };
    }

    case "RESET_LAYOUT": {
      return {
        ...defaultState,
      };
    }

    case "LOAD_STATE": {
      return action.payload;
    }

    default: {
      return state;
    }
  }
}
