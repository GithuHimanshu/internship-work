import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function TrainerDashboardPage() {
  return (
    <DashboardLayout role="trainer">
      <div className="page-heading">
        <div>
          <h1>
            Welcome back, Alex<span>.</span>
          </h1>
          <p>Here your training schedule for today.</p>
        </div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-top">
            <span>My members</span>
          </div>
          <div className="stat-value">
            <span className="metric-value">24</span>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Today classes</span>
          </div>
          <div className="stat-value">
            <span className="metric-value">4</span>
          </div>
        </article>
      </div>
    </DashboardLayout>
  );
}
