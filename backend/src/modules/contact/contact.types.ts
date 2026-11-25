import type { ContactChannelType } from '@prisma/client';

/** INSTAGRAM: `value` é o @ do perfil. EMAIL: `value` é o endereço. */
export interface CreateContactChannelInput {
  type: ContactChannelType;
  value: string;
  isActive?: boolean;
}

export type UpdateContactChannelInput = Partial<CreateContactChannelInput>;

/** Resposta da API, com `url` pronta para o link (instagram.com/... ou mailto:...). */
export interface ContactChannelResponse {
  id: number;
  type: ContactChannelType;
  value: string;
  url: string;
  isActive: boolean;
}
