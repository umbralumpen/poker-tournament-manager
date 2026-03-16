const db = require("./src/db/sqlite");

db.run("DELETE FROM eliminated_players WHERE tournamentId = 1");
db.run("DELETE FROM tournament_players WHERE tournamentId = 1");
db.run("DELETE FROM tournaments WHERE id = 1", function(err){
    if(err){
        console.error(err);
    } else {
        console.log("Tournament deleted");
    }
});
