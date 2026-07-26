import React, { useState } from 'react';

export default function App() {
  const [step, setStep] = useState(1);
  const [goal, setGoal] = useState('');
  const [actionDone, setActionDone] = useState(false);
  const [showRejected, setShowRejected] = useState(false);

  return (
    <div style={{ fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#f8fafc', minHeight: '100vh', color: '#0f172a' }}>
      
      {/* Top Navbar */}
      <nav style={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '28px', height: '28px', backgroundColor: '#2563eb', borderRadius: '6px', color: '#fff', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>S</div>
          <span style={{ fontWeight: 'bold', fontSize: '18px' }}>StoreLens</span>
          <span style={{ backgroundColor: '#eff6ff', color: '#2563eb', fontSize: '12px', padding: '2px 8px', borderRadius: '12px', marginLeft: '8px' }}>Shopify Analytics</span>
        </div>
        <div style={{ display: 'flex', gap: '16px' }}>
          <button 
            onClick={() => setShowRejected(!showRejected)}
            style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid #cbd5e1', backgroundColor: showRejected ? '#f1f5f9' : '#ffffff', cursor: 'pointer', fontSize: '13px' }}
          >
            {showRejected ? "Show Chosen Design" : "Toggle Task A Rejected Iteration"}
          </button>
        </div>
      </nav>

      <main style={{ maxWidth: '1000px', margin: '40px auto', padding: '0 20px' }}>
        
        {/* REJECTED ITERATION VIEW (Requirement d) */}
        {showRejected ? (
          <div style={{ backgroundColor: '#fff', border: '2px solid #ef4444', borderRadius: '12px', padding: '32px' }}>
            <div style={{ backgroundColor: '#fef2f2', borderLeft: '4px solid #ef4444', padding: '12px 16px', marginBottom: '24px' }}>
              <strong style={{ color: '#991b1b' }}>Rejected Iteration (Cognitive Overload):</strong>
              <p style={{ margin: '4px 0 0 0', color: '#7f1d1d', fontSize: '14px' }}>
                This standard multi-tab dashboard forces small shop owners to analyze 20+ charts immediately upon signing up. Most users felt overwhelmed and churned before deriving value.
              </p>
            </div>
            
            <h3>Store Overview & Deep Analytics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', margin: '20px 0' }}>
              {['AOV: $42.10 (+1.2%)', 'Cohort Retention: 14%', 'Cart Abandonment Rate: 68.2%', 'ROAS: 2.1x'].map((metric, i) => (
                <div key={i} style={{ border: '1px solid #e2e8f0', padding: '16px', borderRadius: '8px', backgroundColor: '#f8fafc' }}>
                  <div style={{ fontSize: '12px', color: '#64748B' }}>Metric #{i+1}</div>
                  <div style={{ fontWeight: 'bold', fontSize: '16px', marginTop: '4px' }}>{metric}</div>
                </div>
              ))}
            </div>
            <div style={{ height: '180px', backgroundColor: '#f1f5f9', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#64748b' }}>
              [Complex Multi-Line Sparkline Chart with 15 Filters]
            </div>
          </div>
        ) : (
          /* CHOSEN GUIDED FLOW (Task A) */
          <div>
            
            {/* STEP 1: OAuth Sign-Up */}
            {step === 1 && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '40px', textAlign: 'center', maxWidth: '480px', margin: '0 auto' }}>
                <h2>Welcome to StoreLens</h2>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '24px' }}>Connect your Shopify store to get instant actionable growth recommendations.</p>
                <button 
                  onClick={() => setStep(2)}
                  style={{ width: '100%', padding: '12px', backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '15px' }}
                >
                  Connect Shopify Store (1-Click)
                </button>
              </div>
            )}

            {/* STEP 2: Goal Selector */}
            {step === 2 && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '40px', maxWidth: '540px', margin: '0 auto' }}>
                <h2>What is your primary goal today?</h2>
                <p style={{ color: '#64748b', fontSize: '14px', marginBottom: '20px' }}>We tailor your dashboard so you only see what matters right now.</p>
                
                {[
                  { id: 'cart', title: 'Recover Abandoned Carts', sub: 'Bring back buyers who left items' },
                  { id: 'repeat', title: 'Boost Repeat Orders', sub: 'Re-engage past 90-day customers' },
                  { id: 'stock', title: 'Optimize Inventory', sub: 'Avoid running out of top sellers' }
                ].map((g) => (
                  <div 
                    key={g.id} 
                    onClick={() => setGoal(g.id)}
                    style={{ border: goal === g.id ? '2px solid #2563eb' : '1px solid #cbd5e1', backgroundColor: goal === g.id ? '#eff6ff' : '#ffffff', borderRadius: '8px', padding: '16px', marginBottom: '12px', cursor: 'pointer' }}
                  >
                    <strong>{g.title}</strong>
                    <div style={{ fontSize: '13px', color: '#64748b', marginTop: '2px' }}>{g.sub}</div>
                  </div>
                ))}

                <button 
                  disabled={!goal}
                  onClick={() => setStep(3)}
                  style={{ width: '100%', padding: '12px', backgroundColor: goal ? '#2563eb' : '#94a3b8', color: '#ffffff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', marginTop: '12px' }}
                >
                  Continue to Store Data Sync
                </button>
              </div>
            )}

            {/* STEP 3: Syncing State */}
            {step === 3 && (
              <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '40px', textAlign: 'center', maxWidth: '480px', margin: '0 auto' }}>
                <h3>Syncing Store Insights...</h3>
                <p style={{ color: '#64748b', fontSize: '14px' }}>Analyzing past 30 days of Shopify orders.</p>
                <div style={{ width: '100%', height: '8px', backgroundColor: '#e2e8f0', borderRadius: '4px', overflow: 'hidden', margin: '24px 0' }}>
                  <div style={{ width: '75%', height: '100%', backgroundColor: '#2563eb' }}></div>
                </div>
                <div style={{ fontSize: '13px', color: '#2563eb', backgroundColor: '#eff6ff', padding: '12px', borderRadius: '6px' }}>
                  💡 <strong>Quick Value Tip:</strong> Stores taking automated action on day 1 see a 12% revenue lift in 7 days.
                </div>
                <button 
                  onClick={() => setStep(4)}
                  style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', marginTop: '20px' }}
                >
                  View First Action Dashboard $\rightarrow$
                </button>
              </div>
            )}

            {/* STEP 4 & 5: First Meaningful Action & Return Visit */}
            {step === 4 && (
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                  <div>
                    <h2 style={{ margin: 0 }}>Good afternoon, Store Owner 👋</h2>
                    <span style={{ fontSize: '14px', color: '#64748b' }}>Here is your #1 high-impact action for today.</span>
                  </div>
                  <button onClick={() => setStep(1)} style={{ fontSize: '12px', color: '#64748b', background: 'none', border: 'none', cursor: 'pointer' }}>Reset Prototype Flow</button>
                </div>

                {/* PRIMARY INSIGHT CARD (First Meaningful Action) */}
                <div style={{ backgroundColor: '#ffffff', border: '2px solid #2563eb', borderRadius: '12px', padding: '28px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', marginBottom: '28px' }}>
                  <div style={{ display: 'inline-block', backgroundColor: '#dcfce7', color: '#166534', fontSize: '12px', fontWeight: 'bold', padding: '4px 10px', borderRadius: '12px', marginBottom: '12px' }}>
                    HIGH IMPACT OPPORTUNITY
                  </div>
                  <h3 style={{ margin: '0 0 8px 0', fontSize: '20px' }}>34 Customers abandoned their carts in the last 24h</h3>
                  <p style={{ color: '#475569', fontSize: '14px', margin: '0 0 20px 0' }}>
                    Potential Lost Revenue: <strong>$1,420.00</strong>. Sending a timed 10% recovery coupon historically converts 22% of these buyers.
                  </p>

                  {actionDone ? (
                    <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '16px', borderRadius: '8px', color: '#166534' }}>
                      <strong>✅ Recovery Campaign Activated!</strong>
                      <p style={{ margin: '4px 0 0 0', fontSize: '13px' }}>Automated emails queued for 34 shoppers. Projected return visit recovery: <strong>~$310.00</strong>.</p>
                    </div>
                  ) : (
                    <button 
                      onClick={() => setActionDone(true)}
                      style={{ padding: '12px 24px', backgroundColor: '#2563eb', color: '#ffffff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '14px' }}
                    >
                      🚀 Send Automated 10% Recovery Coupon (1-Click)
                    </button>
                  )}
                </div>

                {/* Return Visit Overview */}
                <div style={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '12px', padding: '24px' }}>
                  <h4 style={{ margin: '0 0 16px 0', color: '#64748b' }}>SECONDARY METRICS</h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
                    <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>30-Day Revenue</div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '4px' }}>$12,480</div>
                    </div>
                    <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>Active Products</div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', marginTop: '4px' }}>18 items</div>
                    </div>
                    <div style={{ backgroundColor: '#f8fafc', padding: '16px', borderRadius: '8px' }}>
                      <div style={{ fontSize: '12px', color: '#64748b' }}>Recovered Revenue</div>
                      <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#16a34a', marginTop: '4px' }}>{actionDone ? '+$310.00' : '$0.00'}</div>
                    </div>
                  </div>
                </div>

              </div>
            )}

          </div>
        )}

      </main>
    </div>
  );
}