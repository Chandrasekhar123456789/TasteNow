
import React from 'react';
import { useBookmarks } from '../state/bookmarks';
import RestaurantCard from '../components/RestaurantCard';
export default function Saved(){ const {saved} = useBookmarks(); return (<div><div className="header"><h3 className="text-2xl font-bold">Saved Restaurants</h3></div>{saved.length? <div className="grid-rest">{saved.map(r=>(<div key={r.id} className='card' style={{marginBottom:12}}><RestaurantCard r={r}/></div>))}</div> : <div className="empty card">No saved restaurants yet. Explore and add your favorites!</div>}</div>); }
