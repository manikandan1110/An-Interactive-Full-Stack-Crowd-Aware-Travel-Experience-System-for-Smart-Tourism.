const fs = require('fs');
const path = require('path');
const Location = require('./models/Location');
const Shop = require('./models/Shop');

async function seedDatabase() {
  try {
    const countLocs = await Location.countDocuments();
    // We only seed if there's no data
    if (countLocs === 0) {
      console.log('Database empty. Running seed...');
      const seedFile = path.join(__dirname, 'seed.json');
      
      if (!fs.existsSync(seedFile)) {
        console.warn('seed.json not found, skipping hardcoded seeds.');
        return;
      }

      let seedData = [];
      try {
        const rawJsonUrl = fs.readFileSync(seedFile, 'utf8');
        seedData = JSON.parse(rawJsonUrl);
        if (!Array.isArray(seedData)) throw new Error("Seed Data should be an array");
      } catch (parseErr) {
        throw new Error("Invalid seeded dataset syntax - JSON formatting errors: " + parseErr.message);
      }

      // Filter out invalid or malformed data
      seedData = seedData.filter(site => {
        if (!site.name || !site.city || !site.category) return false;
        return true;
      });

      // The unified search wants everything in one place, or mapped appropriately.
      // Easiest is to put EVERYTHING in Location since Location has all the global unified fields
      // we just added (ownerName, contactNumber, whatsappNumber, website, openingHours).
      const newLocations = seedData.map(site => ({
        name: site.name,
        category: site.category,
        latitude: site.latitude || 11.1271,
        longitude: site.longitude || 78.6569,
        popularityScore: 100, // Seeded top 10 places get top score
        maxCapacity: site.category === 'Amusement Park' ? 5000 : (site.category === 'Restaurant' ? 200 : 3000),
        manualCrowdLevel: 'Auto',
        ownerName: site.ownerName || 'Admin',
        contactNumber: site.contactNumber || '919876543210',
        whatsappNumber: site.whatsappNumber || '919876543210',
        website: site.website || 'https://tamilnadutourism.tn.gov.in',
        openingHours: site.openingHours || '09:00-21:00'
      }));

      await Location.insertMany(newLocations);
      console.log(`Successfully seeded ${newLocations.length} Top 10 locations!`);
    } else {
      console.log('Database already has data. Skipping seed.');
    }
  } catch (err) {
    console.error('Error seeding database:', err);
  }
}

module.exports = seedDatabase;
