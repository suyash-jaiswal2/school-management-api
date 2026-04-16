const db = require('../config/db');
const calculateDistance = require('../utils/distance');

// POST /addSchool
async function addSchool(req, res) {
  const { name, address, latitude, longitude } = req.body;

  try {
    const [result] = await db.execute(
      'INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)',
      [name.trim(), address.trim(), latitude, longitude]
    );

    res.status(201).json({
      message: 'School added successfully.',
      school: {
        id: result.insertId,
        name: name.trim(),
        address: address.trim(),
        latitude,
        longitude
      }
    });
  } catch (error) {
    console.error('Error adding school:', error);
    res.status(500).json({ error: 'Internal server error. Could not add school.' });
  }
}

// GET /listSchools
async function listSchools(req, res) {
  const { latitude, longitude } = req.query;

  const userLat = parseFloat(latitude);
  const userLon = parseFloat(longitude);

  if (isNaN(userLat) || userLat < -90 || userLat > 90) {
    return res.status(400).json({ error: 'Valid latitude query parameter is required.' });
  }

  if (isNaN(userLon) || userLon < -180 || userLon > 180) {
    return res.status(400).json({ error: 'Valid longitude query parameter is required.' });
  }

  try {
    const [schools] = await db.execute('SELECT * FROM schools');

    if (schools.length === 0) {
      return res.status(200).json({ message: 'No schools found.', schools: [] });
    }

    const schoolsWithDistance = schools.map((school) => ({
      ...school,
      distance_km: parseFloat(
        calculateDistance(userLat, userLon, school.latitude, school.longitude).toFixed(2)
      )
    }));

    schoolsWithDistance.sort((a, b) => a.distance_km - b.distance_km);

    res.status(200).json({
      message: 'Schools fetched successfully.',
      user_location: { latitude: userLat, longitude: userLon },
      total: schoolsWithDistance.length,
      schools: schoolsWithDistance
    });
  } catch (error) {
    console.error('Error fetching schools:', error);
    res.status(500).json({ error: 'Internal server error. Could not fetch schools.' });
  }
}

module.exports = { addSchool, listSchools };