import ReactMarkdown from "react-markdown";
import { BuilderBlock } from "../../state/types";

export function BlockPreview({ block }: { block: BuilderBlock }) {
  switch (block.type) {
    case "header": {
      const level = block.props.level ?? 2;
      const text = block.props.text || "Untitled header";

      if (level === 1) {
        return <h1 className="text-4xl font-semibold tracking-tight">{text}</h1>;
      }

      if (level === 2) {
        return <h2 className="text-3xl font-semibold tracking-tight">{text}</h2>;
      }

      return <h3 className="text-2xl font-semibold tracking-tight">{text}</h3>;
    }

    case "richText":
      return (
        <p className="max-w-none whitespace-pre-wrap text-base leading-7 text-[var(--text)]">
          {block.props.text || "Start writing here."}
        </p>
      );

    case "markdown":
      return (
        <div className="prose-preview text-[var(--text)]">
          <ReactMarkdown>{block.props.markdown || "Nothing to preview yet."}</ReactMarkdown>
        </div>
      );

    case "image":
      return (
        <div className="overflow-hidden rounded-[1.2rem] border border-[var(--line)] bg-[rgba(255,255,255,0.65)]">
          {block.props.imageUrl ? (
            <img
              src={block.props.imageUrl}
              alt={block.props.alt || "Canvas image"}
              className="h-72 w-full object-cover"
              onError={(event) => {
                event.currentTarget.style.display = "none";
                const fallback = event.currentTarget.nextElementSibling as HTMLDivElement | null;

                if (fallback) {
                  fallback.style.display = "grid";
                }
              }}
            />
          ) : null}
          <div
            style={{ display: block.props.imageUrl ? "none" : "grid" }}
            className="h-72 place-items-center px-6 text-center text-sm leading-6 text-[var(--muted)]"
          >
            Enter a valid image URL to show a preview here.
          </div>
        </div>
      );
  }
}
