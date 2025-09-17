import { Request, Response, NextFunction } from 'express';

const requestValidator = (req: Request, res: Response, next: NextFunction) => {
  const allowedMethods = ['POST', 'GET'];
  if (!allowedMethods.includes(req.method)) {
    return res.status(405).json({ message: 'Method Not Allowed' });
  }

  if (req.method === 'POST' && req.get('content-type') !== 'application/json') {
    return res.status(415).json({ message: 'Unsupported Media Type' });
  }

  if (req.method === 'POST' && JSON.stringify(req.body).length > 1000) {
    return res.status(413).json({ message: 'Payload Too Large' });
  }

  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - IP: ${req.ip}`);
  next();
};

export default requestValidator;