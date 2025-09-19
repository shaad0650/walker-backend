import jwt from 'jsonwebtoken';
export const generateAccessToken = (user) => {
    return jwt.sign(
      { sub: user._id.toString(), role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '15m' }
    );
  };
  
export const generateRefreshToken = (user) => {
    return jwt.sign(
      { sub: user._id.toString() },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
  };