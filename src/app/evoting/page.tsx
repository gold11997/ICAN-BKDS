"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import "./page.css";

const ELECTION_DATA = [
  {
    positionId: "chairman",
    title: "Chairman",
    candidates: [
      { id: "c1", name: "Dr. Adewale Adekunle, FCA", bio: "Current Vice Chairman, 15 years experience." },
      { id: "c2", name: "Mrs. Rosemary Adesola, ACA", bio: "Current Treasurer, Financial Expert." }
    ]
  },
  {
    positionId: "vice_chairman",
    title: "Vice Chairman",
    candidates: [
      { id: "v1", name: "Mr. Abraham Benson, ACA", bio: "Technical Secretary, Audit Partner." },
      { id: "v2", name: "Mr. Kehinde Ojo, ACA", bio: "Financial Secretary, Public Sector Consultant." }
    ]
  },
  {
    positionId: "gen_sec",
    title: "General Secretary",
    candidates: [
      { id: "s1", name: "Mr. Chidozie Iroanya, ACA", bio: "Incumbent General Secretary." }
    ]
  }
];

export default function EVoting() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [selections, setSelections] = useState<Record<string, string>>({});
  const [hasVoted, setHasVoted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/membership");
      } else {
        setUser(session.user);
        setLoading(false);
      }
    };
    checkUser();
  }, [router, supabase]);

  const handleSelect = (positionId: string, candidateId: string) => {
    setSelections(prev => ({
      ...prev,
      [positionId]: candidateId
    }));
  };

  const handleVote = () => {
    // Check if all positions are voted for (optional, but good practice)
    if (Object.keys(selections).length < ELECTION_DATA.length) {
      toast.error("Please select a candidate for all positions before submitting.");
      return;
    }

    setIsSubmitting(true);
    // Simulate network delay
    setTimeout(() => {
      setIsSubmitting(false);
      setHasVoted(true);
      toast.success("Your vote has been securely cast!");
    }, 2000);
  };

  if (loading) return <div className="loading-state">Loading portal...</div>;

  if (hasVoted) {
    return (
      <div className="evoting-page">
        <section className="page-header">
          <div className="container">
            <h1 className="text-gradient">Vote Successful</h1>
          </div>
        </section>
        <section className="container mt-5 mb-5 text-center">
          <div className="card glass" style={{ maxWidth: '600px', margin: '0 auto', padding: '4rem 2rem' }}>
            <div style={{ fontSize: "4rem", marginBottom: "1rem", color: "var(--success)" }}>✅</div>
            <h2 className="mb-3">Thank you for voting!</h2>
            <p className="text-muted mb-4">
              Your ballot has been securely and anonymously recorded for the <strong>2026 Executive Committee Election</strong>.
            </p>
            <div className="mt-4" style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-outline" onClick={() => router.push('/dashboard')}>Return to Dashboard</button>
              <button className="btn btn-primary" onClick={() => router.push('/evoting/results')}>📊 View Live Results</button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="evoting-page">
      <Toaster position="top-center" />
      <section className="page-header">
        <div className="container">
          <p className="section-label">Secure Portal</p>
          <h1 className="text-gradient">E-Voting Center</h1>
          <p>Participate in the democratic process of the ICAN Bonny Kingdom District.</p>
        </div>
      </section>

      <section className="container mt-5 mb-5">
        <div className="election-header card mb-4 text-center">
          <h2>2026 Executive Committee Election</h2>
          <p className="text-muted mt-2">Please select one candidate for each position below.</p>
        </div>

        <div className="voting-ballot">
          {ELECTION_DATA.map((position) => (
            <div key={position.positionId} className="position-section card mb-4">
              <h3 className="position-title mb-4">{position.title}</h3>
              <div className="candidates-grid">
                {position.candidates.map((candidate) => {
                  const isSelected = selections[position.positionId] === candidate.id;
                  return (
                    <div 
                      key={candidate.id} 
                      className={`candidate-card ${isSelected ? 'selected' : ''}`}
                      onClick={() => handleSelect(position.positionId, candidate.id)}
                    >
                      <div className="candidate-avatar">
                        {candidate.name.charAt(0)}
                      </div>
                      <div className="candidate-info">
                        <h4>{candidate.name}</h4>
                        <p className="text-xs text-muted">{candidate.bio}</p>
                      </div>
                      <div className="candidate-radio">
                        <div className={`radio-circle ${isSelected ? 'checked' : ''}`}></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <button 
            className="btn btn-primary btn-large w-100" 
            style={{ maxWidth: '400px', fontSize: '1.2rem', padding: '1rem' }}
            onClick={handleVote}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting Securely..." : "Cast My Vote"}
          </button>
          <p className="text-xs text-muted mt-3">By clicking 'Cast My Vote', you confirm your selections. This action cannot be undone.</p>
        </div>
      </section>
    </div>
  );
}
