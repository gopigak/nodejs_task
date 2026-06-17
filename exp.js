import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Server is connected");
});

app.listen(5000, () => {
    console.log("Server is running successfully");
});