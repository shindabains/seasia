import { Schema, models, model } from 'mongoose';

const userPersonalDetailsSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true,
  },
  avatar: {
    type: String,
    default: null,
  },
  firstName: {
    type: String,
    default: '',
  },
  lastName: {
    type: String,
    default: '',
  },
  designation: {
    type: String,
    default: '',
  },
  officeEmail: {
    type: String,
    default: '',
  },
  description: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Update the updatedAt field before saving
userPersonalDetailsSchema.pre('save', function(next: (err?: Error) => void) {
  this.updatedAt = new Date();
  next();
});

const UserPersonalDetails = models.UserPersonalDetails || model('UserPersonalDetails', userPersonalDetailsSchema);

export default UserPersonalDetails;

