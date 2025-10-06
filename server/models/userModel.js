const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const validator = require('validator')

const UserSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,'Name is required'],
        trim:true,
        minlength:[3,'Name must be atleast  3 characters long']
    },
    email:{
        type:String,
        required:[true,'Email is required'],
        unique:true,
        lowercase:true,
        validate:[validator.isEmail,"please Enter a valid Email"],
        trim:true
    },
    role:{
        type:String,
        enum:['user','admin','librarian'],
        default:'user'
    },
    password:{
        type:String,
        required:true,
        minlength:[6,'password must be atleast contain  6 characters'],
        select:false
    },
    status:{
        type:String,
        enum:['active','inactive','suspend','pending'],
        default:'active'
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

UserSchema.index({email:1},{unique:true});

UserSchema.pre('save',async function(next) {
    if (!this.isModified('password')) return next();
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password,salt)
    next();
})

UserSchema.methods.matchPassword = async function(enteredPassword) {
    return await bcrypt.compare(enteredPassword,this.password)
}

module.exports = mongoose.model('User',UserSchema)