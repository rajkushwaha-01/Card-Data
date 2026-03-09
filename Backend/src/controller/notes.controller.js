const notesModels = require('../models/notes.model');

async function notesCreate(req, res) {
    try {
        const { title, description } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                message: "Title and description are required"
            });
        }

        const note = await notesModels.create({
            title,
            description
        });

        res.status(201).json({
            message: "Note created successfully",
            data: note
        });

    } catch (error) {
        res.status(500).json({
            message: "Error creating note",
            error: error.message
        });
    }
}

module.exports = { notesCreate };