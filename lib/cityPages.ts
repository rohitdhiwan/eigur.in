// City × industry landing pages (eigur.in/for/<industry>/<city>).
// Only add a page when it has genuinely local, useful content. No invented clients, stats or reviews.

export type CityPage = {
  industry: string;   // an INDUSTRIES slug
  city: string;       // url slug
  cityName: string;
  headline: string;
  intro: string;
  localPoints: [string, string][]; // [title, text]
  languages: string;
  faqs: [string, string][];
};

export const CITY_PAGES: CityPage[] = [
  {
    industry: 'clinics',
    city: 'bengaluru',
    cityName: 'Bengaluru',
    headline: 'An AI receptionist for Bengaluru clinics that answers while your front desk is busy',
    intro:
      'Patients in Bengaluru search, compare and message several clinics in one evening, often after office hours and stuck in traffic. The clinic that replies first usually gets the booking. Eigur gives your clinic a receptionist on your website (and WhatsApp on Growth) that answers in seconds, from details you approve, and sends you every enquiry.',
    localPoints: [
      ['Many centres, one phone number', 'Physio, dental and skin chains across Indiranagar, Whitefield, Electronic City or Jayanagar often route every call to one number. The receptionist asks the patient’s area and points them to the nearest centre, with that centre’s address.'],
      ['Working patients ask at night', 'A software engineer with back pain asks at 10:30 pm whether you do weekend sessions. The receptionist answers from your timings and takes the booking request, instead of the patient trying the next clinic on the map.'],
      ['Home visits and packages', 'Questions like “Can a physio come home after knee surgery?” or “Is there a 10-session package?” get a clear answer from your approved details. Anything not listed, like a price you haven’t published, is passed to your team rather than guessed.'],
      ['No medical advice', 'It never diagnoses. For symptoms it suggests a consultation, and for emergencies it tells the patient to go to a hospital or call 108.'],
    ],
    languages: 'English, Hindi and Hinglish on every plan. On Growth you can add one regional language such as Kannada or Tamil.',
    faqs: [
      ['We have several centres in Bengaluru. Is that one receptionist or one per centre?', 'One receptionist can cover all your centres: it knows each address, timing and phone number and sends the patient to the nearest one. The Multi-branch plan also routes each enquiry to that centre’s staff.'],
      ['Our patients ask in Kannada. Will it reply?', 'English, Hindi and Hinglish are included on every plan. Growth adds one regional language, such as Kannada.'],
      ['Can I try it before paying?', 'Yes. We first build a free demo from your website. If you like it, we can switch it on live on your own site for a free 14-day pilot: no setup fee and no card. The founding price applies only if you keep it.'],
      ['Will it replace Practo or our booking software?', 'No. It answers the questions that come before a booking and then sends the patient to your existing booking link, or collects their details for your staff.'],
    ],
  },
  {
    industry: 'clinics',
    city: 'pune',
    cityName: 'Pune',
    headline: 'An AI receptionist for Pune clinics that never leaves a patient on hold',
    intro:
      'From Baner and Hinjewadi to Kothrud and Hadapsar, Pune patients message clinics at all hours: IT professionals after work, parents late at night, families from out of town before a visit. Eigur gives your clinic a receptionist on your website (and WhatsApp on Growth) that answers in seconds from details you approve and sends you every enquiry.',
    localPoints: [
      ['Evening and Sunday questions', 'Most clinics close between the morning and evening OPD, and many are shut on Sunday afternoons. The receptionist answers timing, doctor and location questions in those gaps and takes the booking request for your staff.'],
      ['Marathi, Hindi and English in one chat', 'Patients switch languages mid-sentence. The receptionist replies in English, Hindi or Hinglish on every plan, and Growth adds Marathi.'],
      ['Two clinics, one listing', 'If you run clinics in, say, Aundh and Wakad, it asks where the patient is coming from and gives the right address and timings.'],
      ['No medical advice', 'It never diagnoses. For symptoms it suggests a consultation, and for emergencies it tells the patient to go to a hospital or call 108.'],
    ],
    languages: 'English, Hindi and Hinglish on every plan. On Growth you can add one regional language such as Marathi.',
    faqs: [
      ['What does it know about my clinic?', 'Only what you approve: doctors, OPD timings, services, address, and fees if you choose to publish them. Anything else it passes to your team with the patient’s number.'],
      ['Our patients speak Marathi. Will it understand?', 'English, Hindi and Hinglish are included on every plan. Growth adds one regional language such as Marathi.'],
      ['Can I try it before paying?', 'Yes. We first build a free demo from your website. If you like it, we can switch it on live on your own site for a free 14-day pilot: no setup fee and no card. The founding price applies only if you keep it.'],
      ['How fast can it go live?', 'Usually within 7 days of you approving the details.'],
    ],
  },
];

export const getCityPage = (industry: string, city: string) =>
  CITY_PAGES.find((c) => c.industry === industry && c.city === city);
