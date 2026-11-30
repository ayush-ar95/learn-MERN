const express = require("express");
const urlRoute = require("./routes/url");
const getRoute = require("./routes/getRoute");
const { connectToMongoDB } = require("./connect");

const app = express();
const PORT = 8004;

connectToMongoDB("mongodb://localhost:27017/short-url")
    .then(() => console.log("Mongodb connected at Port: 27017"))
    .catch(err => console.log(err));

app.use(express.json());

app.use("/", getRoute);
app.use("/url", urlRoute);

app.listen(PORT, () => console.log(`Server started at PORT: ${PORT}`));