import express from 'express';
import { bookConsultation } from '../controllers/bookingController.js';
import { validateBooking } from '../middleware/validateBooking.js';

const router = express.Router();

router.post('/book-consultation', validateBooking, bookConsultation);

export default router;
