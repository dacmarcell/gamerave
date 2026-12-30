import { NextFunction, Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config/jwt';

// O id do usuario vem do token assinado, nunca do corpo ou da URL.
export function requireAuth(
  request: Request,
  response: Response,
  next: NextFunction
) {
  const [scheme, token] = (request.headers.authorization || '').split(' ');

  try {
    if (scheme !== 'Bearer' || !token) throw new Error('Missing token');

    const payload = jwt.verify(token, JWT_SECRET, {
      algorithms: ['HS256']
    }) as jwt.JwtPayload;
    if (typeof payload.userId !== 'number') throw new Error('Invalid token');

    response.locals.userId = payload.userId;
  } catch {
    response.status(401).json({ message: 'Unauthorized' });
    return;
  }

  next();
}
