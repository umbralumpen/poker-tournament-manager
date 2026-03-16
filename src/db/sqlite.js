const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database.db", (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log("Connected to SQLite database.");
});

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      firstName TEXT,
      nickName TEXT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tournaments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      creator TEXT,
      dateTime TEXT,
      localization TEXT,
      maxPlayers INTEGER,
      buyIn INTEGER,
      rebuy TEXT,
      levelDuration INTEGER,
      description TEXT,
      completed INTEGER DEFAULT 0
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS tournament_players (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tournamentId INTEGER,
      nickName TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS eliminated_players (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      tournamentId INTEGER,
      nickName TEXT,
      rank INTEGER
    )
  `);

});

module.exports = db;
