"use client";

import { useState, useEffect } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import Script from "next/script";
import toast, { Toaster } from "react-hot-toast";
import "./page.css";

// Declare Paystack on the window object
declare global {
  interface Window {
    PaystackPop: any;
  }
}

const PAYMENT_CATEGORIES = [
  { id: "annual_aca", name: "Annual Subscription (ACA)", description: "District annual dues for ACA members", fixedAmount: 12500 },
  { id: "annual_fca", name: "Annual Subscription (FCA)", description: "District annual dues for FCA members", fixedAmount: 15000 },
  { id: "conference", name: "District Conference", description: "Registration fee for annual conference", requiresAmount: true },
  { id: "seminar", name: "Seminars & Trainings", description: "MCPE and specialized trainings", requiresAmount: true },
  { id: "welfare", name: "Welfare Levy", description: "Annual welfare contribution", requiresAmount: true },
  { id: "donation", name: "Free Will Donation", description: "Support the district's initiatives", requiresAmount: true },
  { id: "other", name: "Other Payments", description: "Any other miscellaneous payments", requiresAmount: true },
];

export default function Payments() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [memberInfo, setMemberInfo] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState(PAYMENT_CATEGORIES[0].id);
  const [customAmount, setCustomAmount] = useState("");
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/membership");
        return;
      }
      setUser(session.user);
      
      const { data } = await supabase.from('members').select('*').eq('id', session.user.id).single();
      if (data) {
        setMemberInfo(data);
        // Auto-select ACA/FCA category based on user's grade
        if (data.membership_grade === "FCA") {
          setSelectedCategory("annual_fca");
        } else {
          setSelectedCategory("annual_aca");
        }
      }
      
      setLoading(false);
    };
    
    fetchUser();
  }, [router, supabase]);

  const category = PAYMENT_CATEGORIES.find(c => c.id === selectedCategory)!;
  const amountToPay = category.requiresAmount ? Number(customAmount) : category.fixedAmount;

  const handlePayment = () => {
    if (!amountToPay || amountToPay <= 0) {
      toast.error("Please enter a valid amount.");
      return;
    }

    const handler = window.PaystackPop.setup({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY || "pk_test_dummy", // Provide your public key in .env.local
      email: user.email,
      amount: amountToPay * 100, // Paystack expects amount in Kobo
      currency: "NGN",
      ref: `BKDS_${Math.floor((Math.random() * 1000000000) + 1)}`,
      callback: function(response: any) {
        toast.success(`Payment complete! Reference: ${response.reference}`);
        
        supabase.from('payments').insert({
          member_id: user.id,
          amount: amountToPay,
          type: category.name,
          reference: response.reference,
          status: 'success'
        }).then(({error}) => {
          if(error) console.error("Could not save payment to DB", error);
        });
      },
      onClose: function() {
        toast("Payment window closed.");
      },
    });
    
    handler.openIframe();
  };

  if (loading) return <div className="loading-state">Loading payment gateway...</div>;

  return (
    <div className="payments-page">
      <Script src="https://js.paystack.co/v1/inline.js" strategy="lazyOnload" />
      <Toaster position="top-center" />
      
      <section className="page-header">
        <div className="container">
          <p className="section-label">Financial Services</p>
          <h1 className="text-gradient">Secure Payments</h1>
          <p>Pay your subscriptions, levies, and event fees directly online.</p>
        </div>
      </section>

      <section className="container mt-5 mb-5">
        <div className="payment-grid">
          <div className="card glass">
            <h2>Make a Payment</h2>
            
            <div className="form-group mt-4">
              <label htmlFor="category">Payment Category</label>
              <select 
                id="category" 
                className="form-input" 
                value={selectedCategory} 
                onChange={e => {
                  setSelectedCategory(e.target.value);
                  setCustomAmount("");
                }}
              >
                {PAYMENT_CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
              <p className="text-muted text-sm mt-1">{category.description}</p>
            </div>

            {category.requiresAmount ? (
              <div className="form-group">
                <label htmlFor="amount">Amount (₦)</label>
                <input 
                  type="number" 
                  id="amount" 
                  className="form-input" 
                  placeholder="Enter amount" 
                  value={customAmount}
                  onChange={e => setCustomAmount(e.target.value)}
                  min="100"
                />
              </div>
            ) : (
              <div className="amount-display card-flat">
                <span className="text-muted">Amount Due:</span>
                <span className="amount-value text-gradient">₦{category.fixedAmount?.toLocaleString()}</span>
              </div>
            )}

            <button className="btn btn-primary w-100 mt-4" onClick={handlePayment}>
              Pay Now via Paystack
            </button>
            <p className="text-center text-sm text-muted mt-2">
              Secured by Paystack. Card, Bank Transfer, and USSD supported.
            </p>
          </div>

          <div className="billing-sidebar">
            <div className="card mb-4">
              <h2>Billing Details</h2>
              <div className="billing-info mt-4">
                <p><strong>Name:</strong> {memberInfo?.full_name || "Member"}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Membership No:</strong> {memberInfo?.membership_number || "N/A"}</p>
                <p><strong>Grade:</strong> {memberInfo?.membership_grade || "ACA"}</p>
              </div>
            </div>
            
            <div className="card bg-surface-alt">
              <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--primary-dark)' }}>Manual Bank Transfer</h3>
              <p className="text-sm mb-3">If you prefer to make a direct bank transfer, please use the official district account details below:</p>
              
              <div className="card-flat" style={{ background: 'white', padding: '1rem', borderLeft: '4px solid var(--primary)' }}>
                <p className="mb-1 text-sm"><strong>Bank Name:</strong> ZENITH BANK</p>
                <p className="mb-1 text-sm"><strong>Account Name:</strong> ICAN BONNY KINGDOM & DISTRICT SOCIETY</p>
                <p className="mb-1 text-sm"><strong>Account Number:</strong> <span className="text-gradient fw-bold" style={{ fontSize: '1.1rem' }}>1211615410</span></p>
              </div>
              <p className="text-muted text-xs mt-3">After making a manual transfer, please send your receipt to icanbonnykingdom@gmail.com for verification.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
