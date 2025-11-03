
import React, {useEffect, useState} from 'react';
import RestaurantCard from '../components/RestaurantCard';
import { fetchRestaurants } from '../api/apiService';
import { motion } from 'framer-motion';
export default function RestaurantList(){
  const [items,setItems]=useState([]); const [loading,setLoading]=useState(true);
  const [q,setQ]=useState(''); const [city,setCity]=useState('');
  useEffect(()=>{ load(); },[]);
  async function load(query){ setLoading(true); try{ const url = query? '/api/restaurants?q='+encodeURIComponent(query) : '/api/restaurants'; const res = await fetch('http://localhost:4000'+url); const json = await res.json(); setItems(json.data); }catch(e){} setLoading(false); }
  function onSearch(e){ e.preventDefault(); setCity(q); load(q); }
  return (<div><div className="header"><div style={{display:'flex',flexDirection:'column',gap:6}}><h3 className="text-2xl font-bold">Discover</h3><form onSubmit={onSearch} className="searchbar"><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Enter location (e.g., Udaipur)" className="p-2 border rounded-md" /><button className="button-primary" type="submit">Search</button><button type="button" className="px-3 py-2 rounded-md border" onClick={()=>{ setQ(''); setCity(''); load(); }}>Clear</button></form></div><div style={{alignSelf:'center'}}>{city? <div className="text-sm text-slate-500">Showing results near <strong>{city}</strong></div> : <div className="text-sm text-slate-500">Showing all locations</div>}</div></div>{loading? <div className="p-6">Loading…</div> : (<div className="grid-rest" style={{marginTop:12}}>{items.length? items.map((r,i)=>(<motion.div key={r.id} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.02}}><RestaurantCard r={r}/></motion.div>)) : <div className="empty card">No restaurants found near this location 🍛</div>}</div>)}</div>); }
