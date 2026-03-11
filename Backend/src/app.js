const express = require('express')
const notesRoute = require('./routes/notes.route')
const getRoute = require('../src/routes/get.route')
const cors = require('cors')
const path  = require('path')



const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("./public"))

app.use('/api' , notesRoute)
app.use('/api' ,getRoute )

app.use('*name' , (req , res)=>{
    res.sendFile(path.join(__dirname ,"..", "/public/index.html"))
})




module.exports = app;