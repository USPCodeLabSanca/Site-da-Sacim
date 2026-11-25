import { NotImplementedError } from '../../errors/notImplementedError.js';
import type {
  CreateManagementInput,
  CreateMemberInput,
  UpdateManagementInput,
  UpdateMemberInput,
} from './management.types.js';

/** Cadastra uma gestão com seus membros (409 se o ano repetir ou um cargo único repetir). */
export const createManagement = async (_input: CreateManagementInput): Promise<never> => {
  throw new NotImplementedError('Creating a management');
};

/** Busca uma gestão com membros ordenados por cargo (404 se não existir). */
export const getManagement = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Viewing a management');
};

/** Altera os campos enviados; `members` substitui a lista inteira (404 se não existir). */
export const updateManagement = async (
  _id: number,
  _input: UpdateManagementInput,
): Promise<never> => {
  throw new NotImplementedError('Updating a management');
};

/** Apaga a gestão; as pessoas continuam cadastradas (404 se não existir). */
export const deleteManagement = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Deleting a management');
};

/** Cadastra uma pessoa. */
export const createMember = async (_input: CreateMemberInput): Promise<never> => {
  throw new NotImplementedError('Creating a member');
};

/** Busca uma pessoa com seu histórico de gestões (404 se não existir). */
export const getMember = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Viewing a member');
};

/** Altera só os campos enviados de uma pessoa (404 se não existir). */
export const updateMember = async (
  _id: number,
  _input: UpdateMemberInput,
): Promise<never> => {
  throw new NotImplementedError('Updating a member');
};

/** Apaga a pessoa e suas participações em gestões (404 se não existir). */
export const deleteMember = async (_id: number): Promise<never> => {
  throw new NotImplementedError('Deleting a member');
};
