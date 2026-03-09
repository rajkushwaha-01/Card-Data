const express = require('express')
const notesRoute = require('./routes/notes.route')
const getRoute = require('../src/routes/get.route')
const cors = require('cors')


const app = express();
app.use(express.json());
app.use(cors());

app.use('/api' , notesRoute)
app.use('/api' ,getRoute )




module.exports = app;