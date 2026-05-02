import { useMemo, useState } from "react";
import { Container as ContainerIcon, Truck } from "lucide-react";
import { ItemForm } from "@/components/ItemForm";
import { StatsPanel } from "@/components/StatsPanel";
import { ContainerScene } from "@/components/ContainerScene";
import { CONTAINERS, pack, type ItemInput } from "@/lib/packing";
import { cn } from "@/lib/utils";

const initialItems: ItemInput[] = [
  {
    id: crypto.randomUUID(),
    name: "Standard Carton",
    length: 24,
    breadth: 18,
    height: 18,
    quantity: 30,
    color: "#f59e0b",
  },
  {
    id: crypto.randomUUID(),
    name: "Large Crate",
    length: 36,
    breadth: 30,
    height: 24,
    quantity: 12,
    color: "#22d3ee",
  },
];

const Index = () => {
  const [containerId, setContainerId] = useState<"14ft" | "18ft">("14ft");
  const [items, setItems] = useState<ItemInput[]>(initialItems);

  const container = CONTAINERS[containerId];
  const result = useMemo(() => pack(items, container), [items, container]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card/40 backdrop-blur-md sticky top-0 z-20">
        <div className="container flex items-center justify-between py-4 gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-lg flex items-center justify-center shrink-0"
              style={{ background: "var(--gradient-primary)", boxShadow: "var(--shadow-glow)" }}>
              <Truck className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-xl leading-tight truncate">
                CARGO<span className="text-gradient">FIT</span>
              </h1>
              <p className="text-[11px] text-muted-foreground font-mono uppercase tracking-wider">
                3D Container Loading Optimizer
              </p>
            </div>
          </div>

          {/* Container toggle */}
          <div className="flex items-center gap-1 p-1 rounded-lg border border-border bg-secondary/60">
            {(["14ft", "18ft"] as const).map((id) => (
              <button
                key={id}
                onClick={() => setContainerId(id)}
                className={cn(
                  "px-3 sm:px-4 py-1.5 rounded-md font-display font-semibold text-sm transition-all flex items-center gap-2",
                  containerId === id
                    ? "bg-primary text-primary-foreground shadow"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <ContainerIcon className="h-4 w-4" />
                <span>{id}</span>
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Split layout */}
      <main className="flex-1 container py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left — inputs */}
          <section className="lg:col-span-5 xl:col-span-4 space-y-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
                Step 01 — Cargo Manifest
              </p>
              <h2 className="font-display text-2xl font-bold">Define your boxes</h2>
              <p className="text-sm text-muted-foreground mt-1">
                Add each box type with dimensions in inches. The optimizer will rotate boxes to fit more.
              </p>
            </div>
            <ItemForm
              items={items}
              onChange={setItems}
              oversizedIds={result.oversizedItemIds}
            />
          </section>

          {/* Right — visual + stats */}
          <section className="lg:col-span-7 xl:col-span-8 space-y-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
                Step 02 — Load Plan
              </p>
              <h2 className="font-display text-2xl font-bold">
                {container.label} ·{" "}
                <span className="font-mono text-base text-muted-foreground">
                  {container.length / 12}′ × {container.breadth / 12}′ × {container.height / 12}′
                </span>
              </h2>
            </div>

            {/* 3D viewport */}
            <div className="relative rounded-2xl border border-border overflow-hidden bg-[#0d1117] aspect-[4/3] sm:aspect-[16/10] shadow-[var(--shadow-elevated)]">
              <ContainerScene container={container} boxes={result.placed} />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-background/70 backdrop-blur border border-border text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
                Drag to rotate · Scroll to zoom
              </div>
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-background/70 backdrop-blur border border-border text-[10px] font-mono uppercase tracking-wider">
                <span className="text-primary">{result.totalPlaced}</span>
                <span className="text-muted-foreground"> boxes loaded</span>
              </div>
            </div>

            <StatsPanel container={container} result={result} />
          </section>
        </div>
      </main>

      <footer className="border-t border-border py-4 text-center">
        <p className="text-xs text-muted-foreground font-mono">
          Optimization uses 3D guillotine bin-packing with 6-axis rotation.
        </p>
      </footer>
    </div>
  );
};

export default Index;
