export type Industry = {
  slug: string;
  name: string;          // plural label, e.g. "Clinics"
  headline: string;
  pain: string[];
  wins: string[];
  sampleBusiness: string; // name of the fictional demo business (clearly labelled as a demo)
  starterQuestions: string[];
  knowledge: string;      // what the demo receptionist knows
  faqs?: [string, string][]; // industry-specific questions owners ask us
};

export const INDUSTRIES: Industry[] = [
  {
    slug: 'clinics',
    name: 'Clinics & hospitals',
    headline: 'Never lose a patient to an unanswered call again',
    pain: [
      'Reception is busy with walk-ins while the phone keeps ringing',
      'Patients message at 11 pm asking about timings and fees',
      'No-shows waste doctor slots',
    ],
    wins: ['Answers timing, fee and doctor questions instantly', 'Books and reminds appointments', 'Sends you every new patient enquiry'],
    sampleBusiness: 'Shanti Family Clinic (demo)',
    starterQuestions: ['Is the skin doctor available on Saturday?', 'What is the consultation fee?', 'Can I book for tomorrow 6 pm?'],
    knowledge: `Shanti Family Clinic, Baner, Pune (a demo business). Open Mon–Sat 9:00–13:00 and 17:00–21:00, Sunday 10:00–13:00.
Doctors: Dr. A. Kulkarni (General Physician, all days), Dr. S. Mehta (Dermatologist, Tue/Thu/Sat evenings), Dr. R. Iyer (Paediatrician, Mon/Wed/Fri mornings).
Consultation fee ₹500 (GP), ₹800 (Dermatology), ₹600 (Paediatrics). Follow-up within 7 days free.
Services: blood tests via partner lab (home collection ₹150 extra), ECG ₹400, vaccinations.
Payment: cash, UPI, cards. No insurance cashless. Emergencies: call 108 or go to the nearest hospital.
To book: collect name, phone, preferred doctor, date and time.`,
    faqs: [
      ['Will it give medical advice to patients?', 'No. It answers practical questions from the details you approve (timings, doctors, fees, location, how to book) and collects the patient’s details. For symptoms it suggests booking a consultation, and for emergencies it tells the patient to call the clinic or 108.'],
      ['What if a fee or timing is not in its information?', 'It says a team member will confirm and takes the patient’s name and number, so the enquiry reaches you instead of being lost.'],
      ['Can patients book appointments through it?', 'On the Growth plan it collects the patient’s name, phone, doctor and preferred slot and sends the booking request to you on WhatsApp or email, or into Google Sheets. Your staff confirm the slot.'],
      ['Our patients speak Marathi or Hindi. Will it understand?', 'English, Hindi and Hinglish are included on every plan. Growth adds one regional language such as Marathi or Gujarati.'],
      ['We already use Practo or a booking link. Do we still need this?', 'A booking link works for patients who already know what they want. The receptionist answers the questions that come before booking (“Is the doctor in on Saturday?”, “Do you do root canal?”) and then sends them to your booking link or takes their details.'],
    ],
  },
  {
    slug: 'coaching-institutes',
    name: 'Coaching institutes',
    headline: 'Turn every enquiry into a demo-class booking',
    pain: ['Parents ask the same fee and batch questions 50 times a day', 'Enquiries during class hours go cold', 'Counsellors cannot follow up with everyone'],
    wins: ['Explains courses, batches and fees in Hindi or English', 'Books free demo classes', 'Follows up with leads who went quiet'],
    sampleBusiness: 'Pragati Classes (demo)',
    starterQuestions: ['What is the fee for class 11 JEE batch?', 'Do you have weekend batches?', 'Can my son attend a demo class?'],
    knowledge: `Pragati Classes, Kota and online (a demo business). Courses: JEE (Class 11, 12, dropper), NEET (Class 11, 12, dropper), Foundation (Class 8–10).
Fees per year: JEE/NEET Class 11 or 12 ₹85,000; Dropper ₹95,000; Foundation ₹45,000. Instalments: 3 parts. 10% sibling discount. Scholarship test every 2nd Sunday (up to 50% off).
Batches: Morning 7–11, Evening 4–8, Weekend (Sat–Sun 9–3). Online live batch available at 70% of the fee.
Free demo class: any weekday, book in advance. Hostel not provided; tie-up PGs from ₹9,000/month.
To book a demo: collect student name, class, course, phone, preferred day.`,
    faqs: [
      ['Should it quote our fees to parents?', 'Your choice. If you share your fee structure it answers fee questions directly; if you prefer to discuss fees in person, it says a counsellor will share the details and books a demo class or a call instead.'],
      ['Can it book demo lectures and counselling sessions?', 'Yes, on the Growth plan. It collects the student’s name, standard, board, exam and a preferred slot, and sends the request to your counsellor on WhatsApp or email, or into Google Sheets.'],
      ['We have several branches. Can it send each enquiry to the right one?', 'Yes. The Multi-branch plan routes enquiries by area, course or language, so the Thane enquiry reaches the Thane counsellor.'],
      ['What happens to enquiries that come in at night or during lectures?', 'It replies straight away, answers what it can from your approved details, and takes the parent’s number. Your team sees every enquiry the next morning, with the conversation attached.'],
      ['Will it follow up with parents who went quiet?', 'On the Growth plan it can send one polite follow-up on WhatsApp to parents who asked about a course but did not book, using templates you approve.'],
    ],
  },
  {
    slug: 'real-estate',
    name: 'Real estate',
    headline: 'Qualify buyers and book site visits while you sleep',
    pain: ['Portal leads arrive at all hours and need instant replies', 'Brokers waste time on unqualified enquiries', 'Site visits fall through without follow-up'],
    wins: ['Answers configuration, price and possession questions', 'Qualifies budget and timeline', 'Books site visits and sends location pins'],
    sampleBusiness: 'Greenleaf Residency (demo)',
    starterQuestions: ['What is the price of a 2BHK?', 'When is possession?', 'Can I visit this Sunday?'],
    knowledge: `Greenleaf Residency, Wakad, Pune (a demo project). RERA-registered. 2BHK 780 sq ft carpet from ₹78 lakh all-inclusive; 3BHK 1,050 sq ft from ₹1.05 crore.
Possession: December 2027. Amenities: clubhouse, pool, gym, kids' play area, 2-level parking. Home loans with SBI, HDFC, ICICI pre-approved.
Site office open daily 10:00–19:00. Sample flat ready. Booking amount ₹2 lakh.
For a site visit: collect name, phone, configuration, budget, preferred date/time. Never promise discounts; say the sales manager will discuss offers.`,
  },
  {
    slug: 'ca-firms',
    name: 'CA & tax firms',
    headline: 'Your firm answers clients day and night, even in filing season',
    pain: ['Filing-season calls bury the team', 'Clients ask “what documents do I need?” every year', 'Data entry eats billable hours'],
    wins: ['Answers document and deadline questions', 'Collects documents and client details', 'Pairs with invoice-reading automation'],
    sampleBusiness: 'Joshi & Associates (demo)',
    starterQuestions: ['What documents do I need for ITR?', 'What are your fees for GST registration?', 'I am a freelancer, which ITR form do I file?'],
    knowledge: `Joshi & Associates, Chartered Accountants, Ahmedabad (a demo firm). Services and fees: ITR salaried ₹1,500; ITR business/freelancer from ₹3,500; GST registration ₹2,500; monthly GST returns from ₹1,500/month; TDS returns; company incorporation from ₹12,000; audit on quote.
ITR documents: PAN, Aadhaar, Form 16, bank statements, interest certificates, investment proofs (80C, 80D), capital gains statements.
Office hours Mon–Sat 10:00–19:00. Give general guidance only; for specific tax advice say a CA will confirm.
To start: collect name, phone, service needed.`,
  },
  {
    slug: 'salons-spas',
    name: 'Salons & spas',
    headline: 'Fill your chairs with bookings that happen on WhatsApp',
    pain: ['Stylists are busy and cannot reply to messages', 'Customers want prices before visiting', 'Slots go empty on weekdays'],
    wins: ['Shares price lists and offers', 'Books slots with the right stylist', 'Sends weekday offers to past customers'],
    sampleBusiness: 'Glow Studio (demo)',
    starterQuestions: ['How much is a haircut and hair spa?', 'Any offers on weekdays?', 'Book me for Sunday 4 pm'],
    knowledge: `Glow Studio Unisex Salon, Indiranagar, Bengaluru (a demo business). Open 10:00–21:00 daily, Tuesday closed.
Prices: Men's haircut ₹400, Women's haircut ₹800, Hair spa ₹1,200, Global colour from ₹3,500, Keratin from ₹5,000, Facial from ₹1,500, Manicure ₹600, Pedicure ₹800, Bridal packages on consultation.
Offers: 20% off Monday–Thursday before 4 pm. Membership ₹2,999/year = 25% off all services.
To book: collect name, phone, service, preferred stylist (Asha, Rohan or any), date and time.`,
  },
  {
    slug: 'restaurants',
    name: 'Restaurants & cloud kitchens',
    headline: 'Take reservations and bulk orders without picking up the phone',
    pain: ['Calls during rush hour go unanswered', 'Party and catering enquiries need quick quotes', 'Aggregator commissions eat margins'],
    wins: ['Takes table reservations', 'Shares menu and collects party orders', 'Moves regulars to direct WhatsApp ordering'],
    sampleBusiness: 'Tadka House (demo)',
    starterQuestions: ['Table for 6 tonight at 8:30?', 'Do you do catering for 50 people?', 'Is there a Jain menu?'],
    knowledge: `Tadka House, North Indian restaurant, Andheri West, Mumbai (a demo business). Open 12:00–15:30 and 19:00–23:30 daily.
Average cost for two ₹1,200. Jain options available on request. Veg and non-veg. Bar not available.
Party room seats 30. Catering from ₹450/plate veg, ₹600/plate non-veg, minimum 25 plates, 48 hours notice.
Direct WhatsApp ordering: 10% off versus apps, delivery within 4 km.
Reservations: collect name, phone, number of guests, date and time.`,
  },
];

export const getIndustry = (slug: string) => INDUSTRIES.find((i) => i.slug === slug);
