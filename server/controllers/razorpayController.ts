
import { Request, Response } from 'express';
import Razorpay from 'razorpay';
import Ngo from '../models/Ngo';
import Donation from '../models/Donation';
import User from '../models/User';

export const createOrder = async (req: Request, res: Response) => {
  const { amount, ngoId } = req.body;
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const ngo = await Ngo.findById(ngoId);

  if (!ngo) {
    return res.status(404).json({ message: 'NGO not found' });
  }

  if (!ngo.razorpay_api_key || !ngo.razorpay_api_secret) {
    return res.status(400).json({ message: 'NGO has not configured Razorpay' });
  }

  const instance = new Razorpay({
    key_id: ngo.razorpay_api_key,
    key_secret: ngo.razorpay_api_secret,
  });

  const options = {
    amount: amount * 100, // amount in the smallest currency unit
    currency: 'INR',
    receipt: `receipt_order_${new Date().getTime()}`,
  };

  try {
    const order = await instance.orders.create(options);
    res.json({ ...order, key_id: ngo.razorpay_api_key });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong' });
  }
};

export const verifyPayment = async (req: Request, res: Response) => {
  const { razorpay_payment_id, razorpay_order_id, razorpay_signature, amount, ngoId } = req.body;
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const ngo = await Ngo.findById(ngoId);

  if (!ngo) {
    return res.status(404).json({ message: 'NGO not found' });
  }

  const donation = new Donation({
    user: user._id,
    ngo: ngo._id,
    amount,
    razorpay_payment_id,
    razorpay_order_id,
    razorpay_signature,
  });

  await donation.save();

  res.json({ message: 'Payment successful' });
};

export const getDonationHistory = async (req: Request, res: Response) => {
  const user = await User.findById(req.user.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const donations = await Donation.find({ user: user._id }).populate('ngo', 'name');

  res.json(donations);
};

export const getNgoDonationHistory = async (req: Request, res: Response) => {
  const ngo = await Ngo.findById(req.user.id);

  if (!ngo) {
    return res.status(404).json({ message: 'NGO not found' });
  }

  const donations = await Donation.find({ ngo: ngo._id }).populate('user', 'name');

  res.json(donations);
};
