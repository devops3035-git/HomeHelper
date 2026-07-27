import * as yup from 'yup';


export const loginSchema = yup.object({
  email: yup.string().trim().required('error.required').email('error.email'),
  password: yup.string().required('error.required').min(6, 'error.passwordMin'),
});


export const signupSchema = yup.object({
  name: yup.string().trim().required('error.required'),
  email: yup.string().trim().required('error.required').email('error.email'),
  password: yup.string().required('error.required').min(6, 'error.passwordMin'),
  confirmPassword: yup
    .string()
    .required('error.required')
    .oneOf([yup.ref('password')], 'error.passwordMatch'),
});


export const forgotPasswordSchema = yup.object({
  email: yup.string().trim().required('error.required').email('error.email'),
});


export const expenseSchema = yup.object({
  amount: yup
    .number()
    .typeError('error.amountPositive')
    .required('error.required')
    .positive('error.amountPositive'),
  item: yup.string().trim().max(40).nullable(),
  note: yup.string().trim().max(140).nullable(),
});


export const budgetSchema = yup.object({
  amount: yup
    .number()
    .typeError('error.amountPositive')
    .required('error.required')
    .min(0, 'error.amountPositive'),
});


export const reminderSchema = yup.object({
  title: yup.string().trim().required('error.required').max(60),
  amount: yup.number().typeError('error.amountPositive').min(0).nullable().transform(
    (value, original) => (original === '' || original == null ? null : value),
  ),
  notifyDaysBefore: yup.number().min(0).max(30).default(1),
});


export const profileSchema = yup.object({
  name: yup.string().trim().required('error.required').max(60),
});
