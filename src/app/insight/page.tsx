"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";
import { createClient } from "@/utils/supabase/client";
import "./page.css";

export default function Insight() {
  const [activeTab, setActiveTab] = useState("news");
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  
  // Technical Sessions State
  const [sessions, setSessions] = useState<any[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(false);
  
  // Admin Upload State
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDesc, setUploadDesc] = useState("");
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  // Auth State
  const [isAdmin, setIsAdmin] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    checkAdminStatus();
    if (activeTab === "technical") {
      fetchSessions();
    }
  }, [activeTab]);

  const checkAdminStatus = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setIsAdmin(!!session);
  };

  const fetchSessions = async () => {
    setLoadingSessions(true);
    const { data, error } = await supabase.from('technical_sessions').select('*').order('created_at', { ascending: false });
    if (error) {
      console.error("Error fetching sessions:", error);
      toast.error(`Failed to load sessions: ${error.message}`);
    } else if (data) {
      setSessions(data);
    }
    setLoadingSessions(false);
  };

  const handleOpenUploadModal = async () => {
    if (!isAdmin) {
      toast.error("Admin Authentication Required: You must log in to upload videos.");
      return;
    }
    setIsUploadModalOpen(true);
  };

  const handleDelete = async (id: string, videoUrl: string) => {
    if (!confirm("Are you sure you want to permanently remove this session?")) return;

    try {
      // Extract file path from public URL (e.g. /media/sessions/filename.pdf)
      const urlParts = videoUrl.split('/media/');
      if (urlParts.length > 1) {
        const filePath = urlParts[1];
        // Attempt to remove from storage (will fail silently if file missing but DB delete will proceed)
        await supabase.storage.from('media').remove([filePath]);
      }

      // Remove from database
      const { error: dbError } = await supabase.from('technical_sessions').delete().eq('id', id);
      if (dbError) throw dbError;

      toast.success("Session removed successfully");
      fetchSessions(); // Refresh
    } catch (error: any) {
      toast.error(`Delete failed: ${error.message}`);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle || !uploadFile) {
      toast.error("Title and video file are required.");
      return;
    }

    setIsUploading(true);
    const fileExt = uploadFile.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `sessions/${fileName}`;

    try {
      // 1. Upload video to storage
      const { error: uploadError } = await supabase.storage
        .from('media')
        .upload(filePath, uploadFile);

      if (uploadError) throw uploadError;

      // 2. Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from('media')
        .getPublicUrl(filePath);

      // 3. Save to database
      const { error: dbError } = await supabase.from('technical_sessions').insert([
        {
          title: uploadTitle,
          description: uploadDesc,
          video_url: publicUrl
        }
      ]);

      if (dbError) throw dbError;

      alert("Success! Technical session uploaded successfully!");
      toast.success("Technical session uploaded successfully!");
      setIsUploadModalOpen(false);
      setUploadTitle("");
      setUploadDesc("");
      setUploadFile(null);
      fetchSessions(); // Refresh list
    } catch (error: any) {
      alert(`Upload failed: ${error.message}`);
      toast.error(`Upload failed: ${error.message}`);
    } finally {
      setIsUploading(false);
    }
  };

  const newsItems = [
    {
      id: 1,
      title: "Annual District Conference 2026",
      date: "Oct 15, 2026",
      excerpt: "Join us for the largest gathering of accounting professionals in the Bonny Kingdom region...",
      category: "Event",
      image: "/images/accounting_meeting_1779922805687.png"
    },
    {
      id: 2,
      title: "New Tax Regulations Seminar",
      date: "Nov 02, 2026",
      excerpt: "A comprehensive breakdown of the newly introduced tax policies affecting businesses in Rivers State.",
      category: "Training",
      image: "/images/bonny_island_aerial_1779923059704.png"
    },
    {
      id: 3,
      title: "Q3 District Meeting Highlights",
      date: "Sep 28, 2026",
      excerpt: "Key takeaways and decisions from our recently concluded third-quarter district meeting.",
      category: "News",
      image: "/images/hero_background_1779922790904.png"
    }
  ];

  const galleryImages = [
    { id: 1, src: "/images/accounting_meeting_1779922805687.png", alt: "District Meeting 2026" },
    { id: 2, src: "/images/bonny_island_aerial_1779923059704.png", alt: "Bonny Kingdom Aerial" },
    { id: 3, src: "/images/hero_background_1779922790904.png", alt: "Professional Networking" },
    { id: 4, src: "/images/accounting_meeting_1779922805687.png", alt: "Seminar Breakout Session" },
    { id: 5, src: "/images/hero_background_1779922790904.png", alt: "Gala Night" },
    { id: 6, src: "/images/bonny_island_aerial_1779923059704.png", alt: "Community Outreach" },
  ];

  const publications = [
    { id: 1, title: "2026 District Annual Report", type: "PDF", size: "2.4 MB", date: "Jan 2026" },
    { id: 2, title: "Q3 2026 District Newsletter", type: "PDF", size: "1.1 MB", date: "Sep 2026" },
    { id: 3, title: "Revised District Bye-Laws", type: "PDF", size: "850 KB", date: "Aug 2026" },
    { id: 4, title: "Tax Compliance Guide for Bonny Region", type: "PDF", size: "3.2 MB", date: "Jun 2026" },
  ];

  return (
    <div className="insight-page">
      <Toaster position="top-center" />
      <section className="page-header">
        <div className="container">
          <p className="section-label">Media Center</p>
          <h1 className="text-gradient">Insight & Media</h1>
          <p>News, Insights, and Highlights from our District</p>
        </div>
      </section>

      <section className="container insight-content mb-5">
        <div className="tabs-container">
          <button 
            className={`tab-btn ${activeTab === "news" ? "active" : ""}`}
            onClick={() => setActiveTab("news")}
          >
            Latest News
          </button>
          <button 
            className={`tab-btn ${activeTab === "gallery" ? "active" : ""}`}
            onClick={() => setActiveTab("gallery")}
          >
            Photo Gallery
          </button>
          <button 
            className={`tab-btn ${activeTab === "publications" ? "active" : ""}`}
            onClick={() => setActiveTab("publications")}
          >
            Publications
          </button>
          <button 
            className={`tab-btn ${activeTab === "technical" ? "active" : ""}`}
            onClick={() => setActiveTab("technical")}
          >
            Technical Sessions
          </button>
        </div>

        {/* NEWS TAB */}
        {activeTab === "news" && (
          <div className="news-grid mt-4 animate-fade-in">
            {newsItems.map((item, index) => (
              <div key={item.id} className="news-card card" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="news-image-placeholder relative" style={{ height: "220px", width: "100%", position: "relative" }}>
                  <Image src={item.image} alt={item.title} fill style={{ objectFit: "cover", borderRadius: "8px 8px 0 0" }} />
                </div>
                <div className="news-content">
                  <div className="news-meta">
                    <span className="badge badge-primary">{item.category}</span>
                    <span className="news-date">{item.date}</span>
                  </div>
                  <h3 className="news-title">{item.title}</h3>
                  <p className="news-excerpt">{item.excerpt}</p>
                  <a href="#" className="read-more">Read More →</a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GALLERY TAB */}
        {activeTab === "gallery" && (
          <div className="gallery-grid mt-4 animate-fade-in">
            {galleryImages.map((img, index) => (
              <div 
                key={img.id} 
                className="gallery-item card-flat p-0" 
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setLightboxImage(img.src)}
              >
                <div className="gallery-img-wrapper relative" style={{ height: "250px", width: "100%", position: "relative", cursor: "zoom-in" }}>
                  <Image src={img.src} alt={img.alt} fill style={{ objectFit: "cover", borderRadius: "8px" }} />
                  <div className="gallery-overlay">
                    <span>🔍 View</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* PUBLICATIONS TAB */}
        {activeTab === "publications" && (
          <div className="publications-list mt-4 animate-fade-in">
            {publications.map((pub, index) => (
              <div key={pub.id} className="publication-card card" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="pub-icon">📄</div>
                <div className="pub-details">
                  <h3>{pub.title}</h3>
                  <p className="text-muted text-sm">
                    {pub.type} • {pub.size} • Published: {pub.date}
                  </p>
                </div>
                <button className="btn btn-outline pub-download">
                  Download ↓
                </button>
              </div>
            ))}
          </div>
        )}

        {/* TECHNICAL SESSIONS TAB */}
        {activeTab === "technical" && (
          <div className="technical-list mt-4 animate-fade-in">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h2 className="mb-0">Technical Sessions & Webinars</h2>
              {isAdmin && (
                <button 
                  className="btn btn-primary"
                  onClick={handleOpenUploadModal}
                >
                  + Upload New Session
                </button>
              )}
            </div>

            {loadingSessions ? (
              <div className="text-center py-5">Loading sessions...</div>
            ) : sessions.length > 0 ? (
              <div className="sessions-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {sessions.map((session) => {
                  const isDocument = session.video_url && session.video_url.toLowerCase().match(/\.(pdf|ppt|pptx|doc|docx)(\?|$)/i);
                  
                  return (
                    <div key={session.id} className="session-card card p-0 overflow-hidden d-flex flex-column relative" style={{ position: 'relative' }}>
                      {isAdmin && (
                        <button 
                          className="btn btn-outline btn-sm" 
                          style={{ position: 'absolute', top: '10px', right: '10px', zIndex: 10, background: '#fff', border: '1px solid #dc3545', color: '#dc3545', padding: '4px 8px', fontSize: '0.8rem' }}
                          onClick={() => handleDelete(session.id, session.video_url)}
                          title="Permanently remove this session"
                        >
                          🗑️ Remove
                        </button>
                      )}
                      {isDocument ? (
                        <div className="document-preview" style={{ height: '200px', background: 'var(--surface-alt)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', borderBottom: '1px solid var(--border)' }}>
                          <div style={{ fontSize: '4rem', marginBottom: '0.5rem' }}>📄</div>
                          <span className="badge badge-primary">Presentation Deck</span>
                        </div>
                      ) : (
                        <video 
                          src={session.video_url} 
                          controls 
                          className="w-100"
                          style={{ height: '200px', objectFit: 'cover', backgroundColor: '#000' }}
                        />
                      )}
                      
                      <div className="p-3 d-flex flex-column" style={{ flexGrow: 1 }}>
                        <h3 className="mb-2" style={{ fontSize: '1.2rem', paddingRight: isAdmin ? '70px' : '0' }}>{session.title}</h3>
                        <p className="text-muted text-sm mb-3" style={{ flexGrow: 1 }}>{session.description}</p>
                        
                        {isDocument && (
                          <a 
                            href={session.video_url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="btn btn-outline w-100 mt-auto"
                            style={{ display: 'block', textAlign: 'center' }}
                          >
                            Download Slides ↓
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="card glass text-center" style={{ padding: '3rem 2rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎥</div>
                <h3>No Technical Sessions Yet</h3>
                <p className="text-muted mt-2" style={{ maxWidth: '600px', margin: '0 auto' }}>
                  This dedicated space is where all future ICAN BKDS technical session recordings, seminar slides, and masterclass videos will be uploaded.
                </p>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Admin Upload Modal */}
      {isUploadModalOpen && (
        <div className="lightbox" onClick={() => !isUploading && setIsUploadModalOpen(false)}>
          <div className="card" style={{ width: '90%', maxWidth: '500px', padding: '2rem' }} onClick={e => e.stopPropagation()}>
            <div className="d-flex justify-content-between mb-4">
              <h2 className="mb-0">Upload Technical Session</h2>
              <button className="btn btn-outline" style={{ border: 'none' }} onClick={() => setIsUploadModalOpen(false)} disabled={isUploading}>×</button>
            </div>
            
            <form onSubmit={handleUpload}>
              <div className="form-group mb-3">
                <label className="fw-bold mb-1">Session Title</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder="e.g. 2026 Audit Masterclass"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  disabled={isUploading}
                  required
                />
              </div>
              <div className="form-group mb-3">
                <label className="fw-bold mb-1">Brief Description (Optional)</label>
                <textarea 
                  className="form-input" 
                  rows={3} 
                  placeholder="What is this session about?"
                  value={uploadDesc}
                  onChange={(e) => setUploadDesc(e.target.value)}
                  disabled={isUploading}
                />
              </div>
              <div className="form-group mb-4">
                <label className="fw-bold mb-1">Session File (Video or Slides)</label>
                <input 
                  type="file" 
                  className="form-input" 
                  accept="video/*, .pdf, .ppt, .pptx"
                  onChange={(e) => setUploadFile(e.target.files ? e.target.files[0] : null)}
                  disabled={isUploading}
                  required
                />
                <small className="text-muted mt-1 d-block">Supported formats: MP4, MOV, PDF, PPT, PPTX</small>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-100"
                disabled={isUploading}
              >
                {isUploading ? 'Uploading securely to Media Bucket...' : 'Upload Session to Portal'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Gallery */}
      {lightboxImage && (
        <div className="lightbox" onClick={() => setLightboxImage(null)}>
          <button className="lightbox-close" onClick={() => setLightboxImage(null)}>×</button>
          <div className="lightbox-content" onClick={e => e.stopPropagation()}>
            <div className="relative" style={{ width: "90vw", height: "80vh", position: "relative" }}>
              <Image src={lightboxImage} alt="Gallery view" fill style={{ objectFit: "contain" }} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
