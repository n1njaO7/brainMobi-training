const express = require("express");

const app = express();

// Sending a JSON object
app.get("/user", (req, res) => {
    res.json({
        success: true,
        message: "User fetched successfully",
        user: {
            id: 1,
            name: "Ashmit",
            role: "Backend Developer"
        }
    });
});

// Sending a JSON array
app.get("/users", (req, res) => {
    const users = [
        { id: 1, name: "Ashmit" },
        { id: 2, name: "Rahul" },
        { id: 3, name: "Aman" }
    ];

    res.json({
        success: true,
        count: users.length,
        users
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
