const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");

// methods
const { connectToMongoDB } = require("./connect");
const { checkForAuthentication, restrictTo } = require("./middlewares/auth");

// routes
const urlRoute = require("./routes/url");
const staticRoute = require("./routes/staticRouter");
const userRoute = require("./routes/user");

const app = express();
const PORT = 8004;

connectToMongoDB("mongodb://localhost:27017/user-authentication")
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
// to parse cookies
app.use(cookieParser());

// this will check weather a user is authentic or not.
app.use(checkForAuthentication);

app.use("/", staticRoute); // this will be visible on homepage, so it is static
// inline middleware.
app.use("/url", restrictTo(["NORMAL"]), urlRoute); // this will handle the creation, analytics of routes and fetching of url.
app.use("/user", userRoute); // this will handle login and signup of user.

// Catch-all 404 handler (MUST be placed AFTER all other routes)
app.use((req, res) => {
    res.status(404).json({ error: `Route ${req.originalUrl} not found` });
});

app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));