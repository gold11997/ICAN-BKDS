"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import "./page.css";

export default function MemberDirectory() {
  const [loading, setLoading] = useState(true);
  const [members, setMembers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchMembers = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/membership");
        return;
      }
      
      const { data, error } = await supabase.from('members').select('*');
      
      if (error || !data || data.length === 0) {
        // Fallback to the 56 founding members if table is empty or error
        setMembers([
          { id: 1, full_name: "Samuel Effiong Ekong", membership_grade: "FCA", membership_number: "MB013295" },
          { id: 2, full_name: "Rufus Itoruowusi Green", membership_grade: "FCA", membership_number: "MB007477" },
          { id: 3, full_name: "Ayodeji Oluwole Omitogun", membership_grade: "FCA", membership_number: "MB032455" },
          { id: 4, full_name: "Matthew Waribo Pepple", membership_grade: "FCA", membership_number: "MB025903" },
          { id: 5, full_name: "Victor Ibigoni Jumbo", membership_grade: "FCA", membership_number: "MB019380" },
          { id: 6, full_name: "Chidozie Bright Iroanya", membership_grade: "ACA", membership_number: "MB041271" },
          { id: 7, full_name: "Esther Ndukauba", membership_grade: "FCA", membership_number: "MB025673" },
          { id: 8, full_name: "Hugh Halliday", membership_grade: "FCA", membership_number: "MB025674" },
          { id: 9, full_name: "Chimee William Nwaoha", membership_grade: "ACA", membership_number: "MB025675" },
          { id: 10, full_name: "Vincent Chijioke Nwakanma", membership_grade: "FCA", membership_number: "MB025676" },
          { id: 11, full_name: "Uzoma Boniface Emenike", membership_grade: "FCA", membership_number: "MB025677" },
          { id: 12, full_name: "Andrew Imolorhe", membership_grade: "FCA", membership_number: "MB025678" },
          { id: 13, full_name: "Chuka Ikenna Atuchukwu", membership_grade: "ACA", membership_number: "MB025679" },
          { id: 14, full_name: "Kasim Abiodun", membership_grade: "FCA", membership_number: "MB025680" },
          { id: 15, full_name: "Olumuyiwa Akinlolu Bello", membership_grade: "FCA", membership_number: "MB025681" },
          { id: 16, full_name: "Olajumoke Marcelina Aderemi", membership_grade: "FCA", membership_number: "MB016997" },
          { id: 17, full_name: "Sunny Tamunoibi Jumbo", membership_grade: "FCA", membership_number: "MB002422" },
          { id: 18, full_name: "Omoakhuana Osahonugowe Ugowe", membership_grade: "ACA", membership_number: "MB015613" },
          { id: 19, full_name: "Jerry Iheanyichukwu Dike", membership_grade: "FCA", membership_number: "MB027478" },
          { id: 20, full_name: "Adesanya Olayemi Monsurat", membership_grade: "FCA", membership_number: "MB022785" },
          { id: 21, full_name: "Everett Chukwualasu Inalu", membership_grade: "FCA", membership_number: "MB027684" },
          { id: 22, full_name: "Mumuney Modupe Islamiyyah", membership_grade: "FCA", membership_number: "MB039876" },
          { id: 23, full_name: "Ijeoma Inwere", membership_grade: "FCA", membership_number: "MB024115" },
          { id: 24, full_name: "Emmanuel Ndubuisi Njoku", membership_grade: "ACA", membership_number: "MB050952" },
          { id: 25, full_name: "Adaobu Amini-Philips", membership_grade: "FCA", membership_number: "MB028431" },
          { id: 26, full_name: "Oluwaseun Feyisayo Majekodunmi", membership_grade: "ACA", membership_number: "MB039315" },
          { id: 27, full_name: "Alawari Owunabo", membership_grade: "ACA", membership_number: "MB055479" },
          { id: 28, full_name: "Okike Nwogeh Ogbonnaya", membership_grade: "ACA", membership_number: "MB038847" },
          { id: 29, full_name: "Egwuchukwu Frank Nweke", membership_grade: "ACA", membership_number: "MB047822" },
          { id: 30, full_name: "Kate Tolofari", membership_grade: "FCA", membership_number: "MB029767" },
          { id: 31, full_name: "Owolabi Adesanya", membership_grade: "FCA", membership_number: "MB016581" },
          { id: 32, full_name: "Emmanuel Ige Awe", membership_grade: "ACA", membership_number: "MB036094" },
          { id: 33, full_name: "Sunday Ikechukwu Oguorie", membership_grade: "ACA", membership_number: "MB044493" },
          { id: 34, full_name: "Chukwuemeka Jasmine Onyedikachi", membership_grade: "ACA", membership_number: "MB050987" },
          { id: 35, full_name: "George Tamunotoye Peters", membership_grade: "FCA", membership_number: "MB024768" },
          { id: 36, full_name: "Adekunle Cephas Adewale", membership_grade: "FCA", membership_number: "MB048588" },
          { id: 37, full_name: "Benson Abraham Sunday", membership_grade: "ACA", membership_number: "MB051848" },
          { id: 38, full_name: "Juliana Dimgba Iroka", membership_grade: "ACA", membership_number: "MB049876" },
          { id: 39, full_name: "Uzor Benita Chinweokwu", membership_grade: "ACA", membership_number: "MB050045" },
          { id: 40, full_name: "Akinleye Okunola Williams", membership_grade: "FCA", membership_number: "MB029875" },
          { id: 41, full_name: "Tokunbo Ogunbanjo", membership_grade: "ACA", membership_number: "MB024394" },
          { id: 42, full_name: "Kehinde Joseph Ojo", membership_grade: "ACA", membership_number: "MB042824" },
          { id: 43, full_name: "Ufuoma Sylvia", membership_grade: "FCA", membership_number: "MB028963" },
          { id: 44, full_name: "Helen Roberts", membership_grade: "FCA", membership_number: "MB022258" },
          { id: 45, full_name: "Ibukun Oni", membership_grade: "FCA", membership_number: "MB011528" },
          { id: 46, full_name: "Mary Odii", membership_grade: "ACA", membership_number: "MB059403" },
          { id: 47, full_name: "Anero Ogunka", membership_grade: "ACA", membership_number: "MB052981" },
          { id: 48, full_name: "Constance Nwokejobi", membership_grade: "FCA", membership_number: "MB033758" },
          { id: 49, full_name: "Babtunde Emmanuel Alajedi", membership_grade: "FCA", membership_number: "MB031600" },
          { id: 50, full_name: "Samuel Okwuodu", membership_grade: "ACA", membership_number: "MB039589" },
          { id: 51, full_name: "Rosemary Oviasogie", membership_grade: "ACA", membership_number: "MB050000" },
          { id: 52, full_name: "Ebenezer Anosike Nzeocha", membership_grade: "FCA", membership_number: "MB014557" },
          { id: 53, full_name: "Olakunle Asekun", membership_grade: "ACA", membership_number: "MB041037" },
          { id: 54, full_name: "Chidinma Manuela Ezeh", membership_grade: "FCA", membership_number: "MB033423" },
          { id: 55, full_name: "Mercy Chidinma Torty", membership_grade: "ACA", membership_number: "MB063929" },
          { id: 56, full_name: "Precious Ayodele Ojoawo", membership_grade: "ACA", membership_number: "MB065870" }
        ]);
      } else {
        setMembers(data || []);
      }
      setLoading(false);
    };
    
    fetchMembers();
  }, [router, supabase]);

  const filteredMembers = members.filter(member => 
    member.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.membership_number?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="loading-state">Loading directory...</div>;

  return (
    <div className="directory-page">
      <section className="page-header">
        <div className="container">
          <p className="section-label">District Network</p>
          <h1 className="text-gradient">Member Directory</h1>
          <p>Connect with fellow professionals in the Bonny Kingdom District.</p>
        </div>
      </section>

      <section className="container mt-5 mb-5">
        <div className="search-bar-container card glass mb-4">
          <input 
            type="text" 
            className="form-input search-input" 
            placeholder="Search by name or membership number..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="directory-grid">
          {filteredMembers.length > 0 ? (
            filteredMembers.map(member => (
              <div key={member.id} className="member-card card">
                <div className="member-avatar">
                  {member.full_name ? member.full_name.charAt(0) : "?"}
                </div>
                <div className="member-info">
                  <h3 className="member-name">{member.full_name}</h3>
                  <div className="member-badges">
                    <span className="badge badge-primary">{member.membership_grade}</span>
                    <span className="member-number">{member.membership_number}</span>
                  </div>
                  {member.specialization && (
                    <p className="member-spec">{member.specialization}</p>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">No members found matching your search.</div>
          )}
        </div>
      </section>
    </div>
  );
}
