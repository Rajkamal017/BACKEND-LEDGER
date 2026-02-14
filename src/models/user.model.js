const mongoose = require("mongoose")
const bcrypt = require("bcryptjs")
const validator = require('validator')

const userSchema = new mongoose.Schema({
    email : {
        type: String,
        unique: true,
        required : [true, "Email is required to creating a user"],
        trim : true,
        lowercase : true,
        validate: [validator.isEmail, 'Invalid email address']
    },
    name : {
        type: String,
        required : [true, "Name is required for creating an account"]
    },
    password :{
        type: String,
        required : [true, "password is required for creating an account"],
        minlength : [6, "password should contain more than 6 character"],
        select : false
    },
    systemUser :{
        type : Boolean,
        default : false,
        immutable : true,
        select : false
    }
}, {
    timestamps: true
})

userSchema.pre("save",async function(){

    if(!this.isModified("password")){
        return
    }

    const hash = await bcrypt.hash(this.password, 10)
    this.password = hash

    return 
})

userSchema.methods.comparePassword = async function (password){

    console.log(password, this.password)
    
    return await bcrypt.compare(password, this.password)
}

const userModel = mongoose.model("user", userSchema)

module.exports = userModel