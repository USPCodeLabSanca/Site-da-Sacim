import type { ManagementRole } from '@prisma/client';

/** Nome de exibição de cada cargo. */
export const MANAGEMENT_ROLE_LABELS: Record<ManagementRole, string> = {
  PRESIDENT: 'Presidente',
  VICE_PRESIDENT: 'Vice-Presidente',
  AUXILIARY: 'Auxiliar',
  MEMBER: 'Membro',
};

/** Cargos com no máximo uma pessoa por gestão. */
export const SINGLE_HOLDER_ROLES: readonly ManagementRole[] = [
  'PRESIDENT',
  'VICE_PRESIDENT',
];

export interface ManagementMemberInput {
  memberId: number;
  /** Padrão: MEMBER. */
  role?: ManagementRole;
}

export interface CreateManagementInput {
  year: number;
  description?: string | null;
  /** Se true, vira a gestão atual. */
  isCurrent?: boolean;
  members?: ManagementMemberInput[];
}

export type UpdateManagementInput = Partial<CreateManagementInput>;

export interface CreateMemberInput {
  name: string;
  /** Ex.: "BCC 2024". */
  cohort: string;
  joinedYear?: number | null;
  photoUrl?: string | null;
}

export type UpdateMemberInput = Partial<CreateMemberInput>;
