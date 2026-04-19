import { ReactNode } from "react";
import { BuilderAction, BuilderBlock, HeaderLevel } from "../state/types";

export function InspectorPanel({
  block,
  dispatch,
}: {
  block: BuilderBlock | null;
  dispatch: (action: BuilderAction) => void;
}) {
  if (!block) {
    return (
      <div className="rounded-[1.4rem] border border-dashed border-[var(--line-strong)] bg-white/35 px-4 py-10 text-center">
        <p className="panel-title">Inspector</p>
        <h2 className="mt-2 text-xl font-semibold">Select a block to customize it</h2>
        <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
          The right panel becomes your editing studio. Click any block on the canvas to change
          text, image URLs, or heading levels.
        </p>
      </div>
    );
  }

  return (
    <div>
      <p className="panel-title">Inspector</p>
      <h2 className="mt-1 text-lg font-semibold">{block.meta.label} settings</h2>
      <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{block.meta.description}</p>

      <div className="mt-5 space-y-4">
        {block.type === "header" ? (
          <>
            <Field label="Heading text">
              <input
                className="field-input"
                value={block.props.text ?? ""}
                onChange={(event) =>
                  dispatch({
                    type: "UPDATE_BLOCK",
                    payload: { id: block.id, props: { text: event.target.value } },
                  })
                }
                placeholder="Enter your heading"
              />
            </Field>

            <Field label="Heading level">
              <select
                className="field-input"
                value={block.props.level ?? 2}
                onChange={(event) =>
                  dispatch({
                    type: "UPDATE_BLOCK",
                    payload: {
                      id: block.id,
                      props: { level: Number(event.target.value) as HeaderLevel },
                    },
                  })
                }
              >
                <option value={1}>H1</option>
                <option value={2}>H2</option>
                <option value={3}>H3</option>
              </select>
            </Field>
          </>
        ) : null}

        {block.type === "richText" ? (
          <Field label="Paragraph content">
            <textarea
              className="field-input min-h-44 resize-y"
              value={block.props.text ?? ""}
              onChange={(event) =>
                dispatch({
                  type: "UPDATE_BLOCK",
                  payload: { id: block.id, props: { text: event.target.value } },
                })
              }
              placeholder="Write your paragraph content"
            />
          </Field>
        ) : null}

        {block.type === "markdown" ? (
          <Field label="Markdown source">
            <textarea
              className="field-input min-h-52 resize-y"
              value={block.props.markdown ?? ""}
              onChange={(event) =>
                dispatch({
                  type: "UPDATE_BLOCK",
                  payload: { id: block.id, props: { markdown: event.target.value } },
                })
              }
              placeholder="## Add markdown here"
            />
          </Field>
        ) : null}

        {block.type === "image" ? (
          <>
            <Field label="Image URL">
              <input
                className="field-input"
                value={block.props.imageUrl ?? ""}
                onChange={(event) =>
                  dispatch({
                    type: "UPDATE_BLOCK",
                    payload: { id: block.id, props: { imageUrl: event.target.value } },
                  })
                }
                placeholder="https://example.com/photo.jpg"
              />
            </Field>
            <Field label="Alt text">
              <input
                className="field-input"
                value={block.props.alt ?? ""}
                onChange={(event) =>
                  dispatch({
                    type: "UPDATE_BLOCK",
                    payload: { id: block.id, props: { alt: event.target.value } },
                  })
                }
                placeholder="Describe the image"
              />
            </Field>
          </>
        ) : null}
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="field-label">{label}</span>
      {children}
    </label>
  );
}
