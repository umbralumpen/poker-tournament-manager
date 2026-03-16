const validators = require('./../utils/validators');
const db = require('./../db/sqlite');
const constants = require('./../utils/constants');
const encryptDecrypter = require('./../utils/encrypterDecrypter');
const tokenGenerator = require('./../utils/tokenGenerator');

class User {
   /**
    * _userId
    * _firstName
    * _nickName
    * _email
    * @param userId
    * @param firstName
    * @param nickName
    * @param email
    */
   constructor(userId, firstName, nickName, email) {
      this._userId = validators.validateString(userId) ? userId : false;
      this._firstName = validators.validateString(firstName) ? firstName : false;
      this._nickName = validators.validateString(nickName) ? nickName : false;
      this._email = validators.validateEmail(email) ? email : false;
   }

   /**
    * Method to create the user.
    * @param password: The password of the user.
    * @returns {Promise<unknown>}
    */
   createUser(password) {
      return new Promise((resolve, reject) => {

         const encryptedPassword = encryptDecrypter.encrypt(password);

         const sql = `
         INSERT INTO users(firstName,nickName,email,password)
         VALUES(?,?,?,?)
         `;

         db.run(
            sql,
            [this._firstName, this._nickName, this._email, encryptedPassword],
            function(err) {

               if(err){
                  reject(err);
               } else {
                  resolve(this.lastID);
               }

            }
         );

      });
   }

   getUsers() {
      return new Promise((resolve, reject) => {
         //TODO: Search for users. 
      });
   }

   /**
    * Method to Check the Login credentials of a user and validate.
    * @param password: The Password of the user.
    * @returns {Promise<unknown>}
    */
   checkAuthentication(password) {

   return new Promise((resolve,reject)=>{

      const encryptedPassword = encryptDecrypter.encrypt(password);

      const sql = `
      SELECT * FROM users
      WHERE email = ? AND password = ?
      `;

      db.get(sql,[this._email, encryptedPassword],(err,row)=>{

         if(err){
            reject(err);
         }

         if(row){

            delete row.password;

            let userDetails = {};
            userDetails[constants.JWT_TOKEN] =
               tokenGenerator.generateToken(row);

            userDetails[constants.USER_DETAILS] = row;

            resolve(userDetails);

         } else {

            resolve({});

         }

      });

   });

}
}

/**
 * Exporting the user.
 * @type {User}
 */
module.exports = User;