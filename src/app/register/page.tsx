"use client";

import { useState, useMemo } from "react";
import "./page.css";

const MEMBERS = [
  { id: 1, name: "Samuel Effiong Ekong", status: "FCA", mb: "MB013295" },
  { id: 2, name: "Rufus Itoruowusi Green", status: "FCA", mb: "MB007477" },
  { id: 3, name: "Ayodeji Oluwole Omitogun", status: "FCA", mb: "MB032455" },
  { id: 4, name: "Matthew Waribo Pepple", status: "FCA", mb: "MB025903" },
  { id: 5, name: "Victor Ibigoni Jumbo", status: "FCA", mb: "MB019380" },
  { id: 6, name: "Chidozie Bright Iroanya", status: "ACA", mb: "MB041271" },
  { id: 7, name: "Esther Ndukauba", status: "FCA", mb: "MB025673" },
  { id: 8, name: "Hugh Halliday", status: "FCA", mb: "MB025674" },
  { id: 9, name: "Chimee William Nwaoha", status: "ACA", mb: "MB025675" },
  { id: 10, name: "Vincent Chijioke Nwakanma", status: "FCA", mb: "MB025676" },
  { id: 11, name: "Uzoma Boniface Emenike", status: "FCA", mb: "MB025677" },
  { id: 12, name: "Andrew Imolorhe", status: "FCA", mb: "MB025678" },
  { id: 13, name: "Chuka Ikenna Atuchukwu", status: "ACA", mb: "MB025679" },
  { id: 14, name: "Kasim Abiodun", status: "FCA", mb: "MB025680" },
  { id: 15, name: "Olumuyiwa Akinlolu Bello", status: "FCA", mb: "MB025681" },
  { id: 16, name: "Olajumoke Marcelina Aderemi", status: "FCA", mb: "MB016997" },
  { id: 17, name: "Sunny Tamunoibi Jumbo", status: "FCA", mb: "MB002422" },
  { id: 18, name: "Omoakhuana Osahonugowe Ugowe", status: "ACA", mb: "MB015613" },
  { id: 19, name: "Jerry Iheanyichukwu Dike", status: "FCA", mb: "MB027478" },
  { id: 20, name: "Adesanya Olayemi Monsurat", status: "FCA", mb: "MB022785" },
  { id: 21, name: "Everett Chukwualasu Inalu", status: "FCA", mb: "MB027684" },
  { id: 22, name: "Mumuney Modupe Islamiyyah", status: "FCA", mb: "MB039876" },
  { id: 23, name: "Ijeoma Inwere", status: "FCA", mb: "MB024115" },
  { id: 24, name: "Emmanuel Ndubuisi Njoku", status: "ACA", mb: "MB050952" },
  { id: 25, name: "Adaobu Amini-Philips", status: "FCA", mb: "MB028431" },
  { id: 26, name: "Oluwaseun Feyisayo Majekodunmi", status: "ACA", mb: "MB039315" },
  { id: 27, name: "Alawari Owunabo", status: "ACA", mb: "MB055479" },
  { id: 28, name: "Okike Nwogeh Ogbonnaya", status: "ACA", mb: "MB038847" },
  { id: 29, name: "Egwuchukwu Frank Nweke", status: "ACA", mb: "MB047822" },
  { id: 30, name: "Kate Tolofari", status: "FCA", mb: "MB029767" },
  { id: 31, name: "Owolabi Adesanya", status: "FCA", mb: "MB016581" },
  { id: 32, name: "Emmanuel Ige Awe", status: "ACA", mb: "MB036094" },
  { id: 33, name: "Sunday Ikechukwu Oguorie", status: "ACA", mb: "MB044493" },
  { id: 34, name: "Chukwuemeka Jasmine Onyedikachi", status: "ACA", mb: "MB050987" },
  { id: 35, name: "George Tamunotoye Peters", status: "FCA", mb: "MB024768" },
  { id: 36, name: "Adekunle Cephas Adewale", status: "FCA", mb: "MB048588" },
  { id: 37, name: "Benson Abraham Sunday", status: "ACA", mb: "MB051848" },
  { id: 38, name: "Juliana Dimgba Iroka", status: "ACA", mb: "MB049876" },
  { id: 39, name: "Uzor Benita Chinweokwu", status: "ACA", mb: "MB050045" },
  { id: 40, name: "Akinleye Okunola Williams", status: "FCA", mb: "MB029875" },
  { id: 41, name: "Tokunbo Ogunbanjo", status: "ACA", mb: "MB024394" },
  { id: 42, name: "Kehinde Joseph Ojo", status: "ACA", mb: "MB042824" },
  { id: 43, name: "Ufuoma Sylvia", status: "FCA", mb: "MB028963" },
  { id: 44, name: "Helen Roberts", status: "FCA", mb: "MB022258" },
  { id: 45, name: "Ibukun Oni", status: "FCA", mb: "MB011528" },
  { id: 46, name: "Mary Odii", status: "ACA", mb: "MB059403" },
  { id: 47, name: "Anero Ogunka", status: "ACA", mb: "MB052981" },
  { id: 48, name: "Constance Nwokejobi", status: "FCA", mb: "MB033758" },
  { id: 49, name: "Babtunde Emmanuel Alajedi", status: "FCA", mb: "MB031600" },
  { id: 50, name: "Samuel Okwuodu", status: "ACA", mb: "MB039589" },
  { id: 51, name: "Rosemary Oviasogie", status: "ACA", mb: "MB050000" },
  { id: 52, name: "Ebenezer Anosike Nzeocha", status: "FCA", mb: "MB014557" },
  { id: 53, name: "Olakunle Asekun", status: "ACA", mb: "MB041037" },
  { id: 54, name: "Chidinma Manuela Ezeh", status: "FCA", mb: "MB033423" },
  { id: 55, name: "Mercy Chidinma Torty", status: "ACA", mb: "MB063929" },
  { id: 56, name: "Precious Ayodele Ojoawo", status: "ACA", mb: "MB065870" }
];

export default function MemberRegister() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMembers = useMemo(() => {
    return MEMBERS.filter(member => 
      member.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      member.mb.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="register-page">
      <section className="page-header">
        <div className="container">
          <p className="section-label">District Directory</p>
          <h1 className="text-gradient">Register of Members</h1>
          <p>Official register of the founding members of the ICAN Bonny Kingdom & District Society.</p>
        </div>
      </section>

      <section className="container mt-5 mb-5">
        <div className="card glass p-4">
          <div className="search-bar-container mb-4">
            <input 
              type="text" 
              className="form-input search-input" 
              placeholder="Search by name or membership number..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="table-responsive">
            <table className="register-table">
              <thead>
                <tr>
                  <th>S/N</th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>MB NO</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.length > 0 ? (
                  filteredMembers.map((member, index) => (
                    <tr key={member.id} className="animate-fade-in" style={{ animationDelay: `${(index % 10) * 50}ms` }}>
                      <td>{member.id}</td>
                      <td className="fw-bold">{member.name}</td>
                      <td>
                        <span className={`badge ${member.status === 'FCA' ? 'badge-primary' : 'badge-secondary'}`}>
                          {member.status}
                        </span>
                      </td>
                      <td className="text-muted">{member.mb}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="text-center py-4">No members found matching your search.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
