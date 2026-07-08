const notes = require("../data/notes");

const getAllNotes = (req, res) => {
    res.json({
        success: true,
        count: notes.length,
        data: notes,
    });
};

const getNoteById = (req, res) => {
    const id = Number(req.params.id);

    const note = notes.find((note) => note.id === id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found",
        });
    }

    res.json({
        success: true,
        data: note,
    });
};

const createNote = (req, res) => {
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            success: false,
            message: "Title and content are required",
        });
    }

    const newNote = {
        id: notes.length + 1,
        title,
        content,
        createdAt: new Date(),
    };

    notes.push(newNote);

    res.status(201).json({
        success: true,
        message: "Note created successfully",
        data: newNote,
    });
};

const updateNote = (req, res) => {
    const id = Number(req.params.id);
    const { title, content } = req.body;

    const note = notes.find((note) => note.id === id);

    if (!note) {
        return res.status(404).json({
            success: false,
            message: "Note not found",
        });
    }

    if (title) note.title = title;
    if (content) note.content = content;

    res.json({
        success: true,
        message: "Note updated successfully",
        data: note,
    });
};

const deleteNote = (req, res) => {
    const id = Number(req.params.id);

    const noteIndex = notes.findIndex((note) => note.id === id);

    if (noteIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Note not found",
        });
    }

    notes.splice(noteIndex, 1);

    res.json({
        success: true,
        message: "Note deleted successfully",
    });
};

module.exports = {
    getAllNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote,
};