import type { RequestHandler } from 'express';
import { parseId } from '../../helpers/parseId.js';
import * as contactService from './contact.service.js';
import type {
  CreateContactChannelInput,
  UpdateContactChannelInput,
} from './contact.types.js';

/** POST /api/contact — responde 201 com o canal criado. */
export const createContactChannel: RequestHandler = async (req, res) =>
  res
    .status(201)
    .json(
      await contactService.createContactChannel(req.body as CreateContactChannelInput),
    );

/** GET /api/contact/:id */
export const getContactChannel: RequestHandler = async (req, res) =>
  res.json(await contactService.getContactChannel(parseId(req.params.id)));

/** PATCH /api/contact/:id */
export const updateContactChannel: RequestHandler = async (req, res) =>
  res.json(
    await contactService.updateContactChannel(
      parseId(req.params.id),
      req.body as UpdateContactChannelInput,
    ),
  );

/** DELETE /api/contact/:id — responde 204. */
export const deleteContactChannel: RequestHandler = async (req, res) => {
  await contactService.deleteContactChannel(parseId(req.params.id));
  return res.status(204).send();
};
