import type { RequestHandler } from 'express';
import { parseId } from '../../helpers/parseId.js';
import * as managementService from './management.service.js';
import type {
  CreateManagementInput,
  CreateMemberInput,
  UpdateManagementInput,
  UpdateMemberInput,
} from './management.types.js';

/** POST /api/managements — responde 201 com a gestão criada. */
export const createManagement: RequestHandler = async (req, res) =>
  res
    .status(201)
    .json(await managementService.createManagement(req.body as CreateManagementInput));

/** GET /api/managements/:id */
export const getManagement: RequestHandler = async (req, res) =>
  res.json(await managementService.getManagement(parseId(req.params.id)));

/** PATCH /api/managements/:id */
export const updateManagement: RequestHandler = async (req, res) =>
  res.json(
    await managementService.updateManagement(
      parseId(req.params.id),
      req.body as UpdateManagementInput,
    ),
  );

/** DELETE /api/managements/:id — responde 204. */
export const deleteManagement: RequestHandler = async (req, res) => {
  await managementService.deleteManagement(parseId(req.params.id));
  return res.status(204).send();
};

/** POST /api/members — responde 201 com a pessoa criada. */
export const createMember: RequestHandler = async (req, res) =>
  res.status(201).json(await managementService.createMember(req.body as CreateMemberInput));

/** GET /api/members/:id */
export const getMember: RequestHandler = async (req, res) =>
  res.json(await managementService.getMember(parseId(req.params.id)));

/** PATCH /api/members/:id */
export const updateMember: RequestHandler = async (req, res) =>
  res.json(
    await managementService.updateMember(
      parseId(req.params.id),
      req.body as UpdateMemberInput,
    ),
  );

/** DELETE /api/members/:id — responde 204. */
export const deleteMember: RequestHandler = async (req, res) => {
  await managementService.deleteMember(parseId(req.params.id));
  return res.status(204).send();
};
