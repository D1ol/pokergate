// Script for adding invite codes to the database
// Usage: node scripts/seed-invites.js [event_id] [number_of_codes]

require('dotenv').config({ path: '.env.local' });
const { Pool } = require('pg');

// Get arguments
const eventId = process.argv[2] || 'default';
const numberOfCodes = parseInt(process.argv[3] || '10', 10);

// Create a connection to the database
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

async function seedInviteCodes() {
  try {
    console.log(`Seeding ${numberOfCodes} invite codes for event: ${eventId}`);
    
    // Generate random codes
    const codes = Array.from({ length: numberOfCodes }, () => 
      generateRandomCode(8)
    );
    
    // Insert codes into database
    let insertCount = 0;
    
    for (const code of codes) {
      const result = await pool.query(
        `INSERT INTO invites (event_id, invite_code) 
         VALUES ($1, $2) 
         ON CONFLICT (invite_code) DO NOTHING
         RETURNING id`,
        [eventId, code]
      );
      
      if (result.rows.length > 0) {
        insertCount++;
      }
    }
    
    console.log(`Successfully inserted ${insertCount} invite codes.`);
  } catch (error) {
    console.error('Error seeding invite codes:', error);
  } finally {
    await pool.end();
  }
}

// Generate a random alphanumeric code
function generateRandomCode(length) {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Run the seed function
seedInviteCodes(); 