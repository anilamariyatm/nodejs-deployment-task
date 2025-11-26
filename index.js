require('dotenv').config();

const express = require('express');
const app = express();

const PORT = process.env.PORT;
const DB_URL = process.env.DB_URL;

app.get("/", (req, res) => {
    res.send(`
        <h1>Environment File Working</h1>
        <p>PORT: ${PORT}</p>
        <p>DB URL: ${DB_URL}</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
