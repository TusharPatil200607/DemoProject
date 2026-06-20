const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner,validateListing} = require("../middleware.js");

const ListingController = require("../controllers/listings");
const multer = require('multer');
const {storage} = require ("../cloudConfig.js");  
const upload = multer({storage });

router
  .route("/")
  .get(wrapAsync(ListingController.index))

  .post(
    isLoggedIn,
    upload.single('listing[image]'),
    validateListing,
    wrapAsync(ListingController.CreateListings)
   );
// New Route
router.get("/new", isLoggedIn,ListingController.renderNewForm);

router.route("/:id")
  .get( wrapAsync(ListingController.ShowListings))
  .put(isLoggedIn,isOwner, upload.single('listing[image]'), validateListing, wrapAsync(ListingController.UpdateListings))
  .delete(isLoggedIn, isOwner, wrapAsync(ListingController.DeleteListings));


// Edit Route
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(ListingController.renderEdit));

module.exports = router;