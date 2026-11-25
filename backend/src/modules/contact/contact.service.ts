import { NotImplementedError } from '../../errors/notImplementedError.js';
import type {
  CreateContactChannelInput,
  UpdateContactChannelInput,
} from './contact.types.js';

/** Cadastra um canal, normalizando Instagram para "@perfil" e e-mail para minúsculas. */
export const createContactChannel = async (
  _input: CreateContactChannelInput,
): Promise<never> => {
  throw new NotImplementedError('Creating a contact channel');
};

/** Busca um canal pelo id, com a `url` pronta (404 se não existir). */
export const getContactChannel = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Viewing a contact channel');
};

/** Altera só os campos enviados, inclusive ativar/desativar (404 se não existir). */
export const updateContactChannel = async (
  _id: number,
  _input: UpdateContactChannelInput,
): Promise<never> => {
  throw new NotImplementedError('Updating a contact channel');
};

/** Remove um canal (404 se não existir). */
export const deleteContactChannel = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Deleting a contact channel');
};
