
import jwt from 'jsonwebtoken';
import { User } from '../models/userModel.js';
export const isAuth = async(req, res, next) => {
    try {
        const token = req.cookies.token;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized, no token'
            });
        }

        const decoded: any = jwt.verify(token, process.env.JWT_SECRET as string);
        if(!decoded) {
            return res.status(401).json({
                success: false,
                message: 'Not authorized, token invalid'
            });
        }
        (req as any).user = await User.findById(decoded.id);
        next();
    } catch (error) {
        res.status(401).json({
            success: false,
            message: 'Not authorized, token failed'
        });
        
    }
}