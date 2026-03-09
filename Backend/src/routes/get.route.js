const express = require('express')
const getController = require('../controller/get.controller')




const router = express.Router();


router.get('/getnotes', getController.getNotes)
module.exports = router;