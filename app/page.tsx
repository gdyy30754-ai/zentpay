"use client";
import { useState } from "react";
import { Smartphone, Wifi, Zap, Tv, GraduationCap, Wallet, History, LayoutDashboard, Menu, X, ArrowUpRight, ShieldCheck } from "lucide-react";

const services = [
  { name: "Airtime", desc: "Recharge any network", icon: Smartphone },
  { name: "Data", desc: "Buy data bundles", icon: Wifi },
  { name: "Electricity", desc: "Pay utility bills", icon: Zap },
  { name: "Cable TV", desc: "Renew subscriptions", icon: Tv },
  { name: "Exam PINs", desc: "Education payments", icon: GraduationCap },
];

export default function Home() {
  const [tab, setTab] = useState("Overview");
  const [menu, setMenu] = useState(false);
  const [notice, setNotice] = useState("");

  const nav = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Wallet", icon: Wallet },
    { name: "Transactions", icon: History }
  ];

  return (
    <main>
      <aside className={menu ? "sidebar show" : "sidebar"}>
        <div className="brand">
          <span className="brandmark">Z</span>
          <span>Zent<span className="green">Pay</span></span>
          <button className="close" onClick={() => setMenu(false)}><X /></button>
        </div>
        <div className="navlabel">MENU</div>
        {nav.map(n => (
          <button key={n.name} className={"navitem " + (tab === n.name ? "active" : "")} onClick={() => { setTab(n.name); setMenu(false); }}>
            <n.icon size={18} />{n.name}
          </button>
        ))}
        <div className="sidebottom"><ShieldCheck size={18} /> Secure digital services</div>
      </aside>

      <section className="content">
        <header>
          <button className="hamb" onClick={() => setMenu(!menu)}><Menu /></button>
          <div><div className="eyebrow">WELCOME TO ZENTPAY</div><h1>{tab}</h1></div>
          <div className="avatar">Z</div>
        </header>

        {tab === "Overview" ? <>
          <div className="hero">
            <div>
              <div className="pill">SIMPLE. FAST. RELIABLE.</div>
              <h2>Your digital world,<br />one platform.</h2>
              <p>Pay bills, buy airtime and data, and manage your digital services in one place.</p>
              <button className="primary" onClick={() => setNotice("Demo mode: live transactions are not enabled yet.")}>Explore services <ArrowUpRight size={17} /></button>
            </div>
            <div className="heroart"><div className="orb">Z</div></div>
          </div>

          <div className="sectionhead"><div><div className="eyebrow">WHAT YOU NEED</div><h2>Our services</h2></div></div>
          <div className="services">
            {services.map(s => (
              <button className="service" key={s.name} onClick={() => setNotice(s.name + " is currently in demo mode.")}>
                <span className="serviceicon"><s.icon size={22} /></span>
                <b>{s.name}</b><small>{s.desc}</small>
              </button>
            ))}
          </div>

          <div className="sectionhead"><h2>Quick overview</h2></div>
          <div className="stats">
            <div className="stat"><span>Wallet balance</span><b>₦0.00</b><small>Demo balance</small></div>
            <div className="stat"><span>Transactions</span><b>0</b><small>No activity yet</small></div>
            <div className="stat"><span>Account status</span><b className="green">Preview</b><small>Test environment</small></div>
          </div>
        </> : <div className="empty">
          <div className="emptyicon">{tab === "Wallet" ? <Wallet /> : <History />}</div>
          <h2>{tab === "Wallet" ? "Your wallet" : "Transaction history"}</h2>
          <p>{tab === "Wallet" ? "Wallet services will be enabled after secure payment integration." : "Your transactions will appear here when services are connected."}</p>
          <span className="demo">DEMO PREVIEW</span>
        </div>}

        {notice && <div className="notice" onClick={() => setNotice("")}>{notice} ×</div>}
        <footer>© 2026 ZentPay · Your Digital World, One Platform. <span>Prototype — no real payments</span></footer>
      </section>
    </main>
  );
}

