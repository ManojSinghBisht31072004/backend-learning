const mongoose = require("mongoose");

async function connectDB() {
    await mongoose.connect("mongodb+srv://factfun520_db_user:rdyBOoI6Y8F4x73B@cluster0.qmohfnl.mongodb.net/halley")

    console.log("Connected to DB")
}

module.exports =  {connectDB }