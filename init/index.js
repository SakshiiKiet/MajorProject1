// const mongoose=require("mongoose");
// const initData=require("./data.js");
//  const Listing=require("../models/listing.js");

//  const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
 
//  main()
//  .then(()=>{
//      console.log("connected to DB");
//  })
//  .catch((err)=>{
//      console.log(err);
//  });
//  async function main(){
//      await mongoose.connect(MONGO_URL);
//  }

//  const initDB=async()=>{
//     await Listing.deleteMany({});
//     initData.data=initData.data.map((obj)=>({...obj,owner:crrUser._id 
//     }));
//     await Listing.insertMany(initData.data);
//     console.log("data was initialized");
//  }
//  initDB();

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js"); // ✅ make sure this model exists

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  
  // ✅ fetch all users
  const users = await User.find({});
  if (users.length === 0) {
    console.log("⚠️ No users found! Create users first before seeding listings.");
    return;
  }

  // ✅ assign a random owner to each listing
  const listingsWithOwners = initData.data.map((obj) => {
    const randomUser = users[Math.floor(Math.random() * users.length)];
    return { ...obj, owner: randomUser._id };
  });

  await Listing.insertMany(listingsWithOwners);
  console.log("✅ Data was initialized with random owners.");
};

initDB();
