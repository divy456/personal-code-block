import { BuilderBlock, BlockType } from "./types";

export const STORAGE_KEY = "personal-page-builder:v1";

export function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `block-${Math.random().toString(36).slice(2, 10)}`;
}

export function createBlock(type: BlockType): BuilderBlock {
  switch (type) {
    case "header":
      return {
        id: createId(),
        type,
        meta: {
          label: "Header",
          description: "Large section title with adjustable hierarchy.",
        },
        props: {
          text: "A bold new section",
          level: 2,
        },
      };
    case "richText":
      return {
        id: createId(),
        type,
        meta: {
          label: "Rich Text",
          description: "Long-form paragraph content for your story.",
        },
        props: {
          text: "Write a short introduction, a personal note, or a compact story here.",
        },
      };
    case "markdown":
      return {
        id: createId(),
        type,
        meta: {
          label: "Markdown",
          description: "Lightweight formatting with live preview.",
        },
        props: {
          markdown:
            "## Quick Notes\n\n- Add bullets\n- Add emphasis\n- Add links\n\n> Markdown blocks are great for structured snippets.",
        },
      };
    case "image":
      return {
        id: createId(),
        type,
        meta: {
          label: "Image",
          description: "Visual block with image URL and alt text.",
        },
        props: {
          imageUrl:
            "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
          alt: "Warm desk scene with books and coffee",
        },
      };
  }
}

export function cloneBlock(block: BuilderBlock): BuilderBlock {
  return {
    ...block,
    id: createId(),
    meta: {
      ...block.meta,
      label: `${block.meta.label} Copy`,
    },
  };
}

export function findBlockById(blocks: BuilderBlock[], id: string) {
  return blocks.find((block) => block.id === id) ?? null;
}
