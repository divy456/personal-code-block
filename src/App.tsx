import {
  closestCenter,
  DndContext,
  DragEndEvent,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useEffect, useReducer, useState } from "react";
import { BlockPalette } from "./components/BlockPalette";
import { CanvasEmptyState } from "./components/CanvasEmptyState";
import { InspectorPanel } from "./components/InspectorPanel";
import { SortableBlockCard } from "./components/SortableBlockCard";
import { blockReducer, createInitialState } from "./state/blockReducer";
import { saveBuilderState } from "./state/storage";
import { findBlockById } from "./state/utils";
import { BuilderAction, BuilderBlock } from "./state/types";

function App() {
  const [state, dispatch] = useReducer(blockReducer, undefined, createInitialState);
  const [activeId, setActiveId] = useState<string | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 6,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  useEffect(() => {
    saveBuilderState(state);
  }, [state]);

  const activeBlock = activeId ? findBlockById(state.blocks, activeId) : null;
  const selectedBlock = state.selectedBlockId
    ? findBlockById(state.blocks, state.selectedBlockId)
    : null;

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveId(null);

    if (!over || active.id === over.id) {
      return;
    }

    const oldIndex = state.blocks.findIndex((block) => block.id === active.id);
    const newIndex = state.blocks.findIndex((block) => block.id === over.id);

    if (oldIndex < 0 || newIndex < 0) {
      return;
    }

    dispatch({
      type: "MOVE_BLOCK",
      payload: {
        blocks: arrayMove(state.blocks, oldIndex, newIndex),
      },
    });
  };

  const send = (action: BuilderAction) => {
    dispatch(action);
  };

  return (
    <div className="min-h-screen px-4 py-5 text-[var(--text)] sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
        <header className="paper-panel relative overflow-hidden rounded-[2rem] px-6 py-6">
          <div className="absolute inset-y-0 right-0 w-48 bg-[radial-gradient(circle_at_center,rgba(213,111,68,0.18),transparent_60%)]" />
          <p className="panel-title">Personal Builder</p>
          <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
                Compose a personal content page with tactile drag-and-drop editing.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base">
                Add blocks from the palette, reorder them on the canvas, and customize each
                one in the inspector. Your layout is saved locally after every change.
              </p>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-white/55 px-4 py-3 text-sm text-[var(--muted)]">
              <p>{state.blocks.length} blocks in your page</p>
              <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[var(--brand)]">
                Auto-saved to local storage
              </p>
            </div>
          </div>
        </header>

        <main className="grid gap-4 xl:grid-cols-[290px_minmax(0,1fr)_320px]">
          <aside className="paper-panel rounded-[1.75rem] p-4 xl:sticky xl:top-4 xl:h-fit">
            <BlockPalette dispatch={send} />
          </aside>

          <section className="paper-panel rounded-[1.75rem] p-4 sm:p-5">
            <div className="flex items-center justify-between border-b border-[var(--line)] pb-4">
              <div>
                <p className="panel-title">Canvas</p>
                <h2 className="mt-1 text-lg font-semibold">Arrange your story flow</h2>
              </div>
              <button
                type="button"
                onClick={() => send({ type: "RESET_LAYOUT" })}
                className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-medium text-[var(--muted)] transition hover:-translate-y-0.5 hover:border-[var(--line-strong)] hover:text-[var(--text)]"
              >
                Reset
              </button>
            </div>

            <div className="mt-5">
              {state.blocks.length === 0 ? (
                <CanvasEmptyState />
              ) : (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragStart={(event) => setActiveId(String(event.active.id))}
                  onDragCancel={() => setActiveId(null)}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={state.blocks.map((block) => block.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <div className="space-y-4">
                      {state.blocks.map((block, index) => (
                        <SortableBlockCard
                          key={block.id}
                          block={block}
                          index={index}
                          isSelected={block.id === state.selectedBlockId}
                          onSelect={() =>
                            send({
                              type: "SELECT_BLOCK",
                              payload: { id: block.id },
                            })
                          }
                          onDuplicate={() =>
                            send({
                              type: "DUPLICATE_BLOCK",
                              payload: { id: block.id },
                            })
                          }
                          onDelete={() =>
                            send({
                              type: "DELETE_BLOCK",
                              payload: { id: block.id },
                            })
                          }
                        />
                      ))}
                    </div>
                  </SortableContext>
                  <DragOverlay dropAnimation={null}>
                    {activeBlock ? <OverlayPreview block={activeBlock} /> : null}
                  </DragOverlay>
                </DndContext>
              )}
            </div>
          </section>

          <aside className="paper-panel rounded-[1.75rem] p-4 xl:sticky xl:top-4 xl:h-fit">
            <InspectorPanel block={selectedBlock} dispatch={send} />
          </aside>
        </main>
      </div>
    </div>
  );
}

function OverlayPreview({ block }: { block: BuilderBlock }) {
  return (
    <div className="w-[min(720px,80vw)] rounded-[1.6rem] border border-[var(--brand-soft)] bg-[var(--panel-strong)] p-5 shadow-2xl">
      <p className="panel-title">Moving</p>
      <div className="mt-3 text-base font-semibold">{block.meta.label}</div>
    </div>
  );
}

export default App;
