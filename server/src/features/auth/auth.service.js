import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../../shared/config/env.js';
import * as authRepo from './auth.repo.js';

/**
 * Authenticates an admin account and signs a 7-day JWT token.
 */
export async function loginAdmin({ username, password }, repo = authRepo) {
  const admin = await repo.findAdminByUsername(username);
  if (!admin || !admin.is_active) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const matches = await bcrypt.compare(password, admin.password_hash);
  if (!matches) {
    const err = new Error('Invalid credentials');
    err.status = 401;
    throw err;
  }

  const token = jwt.sign(
    { id: admin.id, username: admin.username, role: admin.role },
    env.jwtSecret,
    { expiresIn: '7d' }
  );

  return {
    token,
    admin: {
      id: admin.id,
      username: admin.username,
      role: admin.role,
      permissions: admin.permissions,
    },
  };
}

export async function getAdminProfile(id, repo = authRepo) {
  const admin = await repo.findAdminById(id);
  if (!admin || !admin.is_active) {
    const err = new Error('Admin account not found');
    err.status = 404;
    throw err;
  }
  return admin;
}

export async function listTeamMembers(repo = authRepo) {
  return repo.listAdmins();
}

export async function registerSubAdmin({ username, password, role, permissions, createdBy }, repo = authRepo) {
  const existing = await repo.findAdminByUsername(username);
  if (existing) {
    const err = new Error('Username already exists');
    err.status = 409;
    throw err;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  return repo.createAdmin({ username, passwordHash, role, permissions, createdBy });
}

export async function setAdminActiveStatus(id, isActive, repo = authRepo) {
  const updated = await repo.updateAdminActive(id, Boolean(isActive));
  if (!updated) {
    const err = new Error('Admin account not found');
    err.status = 404;
    throw err;
  }
  return updated;
}
