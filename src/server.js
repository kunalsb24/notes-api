const express = require("express");
const notesRoutes = require("./routes/notes.routes");

const app = express();
const PORT = 3333;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Notes API is running",
    });
});

app.use("/api/notes", notesRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});