import type { InputStatus } from '../../components/Input';

// Everything typed or selected on the Create Account screen
export type RegisterForm = {
  firstName: string;
  surname: string;
  email: string;
  phone: string;
  region: string;
  membershipNumber: string; // optional
  password: string;
  confirmPassword: string;
};

// The form starts empty
export const emptyRegistration: RegisterForm = {
  firstName: '',
  surname: '',
  email: '',
  phone: '',
  region: '',
  membershipNumber: '',
  password: '',
  confirmPassword: '',
};

export const MIN_PASSWORD_LENGTH = 8;

// A field counts as filled if it has more than just spaces
const filled = (text: string) => text.trim().length > 0;

// The look of the Confirm Password field (from Figma):
// empty = normal, matches = green, does not match = red
export function confirmPasswordStatus(form: RegisterForm): InputStatus {
  if (form.confirmPassword === '') return 'default';
  return form.confirmPassword === form.password ? 'success' : 'error';
}

// The Create Account button is enabled only when this returns true.
// Membership number is the only optional field.
export function isRegisterValid(form: RegisterForm): boolean {
  return (
    filled(form.firstName) &&
    filled(form.surname) &&
    filled(form.email) &&
    filled(form.phone) &&
    filled(form.region) &&
    form.password.length >= MIN_PASSWORD_LENGTH &&
    form.confirmPassword === form.password
  );
}