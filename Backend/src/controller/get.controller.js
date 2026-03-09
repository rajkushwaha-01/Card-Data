const notesModels = require('../models/notes.model');



async function getNotes(req,res) {
    const notes = await notesModels.find()

    res.status(200).json({
        notes:notes
    })
}



module.exports = {getNotes}