const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { isLoggedIn, saveRedirectUrl } = require("../middleware.js");



const UserController = require("../controllers/users.js");

router.get("/signup",UserController.renderSignupForm);

router.post(
    "/signup",
    wrapAsync(UserController.signup)
);


router.get("/login", UserController.renderLoginForm);

router.post(
  "/login",
  saveRedirectUrl,
  passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
  }),
  UserController.login
);



router.get("/logout", UserController.renderLogoutForm);

module.exports = router;
