import { table, Row } from '../config/table';

export interface IProfile extends Row {
  fullName: string;
  professionalTitle: string;
  shortIntro: string;
  aboutDescription: string;
  profileImage: string;
  email: string;
  phone: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  cvUrl: string;
  personalWebsiteUrl: string;
  yearsOfExperience: string;
  availability: string;
}

export const Profile = table<IProfile>(
  'profiles',
  [
    'fullName', 'professionalTitle', 'shortIntro', 'aboutDescription', 'profileImage', 'email',
    'phone', 'location', 'githubUrl', 'linkedinUrl', 'cvUrl', 'personalWebsiteUrl',
    'yearsOfExperience', 'availability',
  ],
  { lowercase: ['email'] },
);
