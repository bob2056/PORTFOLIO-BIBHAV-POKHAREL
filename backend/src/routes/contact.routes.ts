import { Router } from 'express';
import { body } from 'express-validator';
import {
  submitContact,
  getContactMessages,
  updateContactStatus,
  deleteContactMessage,
} from '../controllers/contact.controller';
import { authenticate } from '../middleware/auth.middleware';
import { rateLimit } from '../middleware/rateLimit.middleware';

const router = Router();

router.post(
  '/',
  rateLimit(5, 15 * 60 * 1000),
  [
    body('name')
      .isString()
      .withMessage('Name must be text')
      .trim()
      .notEmpty()
      .withMessage('Name is required')
      .isLength({ max: 100 })
      .withMessage('Name must not exceed 100 characters'),
    body('email')
      .isString()
      .withMessage('Please provide a valid email address')
      .trim()
      .isEmail()
      .withMessage('Please provide a valid email address'),
    body('subject')
      .isString()
      .withMessage('Subject must be text')
      .trim()
      .notEmpty()
      .withMessage('Subject is required')
      .isLength({ max: 200 })
      .withMessage('Subject must not exceed 200 characters'),
    body('message')
      .isString()
      .withMessage('Message must be text')
      .trim()
      .notEmpty()
      .withMessage('Message is required')
      .isLength({ min: 10, max: 5000 })
      .withMessage('Message must be between 10 and 5000 characters'),
  ],
  submitContact
);

router.get('/', authenticate, getContactMessages);
router.put('/:id/status', authenticate, updateContactStatus);
router.delete('/:id', authenticate, deleteContactMessage);

export default router;
