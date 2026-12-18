export interface TeacherRewardTier {
  destination: string;
  code: string;
  minBdt: number;
  maxBdt: number;
  displayRange: string;
  typicalTimeline: string;
  studentDemand: string;
}

export const TEACHER_REWARD_TIERS: TeacherRewardTier[] = [
  {
    destination: 'Malaysia',
    code: 'MY',
    minBdt: 25000,
    maxBdt: 40000,
    displayRange: '৳25,000 – ৳40,000',
    typicalTimeline: 'Fastest (4–6 weeks)',
    studentDemand: 'Very High',
  },
  {
    destination: 'United Kingdom',
    code: 'GB',
    minBdt: 35000,
    maxBdt: 55000,
    displayRange: '৳35,000 – ৳55,000',
    typicalTimeline: '6–10 weeks',
    studentDemand: 'Very High',
  },
  {
    destination: 'Canada',
    code: 'CA',
    minBdt: 40000,
    maxBdt: 60000,
    displayRange: '৳40,000 – ৳60,000',
    typicalTimeline: '8–14 weeks',
    studentDemand: 'High',
  },
  {
    destination: 'Australia',
    code: 'AU',
    minBdt: 40000,
    maxBdt: 60000,
    displayRange: '৳40,000 – ৳60,000',
    typicalTimeline: '8–14 weeks',
    studentDemand: 'High',
  },
  {
    destination: 'France',
    code: 'FR',
    minBdt: 25000,
    maxBdt: 45000,
    displayRange: '৳25,000 – ৳45,000',
    typicalTimeline: '6–12 weeks',
    studentDemand: 'Growing',
  },
  {
    destination: 'Germany',
    code: 'DE',
    minBdt: 25000,
    maxBdt: 40000,
    displayRange: '৳25,000 – ৳40,000',
    typicalTimeline: '8–14 weeks',
    studentDemand: 'High',
  },
  {
    destination: 'United States',
    code: 'US',
    minBdt: 35000,
    maxBdt: 60000,
    displayRange: '৳35,000 – ৳60,000',
    typicalTimeline: '8–16 weeks',
    studentDemand: 'High',
  },
  {
    destination: 'Ireland',
    code: 'IE',
    minBdt: 30000,
    maxBdt: 50000,
    displayRange: '৳30,000 – ৳50,000',
    typicalTimeline: '6–10 weeks',
    studentDemand: 'Growing',
  },
];

export const TEACHER_PARTNER_STEPS = [
  {
    step: '01',
    title: 'Register Free as Educator Partner',
    bnTitle: 'বিনামূল্যে পার্টনার নিবন্ধন',
    desc: 'High school, college, madrasah, or coaching teachers across any of Bangladesh’s 64 districts can join with zero investment.',
  },
  {
    step: '02',
    title: 'Refer Interested Students',
    bnTitle: 'আগ্রহী শিক্ষার্থী রেফার করুন',
    desc: 'Simply introduce SSC/HSC/Bachelor graduates who want to study abroad via WhatsApp or email. Our team handles all counseling.',
  },
  {
    step: '03',
    title: 'We Handle Offers & Visa Filing',
    bnTitle: 'আমরা ভর্তি ও ভিসা প্রসেস করি',
    desc: 'Our Mirpur-10 Dhaka advisory team completes university shortlisting, scholarship claims, offer letters, and embassy visa files.',
  },
  {
    step: '04',
    title: 'Earn ৳25,000 – ৳60,000 Per Student',
    bnTitle: 'প্রতি শিক্ষার্থীতে ২৫,০০০ – ৬০,০০০ টাকা আয়',
    desc: 'Receive your transparent partner honorarium via Bank Transfer, bKash, or Nagad upon successful enrollment.',
  },
];

export const TEACHER_PARTNER_FAQS = [
  {
    question: 'How much can a teacher earn per successful student?',
    answer:
      'Authorized high school, college, and coaching teachers earn between 25,000 BDT and 60,000 BDT per successfully enrolled student, depending on the destination country, degree level, and university partner.',
  },
  {
    question: 'Do teachers need to invest any money or leave their teaching job?',
    answer:
      'No. Registration is 100% free with zero targets, zero deposits, and zero full-time commitment. You simply guide deserving students toward verified admissions and our team handles every technical step.',
  },
  {
    question: 'Can teachers outside Dhaka join from any district in Bangladesh?',
    answer:
      'Yes. Educators from all 8 divisions and all 64 districts of Bangladesh — from Rajshahi, Chattogram, Khulna, Sylhet, Barishal, Rangpur, and Mymensingh to remote upazilas — collaborate seamlessly via WhatsApp, Email, and phone.',
  },
  {
    question: 'How and when is the teacher honorarium paid?',
    answer:
      'Once the referred student receives visa approval and completes tuition enrollment at the partner university, Global Pathway Hub transfers 25,000 BDT to 60,000 BDT directly via Bangladeshi bank transfer, bKash, or Nagad with a written payout statement.',
  },
  {
    question: 'Is there any hidden charge for the students I refer?',
    answer:
      'No. Your students receive honest tuition comparisons, scholarship screening, and free admissions counseling — protecting your reputation and trust in your local community.',
  },
  {
    question: 'Will I receive official guidance materials for students and parents?',
    answer:
      'Yes. Every verified partner teacher receives country brochures, tuition sheets in Bangla & English, scholarship alerts, and a dedicated WhatsApp liaison manager.',
  },
];

export const ADMISSIONS_PROCESS_STEPS = [
  {
    step: '01',
    short: 'Assess',
    title: 'Free Profile Assessment',
    bnTitle: 'বিনামূল্যে প্রোফাইল মূল্যায়ন',
    duration: 'Same Day',
    desc: 'Message us on WhatsApp or email your SSC/HSC/Bachelor results and budget. Honest eligibility check in 24 hours.',
  },
  {
    step: '02',
    short: 'Shortlist',
    title: 'University & Cost Shortlist',
    bnTitle: 'বিশ্ববিদ্যালয় ও খরচ নির্ধারণ',
    duration: '1–2 Days',
    desc: 'Compare 3–5 accredited options with verified tuition, living costs, scholarship waivers, and part-time work caps.',
  },
  {
    step: '03',
    short: 'Apply',
    title: 'Document Check & Filing',
    bnTitle: 'কাগজপত্র যাচাই ও আবেদন',
    duration: '2–5 Days',
    desc: 'SOP polish, transcript formatting, and direct submission to partner portals — zero service charge.',
  },
  {
    step: '04',
    short: 'Offer',
    title: 'Official Offer & Scholarship',
    bnTitle: 'অফার লেটার ও স্কলারশিপ',
    duration: '1–4 Weeks',
    desc: 'Receive your conditional or unconditional university offer letter with merit waivers applied upfront.',
  },
  {
    step: '05',
    short: 'Visa',
    title: 'Visa & Solvency Audit',
    bnTitle: 'ভিসা ও ব্যাংক সলভেন্সি সহায়তা',
    duration: '2–6 Weeks',
    desc: 'EMGS eVAL, CAS, PAL, I-20, sponsor statement audits, and mock embassy interviews before submission.',
  },
  {
    step: '06',
    short: 'Fly',
    title: 'Pre-Departure & Landing',
    bnTitle: 'বিদেশে যাত্রা ও আবাসন গাইড',
    duration: 'Before Intake',
    desc: 'Safe student housing guide, airport pickup briefing, SIM/bank checklist, and legal part-time work rules.',
  },
];

export const CONTACT_CHANNELS = {
  email: 'support@globalpathwayhub.com',
  ceoEmail: 'ceo@globalpathwayhub.com',
  ctoEmail: 'cto@globalpathwayhub.com',
  marketingEmail: 'hmm@globalpathwayhub.com',
  phoneDisplay: '+880 1410-555054',
  whatsappNumber: '8801410555054',
  ctoWhatsapp: '8801999389199',
  myWhatsapp: '60175360551',
  address: '6-A, Jass Nibash, Section-10, Block-B, Road Avenue-1, Plot-5, Mirpur-10, Dhaka - 1216',
  hours: 'Sat – Thu: 10:00 AM – 6:30 PM (BST)',
};

export function buildWhatsAppUrl(message: string, phone = CONTACT_CHANNELS.whatsappNumber): string {
  return `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string, to = CONTACT_CHANNELS.email): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
