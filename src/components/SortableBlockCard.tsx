import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import { Copy, GripVertical, Trash2 } from "lucide-react";
import { BuilderBlock } from "../state/types";
import { BlockPreview } from "./blocks/BlockPreview";

type Props = {
  block: BuilderBlock;
  index: number;
  isSelected: boolean;
  onSelect: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
};

export function SortableBlockCard({
  block,
  index,
  isSelected,
  onSelect,
  onDuplicate,
  onDelete,
}: Props) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <article
      ref={setNodeRef}
      style={style}
      className={`rounded-[1.65rem] border bg-[var(--panel-strong)] p-4 transition-all duration-200 ${
        isSelected
          ? "border-[var(--brand)] ring-4 ring-[rgba(213,111,68,0.12)]"
          : "border-[var(--line)] hover:-translate-y-0.5 hover:border-[var(--line-strong)]"
      } ${isDragging ? "opacity-60 shadow-2xl" : ""}`}
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            ref={setActivatorNodeRef}
            type="button"
            className="mt-0.5 rounded-full border border-[var(--line)] bg-white p-2 text-[var(--muted)] transition hover:border-[var(--brand-soft)] hover:text-[var(--brand)]"
            aria-label={`Drag ${block.meta.label}`}
            {...attributes}
            {...listeners}
          >
            <GripVertical size={16} />
          </button>
          <button type="button" onClick={onSelect} className="text-left">
            <p className="panel-title">Block {index + 1}</p>
            <h3 className="mt-1 text-base font-semibold">{block.meta.label}</h3>
            <p className="mt-1 text-sm text-[var(--muted)]">{block.meta.description}</p>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onDuplicate}
            className="rounded-full border border-[var(--line)] bg-white p-2 text-[var(--muted)] transition hover:border-[var(--line-strong)] hover:text-[var(--text)]"
            aria-label={`Duplicate ${block.meta.label}`}
          >
            <Copy size={15} />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="rounded-full border border-[var(--line)] bg-white p-2 text-[var(--muted)] transition hover:border-[var(--brand-soft)] hover:text-[var(--brand)]"
            aria-label={`Delete ${block.meta.label}`}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      <button type="button" onClick={onSelect} className="block w-full text-left">
        <BlockPreview block={block} />
      </button>
    </article>
  );
}
