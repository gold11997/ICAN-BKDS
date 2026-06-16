import Image from "next/image";
import "./page.css";

export const metadata = {
  title: "About Us & Excos | ICAN Bonny Kingdom",
  description: "Learn about the ICAN Bonny Kingdom District Society and meet our Executive Committee members.",
};

const EXCOS = [
  { role: "CHAIRMAN", name: "DR. ADEWALE ADEKUNLE, FCA" },
  { role: "VICE CHAIRMAN", name: "MRS. ABIODUN KASSIM, FCA" },
  { role: "GENERAL SECRETARY", name: "MR. CHIDOZIE IROANYA, ACA" },
  { role: "TREASURER", name: "MRS. ROSEMARY ADESOLA, ACA" },
  { role: "FINANCIAL SECRETARY", name: "MR. KEHINDE OJO, ACA" },
  { role: "TECHNICAL SECRETARY", name: "MR. ABRAHAM BENSON, ACA" },
  { role: "WELFARE SECRETARY", name: "MR. JERRY DIKE, FCA" },
  { role: "MEMBERSHIP SECRETARY", name: "MR. ALAWARI OWUNABO, ACA" },
  { role: "ASSISTANT GENERAL SECRETARY", name: "MRS. IBUKUN ONI, FCA" },
  { role: "EX-OFFICIO 1 (IPC)", name: "DCN. VINCENT CHIJIOKE NWAKANMA, FCA" },
  { role: "EX-OFFICIO 2", name: "PST. ANDREW IMOLORHE, FCA" },
  { role: "EX-OFFICIO 3 (SWAN REP)", name: "MRS. JUMOKE ADEREMI, FCA" },
];

export default function AboutUs() {
  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container">
          <p className="section-label">Who We Are</p>
          <h1 className="text-gradient">About ICAN Bonny Kingdom</h1>
          <p>Uniting, Collaborating, and Thriving in the Accounting Profession.</p>
        </div>
      </section>

      <section className="container about-content mt-5 mb-5">
        <div className="about-grid">
          <div className="about-text card glass">
            <h2>Our Foundation</h2>
            <p className="mb-3">
              The Institute of Chartered Accountants of Nigeria (ICAN) Bonny Kingdom & District Society 
              (BKDS) is a leading networking district tailored to progressive accounting professionals. 
              Situated in the economic heart of Rivers State, we are committed to driving excellence 
              through collaboration.
            </p>
            <p>
              Our focus extends beyond professional development; we are actively involved in mentoring 
              young accountants, promoting ethical practices, and contributing to community development.
            </p>
          </div>

          <div className="mission-vision-stack">
            <div className="card">
              <h3 className="text-primary">Our Vision</h3>
              <p>To be a leading global professional body.</p>
            </div>
            <div className="card mt-4">
              <h3 className="text-primary">Our Mission</h3>
              <p>To produce world-class Chartered Accountants, regulate and continually enhance their ethical standards and technical competence in the public interest.</p>
            </div>
            <div className="card mt-4 bg-surface-alt">
              <h3 className="text-primary">Our Motto</h3>
              <p className="fw-bold fst-italic">&quot;Accuracy and Integrity.&quot;</p>
            </div>
          </div>
        </div>
      </section>

      <section id="excos" className="excos-section bg-surface-alt py-5">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="text-gradient">Our Executive Committee</h2>
            <p>Meet the dedicated leaders guiding the Bonny Kingdom & District Society.</p>
          </div>

          <div className="excos-grid">
            {EXCOS.map((exco, index) => (
              <div key={index} className="exco-card card">
                <div className="exco-avatar">
                  <span className="avatar-initials">
                    {exco.name.split(' ').slice(0, 2).map(n => n[0].replace(/[^a-zA-Z]/g, '')).join('')}
                  </span>
                </div>
                <div className="exco-info text-center">
                  <h3 className="exco-name">{exco.name}</h3>
                  <p className="exco-role text-gradient">{exco.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
