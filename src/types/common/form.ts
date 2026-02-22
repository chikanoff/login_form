import { z } from 'zod';

export const registrationSchema = z.object({
  contactName: z.string().min(1, 'Введите имя контактного лица'),
  email: z
    .email({ message: 'Некорректный формат email' })
    .min(1, 'Введите email'),
  password: z
    .string()
    .min(1, 'Введите пароль')
    .min(8, 'Пароль должен содержать минимум 8 символов'),
  phone: z
    .string()
    .min(1, 'Введите номер телефона')
    .regex(/^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/, 'Введите полный номер телефона'),
  inn: z
    .string()
    .min(1, 'Введите ИНН')
    .regex(/^\d+$/, 'ИНН должен содержать только цифры')
    .refine(
      (v) => v.length === 10 || v.length === 12,
      'ИНН должен содержать 10 или 12 цифр',
    ),
});

export interface CompanyInfo {
  companyName: string;
  legalAddress: string;
  kpp: string;
  ogrn: string;
  okved: string;
}

export interface RegistrationFormValues {
  contactName: string;
  email: string;
  password: string;
  phone: string;
  inn: string;
  companyInfo: CompanyInfo;
}

export type ValidationErrors = Partial<Record<keyof z.infer<typeof registrationSchema>, string>>;

export type TouchedFields = Partial<Record<keyof z.infer<typeof registrationSchema>, boolean>>;
