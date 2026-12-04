const User = require("../models/user");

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

module.exports = {
    handleUserSignup,
};