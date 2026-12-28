import { table, Row } from '../config/table';

export type MessageStatus = 'unread' | 'read' | 'replied';

export interface IContact extends Row {
  name: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
}

export const Contact = table<IContact>(
  'contacts',
  ['name', 'email', 'subject', 'message', 'status'],
  { lowercase: ['email'] },
);
