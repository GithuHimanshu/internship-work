import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function MemberDashboardPage() {
  return (
    <DashboardLayout role="member">
      <div className="page-heading">
        <div>
          <h1>
            Welcome back, Sam<span>.</span>
          </h1>
          <p>Keep moving toward your fitness goals.</p>
        </div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-top">
            <span>Membership</span>
          </div>
          <div className="stat-value">
            <span className="metric-value">Active</span>
          </div>
        </article>

        <article className="stat-card">
          <div className="stat-top">
            <span>Check-ins this month</span>
          </div>
          <div className="stat-value">
            <span className="metric-value">12</span>
          </div>
        </article>
      </div>
    </DashboardLayout>
  );
}
