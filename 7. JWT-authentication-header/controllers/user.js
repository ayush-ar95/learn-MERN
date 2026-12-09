const User = require("../models/user");
const { v4: uuidv4 } = require("uuid");
const { setUser } = require("../service/auth");

async function handleUserSignup(req, res) {
    const { name, email, password } = req.body;
    // we can do the validation here like password length, valid email or not...
    // after validation create a user in the database
    await User.create({
        name,
        email,
        password,
    });
    return res.render("home");
}

async function handleUserLogin(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (!user) {
        return res.render("login", { error: "Invalid username or password" });
    }

    // using cookies to pass the token
    // const token = setUser(user);
    // res.cookie("uid", token);
    // return res.redirect("/");

    // using header to pass token

    const token = setUser(user);
    console.log(token);
    return res.json({token});
}

module.exports = {
    handleUserSignup,
    handleUserLogin,
};