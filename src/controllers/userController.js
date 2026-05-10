import mongoose from 'mongoose';
import { userService } from '../services/userService.js';

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

export const userController = {
  async getAll(req, res, next) {
    try {
      const users = await userService.getAll();
      res.json(users);
    } catch (error) {
      next(error);
    }
  },

  async getById(req, res, next) {
    try {
      if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid user id' });
      }

      const user = await userService.getById(req.params.id);

      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(user);
    } catch (error) {
      next(error);
    }
  },

  async create(req, res, next) {
    try {
      const newUser = await userService.create(req.body);
      res.status(201).json(newUser);
    } catch (error) {
      next(error);
    }
  },

  async update(req, res, next) {
    try {
      if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid user id' });
      }

      const updatedUser = await userService.update(req.params.id, req.body);

      if (!updatedUser) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.json(updatedUser);
    } catch (error) {
      next(error);
    }
  },

  async remove(req, res, next) {
    try {
      if (!isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: 'Invalid user id' });
      }

      const deletedUser = await userService.remove(req.params.id);

      if (!deletedUser) {
        return res.status(404).json({ message: 'User not found' });
      }

      res.status(204).end();
    } catch (error) {
      next(error);
    }
  }
};
