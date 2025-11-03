
import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
export default function Sidebar(){
  const nav = useNavigate();
  return (
    <aside className="sidebar">
      <div className="logo"><img src="/tastenow-logo.svg" alt="T" style={{width:40}}/> <span>TasteNow</span></div>
      <div className="nav">
        <NavLink to="/list" className={({isActive})=> isActive? 'active':'' }><button>🏠 Discover</button></NavLink>
        <NavLink to="/saved" className={({isActive})=> isActive? 'active':'' }><button>❤️ Saved</button></NavLink>
        <button onClick={()=>nav('/list')}>📍 Location</button>
        <button onClick={()=>{ localStorage.removeItem('tastenow_auth'); sessionStorage.removeItem('tastenow_mobile'); nav('/login'); }}>🔓 Logout</button>
      </div>
    </aside>
  );
}
