import * as authService from './auth.service.js';
import { validateCreateAdminPayload, validateLoginPayload } from './auth.validation.js';

export async function login(req, res, next) {
  try {
    const payload = validateLoginPayload(req.body);
    const result = await authService.loginAdmin(payload);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function me(req, res, next) {
  try {
    const admin = await authService.getAdminProfile(req.admin.id);
    res.json({ admin });
  } catch (err) {
    next(err);
  }
}

export async function listTeam(_req, res, next) {
  try {
    const members = await authService.listTeamMembers();
    res.json({ members });
  } catch (err) {
    next(err);
  }
}

export async function createTeamMember(req, res, next) {
  try {
    if (req.admin.role !== 'super_admin') {
      return res.status(403).json({ error: 'Only super_admin can create team accounts' });
    }
    const payload = validateCreateAdminPayload(req.body);
    const member = await authService.registerSubAdmin({
      ...payload,
      createdBy: req.admin.id,
    });
    return res.status(201).json({ member });
  } catch (err) {
    return next(err);
  }
}

export async function toggleTeamMember(req, res, next) {
  try {
    if (req.admin.role !== 'super_admin') {
      return res.status(403).json({ error: 'Only super_admin can update team accounts' });
    }
    const member = await authService.setAdminActiveStatus(req.params.id, req.body?.isActive);
    return res.json({ member });
  } catch (err) {
    return next(err);
  }
}
