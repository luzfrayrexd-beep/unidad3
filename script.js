console.log("MAPA LIMPIO");

// SUPABASE
const SUPABASE_URL = "https://rqkncmmlgwzxxrwnsaya.supabase.co";
const SUPABASE_KEY = "sb_publishable_yy9_vccWzHwe7Ia-b1RXmw_l8nM3eCE";

const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// MAPA
const map = L.map("map").setView([25.58512, -103.495814], 18);

L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
  attribution: "&copy; OpenStreetMap &copy; CARTO",
  subdomains: "abcd",
  maxZoom: 19,
}).addTo(map);

map.setView([0, 0], 2);

setTimeout(() => {
  map.setView([19.4326, -99.1332], 13); // ejemplo
}, 1000);
// CLICK
map.on("click", async (e) => {
  const { lat, lng } = e.latlng;

  const nombre = prompt("Nombre del lugar:");
  if (!nombre) return;

  const { error } = await supabaseClient.from("Coordinates").insert([
    {
      latitude: lat,
      longitude: lng,
      location_name: nombre,
    },
  ]);

  if (error) {
    console.error(error);
    alert("Error al guardar");
    return;
  }
  alert("✅ Ubicación guardada correctamente");
  L.marker([lat, lng]).addTo(map).bindPopup(nombre).openPopup();
});
