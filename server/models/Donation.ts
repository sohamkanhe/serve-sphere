
import mongoose, { Document, Schema } from 'mongoose';

export interface IDonation extends Document {
  user: mongoose.Schema.Types.ObjectId;
  ngo: mongoose.Schema.Types.ObjectId;
  amount: number;
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

const donationSchema: Schema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    ngo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Ngo',
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    razorpay_payment_id: {
      type: String,
      required: true,
    },
    razorpay_order_id: {
      type: String,
      required: true,
    },
    razorpay_signature: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Donation = mongoose.model<IDonation>('Donation', donationSchema);

export default Donation;
