const { getUser } = require("../service/auth")

// this function soft check the user
// authentication using header.
// function checkForAuthentication(req, res, next) {
//     const authorizationHeaderValue = req.headers["authorization"];
//     req.user = null;

//     if (!authorizationHeaderValue || !authorizationHeaderValue.startsWith("Bearer"))
//         return next();

//     const token = authorizationHeaderValue.split("Bearer ")[1];
//     const user = getUser(token);
//     req.user = user;
//     return next();
// }

// authentication using cookies.
function checkForAuthentication(req, res, next) {
    const tokenCookie = req.cookies?.token;
    req.user = null;
    if (!tokenCookie) return next();

    const user = getUser(tokenCookie);
    req.user = user;
    return next();
}

// roles - Admin, normal user .... roles will be an array.
// this function restricts the user - authorization
function restrictTo(roles = []) {
    return function (req, res, next) {
        if (!req.user) return res.redirect("/login");
        if (!roles.includes(req.user.role)) return res.end("UnAuthorized");

        return next();
    };
}

module.exports = {
    checkForAuthentication,
    restrictTo
}