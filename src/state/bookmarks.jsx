
import React, {createContext, useContext, useEffect, useState} from 'react';
const BContext = createContext();
export function BookmarksProvider({children}){
  const [saved, setSaved] = useState(() => {
    try{ return JSON.parse(localStorage.getItem('tastenow_saved')||'[]'); }catch(e){ return []; }
  });
  useEffect(()=> localStorage.setItem('tastenow_saved', JSON.stringify(saved)), [saved]);
  function toggle(item){
    setSaved(s => {
      const exists = s.find(x=>x.id===item.id);
      if(exists) return s.filter(x=>x.id!==item.id);
      return [item, ...s];
    });
  }
  function isSaved(id){ return saved.some(x=>x.id===id); }
  return <BContext.Provider value={{saved,toggle,isSaved}}>{children}</BContext.Provider>
}
export function useBookmarks(){ return useContext(BContext); }
