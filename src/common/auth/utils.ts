import jwt from 'jsonwebtoken';
import { CONFIG } from '../config';
import { AuthUser } from './middleware';

export const generateToken = (payload: AuthUser): string => {
  return jwt.sign(payload, CONFIG.JWT_SECRET, { expiresIn: '1h' });
};

export const verifyToken = (token: string): AuthUser => {
  return jwt.verify(token, CONFIG.JWT_SECRET) as AuthUser;
};