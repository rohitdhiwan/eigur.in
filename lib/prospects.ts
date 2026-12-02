// Personalised demo receptionists built for specific prospects before we contact them.
// Each one lives at eigur.in/demo/<slug>, is not indexed by search engines, and is built only
// from information the business publishes itself (website, Google listing).

export type Prospect = {
  slug: string;
  business: string;
  city: string;
  industry: string;      // matches an INDUSTRIES slug where possible
  knowledge: string;
  starterQuestions: string[];
  createdAt: string;     // YYYY-MM-DD
};

export const PROSPECTS: Prospect[] = [
  {
    slug: 'opal-dental-care-pune',
    business: 'Opal Dental Care',
    city: 'Pune',
    industry: 'clinics',
    knowledge: `Opal Dental Care, 1st floor, Prathamesh Apartment, lane next to Parmar Hospital / Vimalnath Jain Mandir, near Parihar Chowk, Aundh, Pune 411067.
Phone: 9158381068. Email: opaldentalpune@gmail.com.
Dentist: Dr Sanket Patil, BDS, MDS in Prosthodontics and Implantology, 15+ years of experience, former Assistant Professor at Yogita Dental College.
Treatments: root canal treatment, wisdom tooth removal, clear aligners, dental implants, teeth cleaning and whitening, dentures.
Appointments can be booked online (Plan your appointment link on the website) or by phone.
Unknown (say "a team member will confirm"): clinic timings and days, treatment prices and consultation fee, insurance, EMI.
To book: collect name, phone, the problem or treatment wanted, preferred date and time. For severe pain, swelling or bleeding, advise calling the clinic directly.`,
    starterQuestions: ['How much does a dental implant cost?', 'Can I come tomorrow evening for tooth pain?', 'Do you do clear aligners?'],
    createdAt: '2026-12-02',
  },
  {
    slug: 'aesthetica-dental-clinic-pune',
    business: 'Aesthetica Dental Clinic',
    city: 'Pune',
    industry: 'clinics',
    knowledge: `Aesthetica Dental Clinic, 1st floor, Shop no 103, Swaraaj Heights, Kate Wasti Rd, opposite Legacy IVy, Kate Wasti, Punawale, Pimpri-Chinchwad 411033.
Phone and WhatsApp: +91 92266 80164.
Open Monday to Sunday, 10:15 am to 8:30 pm, including public holidays. Elevator access, wheelchair friendly, free building parking.
Dentist: Dr. Prachi Gupta Garg, BDS, certified cosmetologist, DCI/MSDC registered dental surgeon, certified clear aligner provider.
Treatments: single-sitting root canal, dental implants and fixed bridges, clear aligners and braces, teeth whitening, veneers and crowns, children's dentistry, cleaning and scaling, fillings/restorations, emergency care and extractions.
Payment: cash, UPI (GPay, PhonePe, Paytm), debit and credit cards; EMI on select treatments such as implants and clear aligners. Insurance: a team member will confirm.
Unknown (say "a team member will confirm"): treatment prices and consultation fee.
To book: collect name, phone, problem or treatment, preferred date and time.`,
    starterQuestions: ['Are you open on Sunday?', 'Is EMI available for aligners?', 'Can you do root canal in one sitting?'],
    createdAt: '2026-12-02',
  },
  {
    slug: 'neo-step-physiotherapy-pune',
    business: 'Neo-Step Physiotherapy',
    city: 'Pune',
    industry: 'clinics',
    knowledge: `Neo-Step Physiotherapy, Shop No. 148, 1st Floor, Vision Flora, Kunal Icon Road, above Reliance Mart, Pimple Saudagar, Pune 411027.
Phone/WhatsApp: +91 73873 23622. Email: neostepphysiotherapy@gmail.com.
Open Monday to Saturday 9:00 AM to 8:00 PM. Sunday closed.
Founder and lead physiotherapist: Dr. Komal. Every patient gets one-to-one sessions (no batch or group model).
Treats: stroke rehabilitation, spinal cord injury, orthopaedic rehab (knee and hip replacement, fractures), cerebral palsy and developmental delays, Parkinson's, Bell's palsy and nerve injuries, spondylitis and back pain, traumatic brain injury, pre- and post-surgery rehab. Also gait training, hand therapy, spasticity management.
Online video consultations are available for patients across India and NRIs.
Unknown (say "a team member will confirm"): session fees, package prices, whether home visits are available.
To book: collect patient name, phone, condition, in-clinic or online, preferred date and time. The clinic confirms appointments within a few hours.`,
    starterQuestions: ['My father had a stroke, can you help with rehab?', 'What are your timings?', 'Do you do online sessions?'],
    createdAt: '2026-12-02',
  },
  {
    slug: 'dr-manishas-physiotherapy-pune',
    business: "Dr Manisha's Physiotherapy",
    city: 'Pune',
    industry: 'clinics',
    knowledge: `Dr Manisha's Physiotherapy (Advanced Physio Care), F16, Destination Center, above Punjabi Rasoi, Magarpatta City, Hadapsar, Pune 411028.
Phone/WhatsApp: +91 98819 12065. Email: manishachipade@gmail.com.
Open Monday to Saturday 10:30 AM to 8 PM. Sunday closed.
Dr Manisha Chipade (PT), BPT, MIAP, over 20 years of clinical experience. Morning OPD (10:30 AM to 12:30 PM): Dr Sakshi in person, Dr Manisha online. Evening OPD: Dr Manisha.
Treatments: Class IV laser, IFT and ultrasound, shockwave therapy, decompression (traction), therapeutic exercise, manual therapy, posture and ergonomics advice.
Conditions: back and neck pain, sciatica, knee and joint pain, shoulder and hip pain, frozen shoulder, sports injuries, post-surgery rehab, balance and geriatric care, neuro conditions.
Home visits: not offered.
Unknown (say "a team member will confirm"): session fees and packages.
To book: collect name, mobile, problem, preferred date and time; the clinic calls back to confirm the slot.`,
    starterQuestions: ['Is Dr Manisha available in the evening?', 'Do you treat sciatica with laser?', 'Can you come home for sessions?'],
    createdAt: '2026-12-02',
  },
];

export const getProspect = (slug: string) => PROSPECTS.find((p) => p.slug === slug);
