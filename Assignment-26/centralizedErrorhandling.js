const express = require("express");

const app = express();

app.get("/user", (req, res, next) => {
    try {
        // Simulating an application error
        throw new Error("Something went wrong");
    } catch (error) {
        next(error);
    }
});

// 404 middleware
app.use((req, res, next) => {
    const error = new Error("Route not found");

    error.status = 404;

    next(error);
});

// Centralized error-handling middleware
app.use((err, req, res, next) => {
    const statusCode = err.status || 500;

    res.status(statusCode).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});