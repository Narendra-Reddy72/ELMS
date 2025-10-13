const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:[true,'Title is required'],
        trim:true,
        index:true
    },
    author:{
        type:String,
        required:[true,'Author is required'],
        lowercase:true,
        trim:true,
        index:true 
    },
    pages:{
        type:Number,
        required:[true,'Pages are required'],
        min:[1,'page must be Atleast 1']
    },
    image:{
        type:String,
        required:[true,'image is required']
    },
    publishedAt:{
        type:Date,
        default:Date.now
    },
    isbn:{
        type:Number,
        required:[true,'ISBN Number is required'],
        unique:true
    },
    genre:{
        type:[String],
        enum:['programming','science','maths','fiction','horror','mythology'],
        default:[]
    },
    issuedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        default:null
    },
    issuedAt:{
        type:Date,
        default:null
    },
    addedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },
    isDeleted:{
        type:Boolean,
        default:false
    },
    deletedAt:{
        type:Date,
        default:null
    }

},{timestamps:true})

bookSchema.index({title:1})
bookSchema.index({author:1,genre:1})
bookSchema.index({title:"text",author:"text",genre:"text"})

bookSchema.statics.getActiveBooksWithUsers = async function(){
     return this.find({isDeleted:false})
     .populate('issuedBy')
     .sort('-publishedAt')
     
}

bookSchema.methods.softDelete = async function() {
    this.isDeleted = true,
    this.deletedAt = new Date(),
    await this.save()
    return this
}

bookSchema.methods.restore = async function() {
    this.isDeleted = false,
    this.deletedAt = null,
    await this.save()
    return this
}

bookSchema.methods.issuedBook = async function(userId) {
    this.issuedBy = userId,
    this.iussedAt = new Date(),
    await this.save()
    return this.populate('issuedBy')
}
bookSchema.methods.returnBook = async function() {
    this.issuedBy = null,
    this.iussedAt =null,
    await this.save();
    return this;
}

module.exports = mongoose.model('Book',bookSchema);