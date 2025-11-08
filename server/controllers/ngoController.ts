import { Request, Response } from 'express';
import Ngo from '../models/Ngo';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

export const loginNgo = async (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Please provide username and password' });
  }

  try {
    const ngo = await Ngo.findOne({
      $or: [{ username }, { email: username }]
    });

    if (!ngo) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = password === ngo.password;

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const payload = {
      id: ngo.id,
      role: 'ngo',
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
      expiresIn: '1h',
    });

    res.status(200).json({ token });
  } catch (error) {
    console.error('Error logging in NGO:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getNgoProfile = async (req: Request, res: Response) => {
  // The user ID should be available from the token middleware
  const ngoId = (req as any).user.id;

  try {
    const ngo = await Ngo.findById(ngoId).select('-password');
    if (!ngo) {
      return res.status(404).json({ message: 'Ngo not found' });
    }
    res.status(200).json(ngo);
  } catch (error) {
    console.error('Error getting NGO profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateNgoProfile = async (req: Request, res: Response) => {
  console.log(req.body);
  const ngoId = (req as any).user.id;
  const { name, about, projects, profileImage, volunteerFormLink, cause, location } = req.body;

  try {
    const updatedNgo = await Ngo.findByIdAndUpdate(
      ngoId,
      { name, about, projects, profileImage, volunteerFormLink, cause, location },
      { new: true }
    ).select('-password');

    if (!updatedNgo) {
      return res.status(404).json({ message: 'Ngo not found' });
    }

    res.status(200).json(updatedNgo);
  } catch (error) {
    console.error('Error updating NGO profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateNgoRazorpayCredentials = async (req: Request, res: Response) => {
  const ngoId = (req as any).user.id;
  const { razorpay_api_key, razorpay_api_secret } = req.body;

  try {
    const updatedNgo = await Ngo.findByIdAndUpdate(
      ngoId,
      { razorpay_api_key, razorpay_api_secret },
      { new: true }
    ).select('-password');

    if (!updatedNgo) {
      return res.status(404).json({ message: 'Ngo not found' });
    }

    res.status(200).json(updatedNgo);
  } catch (error) {
    console.error('Error updating NGO Razorpay credentials:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
