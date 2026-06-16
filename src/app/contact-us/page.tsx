import "./page.css";

export const metadata = {
  title: "Contact Us | ICAN Bonny Kingdom",
  description: "Get in touch with the ICAN Bonny Kingdom District Society.",
};

export default function ContactUs() {
  return (
    <div className="contact-page">
      <section className="page-header">
        <div className="container">
          <h1 className="text-gradient">Contact Us</h1>
          <p>We&apos;d love to hear from you. Reach out to us for any inquiries.</p>
        </div>
      </section>

      <section className="container contact-content">
        <div className="contact-grid">
          {/* Contact Details */}
          <div className="contact-info">
            <h2>Get In Touch</h2>
            <p className="contact-intro">
              Whether you have a question about membership, upcoming events, or need assistance, our team is ready to answer all your questions.
            </p>

            <div className="info-cards">
              <div className="info-card card">
                <div className="icon">📍</div>
                <h3>Office Address</h3>
                <p>Admin Block, Federal Polytechnic of Oil and Gas, Abalamabie Road, Bonny Island, Rivers State.</p>
              </div>

              <div className="info-card card">
                <div className="icon">📞</div>
                <h3>Phone</h3>
                <p>07035301607<br />08055917184</p>
              </div>

              <div className="info-card card">
                <div className="icon">✉️</div>
                <h3>Email</h3>
                <p>icanbonnykingdom@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-form-container card">
            <h2 className="text-gradient">Send a Message</h2>
            <form className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input type="text" id="name" placeholder="Your Name" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="Your Email" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="Message Subject" className="form-input" required />
              </div>
              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea id="message" rows={5} placeholder="How can we help you?" className="form-input" required></textarea>
              </div>
              <button type="button" className="btn btn-primary w-100">Send Message</button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-section">
        <div className="map-container" style={{ width: '100%', height: '400px', backgroundColor: '#e5e3df' }}>
          <iframe 
            src="https://maps.google.com/maps?q=Federal%20Polytechnic%20of%20Oil%20and%20Gas,%20Bonny%20Island,%20Rivers%20State&t=&z=15&ie=UTF8&iwloc=&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Federal Polytechnic of Oil and Gas, Bonny Island Map"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
