const express = require("express");
const { handleGetAllUsers, handleGetUserById, handleUpdateUserById, handleDeleteUserById, handleCreateNewUser } = require("../controllers/user");

const router = express.Router();

// /api/users --- in this /api/user will be appended from the calling of this router form the index.js file.
router.route("/")
    .get(handleGetAllUsers)
    .post(handleCreateNewUser);

// /api/user/:id --- get, put, delete, patch

router
    .route("/:id")
    .get(handleGetUserById)
    .patch(handleUpdateUserById)
    .delete(handleDeleteUserById);

module.exports = router;
