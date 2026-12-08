const express = require("express");
const { connectMongoDb } = require("./connection");
const { logReqRes } = require("./middlewares/index");

const userRouter = require("./routes/user");

const app = express();
const PORT = 8002;

// Built-in Middleware: Parses URL-encoded form data into req.body
app.use(express.urlencoded({ extended: false }));
// user defined middleware for logging in log file.
app.use(logReqRes("log.txt"));

// connection with database - localhost/database_name (it will return promise)
connectMongoDb('mongodb://localhost:27017/learn')
    .then(() => console.log(`mongodb connected at ${27017}`))
    .catch(err => console.log("Mongo connection error", err));

// all the router are here
app.use("/api/user", userRouter);

app.listen(PORT, () => { console.log(`Server started at ${PORT}`) });

