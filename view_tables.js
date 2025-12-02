// view_tables.js
const sqlite3 = require('sqlite3').verbose();

// connect to the SQLite database
let db = new sqlite3.Database('./database.db', (err) => {
  if (err) {
    return console.error('Error connecting to database:', err.message);
  }
  console.log('✅ Connected to the database.\n');
});

// query to display donor data
db.all('SELECT * FROM donors', [], (err, rows) => {
  if (err) {
    throw err;
  }

  if (rows.length === 0) {
    console.log('⚠️  No donor data found.');
  } else {
    console.table(rows); // this prints as a table in the terminal
  }
});

// close the database connection
db.close((err) => {
  if (err) {
    return console.error('Error closing database:', err.message);
  }
  console.log('\n🔒 Database connection closed.');
});
