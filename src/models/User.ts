import  {Schema, models, model } from 'mongoose';

const userSchema = new Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    role: {
        type: String,
        enum: ['Admin', 'Editor', 'Author'],
        default: 'Author',
        required: true,
    },
    refreshToken: {type: String, default: null},
    lastLogin: {type: Date, default: null},
    createdAt: {type: Date, default: Date.now},
    updatedAt: {type: Date, default: Date.now},
})

// Update the updatedAt field before saving
userSchema.pre('save', function(next: (err?: Error) => void) {
    this.updatedAt = new Date();
    next();
});

const User = models.User || model('User', userSchema);

export default User;