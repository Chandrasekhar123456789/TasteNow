
const express = require('express');
const cors = require('cors');
const data = require('./data/restaurants.json');
const app = express();
app.use(cors()); app.use(express.json());
const port = process.env.PORT || 4000;
app.get('/api/restaurants', (req,res)=>{
  const q = (req.query.q || '').toLowerCase();
  if(q){
    const filtered = data.filter(r=> r.city && r.city.toLowerCase().includes(q));
    return res.json({ data: filtered });
  }
  res.json({ data });
});
app.get('/api/restaurants/:id',(req,res)=>{
  const r = data.find(x=>String(x.id)===String(req.params.id));
  if(!r) return res.status(404).json({ error:'Not found' });
  res.json({ data: r });
});
app.listen(port, ()=> console.log('Mock API running on http://localhost:'+port));
