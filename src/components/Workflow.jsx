import { WorkflowComparison } from "./Comparison";

export function WorkflowSection() {
  return (
    <section id="workflow" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <WorkflowComparison />
      </div>
    </section>
  );
}
