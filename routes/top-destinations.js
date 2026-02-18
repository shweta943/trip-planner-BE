import express from 'express';
import { getTopDestinations } from '../controllers/top-destinations.controller.js';

const router = express.Router();

router.get('/top-destinations', getTopDestinations);
 
export default router;