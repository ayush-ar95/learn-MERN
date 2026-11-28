// route - user 
// perform all http methods

// connect with db using mongoose

// we need to define a schema in our mongoose to define the structure(model) and using this model we perform curd operations. 

const mongoose = require("mongoose");
const express = require("express");

const app = express();
const PORT = 8001;

// Built-in Middleware: Parses URL-encoded form data into req.body
app.use(express.urlencoded({ extended: false }));

// connection with database - localhost/database_name (it will return promise)
mongoose.connect('mongodb://localhost:27017/learn')
    .then(() => console.log(`mongodb connected at ${27017}`))
    .catch(err => console.log("Mongo Connection Error", err));

// mongoose schemas
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
    },
    lastName: {
        type: String,
        required: false,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    gender: {
        type: String,
        required: true,
        enum: ["male", "female"],
        default: "prefer not to say"
    },
    job_description: {
        type: String,
        required: false,
    }
}, { timestamps: true });

// mongoose model
const User = mongoose.model('user', userSchema);

// user routes
// /api/users
app.get("/api/users", async (req, res) => {
    const allDbUsers = await User.find({});
    return res.status(200).send(allDbUsers);
})

app.post("/api/users", async (req, res) => {
    const body = req.body;
    if (!body || !body.firstName || !body.lastName || !body.email || !body.gender || !body.job_description) {
        return res.status(400).json({ msg: "All fields are required" });
    }
    const result = await User.create({
        firstName: body.firstName,
        lastName: body.lastName,
        email: body.email,
        gender: body.gender,
        job_description: body.job_description
    });

    console.log(result);
    return res.status(201).json({ msg: `user added ${result.id}` });
})

// /api/users/:id
// get, put, delete, patch

app.route("/app/user/:id")
    .get(async (rep, res) => {
        const user = await User.findById(rep.params.id);
        if (!user)
            return res.status(404).json({ msg: "User not found" });
        return res.status(200).json(user);
    })
    .patch(async (rep, res) => {
        await User.findByIdAndUpdate(rep.params.id, { lastName: "changed" });
        return res.status(200).json({ msg: "values changes" });
    })
    .delete(async (rep, res) => {
        await User.findByIdAndDelete(rep.params.id);
        return res.status(200).json({ msg: "user deleted" });
    })

app.listen(PORT, () => { console.log(`Server started at ${PORT}`) });

