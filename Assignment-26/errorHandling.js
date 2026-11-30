const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to the server"
    });
});

app.get("/users", (req, res) => {
    res.json({
        message: "Users fetched successfully"
    });
});

// 404 middleware
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
