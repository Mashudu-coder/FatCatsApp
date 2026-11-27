// Mock data for the membership intro screen.
// Later, an admin will open and close applications and this will come from the API.
export const membershipSettings = {
  applicationYear: 2027,
  applicationsOpen: true, // change to false to test the "Applications Closed" design
};

export const applicationSteps = [
  {
    id: 'apply',
    emoji: '📋',
    title: 'Submit your application',
    subtitle: 'Fill in your personal and running details',
  },
  {
    id: 'review',
    emoji: '✓',
    title: 'Admin reviews & approves',
    subtitle: 'Our team will review your application',
  },
  {
    id: 'pay',
    emoji: '💳',
    title: 'Pay via EFT',
    subtitle: 'Transfer your membership fee directly to our bank',
  },
  {
    id: 'activated',
    emoji: '🏃',
    title: 'Membership activated',
    subtitle: "Once payment is verified, you're a Fat Cat!",
  },
];


// Dropdown options for the application form
export const genderOptions = [
  'Male',
  'Female',
  'Non-binary',
  'Prefer not to say',
];

export const regionOptions = ['Gauteng', 'Limpopo', 'Western Cape'];

export const experienceOptions = [
  'Beginner (0–1 year)',
  '1–2 years',
  '2–5 years',
  '5+ years',
];


// "What happens next" list on the Application Submitted screen.
// The first item is already done once the application is submitted.
export const whatHappensNext = [
  'Admin reviews your application',
  'You receive approval notification',
  'Pay membership fee via EFT',
  'Submit Proof of Payment',
  'Admin verifies payment → Activated!',
];