const validators = require("./../utils/validators");
const constants = require("./../utils/constants");
const db = require("./../db/sqlite");

class Tournament {
  /**
   * _creator
   * _dateTime
   * _localization
   * _maxPlayers
   * _buyIn
   * _numberOfRebuy
   * _durationOfBlindsLevel
   * @param creator
   * @param dateTime
   * @param localization
   * @param maxPlayers
   * @param buyIn
   * @param rebuy
   * @param levelDuration
   */
  constructor(creator, dateTime, localization, maxPlayers, buyIn, rebuy, levelDuration) {
    this._creator = validators.validateString(creator) ? creator : false;
    this._dateTime = dateTime;
    this._localization = validators.validateString(localization) ? localization : false;
    this._maxPlayers = validators.validateNumber(maxPlayers) ? maxPlayers : false;
    this._buyIn = validators.validateNumber(buyIn) ? buyIn : false;
    this._rebuy = validators.validateString(rebuy) ? rebuy : false;
    this._levelDuration = validators.validateNumber(levelDuration) ? levelDuration : false;
  }

  /**
   * Store a new tournament.
   * @param description: The description of the tournament.
   * @returns {Promise<String>}
   */
  create(description) {

  return new Promise((resolve,reject)=>{

    const sql = `
    INSERT INTO tournaments
    (creator,dateTime,localization,maxPlayers,buyIn,rebuy,levelDuration,description)
    VALUES (?,?,?,?,?,?,?,?)
    `;

    db.run(
      sql,
      [
        this._creator,
        this._dateTime,
        this._localization,
        this._maxPlayers,
        this._buyIn,
        this._rebuy,
        this._levelDuration,
        description
      ],
      function(err){

        if(err){
          reject(err);
        } else {

          resolve(this.lastID);

        }

      }
    );

  });

}


  /**
   * Get list of incoming tournaments
   * @returns {Promise<String>}
   */
  getNextTournaments(){

  return new Promise((resolve,reject)=>{

    const sql = `SELECT * FROM tournaments WHERE completed = 0`;

    db.all(sql,[],(err,rows)=>{

      if(err){
        reject(err);
      } else {
        resolve(rows);
      }

    });

  });

  }


  /**
   * Get list of finished tournaments
   * @returns {Promise<String>}
   */
  getFinishedTournaments(){

  return new Promise((resolve,reject)=>{

    const sql = `SELECT * FROM tournaments WHERE completed = 1`;

    db.all(sql,[],(err,rows)=>{

      if(err){
        reject(err);
      } else {
        resolve(rows);
      }

    });

  });

  }


  /**
   * Find a tournament.
   * @param tournamentId: The objectId of the tournament.
   * @returns {Promise<String>}
   */
  GetTournamentById(tournamentID){

    return new Promise((resolve,reject)=>{

      const sqlTournament = `
        SELECT * FROM tournaments WHERE id = ?
      `;

      const sqlPlayers = `
        SELECT nickName FROM tournament_players WHERE tournamentId = ?
      `;

      const sqlEliminated = `
        SELECT nickName, rank FROM eliminated_players WHERE tournamentId = ?
      `;

      db.get(sqlTournament,[tournamentID],(err,tournament)=>{

        if(err){
          reject(err);
          return;
        }

        if(!tournament){
          resolve(null);
          return;
        }

        db.all(sqlPlayers,[tournamentID],(err2,players)=>{

          if(err2){
            reject(err2);
            return;
          }

          db.all(sqlEliminated,[tournamentID],(err3,eliminated)=>{

            if(err3){
              reject(err3);
              return;
            }

            tournament.playersRegistered = players || [];
            tournament.eliminatedPlayers = eliminated || [];

            resolve(tournament);

          });

        });

      });

    });

  }



  /**
   * Delete a tournament.
   * @param tournamentId: The objectId of the tournament.
   * @returns {Promise<String>}
   */
  DeleteTournament(tournamentID){

  return new Promise((resolve,reject)=>{

    const sql = `
    DELETE FROM tournaments WHERE id = ?
    `;

    db.run(sql,[tournamentID],function(err){

      if(err){
        reject(err);
      } else {
        resolve("Tournament deleted");
      }

    });

  });

}


  /**
  * Add player in a tournament.
  * @param nickName: The players nickname.
  * @param tournamentId: the Id of the tournament
  * @returns {Promise<unknown>}
  */
   addUsers(nickName, tournamentId) {

  return new Promise((resolve,reject)=>{

    const sql = `
    INSERT OR IGNORE INTO tournament_players (tournamentId,nickName)
    VALUES (?,?)
    `;

    db.run(sql,[tournamentId,nickName],function(err){

      if(err){
        reject(err);
      } else {
        resolve("User added");
      }

    });

  });

}


  /**
  * Delete a player in a tournament
  * @param nickName : The player's nickname
  * @param tournamentId : the Id of the tournament
  */
  removeUser(nickName, tournamentId){

  return new Promise((resolve,reject)=>{

    const sql = `
    DELETE FROM tournament_players
    WHERE tournamentId = ? AND nickName = ?
    `;

    db.run(sql,[tournamentId,nickName],function(err){

      if(err){
        reject(err);
      } else {
        resolve("User deleted");
      }

    });

  });

}


  /**
   * Eliminate a player of the tournament
   * @param tournamentId : The Id of the tournament
   * @param nickName : The player's nickname
   * @param rank : The rank of the player in the tournament
   */
  eliminatePlayer(tournamentId, nickName, rank) {

  return new Promise((resolve,reject)=>{

    const insertSql = `
    INSERT INTO eliminated_players (tournamentId,nickName,rank)
    VALUES (?,?,?)
    `;

    const deleteSql = `
    DELETE FROM tournament_players
    WHERE tournamentId = ? AND nickName = ?
    `;

    const countSql = `
    SELECT COUNT(*) as count
    FROM tournament_players
    WHERE tournamentId = ?
    `;

    db.get(countSql,[tournamentId],(err,row)=>{

      if(err){
        reject(err);
        return;
      }

      if(row.count === 1){

        const finishSql = `
        UPDATE tournaments
        SET completed = 1
        WHERE id = ?
        `;

        db.run(finishSql,[tournamentId]);
      }

      resolve("Player eliminated");

    });


    db.run(insertSql,[tournamentId,nickName,rank],(err)=>{

      if(err){
        reject(err);
        return;
      }

      db.run(deleteSql,[tournamentId,nickName],(err2)=>{

        if(err2){
          reject(err2);
        } else {
          resolve("Player eliminated");
        }

      });

    });

  });

}

}

/**
 * Exporting the module.
 * @type {Tournament}
 */
module.exports = Tournament;
