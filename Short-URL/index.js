const express = require("express");
const path = require("path");
const urlRoute = require("./routes/url");
const getRoute = require("./routes/getRoute");
const staticRoute = require("./routes/staticRouter");
const { connectToMongoDB } = require("./connect");

const app = express();
const PORT = 8004;

connectToMongoDB("mongodb://localhost:27017/short-url")
    .then(() => console.log("Mongodb connected at Port: 27017"))
    .catch(err => console.log(err));

// we tell express which engine we are using.
app.set("view engine", "ejs");
// where are all my views, for this we use path (builtin in express)
app.set("views", path.resolve("./views"));


// to parse json data
app.use(express.json());
// to parse form data
app.use(express.urlencoded({ extended: false }));

app.use("/", staticRoute); // this will be visible on homepage, so it is static
app.use("/url", urlRoute); // this will handle the creation and analytics of routes.
app.use("/getUrl", getRoute); // this will handle fetching of url.

// Catch-all 404 handler (MUST be placed AFTER all other routes)
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));