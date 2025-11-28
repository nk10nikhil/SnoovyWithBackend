// src/lib/auth.test.js
import { generateToken, verifyToken } from './auth';
import jwt from 'jsonwebtoken';

// Mock environment variables
process.env.JWT_SECRET = 'test-secret';

describe('Auth Utilities', () => {
  it('should generate a valid JWT token', () => {
    const userId = '12345';
    const token = generateToken(userId);
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    expect(decoded.id).toBe(userId);
  });

  it('should verify a valid token', () => {
    const userId = '12345';
    const token = generateToken(userId);
    const decoded = verifyToken(token);
    expect(decoded.id).toBe(userId);
  });

  it('should return null for invalid token', () => {
    const invalidToken = 'invalid.token.string';
    const result = verifyToken(invalidToken);
    expect(result).toBeNull();
  });
});
