import mongoose, { Document, Schema } from 'mongoose';

export interface INgo extends Document {
  name: string;
  email: string;
  username: string;
  password?: string;
  about?: string;
  projects?: string;
  profileImage?: string;
  gallery?: string[];
}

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
    type: String,
  },
  profileImage: {
    type: String,
  },
  gallery: {
    type: [String],
  },
}, {
  timestamps: true,
});

export default mongoose.model<INgo>('Ngo', NgoSchema);
