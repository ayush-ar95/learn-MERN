const express = require("express");
const multer = require("multer");
const path = require("path");
const PORT = 8003;

const app = express();

app.set("view engine", "ejs");
app.set("views", path.resolve("./views"));

// this is also a middleware, a destination folder for uploaded files.
// const upload = multer({ dest: "uploads/" });

// to read the file we will use multer storage.
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        return cb(null, "./uploads");
    },
    filename: function (req, file, cb) {
        return cb(null, `${Date.now()}-${file.originalname}`);
    },
});

// upload object
const upload = multer({ storage: storage });

app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    return res.render("homepage");
})

app.post("/upload", upload.single("profileImage"), (req, res) => {

    console.log(req.body);
    console.log(req.file);

    return res.redirect("/");
})

app.listen(PORT, () => { console.log(`Server started at PORT: ${PORT}`) });