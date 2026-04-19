import { FileText, Heading1, Image, NotebookPen } from "lucide-react";
import { BuilderAction, BlockType } from "../state/types";

const paletteItems: Array<{
  type: BlockType;
  title: string;
  description: string;
  icon: typeof Heading1;
}> = [
  {
    type: "header",
    title: "Header",
    description: "Create strong section breaks with adjustable heading levels.",
    icon: Heading1,
  },
  {
    type: "richText",
    title: "Rich Text",
    description: "Write bio copy, notes, or supporting paragraphs.",
    icon: FileText,
  },
  {
    type: "markdown",
    title: "Markdown",
    description: "Mix headings, bullets, emphasis, and lightweight structure.",
    icon: NotebookPen,
  },
  {
    type: "image",
    title: "Image",
    description: "Place a visual anchor with URL-based media.",
    icon: Image,
  },
];

export function BlockPalette({
  dispatch,
}: {
  dispatch: (action: BuilderAction) => void;
}) {
  return (
    <div>
      <p className="panel-title">Palette</p>
      <h2 className="mt-1 text-lg font-semibold">Choose a block</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
        Keep the interaction simple: click any block to insert it at the end of the canvas.
      </p>

      <div className="mt-5 space-y-3">
        {paletteItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.type}
              type="button"
              onClick={() =>
                dispatch({
                  type: "ADD_BLOCK",
                  payload: { blockType: item.type },
                })
              }
              className="group w-full rounded-[1.4rem] border border-[var(--line)] bg-white/80 p-4 text-left transition duration-200 hover:-translate-y-0.5 hover:border-[var(--brand-soft)] hover:bg-white"
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 rounded-2xl bg-[var(--bg-accent)] p-2.5 text-[var(--brand)] transition group-hover:scale-105">
                  <Icon size={18} />
                </span>
                <span className="block">
                  <span className="block text-sm font-semibold">{item.title}</span>
                  <span className="mt-1 block text-sm leading-5 text-[var(--muted)]">
                    {item.description}
                  </span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
