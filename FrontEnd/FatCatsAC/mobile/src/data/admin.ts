// Mock data for the admin area. Later this comes from the API.

export type MemberRecord = {
  id: string;
  firstName: string;
  surname: string;
  email: string;
  phone: string;
  membershipNumber: string;
  region: string;
  memberSince: string;
  status: 'active' | 'inactive';
};

export const members: MemberRecord[] = [
  { id: 'm1', firstName: 'Lifa', surname: 'Dlamini', email: 'lifa.dlamini@email.co.za', phone: '082 441 7823', membershipNumber: 'FAC-2021-0041', region: 'Gauteng', memberSince: '2021-03-15', status: 'active' },
  { id: 'm2', firstName: 'Thandi', surname: 'Mokoena', email: 'thandi.mokoena@email.co.za', phone: '071 882 3341', membershipNumber: 'FAC-2022-0089', region: 'Gauteng', memberSince: '2022-01-08', status: 'active' },
  { id: 'm3', firstName: 'Kagiso', surname: 'Sithole', email: 'kagiso.s@email.co.za', phone: '083 221 9940', membershipNumber: 'FAC-2020-0012', region: 'Gauteng', memberSince: '2020-07-22', status: 'active' },
];

export type PendingResult = {
  id: string;
  memberName: string;
  race: string;
  date: string;
  distance: string;
  time: string;
  pace: string;
  overallPosition: number;
  genderPosition: number;
  ageCategoryPosition: number;
  proof: string;
};

export const pendingResults: PendingResult[] = [
  {
    id: 'pr1',
    memberName: 'Lifa Dlamini',
    race: 'Dischem 21K 2026',
    date: '2026-07-19',
    distance: '21.1K',
    time: '1:41:55',
    pace: '4:50/km',
    overallPosition: 892,
    genderPosition: 634,
    ageCategoryPosition: 67,
    proof: 'dischem_21k_certificate.pdf',
  },
];



export type Administrator = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'super-admin';
  status: 'active' | 'inactive' | 'pending';
  dateAdded: string;
};

export const administrators: Administrator[] = [
  { id: 'a1', name: 'Sipho Nkosi', email: 'sipho@fatcatsac.co.za', role: 'super-admin', status: 'active', dateAdded: '2023-01-15' },
  { id: 'a2', name: 'Sarah Jones', email: 'sarah@fatcatsac.co.za', role: 'admin', status: 'active', dateAdded: '2023-03-20' },
  { id: 'a3', name: 'David Brown', email: 'david@fatcatsac.co.za', role: 'admin', status: 'active', dateAdded: '2024-01-08' },
  { id: 'a4', name: 'Michael Smith', email: 'michael@fatcatsac.co.za', role: 'admin', status: 'inactive', dateAdded: '2023-11-01' },
  { id: 'a5', name: 'Thabo Nkosi', email: 'thabo@example.co.za', role: 'admin', status: 'pending', dateAdded: '2026-09-18' },
];

export type MembershipApplication = {
  id: string;
  firstName: string;
  surname: string;
  email: string;
  phone: string;
  dob: string;
  gender: string;
  region: string;
  experience: string;
  previousClub: string;
  address: string;
  emergencyName: string;
  emergencyPhone: string;
  submittedDate: string;
  status: 'pending' | 'approved' | 'rejected' | 'info-required';
};

export const membershipApplications: MembershipApplication[] = [
  { id: 'app1', firstName: 'Ayanda', surname: 'Zulu', email: 'ayanda.zulu@email.co.za', phone: '076 221 4455', dob: '1998-03-14', gender: 'Female', region: 'Gauteng', experience: '2-5 years', previousClub: 'Wits Athletics Club', address: '14 Berea Rd, Johannesburg', emergencyName: 'Siphamandla Zulu', emergencyPhone: '082 331 7700', submittedDate: '2026-09-12', status: 'pending' },
  { id: 'app2', firstName: 'Blessing', surname: 'Moyo', email: 'blessing.moyo@email.co.za', phone: '083 445 9921', dob: '1990-07-22', gender: 'Male', region: 'Gauteng', experience: '5+ years', previousClub: '', address: '7 Sandton Drive, Sandton', emergencyName: 'Grace Moyo', emergencyPhone: '071 223 4400', submittedDate: '2026-09-10', status: 'approved' },
  { id: 'app3', firstName: 'Lerato', surname: 'Nkosi', email: 'lerato.n@email.co.za', phone: '072 887 3312', dob: '2001-11-05', gender: 'Female', region: 'Limpopo', experience: 'Beginner', previousClub: '', address: '3 Church St, Polokwane', emergencyName: 'David Nkosi', emergencyPhone: '082 119 4400', submittedDate: '2026-09-08', status: 'pending' },
];

export type PendingPop = {
  id: string;
  memberName: string;
  year: number;
  paymentDate: string;
  submittedDate: string;
  amount: string;
  reference: string;
  proof: string;
  status: 'pending' | 'approved' | 'rejected';
};

export const pendingPops: PendingPop[] = [
  { id: 'pop1', memberName: 'Blessing Moyo', year: 2027, paymentDate: '2026-09-15', submittedDate: '2026-09-15', amount: 'R450.00', reference: 'FAC-2027-0042', proof: 'blessing_pop.pdf', status: 'pending' },
];

export const membershipYear = 2027;
export const membershipFee = 'R450.00';

export type Announcement = { id: string; title: string; body: string; date: string; sent: boolean };

export const announcements: Announcement[] = [
  { id: 'an1', title: 'Club AGM – October 2026', body: 'The annual general meeting is scheduled for 15 October at Irene Country Club.', date: '2026-09-13', sent: true },
  { id: 'an2', title: 'Time Trial This Weekend', body: 'Monthly Rietvlei Time Trial is on Saturday at 06:30. Bring your club vest.', date: '2026-09-10', sent: true },
];