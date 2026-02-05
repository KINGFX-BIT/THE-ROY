import express from 'express';
import {
  getUsers,
  getUserById,
  updateUserProfile,
  addAddress,
  updateAddress,
  deleteAddress,
  deleteUser,
  updateUserRole
} from '../controllers/userController.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

router.route('/')
  .get(protect, admin, getUsers);

router.route('/profile')
  .put(protect, updateUserProfile);

router.route('/address')
  .post(protect, addAddress);

router.route('/address/:addressId')
  .put(protect, updateAddress)
  .delete(protect, deleteAddress);

router.route('/:id')
  .get(protect, admin, getUserById)
  .delete(protect, admin, deleteUser);

router.route('/:id/role')
  .put(protect, admin, updateUserRole);

export default router;
