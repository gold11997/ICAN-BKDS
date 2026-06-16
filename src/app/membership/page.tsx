"use client";

import "./page.css";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

export default function Membership() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [membershipNo, setMembershipNo] = useState("");
  const [phone, setPhone] = useState("");
  const [grade, setGrade] = useState("ACA");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Welcome back!");
      router.push("/dashboard");
    }
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!membershipNo.trim()) {
      toast.error("ICAN Membership Number is required.");
      return;
    }
    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          membership_number: membershipNo,
          phone,
          membership_grade: grade,
        },
        emailRedirectTo: `${location.origin}/auth/callback`,
      },
    });

    if (error) {
      toast.error(error.message);
    } else if (data.user) {
      // Insert into members table
      await supabase.from("members").insert({
        id: data.user.id,
        full_name: fullName,
        email,
        membership_number: membershipNo,
        phone,
        membership_grade: grade,
      });
      toast.success("Registration submitted! Check your email to confirm your account.");
    }
    setLoading(false);
  };

  return (
    <div className="membership-page">
      <Toaster position="top-center" />
      <section className="page-header">
        <div className="container">
          <p className="section-label">Member Access</p>
          <h1 className="text-gradient">Membership Portal</h1>
          <p>Your gateway to district resources, payments, and e-voting.</p>
        </div>
      </section>

      <section className="container membership-content">
        <div className="portal-grid">
          {/* Auth Form */}
          <div className="card login-card">
            <div className="auth-tabs">
              <button
                className={`auth-tab ${mode === "login" ? "active" : ""}`}
                onClick={() => setMode("login")}
              >
                Sign In
              </button>
              <button
                className={`auth-tab ${mode === "register" ? "active" : ""}`}
                onClick={() => setMode("register")}
              >
                Register
              </button>
            </div>

            {mode === "login" ? (
              <form className="login-form" onSubmit={handleLogin}>
                <h2>Welcome Back</h2>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" className="form-input" required />
                </div>
                <div className="form-group">
                  <label htmlFor="password">Password</label>
                  <div className="password-input-wrapper">
                    <input type={showPassword ? "text" : "password"} id="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Enter your password" className="form-input" required />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
                <div className="form-options">
                  <label className="remember-me"><input type="checkbox" /> Remember me</label>
                  <a href="#" className="forgot-password">Forgot Password?</a>
                </div>
                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading ? "Signing in..." : "Login to Dashboard"}
                </button>
              </form>
            ) : (
              <form className="login-form" onSubmit={handleRegister}>
                <h2>Create Account</h2>
                <div className="form-group">
                  <label htmlFor="fullName">Full Name</label>
                  <input type="text" id="fullName" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="e.g. John Doe" className="form-input" required />
                </div>
                <div className="form-group">
                  <label htmlFor="membershipNo">ICAN Membership Number *</label>
                  <input type="text" id="membershipNo" value={membershipNo} onChange={e => setMembershipNo(e.target.value)} placeholder="e.g. FCA/12345" className="form-input" required />
                </div>
                <div className="form-group">
                  <label htmlFor="grade">Membership Grade</label>
                  <select id="grade" value={grade} onChange={e => setGrade(e.target.value)} className="form-input">
                    <option value="ACA">ACA (Associate)</option>
                    <option value="FCA">FCA (Fellow)</option>
                    <option value="Student">Student Member</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="regEmail">Email Address</label>
                  <input type="email" id="regEmail" value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" className="form-input" required />
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input type="tel" id="phone" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+234..." className="form-input" />
                </div>
                <div className="form-group">
                  <label htmlFor="regPassword">Password</label>
                  <div className="password-input-wrapper">
                    <input type={showPassword ? "text" : "password"} id="regPassword" value={password} onChange={e => setPassword(e.target.value)} placeholder="Min. 8 characters" className="form-input" required minLength={8} />
                    <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)}>
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
                <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                  {loading ? "Registering..." : "Create Account"}
                </button>
              </form>
            )}
          </div>

          {/* Benefits Panel */}
          <div className="registration-info">
            <div className="info-banner card">
              <div className="info-banner-icon">🏛️</div>
              <h2>ICAN Bonny Kingdom</h2>
              <p>Join Nigeria&apos;s premier accounting district in the oil &amp; gas capital of Rivers State.</p>
            </div>

            <div className="benefits-list card-flat">
              <h3>Member Benefits</h3>
              <ul>
                {[
                  "Access to district MCPE & CPD programs",
                  "Networking with top energy sector professionals",
                  "E-voting in district elections",
                  "Online payment of dues & levies",
                  "Member directory access",
                  "District circulars & publications",
                ].map((b, i) => (
                  <li key={i}>
                    <span className="benefit-check">✓</span> {b}
                  </li>
                ))}
              </ul>
            </div>

            <div className="icanig-promo card-flat">
              <p className="text-muted text-sm">ICAN Bonny Kingdom is a district society of the</p>
              <a href="https://icanig.org" target="_blank" rel="noopener noreferrer" className="btn btn-outline mt-2">
                🌐 Visit ICAN National →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
