import mongoos, { Schema } from 'mongoose';
import bcrypt from "bcrypt";

const userSchema = new Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true, 
        minLength: 1,
        maxLength: 30
    },
    password: {
        type: String,
        required: true,
        minLength: 6,
        maxLength: 50
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    }
}, 

{
    timestamps: true,
});

// before saving a password you need to hash it
userSchema.pre("save", async function () {
    if(!this.isModified("password")) return;
    this.password = await bcrypt.hash(this.password, 10);

});

//compare password func
userSchema.methods.comparePassword = async function (password) {
    return await bcrypt.compare(password, this.password)
}
    

export const User = mongoos.model('User', userSchema);