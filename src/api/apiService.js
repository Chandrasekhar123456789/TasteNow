
export async function fetchRestaurants(query=''){
  const q = query? '?q='+encodeURIComponent(query): '';
  const res = await fetch('http://localhost:4000/api/restaurants'+q);
  const json = await res.json();
  return json.data;
}
export async function fetchRestaurantById(id){ const res = await fetch('http://localhost:4000/api/restaurants/'+id); const json = await res.json(); return json.data; }
