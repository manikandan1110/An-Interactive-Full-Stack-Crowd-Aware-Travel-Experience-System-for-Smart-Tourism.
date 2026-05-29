const fs = require('fs');

const places = [
  { name: "Meenakshi Amman Temple", city: "Madurai", category: "Tourist Place" },
  { name: "Ooty", city: "Ooty", category: "Tourist Place" },
  { name: "Kodaikanal", city: "Kodaikanal", category: "Tourist Place" },
  { name: "Marina Beach", city: "Chennai", category: "Tourist Place" },
  { name: "Ramanathaswamy Temple", city: "Rameswaram", category: "Tourist Place" },
  { name: "Brihadeeswarar Temple", city: "Thanjavur", category: "Tourist Place" },
  { name: "Kanyakumari Beach", city: "Kanyakumari", category: "Tourist Place" },
  { name: "Yercaud", city: "Yercaud", category: "Tourist Place" },
  { name: "Shore Temple", city: "Mahabalipuram", category: "Tourist Place" },
  { name: "Courtallam Falls", city: "Tenkasi", category: "Tourist Place" },

  { name: "A2B Adyar Ananda Bhavan", city: "Chennai", category: "Restaurant" },
  { name: "Murugan Idli Shop", city: "Chennai", category: "Restaurant" },
  { name: "Sangeetha Veg Restaurant", city: "Chennai", category: "Restaurant" },
  { name: "Junior Kuppanna", city: "Chennai", category: "Restaurant" },
  { name: "Buhari Hotel", city: "Chennai", category: "Restaurant" },
  { name: "Dindigul Thalappakatti", city: "Dindigul", category: "Restaurant" },
  { name: "Anjappar Chettinad", city: "Chennai", category: "Restaurant" },
  { name: "Saravana Bhavan", city: "Chennai", category: "Restaurant" },
  { name: "Ponnusamy Hotel", city: "Chennai", category: "Restaurant" },
  { name: "The Cascade Restaurant", city: "Chennai", category: "Restaurant" },

  { name: "Wonderla", city: "Chennai", category: "Amusement Park" },
  { name: "MGM Dizzee World", city: "Chennai", category: "Amusement Park" },
  { name: "VGP Universal Kingdom", city: "Chennai", category: "Amusement Park" },
  { name: "Kishkinta Theme Park", city: "Chennai", category: "Amusement Park" },
  { name: "Black Thunder", city: "Mettupalayam", category: "Amusement Park" },
  { name: "Queensland Amusement Park", city: "Chennai", category: "Amusement Park" },
  { name: "Adhisayam Theme Park", city: "Madurai", category: "Amusement Park" },
  { name: "Fantasy World", city: "Salem", category: "Amusement Park" },
  { name: "Dash N Splash", city: "Chennai", category: "Amusement Park" },
  { name: "Athisayam Water Park", city: "Coimbatore", category: "Amusement Park" }
];

async function geocode(place) {
  try {
    const q = `${place.name}, ${place.city}, Tamil Nadu, India`;
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(q)}&limit=1`);
    const data = await res.json();
    if (data && data.length > 0) {
      return { 
        ...place, 
        latitude: parseFloat(data[0].lat), 
        longitude: parseFloat(data[0].lon),
        contactNumber: "919876543210",
        whatsappNumber: "919876543210",
        ownerName: "Admin",
        website: "https://example.com",
        openingHours: "09:00-21:00"
      };
    } else {
      // Fallback
      return {
        ...place,
        latitude: 11.1271, // Tamil nadu center approx
        longitude: 78.6569,
        contactNumber: "919876543210",
        whatsappNumber: "919876543210",
        ownerName: "Admin",
        website: "https://example.com",
        openingHours: "09:00-21:00"
      };
    }
  } catch (e) {
    return { ...place, latitude: 11.1271, longitude: 78.6569 };
  }
}

async function run() {
  const seeded = [];
  for (let p of places) {
    console.log("Geocoding:", p.name);
    const result = await geocode(p);
    seeded.push(result);
    // delay to respect nominatim
    await new Promise(r => setTimeout(r, 1000));
  }
  fs.writeFileSync('seed.json', JSON.stringify(seeded, null, 2));
  console.log("Done!");
}

run();
