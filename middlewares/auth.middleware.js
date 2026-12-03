/**
 * Authenticate requests with Firebase ID tokens.
 * The Firebase UID is the trusted owner identity used by trip queries.
 */
import { firebaseAdmin } from '../services/firebaseAdmin.js';

export const auth = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  const token = authorization.slice('Bearer '.length).trim();
  if (!token) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  try {
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(token);
    req.user = {
      uid: decodedToken.uid,
      email: decodedToken.email,
    };
    return next();
  } catch (error) {
    console.error('Firebase token verification failed.', error);
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
};
