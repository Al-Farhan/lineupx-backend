require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const connectDb = require('./config/dbConn')


const app = express();
const PORT = process.env.PORT || 3500;

connectDb()

app.use(express.json())

app.use('/todo', require('./routes/todoRoute'));
app.use('/search', require('./routes/searchRoute'))

mongoose.connection.once('open', () => {
    console.log("Monodb connected");
    app.listen(PORT, () => console.log(`Listening on ${PORT}`));
})

mongoose.connection.on('error', () => {
    console.log("Some error occured while connecting with database")
})


