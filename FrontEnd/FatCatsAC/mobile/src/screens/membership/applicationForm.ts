// Everything the applicant types or selects, in one object.
export type ApplicationForm = {
  // Step 1: Personal Details
  firstName: string;
  surname: string;
  dateOfBirth: Date | null;
  gender: string;
  email: string;
  phone: string;

  // Step 2: Club Details
  region: string;
  experience: string;
  previousClub: string; // optional

  // Step 3: Emergency Contact
  address: string;
  emergencyName: string;
  emergencyPhone: string;
};

// The form starts empty
export const emptyApplication: ApplicationForm = {
  firstName: '',
  surname: '',
  dateOfBirth: null,
  gender: '',
  email: '',
  phone: '',
  region: '',
  experience: '',
  previousClub: '',
  address: '',
  emergencyName: '',
  emergencyPhone: '',
};

// Titles shown in the header for each step
export const applicationStepTitles = [
  'Personal Details',
  'Club Details',
  'Emergency Contact',
];

// A field counts as filled if it has more than just spaces
const filled = (text: string) => text.trim().length > 0;

// The Continue / Submit button is enabled only when this returns true.
// Steps are numbered 0, 1, 2 in the code.
export function isStepComplete(step: number, form: ApplicationForm): boolean {
  switch (step) {
    case 0:
      return (
        filled(form.firstName) &&
        filled(form.surname) &&
        form.dateOfBirth !== null &&
        filled(form.gender) &&
        filled(form.email) &&
        filled(form.phone)
      );

    case 1:
      // previousClub is optional, so it is not checked
      return filled(form.region) && filled(form.experience);

    case 2:
      return (
        filled(form.address) &&
        filled(form.emergencyName) &&
        filled(form.emergencyPhone)
      );

    default:
      return false;
  }
}


// What every step component receives from the Apply screen.
// onChange takes only the fields that changed, e.g. onChange({ firstName: 'Ayanda' })
export type ApplicationStepProps = {
  form: ApplicationForm;
  onChange: (changes: Partial<ApplicationForm>) => void;
};