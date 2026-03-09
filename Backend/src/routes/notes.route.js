const express = require('express')
const notesController = require('../controller/notes.controller')



const router = express.Router();


router.post('/createnotes' ,notesController.notesCreate )

module.exports = router;