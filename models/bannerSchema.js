const mongoose = require('mongoose')


const bannerSchema = mongoose.Schema({
    title:String,
    imageUrl:String,
    link:String,
    active:Boolean,
    createdAt:{type:Date,default:Date.now}
})

module.exports = mongoose.model('banner',bannerSchema);