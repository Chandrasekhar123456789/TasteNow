
import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const [mobile,setMobile]=useState(''); const [sending,setSending]=useState(false); const nav=useNavigate();
  function submit(e){ e.preventDefault(); if(!/^\d{10}$/.test(mobile)) return alert('Enter 10-digit mobile'); setSending(true); sessionStorage.setItem('tastenow_mobile', mobile); setTimeout(()=>{ setSending(false); alert('OTP sent (demo): 123456'); nav('/otp'); },600); }
  return (<form onSubmit={submit} className="card" style={{maxWidth:420,margin:'40px auto'}}><h2 className="text-2xl font-bold mb-2">Sign in to TasteNow</h2><p className="text-sm text-slate-600 mb-4">Enter your mobile number to receive OTP (demo). Use <strong>123456</strong>.</p><input value={mobile} onChange={e=>setMobile(e.target.value)} placeholder="Mobile (10 digits)" className="w-full p-3 border rounded-md mb-3" inputMode="numeric" /><div style={{display:'flex',gap:10}}><button className="button-primary" disabled={sending}>{sending?'Sending…':'Send OTP'}</button><button type="button" onClick={()=>setMobile('')} className="px-4 py-2 rounded-md border">Clear</button></div></form>); }
