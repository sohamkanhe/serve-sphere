import { Request, Response } from 'express';
import Ngo from '../models/Ngo';

export const getAllNgos = async (req: Request, res: Response) => {
  try {
    const ngos = await Ngo.find({}).select('-password');
    console.log(ngos);
    res.status(200).json(ngos);
  } catch (error) {
    console.error('Error getting all NGOs:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getNgoById = async (req: Request, res: Response) => {
  try {
    const ngo = await Ngo.findById(req.params.id).select('-password');
    if (!ngo) {
      return res.status(404).json({ message: 'NGO not found' });
    }
    res.status(200).json(ngo);
  } catch (error) {
    console.error('Error getting NGO by ID:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
