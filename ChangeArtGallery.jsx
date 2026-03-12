import { useState, useEffect, useCallback, createContext, useContext, useRef, useMemo } from "react";

/* ============================================================
   CHANGE ART GALLERY — Complete Platform
   Mobile-Responsive · Light/Dark Theme · All Pages
   ============================================================ */

const StyleTag = () => {
  useEffect(() => {
    const el = document.createElement("style");
    el.innerHTML = CSS;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
  return null;
};

// ── CSS WITH FULL MOBILE RESPONSIVENESS ─────────────────────
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,400;1,600&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&family=JetBrains+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}

/* ── THEME VARIABLES ─────────────────────────────────── */
:root{
  --bg:#f3f4f7;--base:#ffffff;--panel:#f8f9fb;--card:#ffffff;--hover:#f0f1f4;
  --txt:#111714;--txt2:#4a5568;--txt3:#718096;
  --accent:#177c1d;--accent2:#ffad00;--accent-light:rgba(23,124,29,.08);
  --forest:#1B4332;--green:#2D6A4F;--mint:#40916C;--sage:#74C69D;--pale:#B7E4C7;
  --terra:#C65D3B;--rust:#A84325;--gold:#C9942A;--amber:#E8AE3D;
  --muted:#6B7B70;--subtle:#9AA89F;
  --border:rgba(0,0,0,.08);--borderl:rgba(0,0,0,.12);
  --glass:rgba(255,255,255,.7);--glassh:rgba(255,255,255,.85);
  --r:10px;--rl:16px;--rs:6px;
  --sh:0 2px 12px rgba(0,0,0,.08);--shl:0 8px 32px rgba(0,0,0,.12);
  --fd:'Cormorant Garamond',Georgia,serif;
  --fb:'DM Sans',system-ui,sans-serif;
  --fm:'JetBrains Mono',monospace;
  --ease:cubic-bezier(.4,0,.2,1);
  --nav-h:64px;
  --page-pad:clamp(16px, 4vw, 80px);
}

[data-theme="dark"]{
  --bg:#111714;--base:#17201A;--panel:#1D2720;--card:#232E27;--hover:#2A3830;
  --txt:#F8F4E9;--txt2:#9AA89F;--txt3:#6B7B70;
  --border:rgba(255,255,255,.07);--borderl:rgba(255,255,255,.13);
  --glass:rgba(255,255,255,.04);--glassh:rgba(255,255,255,.07);
  --sh:0 4px 24px rgba(0,0,0,.45);--shl:0 16px 56px rgba(0,0,0,.55);
  --accent-light:rgba(23,124,29,.15);
}

html{scroll-behavior:smooth}
body{font-family:var(--fb);background:var(--bg);color:var(--txt);overflow-x:hidden;-webkit-font-smoothing:antialiased;line-height:1.6}
::selection{background:rgba(23,124,29,.2)}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:var(--accent);border-radius:3px}

/* ── ANIMATIONS ──────────────────────────────────────── */
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes slideRight{from{transform:translateX(100%)}to{transform:translateX(0)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:translateY(0)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes spin{to{transform:rotate(360deg)}}

/* ── TYPOGRAPHY ──────────────────────────────────────── */
.display{font-family:var(--fd);font-weight:300;line-height:1.1;color:var(--txt);letter-spacing:-.02em}
.lbl{font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--accent);font-family:var(--fm)}

/* ── LAYOUT ──────────────────────────────────────────── */
.page-wrap{max-width:1280px;margin:0 auto;padding:0 var(--page-pad)}
.section{padding:clamp(48px,8vw,100px) 0}

/* ── BUTTONS ─────────────────────────────────────────── */
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 28px;border-radius:var(--r);font-family:var(--fb);font-size:14px;font-weight:600;cursor:pointer;transition:all .2s var(--ease);border:none;text-decoration:none}
.btn-primary{background:var(--accent);color:#fff}.btn-primary:hover{background:#145f17;transform:translateY(-1px);box-shadow:var(--sh)}
.btn-secondary{background:var(--accent2);color:#111}.btn-secondary:hover{background:#e69d00}
.btn-outline{background:transparent;border:1.5px solid var(--border);color:var(--txt)}.btn-outline:hover{border-color:var(--accent);color:var(--accent);background:var(--accent-light)}
.btn-ghost{background:transparent;color:var(--txt2);padding:8px 16px}.btn-ghost:hover{color:var(--accent);background:var(--accent-light)}

/* ── CARDS ───────────────────────────────────────────── */
.card{background:var(--card);border:1px solid var(--border);border-radius:var(--rl);overflow:hidden;transition:all .25s var(--ease)}
.card:hover{box-shadow:var(--shl);transform:translateY(-3px);border-color:var(--borderl)}

/* ── GRID SYSTEM ─────────────────────────────────────── */
.grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:24px}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}

/* ── NAVIGATION ──────────────────────────────────────── */
.nav{position:sticky;top:0;z-index:100;background:var(--glass);backdrop-filter:blur(20px);border-bottom:1px solid var(--border);height:var(--nav-h)}
.nav-inner{max-width:1280px;margin:0 auto;padding:0 var(--page-pad);display:flex;align-items:center;justify-content:space-between;height:100%}
.nav-links{display:flex;gap:8px;align-items:center}
.nav-link{padding:8px 16px;border-radius:var(--rs);font-size:14px;font-weight:500;color:var(--txt2);cursor:pointer;transition:all .18s;border:none;background:none}
.nav-link:hover,.nav-link.active{color:var(--accent);background:var(--accent-light)}
.nav-brand{display:flex;align-items:center;gap:10px;cursor:pointer}
.nav-brand-text{font-family:var(--fd);font-size:20px;font-weight:600;color:var(--txt)}
.hamburger{display:none;background:none;border:none;cursor:pointer;padding:8px;color:var(--txt)}
.mobile-menu{display:none;position:fixed;inset:0;top:var(--nav-h);background:var(--base);z-index:99;padding:24px;flex-direction:column;gap:4px;overflow-y:auto}
.mobile-menu.open{display:flex}
.mobile-menu .nav-link{padding:14px 16px;font-size:16px;width:100%;text-align:left;border-radius:var(--r)}
.cart-badge{position:relative}
.cart-badge::after{content:attr(data-count);position:absolute;top:-6px;right:-8px;background:var(--terra);color:#fff;font-size:10px;font-weight:700;width:18px;height:18px;border-radius:50%;display:flex;align-items:center;justify-content:center}

/* ── HERO ────────────────────────────────────────────── */
.hero{position:relative;min-height:85vh;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;background:linear-gradient(135deg,var(--forest) 0%,var(--green) 40%,var(--mint) 100%)}
.hero-content{position:relative;z-index:2;padding:40px var(--page-pad);max-width:800px}
.hero h1{font-family:var(--fd);font-size:clamp(36px,7vw,72px);font-weight:300;color:#fff;line-height:1.05;margin-bottom:20px}
.hero p{font-size:clamp(16px,2vw,20px);color:rgba(255,255,255,.85);margin-bottom:32px;max-width:560px;margin-left:auto;margin-right:auto}
.hero-overlay{position:absolute;inset:0;background:rgba(0,0,0,.25);z-index:1}
.hero-stats{display:flex;gap:clamp(24px,4vw,48px);justify-content:center;margin-top:40px;flex-wrap:wrap}
.hero-stat{text-align:center;color:#fff}
.hero-stat-num{font-family:var(--fd);font-size:clamp(28px,4vw,42px);font-weight:600}
.hero-stat-label{font-size:12px;text-transform:uppercase;letter-spacing:1.5px;opacity:.8;font-family:var(--fm)}

/* ── SDG BADGES ──────────────────────────────────────── */
.sdg-grid{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.sdg-badge{width:48px;height:48px;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:18px;cursor:pointer;transition:all .2s;border:2px solid transparent}
.sdg-badge:hover,.sdg-badge.active{transform:scale(1.15);border-color:var(--accent)}

/* ── ARTWORK GRID ────────────────────────────────────── */
.art-card{cursor:pointer}
.art-card .art-img{aspect-ratio:4/5;overflow:hidden;border-radius:var(--rl) var(--rl) 0 0;position:relative}
.art-card .art-img img{width:100%;height:100%;object-fit:cover;transition:transform .4s var(--ease)}
.art-card:hover .art-img img{transform:scale(1.05)}
.art-card .art-info{padding:16px}
.art-card .art-title{font-family:var(--fd);font-size:18px;font-weight:600;margin-bottom:4px;color:var(--txt)}
.art-card .art-artist{font-size:13px;color:var(--txt2);margin-bottom:8px}
.art-card .art-price{font-family:var(--fm);font-size:15px;font-weight:600;color:var(--accent)}
.art-card .art-sdg{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;border-radius:20px;font-size:11px;background:var(--accent-light);color:var(--accent);margin-top:8px}

/* ── ARTWORK DETAIL ──────────────────────────────────── */
.art-detail{display:grid;grid-template-columns:1fr 1fr;gap:48px;padding:40px 0}
.art-detail-gallery{position:sticky;top:calc(var(--nav-h) + 20px);align-self:start}
.art-detail-info{display:flex;flex-direction:column;gap:20px}
.art-detail-main-img{aspect-ratio:4/5;border-radius:var(--rl);overflow:hidden;background:var(--panel);position:relative}
.art-detail-main-img img{width:100%;height:100%;object-fit:cover}
.art-detail-thumbs{display:flex;gap:8px;margin-top:12px;overflow-x:auto;padding-bottom:4px}
.art-detail-thumb{width:64px;height:64px;border-radius:var(--rs);overflow:hidden;cursor:pointer;border:2px solid transparent;transition:all .2s;flex-shrink:0}
.art-detail-thumb.active{border-color:var(--accent)}
.art-detail-thumb img{width:100%;height:100%;object-fit:cover}

/* ── FORMS ───────────────────────────────────────────── */
.input{width:100%;padding:12px 16px;border-radius:var(--r);border:1.5px solid var(--border);background:var(--base);color:var(--txt);font-family:var(--fb);font-size:14px;transition:border-color .2s}
.input:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-light)}
.input-label{display:block;font-size:13px;font-weight:600;color:var(--txt2);margin-bottom:6px}

/* ── TABS ────────────────────────────────────────────── */
.tabs{display:flex;gap:4px;overflow-x:auto;padding-bottom:4px;border-bottom:1px solid var(--border)}
.tab{padding:10px 20px;font-size:14px;font-weight:500;color:var(--txt3);cursor:pointer;border:none;background:none;border-bottom:2px solid transparent;transition:all .2s;white-space:nowrap}
.tab.active{color:var(--accent);border-bottom-color:var(--accent)}

/* ── DASHBOARD ───────────────────────────────────────── */
.dash-layout{display:grid;grid-template-columns:240px 1fr;gap:32px;min-height:calc(100vh - var(--nav-h))}
.dash-sidebar{padding:24px 0;border-right:1px solid var(--border)}
.dash-sidebar-link{display:flex;align-items:center;gap:10px;padding:10px 20px;font-size:14px;color:var(--txt2);cursor:pointer;transition:all .18s;border:none;background:none;width:100%;text-align:left;border-radius:0 var(--r) var(--r) 0}
.dash-sidebar-link:hover,.dash-sidebar-link.active{color:var(--accent);background:var(--accent-light)}
.dash-stat-card{background:var(--card);border:1px solid var(--border);border-radius:var(--rl);padding:24px;display:flex;flex-direction:column;gap:8px}
.dash-stat-num{font-family:var(--fd);font-size:32px;font-weight:600;color:var(--txt)}
.dash-stat-label{font-size:13px;color:var(--txt2)}

/* ── CHECKOUT ────────────────────────────────────────── */
.checkout-layout{display:grid;grid-template-columns:1fr 400px;gap:48px;padding:40px 0}
.checkout-summary{position:sticky;top:calc(var(--nav-h) + 20px);align-self:start;background:var(--panel);border:1px solid var(--border);border-radius:var(--rl);padding:28px}

/* ── TOAST ───────────────────────────────────────────── */
.toast-container{position:fixed;bottom:24px;right:24px;z-index:9999;display:flex;flex-direction:column;gap:8px}
.toast{padding:14px 24px;border-radius:var(--r);background:var(--card);border:1px solid var(--border);box-shadow:var(--shl);animation:slideRight .3s var(--ease);font-size:14px;color:var(--txt);max-width:360px}
.toast-success{border-left:4px solid var(--accent)}
.toast-error{border-left:4px solid var(--terra)}

/* ── FOOTER ──────────────────────────────────────────── */
.footer{background:var(--forest);color:rgba(255,255,255,.85);padding:clamp(48px,6vw,80px) 0 32px}
.footer-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:40px;margin-bottom:48px}
.footer-col h4{font-family:var(--fd);font-size:18px;margin-bottom:16px;color:#fff}
.footer-col a,.footer-col p{font-size:14px;line-height:2;color:rgba(255,255,255,.7);cursor:pointer;transition:color .2s}
.footer-col a:hover{color:var(--amber)}
.footer-bottom{border-top:1px solid rgba(255,255,255,.1);padding-top:24px;display:flex;justify-content:space-between;align-items:center;font-size:13px;color:rgba(255,255,255,.5);flex-wrap:wrap;gap:16px}

/* ── THEME TOGGLE ────────────────────────────────────── */
.theme-toggle{width:36px;height:36px;border-radius:50%;border:1px solid var(--border);background:var(--glass);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;font-size:16px}
.theme-toggle:hover{background:var(--accent-light);border-color:var(--accent)}

/* ── MODAL / LIGHTBOX ────────────────────────────────── */
.modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);backdrop-filter:blur(8px);z-index:200;display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn .2s}
.modal-content{background:var(--base);border-radius:var(--rl);max-width:600px;width:100%;max-height:90vh;overflow-y:auto;padding:32px;position:relative;animation:fadeUp .3s var(--ease)}
.modal-close{position:absolute;top:16px;right:16px;width:32px;height:32px;border-radius:50%;border:none;background:var(--hover);color:var(--txt);cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center}

/* ═══════════════════════════════════════════════════════
   MOBILE RESPONSIVE — ALL BREAKPOINTS
   ═══════════════════════════════════════════════════════ */

/* ── TABLET (≤1024px) ──────────────────────────────── */
@media(max-width:1024px){
  .grid-4{grid-template-columns:repeat(3,1fr)}
  .art-detail{grid-template-columns:1fr;gap:24px}
  .art-detail-gallery{position:static}
  .checkout-layout{grid-template-columns:1fr;gap:24px}
  .checkout-summary{position:static}
  .dash-layout{grid-template-columns:1fr}
  .dash-sidebar{display:flex;overflow-x:auto;border-right:none;border-bottom:1px solid var(--border);padding:12px 0;gap:4px}
  .dash-sidebar-link{white-space:nowrap;border-radius:var(--r);padding:8px 16px}
  .footer-grid{grid-template-columns:repeat(2,1fr)}
}

/* ── SMALL TABLET (≤768px) ─────────────────────────── */
@media(max-width:768px){
  :root{--nav-h:56px}
  .grid-3{grid-template-columns:repeat(2,1fr)}
  .grid-4{grid-template-columns:repeat(2,1fr)}
  .grid-2{grid-template-columns:1fr}
  .nav-links{display:none}
  .hamburger{display:flex}
  .hero{min-height:70vh}
  .hero h1{font-size:clamp(28px,8vw,48px)}
  .hero-stats{gap:20px}
  .section{padding:clamp(36px,6vw,64px) 0}
  .btn{padding:10px 22px;font-size:13px}
  .modal-content{padding:24px;margin:10px}
  .art-detail{gap:20px}
  .footer-grid{grid-template-columns:1fr;gap:28px}
  .footer-bottom{flex-direction:column;text-align:center}
  .tabs{gap:0}
  .tab{padding:10px 14px;font-size:13px}
}

/* ── MOBILE (≤480px) ───────────────────────────────── */
@media(max-width:480px){
  :root{--page-pad:16px;--rl:12px}
  .grid-3,.grid-4{grid-template-columns:1fr}
  .hero{min-height:60vh}
  .hero-stats{flex-direction:column;gap:12px}
  .hero-stat{display:flex;align-items:center;gap:12px;text-align:left}
  .sdg-badge{width:40px;height:40px;font-size:15px}
  .art-card .art-info{padding:12px}
  .art-detail-thumbs{gap:6px}
  .art-detail-thumb{width:52px;height:52px}
  .dash-stat-card{padding:16px}
  .dash-stat-num{font-size:24px}
  .checkout-summary{padding:20px}
  .toast{max-width:calc(100vw - 32px)}
  .toast-container{left:16px;right:16px;bottom:16px}
  .modal-content{padding:20px;border-radius:var(--r)}
  .display{font-size:clamp(24px,6vw,36px)!important}
}

/* ── TINY MOBILE (≤360px) ──────────────────────────── */
@media(max-width:360px){
  :root{--page-pad:12px}
  .nav-brand-text{font-size:16px}
  .btn{padding:10px 16px;font-size:12px}
  .hero h1{font-size:28px}
}
`;

// ── SDG DATA ─────────────────────────────────────────────────
const SDG_GOALS = [
  {id:1,em:"🚫",name:"No Poverty",color:"#E5243B"},
  {id:2,em:"🌾",name:"Zero Hunger",color:"#DDA63A"},
  {id:3,em:"💊",name:"Good Health",color:"#4C9F38"},
  {id:4,em:"📚",name:"Quality Education",color:"#C5192D"},
  {id:5,em:"⚧️",name:"Gender Equality",color:"#FF3A21"},
  {id:6,em:"💧",name:"Clean Water",color:"#26BDE2"},
  {id:7,em:"⚡",name:"Clean Energy",color:"#FCC30B"},
  {id:8,em:"💼",name:"Decent Work",color:"#A21942"},
  {id:9,em:"🏗️",name:"Industry & Innovation",color:"#FD6925"},
  {id:10,em:"⚖️",name:"Reduced Inequalities",color:"#DD1367"},
  {id:11,em:"🏙️",name:"Sustainable Cities",color:"#FD9D24"},
  {id:12,em:"♻️",name:"Responsible Consumption",color:"#BF8B2E"},
  {id:13,em:"🌍",name:"Climate Action",color:"#3F7E44"},
  {id:14,em:"🐟",name:"Life Below Water",color:"#0A97D9"},
  {id:15,em:"🌳",name:"Life on Land",color:"#56C02B"},
  {id:16,em:"🕊️",name:"Peace & Justice",color:"#00689D"},
  {id:17,em:"🤝",name:"Partnerships",color:"#19486A"},
];

// ── ARTISTS ──────────────────────────────────────────────────
const ARTISTS = [
  {id:"ar1",name:"Amara Okafor",bio:"Nigerian mixed-media artist exploring identity through texture and colour. Featured at Lagos Biennale 2024.",location:"Lagos, Nigeria",avatar:"https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop",cover:"https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&h=400&fit=crop",sdgs:[1,4,5],sales:42,rating:4.9,joined:"2023"},
  {id:"ar2",name:"Kwame Mensah",bio:"Ghanaian sculptor and installation artist working with reclaimed materials. Advocate for sustainable art practices.",location:"Accra, Ghana",avatar:"https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",cover:"https://images.unsplash.com/photo-1561839561-b13bcfe95249?w=800&h=400&fit=crop",sdgs:[12,13,15],sales:28,rating:4.8,joined:"2023"},
  {id:"ar3",name:"Fatima El-Amin",bio:"Sudanese calligraphy and digital artist merging tradition with technology.",location:"Khartoum, Sudan",avatar:"https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",cover:"https://images.unsplash.com/photo-1579762715118-a6f1d789a8ef?w=800&h=400&fit=crop",sdgs:[4,5,16],sales:35,rating:4.7,joined:"2022"},
  {id:"ar4",name:"Tendai Moyo",bio:"Zimbabwean painter capturing the vibrancy of Southern African landscapes and community life.",location:"Harare, Zimbabwe",avatar:"https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",cover:"https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800&h=400&fit=crop",sdgs:[11,13,15],sales:19,rating:4.9,joined:"2024"},
  {id:"ar5",name:"Nia Asante",bio:"Kenyan textile and fashion artist creating wearable art that celebrates East African heritage.",location:"Nairobi, Kenya",avatar:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop",cover:"https://images.unsplash.com/photo-1590735213920-68192a487bc2?w=800&h=400&fit=crop",sdgs:[5,8,12],sales:56,rating:4.8,joined:"2022"},
  {id:"ar6",name:"Oluwaseun Adeyemi",bio:"Photographer documenting resilience and hope in West African communities.",location:"Port Harcourt, Nigeria",avatar:"https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop",cover:"https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&h=400&fit=crop",sdgs:[1,3,6],sales:31,rating:4.6,joined:"2023"},
];

// ── CHARITIES ────────────────────────────────────────────────
const CHARITIES = [
  {id:"ch1",name:"Clean Water Initiative Africa",desc:"Providing clean drinking water to rural communities across Sub-Saharan Africa through sustainable borehole projects.",sdgs:[6,3],raised:124500,goal:200000,img:"https://images.unsplash.com/photo-1594398901394-4e34939a4fd0?w=600&h=400&fit=crop",projects:12},
  {id:"ch2",name:"Education For All Foundation",desc:"Building schools and training teachers in underserved communities.",sdgs:[4,1],raised:89200,goal:150000,img:"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600&h=400&fit=crop",projects:8},
  {id:"ch3",name:"Green Earth Collective",desc:"Reforestation and environmental conservation initiatives across the African continent.",sdgs:[13,15],raised:67800,goal:120000,img:"https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=600&h=400&fit=crop",projects:15},
  {id:"ch4",name:"Women Empowerment Network",desc:"Supporting women entrepreneurs with microfinance, mentorship, and skills training.",sdgs:[5,8,1],raised:156000,goal:200000,img:"https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&h=400&fit=crop",projects:22},
];

// ── ARTWORKS ─────────────────────────────────────────────────
const ARTWORKS = [
  {id:"a1",title:"Roots of Tomorrow",artist:"ar1",price:850,medium:"Mixed Media on Canvas",size:"120 × 90 cm",year:2024,sdg:4,desc:"An exploration of educational access through layered textures representing generational knowledge transfer.",img:"https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=600&h=750&fit=crop",charity:"ch2",charityPct:15,em:"📚",edition:"1/1 Original",cert:true},
  {id:"a2",title:"Water Carries Memory",artist:"ar3",price:1200,medium:"Digital Calligraphy Print",size:"80 × 60 cm",year:2024,sdg:6,desc:"Arabic calligraphy flowing like water, representing the sacred connection between literacy and clean water access.",img:"https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=750&fit=crop",charity:"ch1",charityPct:20,em:"💧",edition:"Limited Edition 3/25",cert:true},
  {id:"a3",title:"Mothers of the Market",artist:"ar5",price:650,medium:"Textile Art",size:"100 × 80 cm",year:2023,sdg:5,desc:"Celebrating the women who form the backbone of East African markets and local economies.",img:"https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=750&fit=crop",charity:"ch4",charityPct:15,em:"⚧️",edition:"1/1 Original",cert:true},
  {id:"a4",title:"The Last Forest",artist:"ar2",price:2400,medium:"Reclaimed Wood Sculpture",size:"45 × 30 × 60 cm",year:2024,sdg:15,desc:"A haunting sculpture built from wood salvaged from demolished structures, symbolising deforestation and hope for renewal.",img:"https://images.unsplash.com/photo-1549490349-8643362247b5?w=600&h=750&fit=crop",charity:"ch3",charityPct:25,em:"🌳",edition:"1/1 Original",cert:true},
  {id:"a5",title:"Dawn Over Harare",artist:"ar4",price:480,medium:"Oil on Canvas",size:"90 × 70 cm",year:2024,sdg:11,desc:"A vibrant sunrise over Harare's skyline, capturing the optimism of urban African communities.",img:"https://images.unsplash.com/photo-1482160549825-59d1b23cb208?w=600&h=750&fit=crop",charity:"ch3",charityPct:10,em:"🏙️",edition:"1/1 Original",cert:true},
  {id:"a6",title:"Hands That Build",artist:"ar6",price:320,medium:"Photography Print",size:"60 × 40 cm",year:2023,sdg:1,desc:"Photographic series documenting the hands of craftspeople, farmers, and builders across Nigeria.",img:"https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=600&h=750&fit=crop",charity:"ch2",charityPct:20,em:"🚫",edition:"Limited Edition 5/50",cert:true},
  {id:"a7",title:"Ocean Whispers",artist:"ar3",price:980,medium:"Mixed Media",size:"100 × 75 cm",year:2024,sdg:14,desc:"Layers of blue ink and recycled plastic fragments depicting the fragility of marine ecosystems.",img:"https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=600&h=750&fit=crop",charity:"ch3",charityPct:20,em:"🐟",edition:"1/1 Original",cert:true},
  {id:"a8",title:"Solar Sisters",artist:"ar1",price:720,medium:"Acrylic on Canvas",size:"110 × 85 cm",year:2024,sdg:7,desc:"Bold portraits of women leading solar energy initiatives in rural Nigerian communities.",img:"https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=750&fit=crop",charity:"ch4",charityPct:15,em:"⚡",edition:"1/1 Original",cert:true},
];

// ── CONTEXT ──────────────────────────────────────────────────
const Ctx = createContext();
const useApp = () => useContext(Ctx);

// ── COMPONENTS ───────────────────────────────────────────────

function ThemeToggle() {
  const { dark, setDark } = useApp();
  return (
    <button className="theme-toggle" onClick={() => setDark(!dark)} title={dark ? "Light mode" : "Dark mode"}>
      {dark ? "☀️" : "🌙"}
    </button>
  );
}

function Toast({ toasts }) {
  return (
    <div className="toast-container">
      {toasts.map((t, i) => (
        <div key={i} className={`toast toast-${t.type || "success"}`} style={{ animation: "slideRight .3s var(--ease)" }}>
          {t.msg}
        </div>
      ))}
    </div>
  );
}

function Nav() {
  const { nav, page, cart, dark } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { id: "home", label: "Home" },
    { id: "shop", label: "Shop" },
    { id: "artists", label: "Artists" },
    { id: "charities", label: "Charities" },
    { id: "sdgs", label: "SDGs" },
    { id: "guide", label: "Guide" },
    { id: "dashboard", label: "Dashboard" },
  ];

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-brand" onClick={() => { nav("home"); setMenuOpen(false); }}>
          <span style={{ fontSize: 24 }}>🎨</span>
          <span className="nav-brand-text">Change Art Gallery</span>
        </div>

        <div className="nav-links">
          {links.map(l => (
            <button key={l.id} className={`nav-link${page === l.id ? " active" : ""}`} onClick={() => nav(l.id)}>
              {l.label}
            </button>
          ))}
          <ThemeToggle />
          <button className={`nav-link cart-badge`} data-count={cart.length} onClick={() => nav("cart")} style={{ position: "relative" }}>
            🛒
          </button>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <ThemeToggle />
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></>}
            </svg>
          </button>
        </div>
      </div>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {links.map(l => (
          <button key={l.id} className={`nav-link${page === l.id ? " active" : ""}`} onClick={() => { nav(l.id); setMenuOpen(false); }}>
            {l.label}
          </button>
        ))}
        <button className="nav-link" onClick={() => { nav("cart"); setMenuOpen(false); }}>
          🛒 Cart ({cart.length})
        </button>
      </div>
    </nav>
  );
}

// ── HERO ─────────────────────────────────────────────────────
function Hero() {
  const { nav } = useApp();
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-content" style={{ animation: "fadeUp .8s var(--ease)" }}>
        <div className="lbl" style={{ color: "rgba(255,255,255,.8)", marginBottom: 16 }}>Art · Impact · Change</div>
        <h1>Where Art Meets Purpose</h1>
        <p>Buy art that changes the world. Every purchase directly funds UN Sustainable Development Goals through verified charity partners.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn btn-secondary" onClick={() => nav("shop")}>Explore Gallery</button>
          <button className="btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff", backdropFilter: "blur(8px)" }} onClick={() => nav("artists")}>Meet Artists</button>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><div className="hero-stat-num">£247K+</div><div className="hero-stat-label">Raised</div></div>
          <div className="hero-stat"><div className="hero-stat-num">6</div><div className="hero-stat-label">Artists</div></div>
          <div className="hero-stat"><div className="hero-stat-num">57</div><div className="hero-stat-label">Projects</div></div>
          <div className="hero-stat"><div className="hero-stat-num">17</div><div className="hero-stat-label">SDGs</div></div>
        </div>
      </div>
    </section>
  );
}

// ── ARTWORK CARD ─────────────────────────────────────────────
function ArtCard({ art }) {
  const { nav, setSelArt } = useApp();
  const artist = ARTISTS.find(a => a.id === art.artist);
  const sdg = SDG_GOALS.find(s => s.id === art.sdg);
  return (
    <div className="card art-card" onClick={() => { setSelArt(art); nav("artwork"); }}>
      <div className="art-img">
        <img src={art.img} alt={art.title} loading="lazy" />
      </div>
      <div className="art-info">
        <div className="art-title">{art.title}</div>
        <div className="art-artist">{artist?.name}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div className="art-price">£{art.price.toLocaleString()}</div>
          {sdg && <div className="art-sdg">{sdg.em} {sdg.name}</div>}
        </div>
      </div>
    </div>
  );
}

// ── HOME PAGE ────────────────────────────────────────────────
function HomePage() {
  const { nav } = useApp();
  const featured = ARTWORKS.slice(0, 4);
  const topArtists = ARTISTS.slice(0, 3);

  return (
    <div>
      <Hero />

      {/* SDG Section */}
      <section className="section" style={{ textAlign: "center" }}>
        <div className="page-wrap">
          <div className="lbl" style={{ marginBottom: 12 }}>Impact Tracker</div>
          <h2 className="display" style={{ fontSize: "clamp(28px,4vw,46px)", marginBottom: 32 }}>17 Goals. Real Progress.</h2>
          <div className="sdg-grid" style={{ marginBottom: 40 }}>
            {SDG_GOALS.map(s => (
              <div key={s.id} className="sdg-badge" style={{ background: s.color + "22" }} title={s.name} onClick={() => nav("sdgs")}>
                {s.em}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artworks */}
      <section className="section" style={{ background: "var(--panel)" }}>
        <div className="page-wrap">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32, flexWrap: "wrap", gap: 16 }}>
            <div>
              <div className="lbl" style={{ marginBottom: 8 }}>Curated Collection</div>
              <h2 className="display" style={{ fontSize: "clamp(24px,3.5vw,38px)" }}>Featured Artworks</h2>
            </div>
            <button className="btn btn-outline" onClick={() => nav("shop")}>View All →</button>
          </div>
          <div className="grid-4">
            {featured.map(a => <ArtCard key={a.id} art={a} />)}
          </div>
        </div>
      </section>

      {/* Featured Artists */}
      <section className="section">
        <div className="page-wrap">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="lbl" style={{ marginBottom: 8 }}>Our Creators</div>
            <h2 className="display" style={{ fontSize: "clamp(24px,3.5vw,38px)" }}>Meet the Artists</h2>
          </div>
          <div className="grid-3">
            {topArtists.map(ar => (
              <div key={ar.id} className="card" style={{ cursor: "pointer", textAlign: "center" }} onClick={() => { nav("artist-profile"); }}>
                <div style={{ height: 120, background: `url(${ar.cover}) center/cover`, borderRadius: "var(--rl) var(--rl) 0 0" }} />
                <div style={{ padding: 24, marginTop: -40 }}>
                  <img src={ar.avatar} alt={ar.name} style={{ width: 72, height: 72, borderRadius: "50%", border: "3px solid var(--base)", objectFit: "cover" }} />
                  <h3 style={{ fontFamily: "var(--fd)", fontSize: 20, marginTop: 8, color: "var(--txt)" }}>{ar.name}</h3>
                  <p style={{ fontSize: 13, color: "var(--txt2)", marginTop: 4 }}>{ar.location}</p>
                  <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 12 }}>
                    {ar.sdgs.slice(0, 3).map(s => {
                      const sdg = SDG_GOALS.find(g => g.id === s);
                      return <span key={s} style={{ fontSize: 16 }} title={sdg?.name}>{sdg?.em}</span>;
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Charity Impact */}
      <section className="section" style={{ background: "var(--panel)" }}>
        <div className="page-wrap">
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <div className="lbl" style={{ marginBottom: 8 }}>Making A Difference</div>
            <h2 className="display" style={{ fontSize: "clamp(24px,3.5vw,38px)" }}>Charity Partners</h2>
          </div>
          <div className="grid-2" style={{ maxWidth: 900, margin: "0 auto" }}>
            {CHARITIES.slice(0, 2).map(ch => (
              <div key={ch.id} className="card" style={{ cursor: "pointer" }} onClick={() => nav("charities")}>
                <div style={{ height: 200, background: `url(${ch.img}) center/cover` }} />
                <div style={{ padding: 20 }}>
                  <h3 style={{ fontFamily: "var(--fd)", fontSize: 18, marginBottom: 8, color: "var(--txt)" }}>{ch.name}</h3>
                  <p style={{ fontSize: 13, color: "var(--txt2)", marginBottom: 12 }}>{ch.desc}</p>
                  <div style={{ background: "var(--bg)", borderRadius: 20, height: 8, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${(ch.raised / ch.goal) * 100}%`, background: "var(--accent)", borderRadius: 20 }} />
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, fontSize: 13, color: "var(--txt2)" }}>
                    <span>£{(ch.raised / 1000).toFixed(0)}K raised</span>
                    <span>£{(ch.goal / 1000).toFixed(0)}K goal</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: "linear-gradient(135deg, var(--forest), var(--green))", padding: "clamp(48px,8vw,80px) 0", textAlign: "center" }}>
        <div className="page-wrap">
          <h2 className="display" style={{ fontSize: "clamp(28px,4vw,42px)", color: "#fff", marginBottom: 16 }}>Ready to Make a Difference?</h2>
          <p style={{ color: "rgba(255,255,255,.8)", fontSize: "clamp(15px,2vw,18px)", marginBottom: 28, maxWidth: 500, margin: "0 auto 28px" }}>
            Every artwork purchased contributes directly to verified charity projects worldwide.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button className="btn btn-secondary" onClick={() => nav("shop")}>Start Shopping</button>
            <button className="btn" style={{ background: "rgba(255,255,255,.15)", color: "#fff" }} onClick={() => nav("artists")}>Become an Artist</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ── SHOP PAGE ────────────────────────────────────────────────
function ShopPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const filtered = ARTWORKS.filter(a => {
    if (filter !== "all" && a.sdg !== parseInt(filter)) return false;
    if (search && !a.title.toLowerCase().includes(search.toLowerCase()) && !ARTISTS.find(ar => ar.id === a.artist)?.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="page-wrap section">
      <div style={{ marginBottom: 32 }}>
        <div className="lbl" style={{ marginBottom: 8 }}>Browse Collection</div>
        <h1 className="display" style={{ fontSize: "clamp(28px,4vw,42px)" }}>Art Shop</h1>
      </div>

      {/* Filters */}
      <div style={{ display: "flex", gap: 12, marginBottom: 28, flexWrap: "wrap", alignItems: "center" }}>
        <input className="input" placeholder="Search artworks or artists..." value={search} onChange={e => setSearch(e.target.value)} style={{ maxWidth: 320, flex: "1 1 200px" }} />
        <select className="input" value={filter} onChange={e => setFilter(e.target.value)} style={{ maxWidth: 220, flex: "0 1 200px" }}>
          <option value="all">All SDGs</option>
          {SDG_GOALS.map(s => <option key={s.id} value={s.id}>{s.em} {s.name}</option>)}
        </select>
      </div>

      <div className="grid-4">
        {filtered.map(a => <ArtCard key={a.id} art={a} />)}
      </div>
      {filtered.length === 0 && (
        <div style={{ textAlign: "center", padding: 60, color: "var(--txt3)" }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <p>No artworks match your filters. Try adjusting your search.</p>
        </div>
      )}
    </div>
  );
}

// ── ARTWORK DETAIL PAGE ──────────────────────────────────────
function ArtworkPage() {
  const { selArt, addToCart, toast, nav } = useApp();
  const art = selArt || ARTWORKS[0];
  const artist = ARTISTS.find(a => a.id === art.artist);
  const charity = CHARITIES.find(c => c.id === art.charity);
  const sdg = SDG_GOALS.find(s => s.id === art.sdg);
  const charityAmount = (art.price * art.charityPct / 100).toFixed(0);
  const related = ARTWORKS.filter(a => a.id !== art.id && a.sdg === art.sdg).slice(0, 3);

  return (
    <div className="page-wrap" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <button className="btn btn-ghost" onClick={() => nav("shop")} style={{ marginBottom: 20 }}>← Back to Shop</button>

      <div className="art-detail">
        {/* Gallery */}
        <div className="art-detail-gallery">
          <div className="art-detail-main-img">
            <img src={art.img} alt={art.title} />
          </div>
        </div>

        {/* Info */}
        <div className="art-detail-info">
          <div>
            <div className="lbl" style={{ marginBottom: 8 }}>{art.edition}</div>
            <h1 className="display" style={{ fontSize: "clamp(24px,3.5vw,36px)", marginBottom: 8 }}>{art.title}</h1>
            <p style={{ color: "var(--txt2)", fontSize: 15, cursor: "pointer" }} onClick={() => nav("artist-profile")}>by {artist?.name}</p>
          </div>

          <div style={{ fontSize: "clamp(24px,3vw,32px)", fontFamily: "var(--fm)", fontWeight: 600, color: "var(--accent)" }}>
            £{art.price.toLocaleString()}
          </div>

          <p style={{ color: "var(--txt2)", lineHeight: 1.7 }}>{art.desc}</p>

          {/* Details Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[["Medium", art.medium], ["Size", art.size], ["Year", art.year], ["Certificate", art.cert ? "Included ✓" : "No"]].map(([label, val]) => (
              <div key={label} style={{ padding: 12, background: "var(--panel)", borderRadius: "var(--r)", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 11, color: "var(--txt3)", textTransform: "uppercase", letterSpacing: 1, marginBottom: 4 }}>{label}</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "var(--txt)" }}>{val}</div>
              </div>
            ))}
          </div>

          {/* SDG & Charity */}
          {sdg && (
            <div style={{ padding: 16, background: sdg.color + "12", borderRadius: "var(--rl)", border: `1px solid ${sdg.color}33` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 28 }}>{sdg.em}</span>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--txt)" }}>SDG {sdg.id}: {sdg.name}</div>
                  <div style={{ fontSize: 13, color: "var(--txt2)" }}>£{charityAmount} ({art.charityPct}%) goes to {charity?.name}</div>
                </div>
              </div>
              {charity && (
                <div style={{ background: "var(--base)", borderRadius: 20, height: 6, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(charity.raised / charity.goal) * 100}%`, background: sdg.color, borderRadius: 20 }} />
                </div>
              )}
            </div>
          )}

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => { addToCart(art); toast("Added to cart!"); }}>Add to Cart</button>
            <button className="btn btn-secondary" onClick={() => { addToCart(art); nav("cart"); }}>Buy Now</button>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div style={{ marginTop: 60 }}>
          <h3 className="display" style={{ fontSize: 24, marginBottom: 24 }}>Related Artworks</h3>
          <div className="grid-3">
            {related.map(a => <ArtCard key={a.id} art={a} />)}
          </div>
        </div>
      )}
    </div>
  );
}

// ── ARTISTS PAGE ─────────────────────────────────────────────
function ArtistsPage() {
  const { nav } = useApp();
  return (
    <div className="page-wrap section">
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div className="lbl" style={{ marginBottom: 8 }}>Our Creators</div>
        <h1 className="display" style={{ fontSize: "clamp(28px,4vw,42px)" }}>Meet the Artists</h1>
        <p style={{ color: "var(--txt2)", marginTop: 12, maxWidth: 560, margin: "12px auto 0" }}>Talented creators from across Africa using their art to drive social change and support the UN Sustainable Development Goals.</p>
      </div>
      <div className="grid-3">
        {ARTISTS.map(ar => (
          <div key={ar.id} className="card" style={{ cursor: "pointer" }} onClick={() => nav("artist-profile")}>
            <div style={{ height: 160, background: `url(${ar.cover}) center/cover` }} />
            <div style={{ padding: 24, textAlign: "center", marginTop: -36 }}>
              <img src={ar.avatar} alt={ar.name} style={{ width: 72, height: 72, borderRadius: "50%", border: "3px solid var(--base)", objectFit: "cover" }} />
              <h3 style={{ fontFamily: "var(--fd)", fontSize: 22, marginTop: 8, color: "var(--txt)" }}>{ar.name}</h3>
              <p style={{ fontSize: 13, color: "var(--txt3)", marginTop: 2 }}>{ar.location}</p>
              <p style={{ fontSize: 13, color: "var(--txt2)", marginTop: 8, lineHeight: 1.6 }}>{ar.bio}</p>
              <div style={{ display: "flex", justifyContent: "center", gap: 16, marginTop: 16, fontSize: 13, color: "var(--txt3)" }}>
                <span>⭐ {ar.rating}</span>
                <span>{ar.sales} sales</span>
                <span>Since {ar.joined}</span>
              </div>
              <div style={{ display: "flex", gap: 4, justifyContent: "center", marginTop: 12 }}>
                {ar.sdgs.map(s => { const sdg = SDG_GOALS.find(g => g.id === s); return <span key={s} style={{ fontSize: 16 }} title={sdg?.name}>{sdg?.em}</span>; })}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CHARITIES PAGE ───────────────────────────────────────────
function CharitiesPage() {
  return (
    <div className="page-wrap section">
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div className="lbl" style={{ marginBottom: 8 }}>Our Partners</div>
        <h1 className="display" style={{ fontSize: "clamp(28px,4vw,42px)" }}>Charity Partners</h1>
        <p style={{ color: "var(--txt2)", marginTop: 12, maxWidth: 560, margin: "12px auto 0" }}>Every artwork purchase directly funds these verified organisations working on the ground.</p>
      </div>
      <div className="grid-2" style={{ maxWidth: 1000, margin: "0 auto" }}>
        {CHARITIES.map(ch => {
          const pct = ((ch.raised / ch.goal) * 100).toFixed(0);
          return (
            <div key={ch.id} className="card">
              <div style={{ height: 200, background: `url(${ch.img}) center/cover` }} />
              <div style={{ padding: 24 }}>
                <h3 style={{ fontFamily: "var(--fd)", fontSize: 22, marginBottom: 8, color: "var(--txt)" }}>{ch.name}</h3>
                <p style={{ fontSize: 14, color: "var(--txt2)", lineHeight: 1.6, marginBottom: 16 }}>{ch.desc}</p>
                <div style={{ display: "flex", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
                  {ch.sdgs.map(s => { const sdg = SDG_GOALS.find(g => g.id === s); return <span key={s} className="art-sdg" title={sdg?.name}>{sdg?.em} {sdg?.name}</span>; })}
                </div>
                <div style={{ background: "var(--bg)", borderRadius: 20, height: 10, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${pct}%`, background: "var(--accent)", borderRadius: 20, transition: "width 1s var(--ease)" }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 14 }}>
                  <span style={{ fontWeight: 600, color: "var(--accent)" }}>£{(ch.raised / 1000).toFixed(0)}K raised</span>
                  <span style={{ color: "var(--txt3)" }}>Goal: £{(ch.goal / 1000).toFixed(0)}K</span>
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: "var(--txt3)" }}>{ch.projects} active projects</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── SDGs PAGE ────────────────────────────────────────────────
function SDGsPage() {
  const [sel, setSel] = useState(null);
  const selGoal = SDG_GOALS.find(s => s.id === sel);
  const relatedArt = sel ? ARTWORKS.filter(a => a.sdg === sel) : [];

  return (
    <div className="page-wrap section">
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div className="lbl" style={{ marginBottom: 8 }}>UN Goals</div>
        <h1 className="display" style={{ fontSize: "clamp(28px,4vw,42px)" }}>Sustainable Development Goals</h1>
        <p style={{ color: "var(--txt2)", marginTop: 12, maxWidth: 560, margin: "12px auto 0" }}>
          Explore how our artworks contribute to the UN's 17 Sustainable Development Goals.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12, marginBottom: 40 }}>
        {SDG_GOALS.map(s => (
          <div key={s.id} onClick={() => setSel(sel === s.id ? null : s.id)}
            style={{ padding: 16, borderRadius: "var(--rl)", background: sel === s.id ? s.color + "22" : "var(--card)", border: `2px solid ${sel === s.id ? s.color : "var(--border)"}`, cursor: "pointer", textAlign: "center", transition: "all .2s" }}>
            <div style={{ fontSize: 28, marginBottom: 6 }}>{s.em}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--txt)" }}>{s.name}</div>
            <div style={{ fontSize: 11, color: "var(--txt3)", marginTop: 4 }}>Goal {s.id}</div>
          </div>
        ))}
      </div>

      {selGoal && (
        <div style={{ animation: "fadeUp .3s var(--ease)" }}>
          <h2 className="display" style={{ fontSize: 28, marginBottom: 24 }}>
            <span style={{ color: selGoal.color }}>{selGoal.em}</span> {selGoal.name}
          </h2>
          {relatedArt.length > 0 ? (
            <div className="grid-3">
              {relatedArt.map(a => <ArtCard key={a.id} art={a} />)}
            </div>
          ) : (
            <p style={{ color: "var(--txt3)", textAlign: "center", padding: 40 }}>No artworks currently linked to this goal.</p>
          )}
        </div>
      )}
    </div>
  );
}

// ── GUIDE PAGE ───────────────────────────────────────────────
function GuidePage() {
  const [tab, setTab] = useState("buyers");
  const tabs = [
    { id: "buyers", label: "For Buyers" },
    { id: "artists", label: "For Artists" },
    { id: "charities", label: "For Charities" },
    { id: "how", label: "How It Works" },
  ];

  const content = {
    buyers: [
      { q: "How do I buy artwork?", a: "Browse the shop, click any artwork to see details, add to cart, and checkout with Stripe. It's that simple." },
      { q: "How does charity funding work?", a: "Each artwork has a percentage that goes directly to a verified charity partner. This is handled automatically through Stripe Connect — the charity receives funds directly." },
      { q: "Do I get a Certificate of Authenticity?", a: "Yes! Every original artwork comes with a digital Certificate of Authenticity generated at purchase, verifiable on our platform." },
      { q: "Can I return artwork?", a: "We offer a 14-day return policy for physical artworks in original condition. Digital products are non-refundable." },
    ],
    artists: [
      { q: "How do I sell on Change Art Gallery?", a: "Apply through our artist portal. We review applications within 7 days. Once approved, you can list artworks and set your charity partner and contribution percentage." },
      { q: "What's the commission structure?", a: "We take a 10% platform fee. The charity percentage you set goes directly to your chosen partner. You receive the remainder." },
      { q: "How are payments handled?", a: "Through Stripe Connect. Set up your account during onboarding and receive automatic payouts within 7 business days of sale." },
    ],
    charities: [
      { q: "How can our charity partner with CAG?", a: "Apply through our charity portal. We verify all organisations and require proof of active SDG-aligned projects." },
      { q: "How do we receive funds?", a: "Through Stripe Connect. Funds from artwork sales are split automatically — your share arrives directly in your connected bank account." },
      { q: "Can we feature specific campaigns?", a: "Yes! Verified charities can create campaign pages and be linked to specific artworks and artists." },
    ],
    how: [
      { q: "1. Artist lists artwork", a: "Artists upload their work, set prices, choose a charity partner, and define the contribution percentage (10-50%)." },
      { q: "2. Buyer purchases", a: "Buyers browse, discover, and purchase artwork through our secure Stripe-powered checkout." },
      { q: "3. Funds split automatically", a: "Stripe Connect handles the split: artist receives their share, charity receives their percentage, platform takes 10%." },
      { q: "4. Impact tracked", a: "All contributions are tracked against the UN SDGs. Buyers, artists, and charities all get impact dashboards." },
    ],
  };

  return (
    <div className="page-wrap section">
      <div style={{ textAlign: "center", marginBottom: 40 }}>
        <div className="lbl" style={{ marginBottom: 8 }}>Resources</div>
        <h1 className="display" style={{ fontSize: "clamp(28px,4vw,42px)" }}>Guide & FAQ</h1>
      </div>

      <div className="tabs" style={{ marginBottom: 32 }}>
        {tabs.map(t => (
          <button key={t.id} className={`tab${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>
        ))}
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {(content[tab] || []).map((item, i) => (
          <div key={i} style={{ padding: 20, borderBottom: "1px solid var(--border)", animation: `fadeUp .3s var(--ease) ${i * 0.05}s both` }}>
            <h3 style={{ fontFamily: "var(--fd)", fontSize: 18, marginBottom: 8, color: "var(--txt)" }}>{item.q}</h3>
            <p style={{ fontSize: 14, color: "var(--txt2)", lineHeight: 1.7 }}>{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── CART PAGE ─────────────────────────────────────────────────
function CartPage() {
  const { cart, removeFromCart, nav, toast } = useApp();
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const charityTotal = cart.reduce((sum, item) => sum + (item.price * item.charityPct / 100), 0);

  if (cart.length === 0) {
    return (
      <div className="page-wrap section" style={{ textAlign: "center", padding: "80px 0" }}>
        <div style={{ fontSize: 64, marginBottom: 16 }}>🛒</div>
        <h2 className="display" style={{ fontSize: 28, marginBottom: 12 }}>Your cart is empty</h2>
        <p style={{ color: "var(--txt2)", marginBottom: 24 }}>Discover artworks that make a difference.</p>
        <button className="btn btn-primary" onClick={() => nav("shop")}>Browse Shop</button>
      </div>
    );
  }

  return (
    <div className="page-wrap" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <h1 className="display" style={{ fontSize: "clamp(24px,3.5vw,36px)", marginBottom: 32 }}>Shopping Cart</h1>

      <div className="checkout-layout">
        <div>
          {cart.map((item, i) => {
            const artist = ARTISTS.find(a => a.id === item.artist);
            return (
              <div key={i} style={{ display: "flex", gap: 16, padding: 20, borderBottom: "1px solid var(--border)", alignItems: "center", flexWrap: "wrap" }}>
                <img src={item.img} alt={item.title} style={{ width: 80, height: 100, objectFit: "cover", borderRadius: "var(--rs)", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 150 }}>
                  <div style={{ fontFamily: "var(--fd)", fontSize: 18, color: "var(--txt)" }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: "var(--txt2)" }}>{artist?.name}</div>
                  <div style={{ fontSize: 12, color: "var(--accent)", marginTop: 4 }}>{item.charityPct}% to charity</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontFamily: "var(--fm)", fontWeight: 600, color: "var(--txt)" }}>£{item.price.toLocaleString()}</div>
                  <button className="btn btn-ghost" style={{ fontSize: 12, color: "var(--terra)", marginTop: 4 }} onClick={() => { removeFromCart(i); toast("Removed from cart"); }}>Remove</button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="checkout-summary">
          <h3 style={{ fontFamily: "var(--fd)", fontSize: 20, marginBottom: 20, color: "var(--txt)" }}>Order Summary</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 20 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--txt2)" }}>
              <span>Subtotal ({cart.length} items)</span><span>£{total.toLocaleString()}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--accent)" }}>
              <span>Charity Contribution</span><span>£{charityTotal.toFixed(0)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 14, color: "var(--txt2)" }}>
              <span>Shipping</span><span>Free</span>
            </div>
            <div style={{ borderTop: "1px solid var(--border)", paddingTop: 12, display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 600, color: "var(--txt)" }}>
              <span>Total</span><span>£{total.toLocaleString()}</span>
            </div>
          </div>
          <button className="btn btn-primary" style={{ width: "100%" }} onClick={() => { nav("checkout"); }}>
            Proceed to Checkout
          </button>
          <p style={{ fontSize: 12, color: "var(--txt3)", textAlign: "center", marginTop: 12 }}>Secure payment via Stripe</p>
        </div>
      </div>
    </div>
  );
}

// ── CHECKOUT PAGE ────────────────────────────────────────────
function CheckoutPage() {
  const { cart, toast, nav } = useApp();
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const [processing, setProcessing] = useState(false);

  const handleCheckout = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      toast("Payment successful! Certificate of Authenticity has been generated.");
      nav("dashboard");
    }, 2000);
  };

  return (
    <div className="page-wrap" style={{ paddingTop: 32, paddingBottom: 60 }}>
      <h1 className="display" style={{ fontSize: "clamp(24px,3.5vw,36px)", marginBottom: 32 }}>Checkout</h1>

      <div className="checkout-layout">
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Shipping */}
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--rl)", padding: 24 }}>
            <h3 style={{ fontFamily: "var(--fd)", fontSize: 20, marginBottom: 16, color: "var(--txt)" }}>Shipping Details</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div><label className="input-label">First Name</label><input className="input" placeholder="John" /></div>
              <div><label className="input-label">Last Name</label><input className="input" placeholder="Doe" /></div>
              <div style={{ gridColumn: "1/-1" }}><label className="input-label">Email</label><input className="input" placeholder="john@example.com" type="email" /></div>
              <div style={{ gridColumn: "1/-1" }}><label className="input-label">Address</label><input className="input" placeholder="123 Art Street" /></div>
              <div><label className="input-label">City</label><input className="input" placeholder="Manchester" /></div>
              <div><label className="input-label">Postcode</label><input className="input" placeholder="M1 1AA" /></div>
            </div>
          </div>

          {/* Payment */}
          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "var(--rl)", padding: 24 }}>
            <h3 style={{ fontFamily: "var(--fd)", fontSize: 20, marginBottom: 16, color: "var(--txt)" }}>Payment</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div><label className="input-label">Card Number</label><input className="input" placeholder="4242 4242 4242 4242" /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div><label className="input-label">Expiry</label><input className="input" placeholder="MM/YY" /></div>
                <div><label className="input-label">CVC</label><input className="input" placeholder="123" /></div>
              </div>
            </div>
            <p style={{ fontSize: 12, color: "var(--txt3)", marginTop: 12, display: "flex", alignItems: "center", gap: 6 }}>🔒 Secured by Stripe</p>
          </div>
        </div>

        <div className="checkout-summary">
          <h3 style={{ fontFamily: "var(--fd)", fontSize: 20, marginBottom: 16, color: "var(--txt)" }}>Order Summary</h3>
          {cart.map((item, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", fontSize: 14, padding: "8px 0", borderBottom: "1px solid var(--border)", color: "var(--txt2)" }}>
              <span>{item.title}</span><span>£{item.price.toLocaleString()}</span>
            </div>
          ))}
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, fontWeight: 600, marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--borderl)", color: "var(--txt)" }}>
            <span>Total</span><span>£{total.toLocaleString()}</span>
          </div>
          <button className="btn btn-primary" style={{ width: "100%", marginTop: 20 }} onClick={handleCheckout} disabled={processing}>
            {processing ? "Processing..." : `Pay £${total.toLocaleString()}`}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── DASHBOARD ────────────────────────────────────────────────
function DashboardPage() {
  const [tab, setTab] = useState("overview");
  const tabs = [
    { id: "overview", label: "📊 Overview", em: "📊" },
    { id: "purchases", label: "🛍️ Purchases", em: "🛍️" },
    { id: "wishlist", label: "❤️ Wishlist", em: "❤️" },
    { id: "impact", label: "🌍 Impact", em: "🌍" },
    { id: "settings", label: "⚙️ Settings", em: "⚙️" },
  ];

  return (
    <div className="page-wrap" style={{ paddingTop: 24, paddingBottom: 60 }}>
      <div className="dash-layout">
        <div className="dash-sidebar">
          {tabs.map(t => (
            <button key={t.id} className={`dash-sidebar-link${tab === t.id ? " active" : ""}`} onClick={() => setTab(t.id)}>
              <span>{t.em}</span> {t.label.split(" ").slice(1).join(" ")}
            </button>
          ))}
        </div>

        <div style={{ padding: "0 0 0 0" }}>
          {tab === "overview" && (
            <div style={{ animation: "fadeUp .3s var(--ease)" }}>
              <h2 className="display" style={{ fontSize: "clamp(22px,3vw,30px)", marginBottom: 24 }}>Welcome Back</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 32 }}>
                {[["£2,450", "Total Spent", "var(--accent)"], ["7", "Artworks Owned", "var(--gold)"], ["£612", "Charity Impact", "var(--terra)"], ["4", "SDGs Supported", "var(--mint)"]].map(([num, label, color]) => (
                  <div key={label} className="dash-stat-card">
                    <div className="dash-stat-num" style={{ color }}>{num}</div>
                    <div className="dash-stat-label">{label}</div>
                  </div>
                ))}
              </div>
              <h3 style={{ fontFamily: "var(--fd)", fontSize: 20, marginBottom: 16, color: "var(--txt)" }}>Recent Activity</h3>
              {["Purchased 'Roots of Tomorrow' — 3 days ago", "Wishlisted 'Ocean Whispers' — 1 week ago", "Certificate generated for 'Solar Sisters' — 2 weeks ago"].map((act, i) => (
                <div key={i} style={{ padding: "12px 0", borderBottom: "1px solid var(--border)", fontSize: 14, color: "var(--txt2)" }}>{act}</div>
              ))}
            </div>
          )}

          {tab === "purchases" && (
            <div style={{ animation: "fadeUp .3s var(--ease)" }}>
              <h2 className="display" style={{ fontSize: 24, marginBottom: 24 }}>My Purchases</h2>
              {ARTWORKS.slice(0, 3).map(a => {
                const artist = ARTISTS.find(ar => ar.id === a.artist);
                return (
                  <div key={a.id} style={{ display: "flex", gap: 16, padding: 16, borderBottom: "1px solid var(--border)", alignItems: "center", flexWrap: "wrap" }}>
                    <img src={a.img} alt={a.title} style={{ width: 60, height: 75, objectFit: "cover", borderRadius: "var(--rs)", flexShrink: 0 }} />
                    <div style={{ flex: 1, minWidth: 140 }}>
                      <div style={{ fontWeight: 500, color: "var(--txt)" }}>{a.title}</div>
                      <div style={{ fontSize: 13, color: "var(--txt3)" }}>{artist?.name}</div>
                    </div>
                    <div style={{ fontFamily: "var(--fm)", color: "var(--txt)" }}>£{a.price}</div>
                    <button className="btn btn-ghost" style={{ fontSize: 12 }}>View Certificate</button>
                  </div>
                );
              })}
            </div>
          )}

          {tab === "wishlist" && (
            <div style={{ animation: "fadeUp .3s var(--ease)" }}>
              <h2 className="display" style={{ fontSize: 24, marginBottom: 24 }}>My Wishlist</h2>
              <div className="grid-3">
                {ARTWORKS.slice(3, 6).map(a => <ArtCard key={a.id} art={a} />)}
              </div>
            </div>
          )}

          {tab === "impact" && (
            <div style={{ animation: "fadeUp .3s var(--ease)" }}>
              <h2 className="display" style={{ fontSize: 24, marginBottom: 24 }}>My Impact</h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(100px, 1fr))", gap: 8, marginBottom: 24 }}>
                {SDG_GOALS.slice(0, 6).map(s => (
                  <div key={s.id} style={{ padding: 12, textAlign: "center", borderRadius: "var(--r)", background: s.color + "15", border: `1px solid ${s.color}33` }}>
                    <div style={{ fontSize: 24 }}>{s.em}</div>
                    <div style={{ fontSize: 11, marginTop: 4, color: "var(--txt2)" }}>{s.name}</div>
                  </div>
                ))}
              </div>
              <div style={{ padding: 20, background: "var(--panel)", borderRadius: "var(--rl)", border: "1px solid var(--border)" }}>
                <h3 style={{ fontFamily: "var(--fd)", fontSize: 18, marginBottom: 12, color: "var(--txt)" }}>Charity Contributions</h3>
                {CHARITIES.slice(0, 2).map(ch => (
                  <div key={ch.id} style={{ padding: "12px 0", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 14, color: "var(--txt)" }}>{ch.name}</span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "var(--accent)" }}>£128</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div style={{ animation: "fadeUp .3s var(--ease)" }}>
              <h2 className="display" style={{ fontSize: 24, marginBottom: 24 }}>Settings</h2>
              <div style={{ maxWidth: 480, display: "flex", flexDirection: "column", gap: 16 }}>
                <div><label className="input-label">Display Name</label><input className="input" defaultValue="Victor" /></div>
                <div><label className="input-label">Email</label><input className="input" defaultValue="victor@example.com" /></div>
                <div><label className="input-label">Location</label><input className="input" defaultValue="Manchester, UK" /></div>
                <button className="btn btn-primary" style={{ alignSelf: "flex-start" }}>Save Changes</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── ARTIST PROFILE PAGE ──────────────────────────────────────
function ArtistProfilePage() {
  const artist = ARTISTS[0];
  const artworks = ARTWORKS.filter(a => a.artist === artist.id);

  return (
    <div>
      {/* Cover */}
      <div style={{ height: "clamp(180px, 25vw, 300px)", background: `url(${artist.cover}) center/cover`, position: "relative" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(transparent 40%, rgba(0,0,0,.6))" }} />
      </div>

      <div className="page-wrap" style={{ marginTop: -48, position: "relative", zIndex: 2, paddingBottom: 60 }}>
        <div style={{ display: "flex", gap: 20, alignItems: "flex-end", marginBottom: 32, flexWrap: "wrap" }}>
          <img src={artist.avatar} alt={artist.name} style={{ width: 96, height: 96, borderRadius: "50%", border: "4px solid var(--base)", objectFit: "cover" }} />
          <div>
            <h1 className="display" style={{ fontSize: "clamp(24px,3.5vw,36px)" }}>{artist.name}</h1>
            <p style={{ color: "var(--txt2)", fontSize: 14 }}>{artist.location} · Joined {artist.joined}</p>
          </div>
        </div>

        <p style={{ color: "var(--txt2)", lineHeight: 1.7, maxWidth: 640, marginBottom: 32 }}>{artist.bio}</p>

        <div style={{ display: "flex", gap: 24, marginBottom: 40, flexWrap: "wrap" }}>
          {[["Sales", artist.sales], ["Rating", `⭐ ${artist.rating}`], ["SDGs", artist.sdgs.length]].map(([label, val]) => (
            <div key={label} style={{ padding: 16, background: "var(--panel)", borderRadius: "var(--r)", border: "1px solid var(--border)", minWidth: 100, textAlign: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 600, color: "var(--txt)" }}>{val}</div>
              <div style={{ fontSize: 12, color: "var(--txt3)", marginTop: 2 }}>{label}</div>
            </div>
          ))}
        </div>

        <h2 className="display" style={{ fontSize: 24, marginBottom: 24 }}>Artworks</h2>
        <div className="grid-3">
          {artworks.map(a => <ArtCard key={a.id} art={a} />)}
        </div>
      </div>
    </div>
  );
}

// ── FOOTER ───────────────────────────────────────────────────
function Footer() {
  const { nav } = useApp();
  return (
    <footer className="footer">
      <div className="page-wrap">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Change Art Gallery</h4>
            <p>Where art meets purpose. Every purchase funds verified charity projects aligned with the UN Sustainable Development Goals.</p>
          </div>
          <div className="footer-col">
            <h4>Explore</h4>
            <a onClick={() => nav("shop")}>Shop</a>
            <a onClick={() => nav("artists")}>Artists</a>
            <a onClick={() => nav("charities")}>Charities</a>
            <a onClick={() => nav("sdgs")}>SDGs</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a onClick={() => nav("guide")}>Guide & FAQ</a>
            <a>Contact Us</a>
            <a>Terms of Service</a>
            <a>Privacy Policy</a>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <a>Twitter / X</a>
            <a>Instagram</a>
            <a>LinkedIn</a>
            <a>hello@changeart.gallery</a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2024 Change Art Gallery. All rights reserved.</span>
          <span>Built with 💚 for the planet</span>
        </div>
      </div>
    </footer>
  );
}

// ── APP ──────────────────────────────────────────────────────
export default function App() {
  const [page, setPage] = useState("home");
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [selArt, setSelArt] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  const nav = useCallback((p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const toast = useCallback((msg, type = "success") => {
    const id = Date.now();
    setToasts(t => [...t, { msg, type, id }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, []);

  const addToCart = useCallback((item) => {
    setCart(c => [...c, item]);
  }, []);

  const removeFromCart = useCallback((idx) => {
    setCart(c => c.filter((_, i) => i !== idx));
  }, []);

  const ctx = { page, nav, dark, setDark, cart, addToCart, removeFromCart, toasts, toast, selArt, setSelArt };

  const pages = {
    home: HomePage,
    shop: ShopPage,
    artwork: ArtworkPage,
    artists: ArtistsPage,
    charities: CharitiesPage,
    sdgs: SDGsPage,
    guide: GuidePage,
    cart: CartPage,
    checkout: CheckoutPage,
    dashboard: DashboardPage,
    "artist-profile": ArtistProfilePage,
  };

  const PageComponent = pages[page] || HomePage;

  return (
    <Ctx.Provider value={ctx}>
      <StyleTag />
      <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
        <Nav />
        <main style={{ flex: 1 }}>
          <PageComponent />
        </main>
        <Footer />
      </div>
      <Toast toasts={toasts} />
    </Ctx.Provider>
  );
}
