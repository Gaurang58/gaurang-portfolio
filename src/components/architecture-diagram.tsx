import type { ArchitectureNode } from "@/data/portfolio";

export function ArchitectureDiagram({ nodes }: { nodes: ArchitectureNode[] }) {
  return (
    <div className="architecture" aria-label="Project architecture">
      {nodes.map((node, index) => (
        <div className="architecture-step" key={node.label}>
          <div className="architecture-node">
            <span>{String(index + 1).padStart(2, "0")}</span>
            <strong>{node.label}</strong>
            <small>{node.detail}</small>
          </div>
          {index < nodes.length - 1 && <div className="architecture-line" aria-hidden="true">→</div>}
        </div>
      ))}
    </div>
  );
}
