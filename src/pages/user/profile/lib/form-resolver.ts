import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const PhoneNumberSchema = z
  .string()
  .min(1, 'Phone number is required')
  .regex(/^\+?[1-9]\d{1,14}$/, 'Enter correct phone number');

const UpdateProfileSchema = z.object({
  birthDate: z.string(),
  country: z.string().min(1, 'Country is required'),
  email: z.email('Enter correct e-mail').min(1, 'E-mail is required'),
  firstName: z.string().min(1, 'First name is required'),
  gender: z.enum(['MALE', 'FEMALE']),
  lastName: z.string().min(1, 'Country is required'),
  middleName: z.string(),
  phone: PhoneNumberSchema,
});

export type UpdateProfileFormData = z.infer<typeof UpdateProfileSchema>;

export const updateProfileFormResolver = zodResolver(UpdateProfileSchema);
