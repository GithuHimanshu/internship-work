"use client";

import DashboardLayout from "@/components/dashboard/DashboardLayout";

export default function AdminDashboardPage() {
  return (
    <DashboardLayout role="admin">
      {/* Paste your existing Admin dashboard content here */}

      <div className="page-heading">
        <div>
          <h1>
            Good morning, Jordan<span>.</span>
          </h1>
          {/* <p> Studio today.</p> */}
        </div>
      </div>

      {/* Keep your existing stats-grid and bottom-grid here */}
    </DashboardLayout>
  );
}
