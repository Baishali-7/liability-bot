import { Dashboard } from "./Dashboard";

export function DashboardSection() {
  return (
    <section
      id="dashboard"
      className="py-20 relative overflow-hidden overflow-x-auto"
    >
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-gradient-radial from-primary/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">
            Dashboard
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-3 mb-4">
            Real-Time Liability Intelligence
          </h2>
          <p className="text-muted-foreground">
            Monitor your entire claims portfolio with interactive dashboards
            designed for risk managers and claims adjusters
          </p>
        </div>

        <Dashboard />
      </div>
    </section>
  );
}
