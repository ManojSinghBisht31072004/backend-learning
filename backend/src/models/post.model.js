const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
    image:String,
    caption:String
})

const postModel = mongoose.model("post",postSchema)

/*
"post" -> only tell what name in which data is store 

post ={
image:string,
caption:string
}
user={
name :  string,
email : string,
passwrod : string,
posts : [post1,post2,post3]
}
*/ 

module.exports = postModel;