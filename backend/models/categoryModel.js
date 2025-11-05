const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required:[true,'Category name is required'],
        unique:true,
        trim:true,
        maxlength:[32,'Category name must be less than 32 characters'] ,
        minlength:[2,'Category name must be at least 2 characters']
    },
    description: {
        type: String,
          trim:true,
    },
    image:{
        type:String,
    } 
});

module.exports = mongoose.model('Category', categorySchema);