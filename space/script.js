// Create map
const map = L.map('map').setView([0, 0], 2);

// Map Tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 7,
}).addTo(map);

// ISS Icon
const issIcon = L.icon({
  iconUrl: "https://upload.wikimedia.org/wikipedia/commons/d/d0/International_Space_Station.svg",
  iconSize: [50, 50]
});

let marker = L.marker([0, 0], { icon: issIcon }).addTo(map);

// Orbit Trail
let pathCoordinates = [];
let polyline = L.polyline([], { color: 'yellow' }).addTo(map);

// Day/Night Shadow
let terminator = L.terminator().addTo(map);
setInterval(() => terminator.setTime(), 60000);

// Get ISS Location
async function getISSLocation() {
  const response = await fetch("http://api.open-notify.org/iss-now.json");
  const data = await response.json();

  const lat = data.iss_position.latitude;
  const lon = data.iss_position.longitude;

  marker.setLatLng([lat, lon]);
  pathCoordinates.push([lat, lon]);
  polyline.setLatLngs(pathCoordinates);

  map.setView([lat, lon], map.getZoom());
}
setInterval(getISSLocation, 5000);
getISSLocation();

// Load Astronauts Onboard
async function loadAstronauts() {
  const res = await fetch("http://api.open-notify.org/astros.json");
  const data = await res.json();

  const issAstronauts = data.people.filter(p => p.craft === "ISS");
  let container = document.getElementById('astronauts');
  container.innerHTML = "";

  issAstronauts.forEach(person => {
    let card = document.createElement("div");
    card.className = "astro-card";
    card.innerHTML = `
      <h3>${person.name}</h3>
      <p>🚀 Onboard the ISS</p>
    `;
    container.appendChild(card);
  });
}
loadAstronauts();
