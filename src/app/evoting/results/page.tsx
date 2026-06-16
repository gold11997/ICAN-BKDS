"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import "./page.css";

// Mock data representing the live results of the 2026 Election
const RESULTS_DATA = [
  {
    positionId: "chairman",
    title: "Chairman",
    totalVotes: 124,
    candidates: [
      { id: "c1", name: "Dr. Adewale Adekunle, FCA", votes: 82, percentage: 66 },
      { id: "c2", name: "Mrs. Rosemary Adesola, ACA", votes: 42, percentage: 34 }
    ]
  },
  {
    positionId: "vice_chairman",
    title: "Vice Chairman",
    totalVotes: 124,
    candidates: [
      { id: "v1", name: "Mr. Abraham Benson, ACA", votes: 55, percentage: 44 },
      { id: "v2", name: "Mr. Kehinde Ojo, ACA", votes: 69, percentage: 56 }
    ]
  },
  {
    positionId: "gen_sec",
    title: "General Secretary",
    totalVotes: 124,
    candidates: [
      { id: "s1", name: "Mr. Chidozie Iroanya, ACA", votes: 124, percentage: 100 }
    ]
  }
];

export default function EVotingResults() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate loading results from server
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <div className="loading-state">Loading live results...</div>;

  return (
    <div className="evoting-results-page">
      <section className="page-header">
        <div className="container">
          <Link href="/evoting" className="back-link">← Back to E-Voting Center</Link>
          <p className="section-label">Live Outcomes</p>
          <h1 className="text-gradient">Election Results Dashboard</h1>
          <p>Real-time vote tallies for the 2026 Executive Committee Election.</p>
        </div>
      </section>

      <section className="container mt-5 mb-5">
        <div className="results-summary card glass mb-5 text-center">
          <div className="summary-stat">
            <span className="stat-number">124</span>
            <span className="stat-label">Total Votes Cast</span>
          </div>
          <div className="summary-stat">
            <span className="stat-number">82%</span>
            <span className="stat-label">Voter Turnout</span>
          </div>
          <div className="summary-stat">
            <span className="stat-number status-active">Active</span>
            <span className="stat-label">Election Status</span>
          </div>
        </div>

        <div className="results-container">
          {RESULTS_DATA.map((position) => (
            <div key={position.positionId} className="result-card card mb-4">
              <div className="result-header">
                <h3>{position.title}</h3>
                <span className="text-muted text-sm">{position.totalVotes} total votes</span>
              </div>
              
              <div className="candidates-results mt-4">
                {position.candidates.sort((a, b) => b.votes - a.votes).map((candidate, index) => (
                  <div key={candidate.id} className="candidate-result-row mb-4">
                    <div className="result-info d-flex justify-content-between mb-2">
                      <div className="candidate-name-wrapper">
                        {index === 0 && position.candidates.length > 1 && candidate.percentage > 50 && (
                          <span className="leader-crown" title="Current Leader">👑</span>
                        )}
                        <span className="fw-bold">{candidate.name}</span>
                      </div>
                      <div className="vote-counts">
                        <strong>{candidate.percentage}%</strong> 
                        <span className="text-muted ms-2">({candidate.votes} votes)</span>
                      </div>
                    </div>
                    
                    <div className="progress-track">
                      <div 
                        className={`progress-fill ${index === 0 ? 'lead-fill' : 'trail-fill'}`} 
                        style={{ width: `${candidate.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-5">
           <button className="btn btn-outline" onClick={() => window.location.reload()}>
             ↻ Refresh Results
           </button>
        </div>
      </section>
    </div>
  );
}
