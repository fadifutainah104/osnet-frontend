import React, { useState, useEffect } from 'react';

const OS_Net_Dashboard = () => {
  const [activePage, setActivePage] = useState('payments');
  const [data, setData] = useState(null);

  // Purple Theme Colors
  const purplePrimary = "#7c3aed"; 
  const purpleLight = "#f5f3ff"; 

  const accountingData = {
    payments: {
      title: "سجل المدفوعات",
      total: "169,800,325",
      count: 235,
      accent: "#dc2626", 
      // Mapping old structure to be consistent
      items: [
        { id: 1, date: "2026-03-20", name: "سعة دولية IP Transit", price: "145,000,000" },
        { id: 2, date: "2026-03-19", name: "صيانة كابلات ضوئية", price: "12,500,000" },
        { id: 3, date: "2026-03-18", name: "محروقات مولدات", price: "8,200,000" }
      ]
    },
    receipts: {
      title: "سجل المقبوضات",
      total: "5,710,000", // Updated from your JSON
      count: 24,           // Updated from your JSON
      accent: "#059669", 
      items: [
        { id: 440, date: "2025-09-10", name: "إبراهيم شحاده", price: "350,000" },
        { id: 441, date: "2025-09-10", name: "إبراهيم شحاده", price: "140,000" },
        { id: 442, date: "2025-09-10", name: "وائل بحصاوي", price: "350,000" }
      ]
    }
  };

  useEffect(() => {
    setData(accountingData[activePage]);
  }, [activePage]);

  if (!data) return <div style={fullPageCenter}>جاري تحميل OSnet...</div>;

  return (
    <div dir="rtl" style={layoutStyle}>
      {/* --- Right Sidebar --- */}
      <aside style={sidebarStyle}>
        <div style={logoSection}>
          <div style={{ fontSize: '44px', color: '#000', marginLeft: '12px' }}>🌐</div> 
          <div style={logoText}>
            <span style={{ fontWeight: '900', fontSize: '32px', color: '#000', letterSpacing: '-1.5px' }}>
              OSnet
            </span>
          </div>
        </div>
        
        <nav style={{ marginTop: '50px' }}>
          <div 
            onClick={() => setActivePage('payments')} 
            style={activePage === 'payments' ? {...navItemActive, backgroundColor: purpleLight, color: purplePrimary} : navItem}
          >
             <span style={{marginLeft: '10px'}}>💸</span> المدفوعات
          </div>
          <div 
            onClick={() => setActivePage('receipts')} 
            style={activePage === 'receipts' ? {...navItemActive, backgroundColor: purpleLight, color: purplePrimary} : navItem}
          >
             <span style={{marginLeft: '10px'}}>💰</span> المقبوضات
          </div>
        </nav>
      </aside>

      {/* --- Main Content Area --- */}
      <main style={mainContentStyle}>
        <header style={{ marginBottom: '40px' }}>
          <h1 style={{ margin: 0, fontSize: '32px', color: '#1e293b', fontWeight: '800' }}>{data.title}</h1>
          <p style={{ color: '#64748b', marginTop: '5px' }}>النظام المالي الموحد لشركة OSnet</p>
        </header>

        {/* Stats Cards */}
        <div style={{ display: 'flex', gap: '24px', marginBottom: '30px' }}>
          <div style={cardStyle}>
            <span style={labelStyle}>الإجمالي المالي</span>
            <div style={{ ...valueStyle, color: data.accent }}>{data.total} <small style={{fontSize:'16px'}}>ل.س</small></div>
          </div>
          <div style={cardStyle}>
            <span style={labelStyle}>إجمالي العمليات</span>
            <div style={valueStyle}>{data.count}</div>
          </div>
        </div>

        {/* Search Filter Bar */}
        <div style={{ marginBottom: '10px' }}>
          <h3 style={{ margin: '0 0 15px 0', fontSize: '18px', color: '#1e293b' }}>بحث</h3>
        </div>

        <div style={filterContainer}>
          <div style={filterGroup}>
            <label style={filterLabel}>من تاريخ</label>
            <input type="date" style={inputStyle} />
          </div>
          <div style={filterGroup}>
            <label style={filterLabel}>إلى تاريخ</label>
            <input type="date" style={inputStyle} />
          </div>
          {/* قائمة النوع المنسدلة - تتغير بناءً على الصفحة النشطة */}
          <div style={filterGroup}>
            <label style={filterLabel}>النوع</label>
            <select style={inputStyle}>
              <option value="">الكل</option>
              {activePage === 'receipts' ? (
                <>
                  {/* خيارات المقبوضات */}
                  <option>اشتراك</option>
                  <option>اشتراك + شريط + راوتر</option>
                  <option>اشتراك شهري</option>
                  <option>راوتر</option>
                  <option>ترانس</option>
                  <option>شريط عادي</option>
                </>
              ) : (
                <>
                  {/* خيارات المدفوعات */}
                  <option>موجودات ثابتة</option>
                  <option>راوترات - ترانزات - شرائط</option>
                  <option>أجاز</option>
                  <option>صيانة</option>
                  <option>مصاريف</option>
                  <option>كهرباء - مياه</option>
                  <option>انترنت</option>
                  <option>رواتب موظفين</option>
                  <option>حسومات</option>
                </>
              )}
            </select>
          </div>
          <button style={btnOutlineStyle}>تحديث</button>
        </div>

        {/* Data Table */}
        <div style={tableCard}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#fafafa', borderBottom: '1px solid #f0f0f0' }}>
                {/* Added ID Header */}
                <th style={{...thStyle, width: '80px'}}>الرقم (ID)</th>
                <th style={thStyle}>التاريخ</th>
                <th style={thStyle}>البيان / المستخدم</th>
                <th style={{...thStyle, textAlign: 'right'}}>المبلغ (ل.س)</th>
              </tr>
            </thead>
            <tbody>
              {data.items.map((item) => (
                <tr key={item.id} style={trStyle}>
                  {/* Render ID Cell */}
                  <td style={{...tdStyle, color: '#94a3b8', fontSize: '13px'}}>{item.id}#</td>
                  <td style={tdStyle}>{item.date}</td>
                  <td style={tdStyle}>{item.name}</td>
                  <td style={{ ...tdStyle, fontWeight: '700', color: '#1e293b', textAlign: 'right' }}>
                    {item.price}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

// --- Styles ---
const layoutStyle = { 
  display: 'flex', 
  width: '100vw', 
  minHeight: '100vh', 
  backgroundColor: '#fcfcfd', 
  margin: 0, 
  padding: 0,
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
};

const sidebarStyle = { 
  width: '280px', 
  backgroundColor: '#ffffff', 
  color: '#1e293b', 
  padding: '40px 25px', 
  height: '100vh', 
  position: 'sticky', 
  top: 0,
  borderLeft: '1px solid #f0f0f0' 
};

const mainContentStyle = { flex: 1, padding: '50px', maxWidth: '100%' };
const logoSection = { display: 'flex', alignItems: 'center', paddingBottom: '30px', borderBottom: '1px solid #f8f8f8' };
const logoText = { lineHeight: '1', letterSpacing: '-1.5px' };
const navItem = { padding: '14px 20px', borderRadius: '12px', cursor: 'pointer', marginBottom: '8px', color: '#64748b', fontWeight: '600', transition: '0.2s' };
const navItemActive = { ...navItem, fontWeight: '700' };
const cardStyle = { flex: 1, backgroundColor: '#ffffff', padding: '30px', borderRadius: '24px', border: '1px solid #f0f0f0', boxShadow: '0 2px 10px rgba(0,0,0,0.02)' };
const labelStyle = { fontSize: '13px', color: '#94a3b8', fontWeight: 'bold' };
const valueStyle = { fontSize: '36px', fontWeight: '900', marginTop: '10px' };
const filterContainer = { display: 'flex', gap: '20px', backgroundColor: '#ffffff', padding: '25px', borderRadius: '24px', marginBottom: '30px', border: '1px solid #f0f0f0', alignItems: 'flex-end' };
const filterGroup = { display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 };
const filterLabel = { fontSize: '12px', color: '#94a3b8', fontWeight: 'bold', marginRight: '5px' };
const inputStyle = { padding: '12px 15px', borderRadius: '12px', border: '1px solid #e2e8f0', backgroundColor: '#f9fafb', outline: 'none', fontFamily: 'inherit' };
const btnOutlineStyle = { padding: '12px 35px', backgroundColor: 'transparent', color: '#7c3aed', border: '2px solid #7c3aed', borderRadius: '12px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s ease', height: '46px' };
const tableCard = { backgroundColor: '#ffffff', borderRadius: '24px', border: '1px solid #f0f0f0', overflow: 'hidden' };
const thStyle = { padding: '20px 25px', color: '#94a3b8', textAlign: 'right', fontSize: '14px', fontWeight: '600' };
const trStyle = { borderBottom: '1px solid #f8f8f8' };
const tdStyle = { padding: '20px 25px', color: '#475569', fontSize: '16px', textAlign: 'right' };
const fullPageCenter = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: '#7c3aed', fontWeight: 'bold' };

export default OS_Net_Dashboard;