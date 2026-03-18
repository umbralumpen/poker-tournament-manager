require('dotenv').config();

require("./db/sqlite");

const path = require('path')
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');


const app = express();
const port = process.env.port || 5000;

const tournamentRouter = require('./routers/tournamentRouter');
const userRouter = require('./routers/userRouter');

// Paths for Express config
const publicDirectoryPath = path.resolve(__dirname, '../dist')
console.log("STATIC PATH:", publicDirectoryPath);


app.use(cors());

//body parser middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(express.json());

// Setup static directory to serve
app.use(express.static(publicDirectoryPath))

app.use('/api', userRouter);
app.use('/api', tournamentRouter);




app.get('*', (req, res) => {
   res.sendFile(path.join(__dirname, '../dist/index.html'));
});



app.listen(port, () => {
   console.log("server is up on the port " + port);
});