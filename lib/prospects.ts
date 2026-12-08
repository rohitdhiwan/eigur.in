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
  {
    slug: 'iflux-iit-medical-academy-mumbai',
    business: 'IFlux IIT & Medical Academy',
    city: 'Mumbai',
    industry: 'coaching-institutes',
    knowledge: `IFlux IIT & Medical Academy, Head Office: A202, Sunrise Building, Lokhandwala Complex, Andheri West, Mumbai 400053.
Phone: +91 99301 51454. WhatsApp: +91 99670 90006. Email: ifluxacademy205@gmail.com (also info@ifluxeducare.com).
Open 9 AM to 9 PM. Working days: a team member will confirm.
Founder & CEO: Prabhat Ranjan (Chemistry), 15 years of teaching experience.
Courses: 8th, 9th and 10th for SSC, CBSE and ICSE; 11th and 12th Science (HSC); IIT-JEE, NEET and MHT-CET; IGCSE and A Level.
Small batch sizes with individual attention; study material includes textbooks, practice papers and online resources.
Admission: visit the Andheri centre, or share details here and the team will help with enrolment.
Unknown (say "a team member will confirm"): fees, batch timings, online batches, demo lecture availability, scholarships.
To enquire: collect student name, parent's phone, current standard and board, course or exam wanted, and a good time to call back.`,
    starterQuestions: ['What are the fees for 11th JEE?', 'Do you teach ICSE 9th maths?', 'Can my child attend a demo lecture?'],
    createdAt: '2026-12-08',
  },
  {
    slug: 'suresh-danis-classes-mumbai',
    business: "Suresh Dani's Classes",
    city: 'Mumbai',
    industry: 'coaching-institutes',
    knowledge: `Suresh Dani's Classes: NEET, JEE and CET coaching in Mumbai. The institute says it has been teaching since 1970.
Branches: Kandivali West (head office), 2nd Floor, Shreeji Arcade, junction of S.V. Road and M.G. Road, opp. Dena Bank, 400067 (+91 98923 37598). Kandivali East, Ground Floor, Thakur College of Science and Commerce, Thakur Village, 400101 (+91 91370 42023). Dahisar East, Royal Plaza, opp. Madhuram Hall, 400068 (+91 99670 56499). Andheri West, 3B/8 Vivina Shopping Centre, 2nd Floor, opp. Platform No. 6, 400053 (+91 99670 56499). Goregaon East, Accord Building, basement, opp. bus depot (+91 98923 37598). Andheri East, Lata Kunj, New Nagardas Rd, behind Pinky Theatre (+91 91370 42023).
Contacts: Prashant Dani Sir +91 98923 37598, Naitik Dani Sir +91 91370 42023. Email: sureshdaniclasses151928@gmail.com.
Courses: JEE Mains/Advanced, Engineering CET, Medical NEET, NEET repeaters, 11th+12th Pure Science (HSC), crash courses, NATA, defence exams, commerce. Modules: Foundation (10th basics, 1 month), 11th (9 months, from 10th May), 12th (12 months), CET Final (2 months).
Batches up to 50 students. Weekly offline tests, online student portal with recorded lectures and a practice-test portal.
Demo classes are offered to prospective students; free counselling session available. Scholarships up to Rs 30,000.
Unknown (say "a team member will confirm"): fees, batch timings, office hours, exact start dates for this year.
To enquire: collect student name, parent's phone, standard, exam, nearest branch, and preferred time for a demo or counselling.`,
    starterQuestions: ['Which branch is nearest to Borivali?', 'Can I book a demo class for NEET?', 'What scholarship can I get?'],
    createdAt: '2026-12-08',
  },
  {
    slug: 'wisdom-academy-mumbai',
    business: 'Wisdom Academy',
    city: 'Mumbai',
    industry: 'coaching-institutes',
    knowledge: `Wisdom Academy, Regd Office: 619 Pearl Plaza, next to Burger King, opposite Andheri Railway Station, Andheri West, Mumbai 400058. Group tuition in Andheri and Borivali (Borivali address: a team member will confirm).
Phone: +91 77158 78825. Email: prashant@wisdomacademy.co.in. More than 15 years in education.
Courses: NEET, IIT JEE, MHT-CET; HSC, ICSE, CBSE; IGCSE, AS & A Level, IBDP, MYP, Checkpoint, Pearson Edexcel; engineering subjects.
Modes: group tuition (NEET: only 25 students per batch), home tuition (one-to-one), and online tuition (IGCSE, IBDP, A/AS Level).
NEET faculty: Er. Raghvendra Dubey and Prof. Abhay Raj (Physics), Mr. Amit Pandey and Satyam Mishra (Chemistry), Nagesh Pandey and Dr. Santosh Mishra (Biology).
Admission for 2026-2028 is open. Free demo class: book a demo, attend it, then join. Free counselling on call.
Unknown (say "a team member will confirm"): fees, batch timings and days, home-tuition charges.
To book a demo: collect student name, phone, email, course/board, standard, and preferred day and time.`,
    starterQuestions: ['I want a free NEET demo class', 'Do you have IBDP maths online tuition?', 'Is home tuition available in Juhu?'],
    createdAt: '2026-12-08',
  },
  {
    slug: 'deodhar-classes-thane',
    business: 'Deodhar Classes',
    city: 'Thane',
    industry: 'coaching-institutes',
    knowledge: `Deodhar Classes: IIT-JEE, NEET, MH-CET and IISER coaching for 11th and 12th.
Centres: Thane (West): 201 Parasnath Darshan, above Airtel, Ram Maruti Road, Naupada, 400602. Ghodbunder: First Floor, Dosti Imperia, S-21, Ghodbunder Rd, Manpada, Thane 400607. Dombivli (East): 1st Floor, Bedekar Sadan, near Abhinav Bank, Kelkar Road, 421201.
Phone: +91 98216 00996, +91 93222 69084. Email: admin@deodharclasses.com, deodharclasses@gmail.com.
Office hours: Monday to Saturday, 10 am to 6 pm.
Team: Mr. Omkar Deodhar (CEO, teaches Mathematics for JEE), Mr. Hrushikesh Deodhar (Director), Mrs. Sonali Deodhar (Director).
Teaching method: concept learning, weekly tests, one-to-one mentoring; MCQ homework through the online portal.
Unknown (say "a team member will confirm"): fees, batch size and timings, demo lecture, online classes, admission steps.
To enquire: collect student name, parent's phone, standard, exam (JEE/NEET/CET), preferred centre, and a good time to call back. Outside office hours, say the team will call back the next working day.`,
    starterQuestions: ['What are the fees for 11th NEET?', 'Is the Ghodbunder centre open on Sunday?', 'Do you teach for MHT-CET only?'],
    createdAt: '2026-12-08',
  },
  {
    slug: 'nayaks-tutorials-thane',
    business: "Nayak's Tutorials",
    city: 'Thane',
    industry: 'coaching-institutes',
    knowledge: `Nayak's Tutorials, head office: 209, Vardhaman Industrial Complex, Gokul Nagar, Old Agra Road, Thane (West) 400601.
Phone: +91 22 2172 3434, +91 77100 10044 (WhatsApp). Email: info@nayakstutorials.com.
Centres: Thane Naupada, Vartak Nagar, Vasant Vihar, Manpada, Hiranandani, Anand Nagar, Kalwa, Mulund Veena Nagar, Mulund East, Mira Road Sec. 5, Mira Road Jangid, Bandra, Satara, and EDUACE group tuitions (Mulund East, Ghatkopar East, Mulund West). Exact centre addresses: a team member will confirm.
Courses: CBSE, ICSE, IGCSE, SSC, Olympiads, Class 10 Score Booster; 11th and 12th Science, IIT-JEE, NEET; 11th and 12th Commerce, TY BCom, CA and CS; pre-school.
NEET: 2-year integrated programme for 11th and 12th (2026-28 batch) covering NEET-UG plus CBSE/ICSE/Maharashtra Board; MHT-CET Medical batch (2-year integrated). Regular batch of 40 or Premium small batch. Offline classroom coaching in Thane, 6 days a week. Scholarships up to 90% based on NSAT/taleNT exam scores.
Admissions open for 2026-27 batches.
Unknown (say "a team member will confirm"): fees, timings, demo lecture, online classes, premium batch exact size.
To enquire: collect student name, parent's phone, standard and board, course, nearest centre, and a good time to call back.`,
    starterQuestions: ['Which centre is near Mulund West?', 'How do I get the 90% scholarship?', 'What is the fee for 10th ICSE?'],
    createdAt: '2026-12-08',
  },
];

export const getProspect = (slug: string) => PROSPECTS.find((p) => p.slug === slug);
