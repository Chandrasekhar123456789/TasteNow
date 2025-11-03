
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useBookmarks } from '../state/bookmarks';

export default function RestaurantCard({r}){
  const nav = useNavigate();
  const {toggle,isSaved} = useBookmarks();
  return (
    <motion.div whileHover={{scale:1.02}} className="card">
      <div className="card-image" onClick={()=>nav('/detail/'+r.id)} style={{cursor:'pointer'}}>
        <img src={r.imageURL} alt={r.name} loading="lazy"/>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginTop:10}}>
        <div>
          <div className="font-semibold">{r.name}</div>
          <div className="text-sm text-slate-500">{r.cuisine} · {r.address}</div>
          <div className="text-sm text-slate-500 mt-1">{r.description}</div>
        </div>
        <div style={{textAlign:'right'}}>
          <div className="text-sm text-slate-500">{r.rating} ★</div>
          <div style={{marginTop:8}}>
            <span onClick={()=>toggle(r)} className="heart">{isSaved(r.id)?'💖':'🤍'}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
