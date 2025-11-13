const express=require("express");
const router=express.Router();
const wrapAsync=require("../utils/wrapAsync.js");
// const ExpressError=require("../utils/ExpressError.js");
// const {listingSchema}=require("../schema.js");
const Listing=require("../models/listing.js");
const {isLoggedIn,isOwner,validateListing}=require("../middleware.js");

const listingController=require("../controllers/listings.js");
const multer  = require('multer');
const {storage}=require("../cloudConfig.js");
const upload = multer({ storage });


router.route("/")
.get(wrapAsync(listingController.index))
.post(
    isLoggedIn,
upload.single("listing[image]"),
validateListing,
wrapAsync(listingController.createListing)
);



//NEW ROUTE
router.get("/new",isLoggedIn,listingController.renderNewForm
);

router.route("/:id")
.get(wrapAsync(listingController.showListing))
.put(isLoggedIn,isOwner,
    upload.single("listing[image]"),
    validateListing,wrapAsync(listingController.updateListing)
    
)
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing)
);


    



//INDEX ROUTE
//router.get("/",wrapAsync(listingController.index));



    // SHOW ROUTE
// router.get("/:id",wrapAsync(listingController.showListing
// )
// );

//Create Route
//router.post("/",isLoggedIn,validateListing,wrapAsync(listingController.createListing
    // let{title,description,image,price,country,location}=req.body;
//    if(!req.body.listing){
//     throw new ExpressError(400,"Send valid data for listing");
//    }
    //    let result=listingSchema.validate(req.body);
    //    console.log(result);
    //    if(result.error){
    //     throw new ExpressError(400,result.error);
    //    }
     
//));
    
//EDIT ROUTE
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm
));

//UPDATE ROUTE
//router.put("/:id",isLoggedIn,isOwner,validateListing,wrapAsync(listingController.updateListing
     // if(!req.body.listing){
    //     throw new ExpressError(400,"Send valid data for listing");
    //    }
    
//));

//DELETE ROUTE
//router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.destroyListing
//));

module.exports=router; 
