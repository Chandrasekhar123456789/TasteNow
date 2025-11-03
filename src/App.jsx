
import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Otp from './pages/Otp';
import RestaurantList from './pages/RestaurantList';
import RestaurantDetail from './pages/RestaurantDetail';
import Saved from './pages/Saved';
import { BookmarksProvider } from './state/bookmarks';

export default function App(){
  const loc = useLocation();
  const showShell = !['/login','/otp'].includes(loc.pathname);
  return (
    <BookmarksProvider>
      <div style={{display:'flex',gap:20}}>
        {showShell && <Sidebar/>}
        <div style={{flex:1}} className="container">
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/otp" element={<Otp/>} />
            <Route path="/list" element={<RestaurantList/>} />
            <Route path="/detail/:id" element={<RestaurantDetail/>} />
            <Route path="/saved" element={<Saved/>} />
          </Routes>
        </div>
      </div>
    </BookmarksProvider>
  );
}
