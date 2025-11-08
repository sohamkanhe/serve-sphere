import mongoose, { Document, Schema } from 'mongoose';

export interface IProject extends Document {
  name: string;
  description: string;
  images: string[];
}

export interface INgo extends Document {
  name: string;
  email: string;
  username: string;
  password?: string;
  about?: string;
  projects?: IProject[];
  profileImage?: string;
  volunteerFormLink?: string;
  razorpay_api_key?: string;
  razorpay_api_secret?: string;
  cause?: string[];
  location?: string[];
}

const ProjectSchema: Schema = new Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  images: { type: [String], required: true },
});

const NgoSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  username: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  about: {
    type: String,
  },
  projects: {
    type: [ProjectSchema],
  },
  profileImage: {
    type: String,
  },
  volunteerFormLink: {
    type: String,
  },
  razorpay_api_key: {
    type: String,
  },
  razorpay_api_secret: {
    type: String,
  },
  cause: {
    type: [String],
  },
  location: {
    type: [String],
  },
}, {
  timestamps: true,
});

export default mongoose.model<INgo>('Ngo', NgoSchema);
