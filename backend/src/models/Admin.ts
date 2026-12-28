import bcrypt from 'bcryptjs';
import { table, Row } from '../config/table';

export interface IAdmin extends Row {
  email: string;
  password: string;
  role: string;
}

const COLUMNS = ['email', 'password', 'role'] as const;

// The password hash is left out of normal reads
export const Admin = table<IAdmin>('admins', COLUMNS, { lowercase: ['email'], hidden: ['password'] });
const AdminWithPassword = table<IAdmin>('admins', COLUMNS, { lowercase: ['email'] });

export const findAdminForLogin = (email: string): Promise<IAdmin | null> =>
  AdminWithPassword.findOne({ email });

export const createAdmin = async (email: string, password: string): Promise<IAdmin> =>
  Admin.create({ email, password: await bcrypt.hash(password, 10), role: 'admin' });
