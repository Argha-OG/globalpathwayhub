export interface BangladeshDistrict {
  slug: string;
  name: string;
  bnName: string;
  division: string;
  divisionSlug: string;
  isDivisionHQ?: boolean;
  regionHint: string;
  localHubs: string[];
  coordinates: { lat: number; lng: number };
}

export interface BangladeshDivision {
  slug: string;
  name: string;
  bnName: string;
  headline: string;
  summary: string;
  bnSummary: string;
  mapPos: { x: number; y: number };
  majorInstitutions: string[];
  districtCount: number;
}

export const BANGLADESH_DIVISIONS: BangladeshDivision[] = [
  {
    slug: 'dhaka',
    name: 'Dhaka',
    bnName: 'ঢাকা',
    headline: 'Head Office Hub & Greater Dhaka Division',
    summary:
      'In-person counseling at our Mirpur-10 Dhaka HQ plus online admissions support across all 13 districts of Dhaka Division.',
    bnSummary:
      'মিরপুর-১০ হেড অফিসে সরাসরি কাউন্সেলিং এবং ঢাকা বিভাগের ১৩টি জেলায় অনলাইন ভর্তি ও ভিসা সহায়তা।',
    mapPos: { x: 225, y: 215 },
    majorInstitutions: ['Dhaka College', 'Notre Dame College', 'Rajuk Uttara Model College', 'Viqarunnisa Noon'],
    districtCount: 13,
  },
  {
    slug: 'chattogram',
    name: 'Chattogram',
    bnName: 'চট্টগ্রাম',
    headline: 'Port City & Southeastern Bangladesh',
    summary:
      'Fast digital offer letters, scholarship screening, and dedicated teacher partnerships across all 11 districts of Chattogram Division.',
    bnSummary:
      'চট্টগ্রাম বিভাগের ১১টি জেলার শিক্ষার্থী ও কলেজ শিক্ষকদের জন্য সরাসরি বিশ্ববিদ্যালয় ভর্তি ও পার্টনারশিপ সুবিধা।',
    mapPos: { x: 318, y: 315 },
    majorInstitutions: ['Chittagong College', 'Comilla Victoria College', 'Feni Govt. College', 'Cox’s Bazar Govt. College'],
    districtCount: 11,
  },
  {
    slug: 'rajshahi',
    name: 'Rajshahi',
    bnName: 'রাজশাহী',
    headline: 'Education City & Northern Corridor',
    summary:
      'Empowering students and high school/college teachers across all 8 districts of Rajshahi Division with zero-fee admissions guidance.',
    bnSummary:
      'রাজশাহী বিভাগের ৮টি জেলার শিক্ষার্থী ও শিক্ষকদের জন্য বিনামূল্যে উচ্চশিক্ষা পরামর্শ ও পার্টনারশিপ প্রোগ্রাম।',
    mapPos: { x: 118, y: 170 },
    majorInstitutions: ['Rajshahi College', 'Govt. Azizul Haque College', 'Edward College Pabna', 'Nawabganj Govt. College'],
    districtCount: 8,
  },
  {
    slug: 'khulna',
    name: 'Khulna',
    bnName: 'খুলনা',
    headline: 'Southwestern Academic Belt',
    summary:
      'Transparent tuition comparison, EMGS/CAS/PAL visa prep, and direct educator referrals across all 10 districts of Khulna Division.',
    bnSummary:
      'খুলনা বিভাগের ১০টি জেলায় স্বচ্ছ টিউশন গাইড, ভিসা প্রসেসিং এবং শিক্ষকদের রেফারেল আয়ের সুযোগ।',
    mapPos: { x: 145, y: 298 },
    majorInstitutions: ['Govt. BL College', 'Michael Madhusudan College', 'Kushtia Govt. College', 'Satkhira Govt. College'],
    districtCount: 10,
  },
  {
    slug: 'sylhet',
    name: 'Sylhet',
    bnName: 'সিলেট',
    headline: 'Northeastern Study Abroad Gateway',
    summary:
      'High UK, Canada, Malaysia, and Australia acceptance support for students and teachers across all 4 districts of Sylhet Division.',
    bnSummary:
      'সিলেট বিভাগের ৪টি জেলা থেকে যুক্তরাজ্য, কানাডা, মালয়েশিয়া ও অস্ট্রেলিয়ায় ভর্তির বিশ্বস্ত সহায়তা।',
    mapPos: { x: 326, y: 148 },
    majorInstitutions: ['MC College Sylhet', 'Moulvibazar Govt. College', 'Brindaban Govt. College', 'Sunamganj Govt. College'],
    districtCount: 4,
  },
  {
    slug: 'barishal',
    name: 'Barishal',
    bnName: 'বরিশাল',
    headline: 'Southern Riverine Division',
    summary:
      'Bringing global university admissions directly to students and educators across all 6 districts of Barishal Division via WhatsApp & Email.',
    bnSummary:
      'বরিশাল বিভাগের ৬টি জেলার শিক্ষার্থী ও শিক্ষকদের দোরগোড়ায় আন্তর্জাতিক বিশ্ববিদ্যালয়ে ভর্তির সেবা।',
    mapPos: { x: 222, y: 318 },
    majorInstitutions: ['BM College Barishal', 'Patuakhali Govt. College', 'Bhola Govt. College', 'Pirojpur Govt. Suhrawardy College'],
    districtCount: 6,
  },
  {
    slug: 'rangpur',
    name: 'Rangpur',
    bnName: 'রংপুর',
    headline: 'North Bengal Scholarship Reach',
    summary:
      'Affordable Germany, Malaysia, and France pathways plus 25K–60K BDT teacher partner earnings across all 8 districts of Rangpur Division.',
    bnSummary:
      'রংপুর বিভাগের ৮টি জেলায় কম খরচে বিদেশে পড়াশোনা ও কলেজ শিক্ষকদের প্রতি শিক্ষার্থী ২৫-৬০ হাজার টাকা আয়ের সুযোগ।',
    mapPos: { x: 132, y: 92 },
    majorInstitutions: ['Carmichael College', 'Dinajpur Govt. College', 'Nilphamari Govt. College', 'Kurigram Govt. College'],
    districtCount: 8,
  },
  {
    slug: 'mymensingh',
    name: 'Mymensingh',
    bnName: 'ময়মনসিংহ',
    headline: 'Central-North Campus Network',
    summary:
      'Direct counseling, transcript checks, and authorized teacher partner programs across all 4 districts of Mymensingh Division.',
    bnSummary:
      'ময়মনসিংহ বিভাগের ৪টি জেলার শিক্ষার্থী ও শিক্ষকদের জন্য দ্রুত অফার লেটার ও ভিসা গাইডেন্স।',
    mapPos: { x: 232, y: 140 },
    majorInstitutions: ['Ananda Mohan College', 'Gurudayal Govt. College', 'Ashek Mahmud College', 'Netrokona Govt. College'],
    districtCount: 4,
  },
];

// All 64 districts of Bangladesh
export const BANGLADESH_DISTRICTS: BangladeshDistrict[] = [
  // Dhaka Division (13)
  { slug: 'dhaka', name: 'Dhaka', bnName: 'ঢাকা', division: 'Dhaka', divisionSlug: 'dhaka', isDivisionHQ: true, regionHint: 'Mirpur-10 HQ · Uttara · Dhanmondi · Gulshan', localHubs: ['Mirpur', 'Uttara', 'Dhanmondi', 'Mohammadpur'], coordinates: { lat: 23.8103, lng: 90.4125 } },
  { slug: 'gazipur', name: 'Gazipur', bnName: 'গাজীপুর', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Tongi · Joydebpur · Sreepur', localHubs: ['Tongi', 'Joydebpur', 'Sreepur', 'Kaliakair'], coordinates: { lat: 23.9999, lng: 90.4203 } },
  { slug: 'narayanganj', name: 'Narayanganj', bnName: 'নারায়ণগঞ্জ', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Chashara · Siddhirganj · Rupganj', localHubs: ['Chashara', 'Fatullah', 'Rupganj', 'Sonargaon'], coordinates: { lat: 23.6238, lng: 90.5000 } },
  { slug: 'tangail', name: 'Tangail', bnName: 'টাঙ্গাইল', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Tangail Sadar · Mirzapur · Kalihati', localHubs: ['Tangail Sadar', 'Mirzapur', 'Ghatail', 'Madhupur'], coordinates: { lat: 24.2513, lng: 89.9167 } },
  { slug: 'narsingdi', name: 'Narsingdi', bnName: 'নরসিংদী', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Narsingdi Sadar · Shibpur · Raipura', localHubs: ['Narsingdi Sadar', 'Shibpur', 'Raipura', 'Madhabdi'], coordinates: { lat: 23.9322, lng: 90.7151 } },
  { slug: 'manikganj', name: 'Manikganj', bnName: 'মানিকগঞ্জ', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Manikganj Sadar · Singair · Saturia', localHubs: ['Manikganj Sadar', 'Singair', 'Ghior', 'Shibalaya'], coordinates: { lat: 23.8644, lng: 90.0047 } },
  { slug: 'munshiganj', name: 'Munshiganj', bnName: 'মুন্সীগঞ্জ', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Munshiganj Sadar · Sreenagar · Tongibari', localHubs: ['Munshiganj Sadar', 'Sreenagar', 'Lohajang', 'Gazaria'], coordinates: { lat: 23.5422, lng: 90.5305 } },
  { slug: 'faridpur', name: 'Faridpur', bnName: 'ফরিদপুর', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Faridpur Sadar · Bhanga · Boalmari', localHubs: ['Faridpur Sadar', 'Bhanga', 'Boalmari', 'Madhukhali'], coordinates: { lat: 23.6071, lng: 89.8429 } },
  { slug: 'gopalganj', name: 'Gopalganj', bnName: 'গোপালগঞ্জ', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Gopalganj Sadar · Tungipara · Kashiani', localHubs: ['Gopalganj Sadar', 'Tungipara', 'Kotalipara', 'Muksudpur'], coordinates: { lat: 23.0051, lng: 89.8266 } },
  { slug: 'kishoreganj', name: 'Kishoreganj', bnName: 'কিশোরগঞ্জ', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Kishoreganj Sadar · Bhairab · Bajitpur', localHubs: ['Kishoreganj Sadar', 'Bhairab', 'Bajitpur', 'Pakundia'], coordinates: { lat: 24.4449, lng: 90.7766 } },
  { slug: 'madaripur', name: 'Madaripur', bnName: 'মাদারীপুর', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Madaripur Sadar · Shibchar · Kalkini', localHubs: ['Madaripur Sadar', 'Shibchar', 'Rajoir', 'Kalkini'], coordinates: { lat: 23.1641, lng: 90.1897 } },
  { slug: 'rajbari', name: 'Rajbari', bnName: 'রাজবাড়ী', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Rajbari Sadar · Pangsha · Goalanda', localHubs: ['Rajbari Sadar', 'Pangsha', 'Baliakandi', 'Goalanda'], coordinates: { lat: 23.7574, lng: 89.6445 } },
  { slug: 'shariatpur', name: 'Shariatpur', bnName: 'শরীয়তপুর', division: 'Dhaka', divisionSlug: 'dhaka', regionHint: 'Shariatpur Sadar · Naria · Bhedarganj', localHubs: ['Shariatpur Sadar', 'Naria', 'Zajira', 'Damudya'], coordinates: { lat: 23.2423, lng: 90.4348 } },

  // Chattogram Division (11)
  { slug: 'chattogram', name: 'Chattogram', bnName: 'চট্টগ্রাম', division: 'Chattogram', divisionSlug: 'chattogram', isDivisionHQ: true, regionHint: 'GEC · Agrabad · Nasirabad · Chawkbazar', localHubs: ['GEC Circle', 'Agrabad', 'Chawkbazar', 'Halishahar'], coordinates: { lat: 22.3569, lng: 91.7832 } },
  { slug: 'coxs-bazar', name: "Cox's Bazar", bnName: 'কক্সবাজার', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Cox’s Bazar Sadar · Chakaria · Teknaf', localHubs: ['Sadar', 'Chakaria', 'Ramu', 'Ukhiya'], coordinates: { lat: 21.4272, lng: 92.0058 } },
  { slug: 'cumilla', name: 'Cumilla', bnName: 'কুমিল্লা', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Kandirpar · Kotbari · Laksam · Chandina', localHubs: ['Kandirpar', 'Kotbari', 'Laksam', 'Daudkandi'], coordinates: { lat: 23.4607, lng: 91.1809 } },
  { slug: 'feni', name: 'Feni', bnName: 'ফেনী', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Feni Sadar · Daganbhuiyan · Chhagalnaiya', localHubs: ['Feni Sadar', 'Daganbhuiyan', 'Sonagazi', 'Parshuram'], coordinates: { lat: 23.0159, lng: 91.3976 } },
  { slug: 'noakhali', name: 'Noakhali', bnName: 'নোয়াখালী', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Maijdee · Begumganj · Chowmuhani', localHubs: ['Maijdee', 'Chowmuhani', 'Chatkhil', 'Companiganj'], coordinates: { lat: 22.8696, lng: 91.0994 } },
  { slug: 'brahmanbaria', name: 'Brahmanbaria', bnName: 'ব্রাহ্মণবাড়িয়া', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Brahmanbaria Sadar · Ashuganj · Kasba', localHubs: ['Sadar', 'Ashuganj', 'Kasba', 'Nabinagar'], coordinates: { lat: 23.9571, lng: 91.1119 } },
  { slug: 'chandpur', name: 'Chandpur', bnName: 'চাঁদপুর', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Chandpur Sadar · Hajiganj · Matlab', localHubs: ['Chandpur Sadar', 'Hajiganj', 'Faridganj', 'Shahrasti'], coordinates: { lat: 23.2333, lng: 90.6713 } },
  { slug: 'lakshmipur', name: 'Lakshmipur', bnName: 'লক্ষ্মীপুর', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Lakshmipur Sadar · Raipur · Ramganj', localHubs: ['Sadar', 'Raipur', 'Ramganj', 'Ramgati'], coordinates: { lat: 22.9425, lng: 90.8412 } },
  { slug: 'bandarban', name: 'Bandarban', bnName: 'বান্দরবান', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Bandarban Sadar · Lama · Rowangchhari', localHubs: ['Sadar', 'Lama', 'Naikhongchhari', 'Ruma'], coordinates: { lat: 22.1953, lng: 92.2184 } },
  { slug: 'khagrachhari', name: 'Khagrachhari', bnName: 'খাগড়াছড়ি', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Khagrachhari Sadar · Ramgarh · Dighinala', localHubs: ['Sadar', 'Ramgarh', 'Dighinala', 'Matiranga'], coordinates: { lat: 23.1193, lng: 91.9847 } },
  { slug: 'rangamati', name: 'Rangamati', bnName: 'রাঙামাটি', division: 'Chattogram', divisionSlug: 'chattogram', regionHint: 'Rangamati Sadar · Kaptai · Baghaichhari', localHubs: ['Sadar', 'Kaptai', 'Rajasthali', 'Naniarchar'], coordinates: { lat: 22.6533, lng: 92.1789 } },

  // Rajshahi Division (8)
  { slug: 'rajshahi', name: 'Rajshahi', bnName: 'রাজশাহী', division: 'Rajshahi', divisionSlug: 'rajshahi', isDivisionHQ: true, regionHint: 'Shaheb Bazar · Talaimari · Kazla', localHubs: ['Shaheb Bazar', 'Talaimari', 'Boalia', 'Paba'], coordinates: { lat: 24.3745, lng: 88.6042 } },
  { slug: 'bogura', name: 'Bogura', bnName: 'বগুড়া', division: 'Rajshahi', divisionSlug: 'rajshahi', regionHint: 'Satmatha · Sherpur · Shahjahanpur', localHubs: ['Satmatha', 'Sherpur', 'Shibganj', 'Dupchanchia'], coordinates: { lat: 24.8465, lng: 89.3776 } },
  { slug: 'pabna', name: 'Pabna', bnName: 'পাবনা', division: 'Rajshahi', divisionSlug: 'rajshahi', regionHint: 'Pabna Sadar · Ishwardi · Bera', localHubs: ['Pabna Sadar', 'Ishwardi', 'Chatmohar', 'Santhia'], coordinates: { lat: 24.0064, lng: 89.2372 } },
  { slug: 'sirajganj', name: 'Sirajganj', bnName: 'সিরাজগঞ্জ', division: 'Rajshahi', divisionSlug: 'rajshahi', regionHint: 'Sirajganj Sadar · Ullapara · Shahjadpur', localHubs: ['Sadar', 'Ullapara', 'Shahjadpur', 'Belkuchi'], coordinates: { lat: 24.4534, lng: 89.7007 } },
  { slug: 'naogaon', name: 'Naogaon', bnName: 'নওগাঁ', division: 'Rajshahi', divisionSlug: 'rajshahi', regionHint: 'Naogaon Sadar · Patnitala · Mohadevpur', localHubs: ['Sadar', 'Patnitala', 'Mohadevpur', 'Manda'], coordinates: { lat: 24.7936, lng: 88.9318 } },
  { slug: 'natore', name: 'Natore', bnName: 'নাটোর', division: 'Rajshahi', divisionSlug: 'rajshahi', regionHint: 'Natore Sadar · Singra · Baraigram', localHubs: ['Sadar', 'Singra', 'Lalpur', 'Gurudaspur'], coordinates: { lat: 24.4206, lng: 89.0006 } },
  { slug: 'chapainawabganj', name: 'Chapainawabganj', bnName: 'চাঁপাইনবাবগঞ্জ', division: 'Rajshahi', divisionSlug: 'rajshahi', regionHint: 'Sadar · Shibganj · Gomostapur', localHubs: ['Sadar', 'Shibganj', 'Gomostapur', 'Nachole'], coordinates: { lat: 24.5965, lng: 88.2775 } },
  { slug: 'joypurhat', name: 'Joypurhat', bnName: 'জয়পুরহাট', division: 'Rajshahi', divisionSlug: 'rajshahi', regionHint: 'Joypurhat Sadar · Panchbibi · Kalai', localHubs: ['Sadar', 'Panchbibi', 'Akkelpur', 'Kalai'], coordinates: { lat: 25.0968, lng: 89.0227 } },

  // Khulna Division (10)
  { slug: 'khulna', name: 'Khulna', bnName: 'খুলনা', division: 'Khulna', divisionSlug: 'khulna', isDivisionHQ: true, regionHint: 'Sonadanga · Boyra · Khalishpur · Daulatpur', localHubs: ['Sonadanga', 'Boyra', 'Daulatpur', 'Shib Bari'], coordinates: { lat: 22.8456, lng: 89.5403 } },
  { slug: 'jashore', name: 'Jashore', bnName: 'যশোর', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Jashore Sadar · Benapole · Jhikargacha', localHubs: ['Jashore Sadar', 'Benapole', 'Abhaynagar', 'Keshabpur'], coordinates: { lat: 23.1664, lng: 89.2081 } },
  { slug: 'kushtia', name: 'Kushtia', bnName: 'কুষ্টিয়া', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Kushtia Sadar · Kumarkhali · Bheramara', localHubs: ['Kushtia Sadar', 'Kumarkhali', 'Bheramara', 'Mirpur'], coordinates: { lat: 23.9013, lng: 89.1205 } },
  { slug: 'satkhira', name: 'Satkhira', bnName: 'সাতক্ষীরা', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Satkhira Sadar · Tala · Kaliganj', localHubs: ['Sadar', 'Tala', 'Kalaroa', 'Shyamnagar'], coordinates: { lat: 22.7185, lng: 89.0705 } },
  { slug: 'bagerhat', name: 'Bagerhat', bnName: 'বাগেরহাট', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Bagerhat Sadar · Mongla · Fakirhat', localHubs: ['Sadar', 'Mongla', 'Fakirhat', 'Morrelganj'], coordinates: { lat: 22.6516, lng: 89.7859 } },
  { slug: 'jhenaidah', name: 'Jhenaidah', bnName: 'ঝিনাইদহ', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Jhenaidah Sadar · Shailkupa · Kaliganj', localHubs: ['Sadar', 'Shailkupa', 'Kaliganj', 'Kotchandpur'], coordinates: { lat: 23.5448, lng: 89.1539 } },
  { slug: 'chuadanga', name: 'Chuadanga', bnName: 'চুয়াডাঙ্গা', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Chuadanga Sadar · Alamdanga · Damurhuda', localHubs: ['Sadar', 'Alamdanga', 'Damurhuda', 'Jibannagar'], coordinates: { lat: 23.6402, lng: 88.8418 } },
  { slug: 'magura', name: 'Magura', bnName: 'মাগুরা', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Magura Sadar · Sreepur · Mohammadpur', localHubs: ['Sadar', 'Sreepur', 'Mohammadpur', 'Shalikha'], coordinates: { lat: 23.4873, lng: 89.4199 } },
  { slug: 'meherpur', name: 'Meherpur', bnName: 'মেহেরপুর', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Meherpur Sadar · Gangni · Mujibnagar', localHubs: ['Sadar', 'Gangni', 'Mujibnagar'], coordinates: { lat: 23.7622, lng: 88.6318 } },
  { slug: 'narail', name: 'Narail', bnName: 'নড়াইল', division: 'Khulna', divisionSlug: 'khulna', regionHint: 'Narail Sadar · Lohagara · Kalia', localHubs: ['Sadar', 'Lohagara', 'Kalia'], coordinates: { lat: 23.1725, lng: 89.5127 } },

  // Sylhet Division (4)
  { slug: 'sylhet', name: 'Sylhet', bnName: 'সিলেট', division: 'Sylhet', divisionSlug: 'sylhet', isDivisionHQ: true, regionHint: 'Zindabazar · Amberkhana · Tilagor · Upashahar', localHubs: ['Zindabazar', 'Amberkhana', 'Upashahar', 'Beanibazar'], coordinates: { lat: 24.8949, lng: 91.8687 } },
  { slug: 'moulvibazar', name: 'Moulvibazar', bnName: 'মৌলভীবাজার', division: 'Sylhet', divisionSlug: 'sylhet', regionHint: 'Srimangal · Kulaura · Sreemangal', localHubs: ['Sadar', 'Srimangal', 'Kulaura', 'Barlekha'], coordinates: { lat: 24.4829, lng: 91.7774 } },
  { slug: 'habiganj', name: 'Habiganj', bnName: 'হবিগঞ্জ', division: 'Sylhet', divisionSlug: 'sylhet', regionHint: 'Habiganj Sadar · Nabiganj · Madhobpur', localHubs: ['Sadar', 'Nabiganj', 'Chunarughat', 'Madhabpur'], coordinates: { lat: 24.3749, lng: 91.4155 } },
  { slug: 'sunamganj', name: 'Sunamganj', bnName: 'সুনামগঞ্জ', division: 'Sylhet', divisionSlug: 'sylhet', regionHint: 'Sunamganj Sadar · Chhatak · Jagannathpur', localHubs: ['Sadar', 'Chhatak', 'Jagannathpur', 'Derai'], coordinates: { lat: 25.0658, lng: 91.3950 } },

  // Barishal Division (6)
  { slug: 'barishal', name: 'Barishal', bnName: 'বরিশাল', division: 'Barishal', divisionSlug: 'barishal', isDivisionHQ: true, regionHint: 'Nathullabad · Rupatali · Sadar Road', localHubs: ['Sadar Road', 'Nathullabad', 'Rupatali', 'Bakerganj'], coordinates: { lat: 22.7010, lng: 90.3535 } },
  { slug: 'patuakhali', name: 'Patuakhali', bnName: 'পটুয়াখালী', division: 'Barishal', divisionSlug: 'barishal', regionHint: 'Patuakhali Sadar · Kuakata · Galachipa', localHubs: ['Sadar', 'Kalapara', 'Galachipa', 'Bauphal'], coordinates: { lat: 22.3596, lng: 90.3299 } },
  { slug: 'bhola', name: 'Bhola', bnName: 'ভোলা', division: 'Barishal', divisionSlug: 'barishal', regionHint: 'Bhola Sadar · Char Fasson · Lalmohan', localHubs: ['Sadar', 'Char Fasson', 'Lalmohan', 'Borhanuddin'], coordinates: { lat: 22.6859, lng: 90.6482 } },
  { slug: 'pirojpur', name: 'Pirojpur', bnName: 'পিরোজপুর', division: 'Barishal', divisionSlug: 'barishal', regionHint: 'Pirojpur Sadar · Mathbaria · Swarupkathi', localHubs: ['Sadar', 'Mathbaria', 'Nesarabad', 'Bhandaria'], coordinates: { lat: 22.5841, lng: 89.9720 } },
  { slug: 'barguna', name: 'Barguna', bnName: 'বরগুনা', division: 'Barishal', divisionSlug: 'barishal', regionHint: 'Barguna Sadar · Amtali · Patharghata', localHubs: ['Sadar', 'Amtali', 'Patharghata', 'Betagi'], coordinates: { lat: 22.1592, lng: 90.1255 } },
  { slug: 'jhalokati', name: 'Jhalokati', bnName: 'ঝালকাঠি', division: 'Barishal', divisionSlug: 'barishal', regionHint: 'Jhalokati Sadar · Nalchity · Rajapur', localHubs: ['Sadar', 'Nalchity', 'Rajapur', 'Kathalia'], coordinates: { lat: 22.6406, lng: 90.1987 } },

  // Rangpur Division (8)
  { slug: 'rangpur', name: 'Rangpur', bnName: 'রংপুর', division: 'Rangpur', divisionSlug: 'rangpur', isDivisionHQ: true, regionHint: 'Jahaj Company · Lalbagh · Modern Mor', localHubs: ['Jahaj Company', 'Lalbagh', 'Modern Mor', 'Pirganj'], coordinates: { lat: 25.7439, lng: 89.2752 } },
  { slug: 'dinajpur', name: 'Dinajpur', bnName: 'দিনাজপুর', division: 'Rangpur', divisionSlug: 'rangpur', regionHint: 'Dinajpur Sadar · Parbatipur · Birganj', localHubs: ['Sadar', 'Parbatipur', 'Birganj', 'Fulbari'], coordinates: { lat: 25.6217, lng: 88.6355 } },
  { slug: 'gaibandha', name: 'Gaibandha', bnName: 'গাইবান্ধা', division: 'Rangpur', divisionSlug: 'rangpur', regionHint: 'Gaibandha Sadar · Gobindaganj · Palashbari', localHubs: ['Sadar', 'Gobindaganj', 'Palashbari', 'Sundarganj'], coordinates: { lat: 25.3288, lng: 89.5281 } },
  { slug: 'kurigram', name: 'Kurigram', bnName: 'কুড়িগ্রাম', division: 'Rangpur', divisionSlug: 'rangpur', regionHint: 'Kurigram Sadar · Ulipur · Nageshwari', localHubs: ['Sadar', 'Ulipur', 'Nageshwari', 'Bhurungamari'], coordinates: { lat: 25.8054, lng: 89.6362 } },
  { slug: 'lalmonirhat', name: 'Lalmonirhat', bnName: 'লালমনিরহাট', division: 'Rangpur', divisionSlug: 'rangpur', regionHint: 'Lalmonirhat Sadar · Patgram · Hatibandha', localHubs: ['Sadar', 'Patgram', 'Hatibandha', 'Kaliganj'], coordinates: { lat: 25.9923, lng: 89.2847 } },
  { slug: 'nilphamari', name: 'Nilphamari', bnName: 'নীলফামারী', division: 'Rangpur', divisionSlug: 'rangpur', regionHint: 'Nilphamari Sadar · Saidpur · Domar', localHubs: ['Saidpur', 'Sadar', 'Domar', 'Jaldhaka'], coordinates: { lat: 25.9318, lng: 88.8560 } },
  { slug: 'panchagarh', name: 'Panchagarh', bnName: 'পঞ্চগড়', division: 'Rangpur', divisionSlug: 'rangpur', regionHint: 'Panchagarh Sadar · Debiganj · Tetulia', localHubs: ['Sadar', 'Debiganj', 'Boda', 'Tetulia'], coordinates: { lat: 26.3411, lng: 88.5542 } },
  { slug: 'thakurgaon', name: 'Thakurgaon', bnName: 'ঠাকুরগাঁও', division: 'Rangpur', divisionSlug: 'rangpur', regionHint: 'Thakurgaon Sadar · Pirganj · Ranisankail', localHubs: ['Sadar', 'Pirganj', 'Ranisankail', 'Baliadangi'], coordinates: { lat: 26.0337, lng: 88.4617 } },

  // Mymensingh Division (4)
  { slug: 'mymensingh', name: 'Mymensingh', bnName: 'ময়মনসিংহ', division: 'Mymensingh', divisionSlug: 'mymensingh', isDivisionHQ: true, regionHint: 'Town Hall · Ganginarpar · Charpara · Trishal', localHubs: ['Town Hall', 'Charpara', 'Ganginarpar', 'Trishal'], coordinates: { lat: 24.7471, lng: 90.4203 } },
  { slug: 'jamalpur', name: 'Jamalpur', bnName: 'জামালপুর', division: 'Mymensingh', divisionSlug: 'mymensingh', regionHint: 'Jamalpur Sadar · Sarishabari · Melandaha', localHubs: ['Sadar', 'Sarishabari', 'Melandaha', 'Islampur'], coordinates: { lat: 24.9375, lng: 89.9378 } },
  { slug: 'netrokona', name: 'Netrokona', bnName: 'নেত্রকোণা', division: 'Mymensingh', divisionSlug: 'mymensingh', regionHint: 'Netrokona Sadar · Kendua · Durgapur', localHubs: ['Sadar', 'Kendua', 'Mohanganj', 'Durgapur'], coordinates: { lat: 24.8709, lng: 90.7279 } },
  { slug: 'sherpur', name: 'Sherpur', bnName: 'শেরপুর', division: 'Mymensingh', divisionSlug: 'mymensingh', regionHint: 'Sherpur Sadar · Nakla · Nalitabari', localHubs: ['Sadar', 'Nakla', 'Nalitabari', 'Sreebardi'], coordinates: { lat: 25.0205, lng: 90.0153 } },
];

export function getDistrictBySlug(slug: string): BangladeshDistrict | undefined {
  return BANGLADESH_DISTRICTS.find((d) => d.slug === slug);
}

export function getDivisionBySlug(slug: string): BangladeshDivision | undefined {
  return BANGLADESH_DIVISIONS.find((d) => d.slug === slug);
}

export function getDistrictsByDivision(divisionSlug: string): BangladeshDistrict[] {
  return BANGLADESH_DISTRICTS.filter((d) => d.divisionSlug === divisionSlug);
}
