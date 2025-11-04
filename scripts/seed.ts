import initSqlJs from 'sql.js';
import * as fs from 'fs';
import * as path from 'path';
import { randomUUID } from 'crypto';

// Easy-to-edit seed data
// Add your tricks and treats here with remaining_uses count
const tricks = [
  { text: "Take a shot of straight gin", remaining_uses: 12 },
  { text: "Elias infodumps about music (30s)", remaining_uses: 3 },
  { text: "Drink from someone else's beverage without addressing it", remaining_uses: 4 },
  { text: "Eric info dumps about software (30s)", remaining_uses: 2 },
  { text: "Can I have 20 bucks? (Spin again if no)", remaining_uses: 2 },
  { text: "Brush teeth now (ask elias)", remaining_uses: 3 },
  { text: "Boo! 👻", remaining_uses: 30 },
  { text: "Do a 360 jump mid convo with 3 different people. Do not elaborate.", remaining_uses: 5 },
  { text: "Speak in a spooky voice for 2 minutes", remaining_uses: 3 },
  { text: "Stand on a chair whenever you talk to someone of your choice.", remaining_uses: 5 },
  { text: "Wolf howl loudly", remaining_uses: 20 },
  { text: "Speak in costume character for 5 minutes", remaining_uses: 4 },
  { text: "Take a shot again loser", remaining_uses: 5 },
];

const treats = [
  { text: "Grab a treat from the bowl", remaining_uses: 10 },
  { text: "Ghost marshmellow", remaining_uses: 4 },
  { text: "Queue a song", remaining_uses: 4 },
  { text: "Get an extra smash or pass card for the board", remaining_uses: 3 },
  { text: "Double your next trick and give it to the next person", remaining_uses: 2 },
  { text: "Choose someone to take a sip of their drink", remaining_uses: 4 },
  { text: "OMG you're so pretty and msart and funny and interesting. Wow I'm so glad you're here and my friend ❤️", remaining_uses: 5 },
  { text: "Kiss on da cheek 😘", remaining_uses: 2 },
  { text: "Free pass to skip any trick", remaining_uses: 2 },
  { text: "Take 2 googly eyes", remaining_uses: 4 },
  { text: "Shot of soju", remaining_uses: 4 },
  { text: "Drink some water", remaining_uses: 6 },
  { text: "Cheese (ask eric)", remaining_uses: 2 },
  { text: "Free vodka cruiser", remaining_uses: 2 },
];

async function createSeedDatabase() {
  console.log('🎃 Creating Trick or Treat database seed...');

  // Initialize sql.js
  const SQL = await initSqlJs();
  const db = new SQL.Database();

  // Create schema
  console.log('📋 Creating tables...');
  db.run(`
    CREATE TABLE items (
      id TEXT PRIMARY KEY,
      text TEXT NOT NULL,
      type TEXT NOT NULL CHECK(type IN ('trick', 'treat')),
      remaining_uses INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE INDEX idx_items_type ON items(type)
  `);

  db.run(`
    CREATE INDEX idx_items_active ON items(remaining_uses) WHERE remaining_uses > 0
  `);

  db.run(`
    CREATE TABLE spin_history (
      id TEXT PRIMARY KEY,
      item_id TEXT,
      item_text TEXT NOT NULL,
      item_type TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      rotation FLOAT
    )
  `);

  // Insert tricks
  console.log(`🎭 Inserting ${tricks.length} tricks...`);
  const trickStmt = db.prepare(`
    INSERT INTO items (id, text, type, remaining_uses)
    VALUES (?, ?, 'trick', ?)
  `);

  for (const trick of tricks) {
    trickStmt.bind([randomUUID(), trick.text, trick.remaining_uses]);
    trickStmt.step();
    trickStmt.reset();
  }
  trickStmt.free();

  // Insert treats
  console.log(`🍬 Inserting ${treats.length} treats...`);
  const treatStmt = db.prepare(`
    INSERT INTO items (id, text, type, remaining_uses)
    VALUES (?, ?, 'treat', ?)
  `);

  for (const treat of treats) {
    treatStmt.bind([randomUUID(), treat.text, treat.remaining_uses]);
    treatStmt.step();
    treatStmt.reset();
  }
  treatStmt.free();

  // Export database
  const data = db.export();
  const buffer = Buffer.from(data);

  // Ensure public directory exists
  const publicDir = path.join(process.cwd(), 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Write to public directory
  const dbPath = path.join(publicDir, 'database-seed.db');
  fs.writeFileSync(dbPath, buffer);

  console.log(`✅ Database seed created at: ${dbPath}`);
  console.log(`📊 Total items: ${tricks.length + treats.length} (${tricks.length} tricks, ${treats.length} treats)`);

  // Verify data
  const verifyStmt = db.prepare('SELECT type, COUNT(*) as count FROM items GROUP BY type');
  console.log('\n📈 Verification:');
  while (verifyStmt.step()) {
    const row = verifyStmt.getAsObject();
    console.log(`   ${row.type}: ${row.count}`);
  }
  verifyStmt.free();

  db.close();
  console.log('\n🎉 Seed script completed successfully!');
}

createSeedDatabase().catch((error) => {
  console.error('❌ Error creating seed database:', error);
  process.exit(1);
});
