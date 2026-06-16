import Link from "next/link";
import Image from "next/image";
import "./page.css";

export default function Home() {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-background">
          <Image 
            src="/images/hero_background_1779922790904.png" 
            alt="Bonny Kingdom Business District" 
            fill 
            style={{ objectFit: "cover" }} 
            priority
          />
        </div>
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <h1 className="hero-title animate-fade-in">
            Welcome to ICAN <br />
            <span className="text-gradient">Bonny Kingdom & District Society</span>
          </h1>
          <p className="hero-subtitle animate-fade-in delay-100">
            Promoting Excellence, Professionalism, and Integrity in Accounting within the Bonny Kingdom, the economic heart of Rivers State.
          </p>
          <div className="hero-actions animate-fade-in delay-200">
            <Link href="/membership" className="btn btn-primary">Join Us Today</Link>
            <Link href="/about-us" className="btn btn-secondary">Discover More</Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section container">
        <div className="stats-grid">
          <div className="stat-card card">
            <h2 className="stat-number text-gradient">50+</h2>
            <p className="stat-label">Active Members</p>
          </div>
          <div className="stat-card card">
            <h2 className="stat-number text-gradient">5+</h2>
            <p className="stat-label">Years of Excellence</p>
          </div>
          <div className="stat-card card">
            <h2 className="stat-number text-gradient">5+</h2>
            <p className="stat-label">Annual Events</p>
          </div>
          <div className="stat-card card">
            <h2 className="stat-number text-gradient">100%</h2>
            <p className="stat-label">Commitment</p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="about-preview container">
        <div className="about-grid">
          <div className="about-text">
            <h2>Our Mission & Vision</h2>
            <div className="mission-box card">
              <h3>Mission Statement</h3>
              <p>To produce world-class Chartered Accountants, regulate and continually enhance their ethical standards and technical competence in the public interest.</p>
            </div>
            <div className="vision-box card">
              <h3>Vision Statement</h3>
              <p>To be a leading global professional body.</p>
            </div>
            <div className="motto-box card" style={{ marginTop: '1.5rem', background: 'var(--surface-alt)' }}>
              <h3 style={{ color: 'var(--primary)' }}>Motto</h3>
              <p style={{ fontWeight: 600, fontStyle: 'italic' }}>&quot;Accuracy and Integrity.&quot;</p>
            </div>
            <Link href="/about-us" className="btn btn-outline" style={{ marginTop: "1.5rem" }}>Learn More About Us</Link>
          </div>
          <div className="about-image">
            <div className="image-placeholder">
              <Image 
                src="/images/bonny_island_aerial_1779923059704.png" 
                alt="Aerial view of Bonny Island Hub" 
                fill 
                style={{ objectFit: "cover", borderRadius: "16px" }} 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Activities Marquee Slider */}
      <section className="marquee-section">
        <div className="section-header text-center" style={{ marginBottom: '2rem' }}>
          <h2>Our Activities & Events</h2>
          <p className="text-muted">A glimpse into our recent district activities.</p>
        </div>
        <div className="marquee-container">
          <div className="marquee-content">
            {/* We duplicate the images to create an infinite loop effect */}
            {[...Array(2)].map((_, i) => (
              <div key={i} style={{ display: 'flex', gap: '2rem' }}>
                <div className="marquee-item card">
                  <Image src="/images/accounting_meeting_1779922805687.png" alt="Activity 1" fill style={{ objectFit: "cover" }} />
                </div>
                <div className="marquee-item card">
                  <Image src="/images/bonny_island_aerial_1779923059704.png" alt="Activity 2" fill style={{ objectFit: "cover" }} />
                </div>
                <div className="marquee-item card">
                  <Image src="/images/hero_background_1779922790904.png" alt="Activity 3" fill style={{ objectFit: "cover" }} />
                </div>
                <div className="marquee-item card">
                  <Image src="/images/accounting_meeting_1779922805687.png" alt="Activity 4" fill style={{ objectFit: "cover" }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-center mt-4">
          <Link href="/insight" className="btn btn-outline">View Full Gallery</Link>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section">
        <div className="container cta-container card">
          <h2>Ready to elevate your professional journey?</h2>
          <p>Become a member of the ICAN Bonny Kingdom & District Society today and access exclusive resources, networking opportunities, and career growth in Nigeria&apos;s leading energy hub.</p>
          <Link href="/membership" className="btn btn-primary">Portal Login / Registration</Link>
        </div>
      </section>
    </div>
  );
}
