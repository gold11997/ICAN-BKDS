import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import Link from "next/link";
import "./page.css";

export const metadata = {
  title: "Member Dashboard | ICAN Bonny Kingdom",
};

export default async function Dashboard() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/membership");
  }

  return (
    <div className="dashboard-page container" style={{ minHeight: '100vh', paddingBottom: '4rem' }}>
      <section className="page-header" style={{ padding: '4rem 0 2rem', marginBottom: '2rem', borderRadius: '0 0 24px 24px' }}>
        <h1 className="text-gradient">Member Dashboard</h1>
        <p>Logged in as: <strong>{user.email}</strong></p>
      </section>

      <div className="dashboard-grid mt-4">
        <div className="card dashboard-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👤</div>
          <h2>My Profile</h2>
          <p>Update your personal information and contact details.</p>
          <Link href="/dashboard/profile" className="btn btn-outline mt-3 w-100">Edit Profile</Link>
        </div>

        <div className="card dashboard-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>💳</div>
          <h2>Financials</h2>
          <p>Pay your district dues, subscriptions, and levies securely online.</p>
          <Link href="/payments" className="btn btn-primary mt-3 w-100">Make Payment</Link>
        </div>

        <div className="card dashboard-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🗳️</div>
          <h2>E-Voting</h2>
          <p>Participate in active district elections and polls.</p>
          <Link href="/evoting" className="btn btn-secondary mt-3 w-100">Go to Voting Center</Link>
        </div>

        <div className="card dashboard-card">
          <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>👥</div>
          <h2>Member Directory</h2>
          <p>Connect with other ICAN members in Bonny Kingdom.</p>
          <Link href="/members" className="btn btn-outline mt-3 w-100">View Directory</Link>
        </div>
      </div>
      
      <div className="mt-5 text-center">
        <form action="/auth/signout" method="post">
          <button type="submit" className="btn btn-danger">Sign Out Securely</button>
        </form>
      </div>
    </div>
  );
}
