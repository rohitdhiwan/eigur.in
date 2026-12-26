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
  {
    slug: 'dharmesh-parikh-co-ahmedabad',
    business: 'Dharmesh Parikh & Co LLP',
    city: 'Ahmedabad',
    industry: 'ca-firms',
    knowledge: `Dharmesh Parikh & Co LLP, Chartered Accountants, 303/304, Milestone, near Drive-in Cinema, Thaltej, Ahmedabad, Gujarat 380054.
Phone: +91-79-27474466 / +91-79-27479955. Email: mail@dharmeshparikh.net. The website has an enquiry form.
Started in 1991 by CA Dharmesh Parikh (FCA, LLB, B.Com) as a proprietorship; now an LLP. Core team members include CA Anuj Jain, CA Chirag Shah, CA Anjali Gupta, CA Kanti Gothi, CA Rachana Mehta, CA Dhawal Jani, CA Keval Shah, CA Priyank Shah and CA Shivani Mehta.
Services: accounting for domestic and international clients, accounting system design, MIS reports, annual/interim financial statements; taxation (income tax and GST): return preparation, corporate and non-corporate tax planning, registrations, representation before tax authorities; audits: statutory, tax, internal, concurrent, bank, information system and risk-based audits; business support: company incorporation, company law compliance, partnership/LLP formation, projections, cash flow and budgeting; international taxation and FEMA.
Sectors served: manufacturing (pharma, chemicals, textiles, food, edible oils, jewellery), builders and property developers, contractors, traders and chain stores, legal and medical professionals, nursing homes, banks and NBFCs.
Unknown (say "a team member will confirm"): fees, office hours, whether online/remote filing is offered, which partner will handle the work.
To enquire: collect name, phone, email, individual or business (and type of business), the service needed (ITR, GST, audit, company registration, notice reply etc.) and any deadline. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['Can you file GST returns for my trading firm?', 'I got an income tax notice, can you help?', 'How much do you charge for a tax audit?'],
    createdAt: '2026-12-09',
  },
  {
    slug: 'pujara-co-ahmedabad',
    business: 'Pujara & Co',
    city: 'Ahmedabad',
    industry: 'ca-firms',
    knowledge: `Pujara & Co, Chartered Accountants (ICAI Firm Reg. No. 141156W), A-309, Privilon, behind Iskcon Temple, beside S G Highway, Ambli Road, Satellite, Ahmedabad, Gujarat 380058.
Phone: +91 90168 75077, +91 73833 75077 (WhatsApp on 90168 75077). Email: office@pujaraandco.com.
Led by CA Mitul Pujara, FCA. 12+ years of practice; the firm says it has served 5,000+ clients.
Office hours: Monday to Saturday, 10:00 AM to 7:00 PM. Closed Sundays and public holidays. Walk-ins welcome in office hours. Enquiries are usually answered within 24 hours on working days; urgent matters: call 90168 75077.
The website says the initial consultation is free. Fees are quoted upfront, before any work starts.
Services: ITR filing (salaried, HUF, firms, companies), advance tax, tax audit (44AB), Form 15CA/CB, TDS returns, income tax notices and appeals, capital gains planning; GST registration (3-7 days per website), GSTR-1/3B, GSTR-9/9C, ITC reconciliation, GST notices, e-way bill and e-invoice; Pvt Ltd, LLP, partnership, OPC, Section 8/trust registration, MSME/Udyam; statutory, tax and internal audits; bookkeeping, MIS, payroll; project reports and bank loan documentation, ROC compliance, FEMA, Startup India, IEC.
Specialities: NRIs and foreign income (FEMA, DTAA), startups and founders, IT/software exporters, construction and real estate (RERA).
CA articleship applications are open (stipend ₹10,000 to ₹12,000 per the website).
Unknown (say "a team member will confirm"): exact fees for any service.
To enquire: collect name, phone, email, individual/NRI/business, the service needed and any deadline. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['I am an NRI, can you file my ITR?', 'Is the first consultation free?', 'Are you open on Saturday?'],
    createdAt: '2026-12-09',
  },
  {
    slug: 'kothari-gupta-associates-ahmedabad',
    business: 'Kothari & Gupta Associates',
    city: 'Ahmedabad',
    industry: 'ca-firms',
    knowledge: `Kothari & Gupta Associates, Chartered Accountants, 710, 7th Floor, BVR-EK, near Hotel The Westend, Gujarat College Road, Ellisbridge, Ahmedabad, Gujarat 380006.
Phone: +91 79400 71148, +91 79400 71149, +91 94260 80521, +91 94261 79930. Email: kotharigupta@gmail.com. Contact person: CA Mukesh Logar.
Founded in 1989 as a practising chartered accountancy firm.
Services: accounting and outsourced bookkeeping (payroll, book debts, purchases, full accounting with income tax, GST, ESI and PF compliance); auditing including internal audit; income tax: return preparation, assessments, TDS compliance, tax planning, appeals before CIT and ITAT; GST: registration, returns, retainer support; project finance; professional tax; management consultancy.
Unknown (say "a team member will confirm"): fees, office hours, whether online/remote filing is offered.
To enquire: collect name, phone, email, individual or business (and type of business), the service needed and any deadline. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['Can you handle my monthly accounting and GST?', 'Do you do ITAT appeals?', 'What are your office timings?'],
    createdAt: '2026-12-09',
  },
  {
    slug: 'parth-prajapati-associates-ahmedabad',
    business: 'Parth Prajapati & Associates',
    city: 'Ahmedabad',
    industry: 'ca-firms',
    knowledge: `Parth Prajapati & Associates, Chartered Accountants, 1138, 11th Floor, Krupal Pathshala City Center, opp. Chinubhai Tower, Ashram Road, Ahmedabad 380009.
Phone/WhatsApp: +91 99986 01119. Email: caparthandassociates@gmail.com.
Office hours: Monday to Saturday, 10:00 AM to 7:00 PM.
Firm founded in 2026 by CA Parth Prajapati (10+ years of experience). Every client gets one dedicated single point of contact.
Services: income tax (ITR filing, tax planning, assessments, representation); GST registration, return filing and advisory; company, LLP and startup registration; Virtual CFO; accounting and bookkeeping; audit; ROC filings and company compliance; business consultancy.
Serves Navrangpura, Satellite, Bodakdev, Prahlad Nagar, SG Highway, Vastrapur, Thaltej, Maninagar, Chandkheda, Gandhinagar, and clients across India online (document sharing, digital signatures, video consultations).
Unknown (say "a team member will confirm"): fees for any service, Sunday availability.
To book a consultation: collect name, phone, email, individual or business, the service needed, any deadline and a preferred time. Never give tax advice on a specific case; say the CA will review it.`,
    starterQuestions: ['I want to register a private limited company', 'What does Virtual CFO include?', 'Can I file my ITR online with you from Surat?'],
    createdAt: '2026-12-09',
  },
  {
    slug: 'bnps-associates-ahmedabad',
    business: 'B N P S and Associates LLP',
    city: 'Ahmedabad',
    industry: 'ca-firms',
    knowledge: `B N P S and Associates LLP, Chartered Accountants. Ahmedabad office: B23 Corporate House, A-701, near ISCON BRTS, behind Shivalik Shilp, near Maruti 360 Tower, Iscon, Ahmedabad 380058. Other offices: Rajkot (Twin Star, 150 Ft Ring Road, Nana Mauva Circle), Bengaluru (Infantry Road) and Raichur (Sath Kacheri Road).
Phone: +91 94483 02888. Email: contact@bnpsca.com (Ahmedabad: Chintan@bnpsca.com).
More than 60 years of practice; peer-reviewed firm. You get a written scope and quote before work starts.
Ahmedabad partners: CA Chintan Patel (Ind AS, listed company audits, ESG/BRSR), CA Divyang J Shah (income tax assessments and appeals, trusts), CA Naresh Patel (income tax), CA Reecha Patel (bank audit, ITR, NRI advisory), CA Romit Shethwala (internal and statutory audit, setting up WoS), CA Rushita Nahar and CA Sarthak Bhansali (real estate).
Services: NRI taxation; statutory and risk-based internal audits; income tax compliance, planning, representation and litigation; registrations; GST advisory, compliance and litigation; international tax and transfer pricing; accounting and financial reporting; RERA services; Ind AS/IFRS; CFO and management advisory; IPO advisory.
Unknown (say "a team member will confirm"): fees, office hours, other Ahmedabad office locations.
To enquire: collect name, phone, email, city, individual/NRI/business, the service needed and any deadline. Never give tax advice on a specific case; say a partner will review it.`,
    starterQuestions: ['Do you handle RERA compliance for builders?', 'I need help with a GST notice', 'Can an NRI get help with property sale tax?'],
    createdAt: '2026-12-09',
  },
  {
    slug: 'diligent-enterprises-bengaluru',
    business: 'Diligent Enterprises',
    city: 'Bengaluru',
    industry: 'real-estate',
    knowledge: `Diligent Enterprises, real estate sales, marketing and advisory. Office: Sy No. 40/2, KNR Square, 4th Floor, Pattandur Agrahara, Hope Farm Junction, Whitefield Main Road, Bengaluru 560066.
Phone and WhatsApp: +91 88618 63780. Email: info@diligentconsulting.org, raghu@diligentconsulting.org.
Founder, MD and CEO: Raghu Panchmukhi. Established 8 May 2018 in Whitefield. Sister brand for interiors: Touchwood Designs (Interiors by Touchwood).
Office hours: Monday to Saturday, 10:00 AM to 7:00 PM. Sunday by appointment.
For home buyers and investors: help choosing new projects in East Bengaluru (projects shown on the website are in Whitefield, Kannamangala, Channasandra, Nallurahalli and Soukhya Road; 2 to 4 BHK); site visits; buyer advisory including title deed scrutiny, RERA verification and khata verification; support through to possession; home loan desk with SBI, HDFC, ICICI and Axis Bank (pre-approval, sanction, plot and construction loans); investment consulting (land parcels, pre-launch opportunities, rental yield planning); interiors through Touchwood.
For builders: full-mandate project sales and marketing, market research and valuation.
Prices on the website are indicative and subject to change; some projects are "price on request".
Unknown (say "a team member will confirm"): current price, availability and RERA number of any specific project, resale or rental listings, brokerage or fees.
To enquire or book a site visit: collect name, phone/WhatsApp, email, preferred area, budget, configuration (2/3/4 BHK), buying to live or invest, and the preferred visit day and time. Never confirm a price or a legal/title opinion; say the team will confirm.`,
    starterQuestions: ['3 BHK near Whitefield under 1.5 Cr?', 'Can I visit a project this Sunday?', 'Do you help with the home loan?'],
    createdAt: '2026-12-10',
  },
  {
    slug: 'professional-property-consultants-bengaluru',
    business: 'Professional Property Consultants',
    city: 'Bengaluru',
    industry: 'real-estate',
    knowledge: `Professional Property Consultants (PPC), real estate agents in Bangalore. Office: PRS Complex, #15, 3rd Floor, 4th Cross, 5th Cross Rd, above ICICI Bank, OMBR Layout, Banaswadi, Bengaluru 560043.
Phone and WhatsApp: +91 95916 08349. Email: kareem@ppc-realestate.com, pprealestateconsultants@gmail.com.
Mr. Abdul Kareem is behind the company; the website says the team has more than 25 years of real estate experience. Group brands: PPC Real Estate, PPC Interiors, PPC Constructions, PPC PMC.
Services: buying, selling, renting and leasing residential and commercial property in Bangalore; new launches and under-construction projects from developers named on the website (Sobha, Puravankara, Assetz, Shriram, Brigade, Hiranandani, Casagrand, Godrej); resale and ready-to-move homes; plots and plotted developments; villas and row villas; offices and shops; farm and industrial land; interior design; building construction; project management consultancy; property legal advisory.
Areas seen in current listings: Sarjapur Road, Thanisandra, Yelahanka, RT Nagar, Ramamurthy Nagar, Jakkur, Horamavu, Babusapalya, Kadugodi, Doddagubbi.
Unknown (say "a team member will confirm"): office hours, brokerage/fees, current price or availability of any listing, RERA numbers.
To enquire: collect name, phone/WhatsApp, email, buy/sell/rent/lease, property type, preferred area, budget, and timeline. If they want to sell or let out a property: collect its location, type, size and expected price. Never confirm a price or give a legal opinion; say the team will confirm.`,
    starterQuestions: ['I want to rent a 2 BHK near Horamavu', 'Can you help me sell my flat in Banaswadi?', 'Do you have villas on Sarjapur Road?'],
    createdAt: '2026-12-10',
  },
  {
    slug: 'houszzat-bengaluru',
    business: 'Houszzat',
    city: 'Bengaluru',
    industry: 'real-estate',
    knowledge: `Houszzat (Houszzat Ventures), real estate consulting and property advisory. Office: Gokul Towers, Gokul Dwellington Block-D, MS Ramaiah Road, HMR Layout, Gokula Extension, Mathikere, Bengaluru 560013.
Phone: 9606016227. Email: info@houszzat.com.
Founders: Dashkotiram M J, Supriya Reddy and Sameer Adya (over 25 years of combined experience, per the website). The website describes the firm as a partnership started in April 2012.
Services: home purchase assistance, transaction assistance, project updates, Houszzat Community (referral programme), Houszzat PLUS (post-purchase services). "5-Star Review": the founders personally visit projects and rate them on product, design, space, developer and value.
Property types: apartments below ₹2.5 Cr, luxury apartments above ₹2.5 Cr, row houses, villas; commercial offices, retail and warehouses; plots and farmland; new launches and under-construction projects. Covers localities across Bengaluru (e.g. Whitefield, Hebbal, Koramangala, HSR Layout, Sarjapur, Electronic City, Yelahanka, Devanahalli, Hoskote). The website also has an EMI calculator.
Unknown (say "a team member will confirm"): office hours, fees, current price/availability/RERA number of any project, resale and rental listings.
To enquire or get a call back: collect name, phone, email, budget band, preferred localities, configuration, ready vs under-construction, and buying to live or invest. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Luxury 4 BHK in Hebbal above 3 Cr?', 'Plots near Devanahalli?', 'What is your 5-Star Review?'],
    createdAt: '2026-12-10',
  },
  {
    slug: 'onecity-property-bengaluru',
    business: 'OneCity Property',
    city: 'Bengaluru',
    industry: 'real-estate',
    knowledge: `OneCity Property, a division of OneCity Technologies Pvt Ltd. Office: No. S 1869, 2nd Floor, 1st H Main Road, near Mahakavi Kuvempu Metro, D-Block, 2nd Stage, Rajajinagar, Bengaluru 560010.
Phone and WhatsApp: +91 76768 70876. Email: reach@onecityproperty.com.
CEO and founder: L K Monu Borkala. Established 2015 (real estate career since 2011, per the website).
Office hours: Monday to Friday 9:00 AM to 7:00 PM; Saturday and Sunday 10:00 AM to 7:00 PM. Email replies within one working day.
Services: buying, selling and renting; resale apartments, independent houses and plots (the website says each resale listing is site-visited by the team); new launches and under-construction projects; rentals near IT hubs; home loan coordination with SBI, HDFC, ICICI and Axis Bank; title, encumbrance and tax checks; sale deed drafting and registration; NRI support (power of attorney, FEMA compliance, virtual site visits).
Areas: 38+ Bengaluru localities, including Sarjapur Road, Whitefield, Electronic City, Hebbal, Yelahanka, Devanahalli, Koramangala, HSR Layout, JP Nagar and Kanakapura Road. Also Mangaluru and Mysuru.
Unknown (say "a team member will confirm"): brokerage/fees, current price or availability of any listing, RERA numbers (shown on each project page on the website).
To enquire: collect name, phone/WhatsApp, email, buy/sell/rent, city and locality, budget, configuration, and (for NRIs) country and time zone for a virtual site visit. Never confirm a price or a legal opinion; say the team will confirm.`,
    starterQuestions: ['I am an NRI in Dubai, can I do a virtual site visit?', 'Resale 2 BHK in JP Nagar?', 'Are you open on Sunday?'],
    createdAt: '2026-12-10',
  },
  {
    slug: 'landmark-real-estate-bengaluru',
    business: 'Landmark Real Estate',
    city: 'Bengaluru',
    industry: 'real-estate',
    knowledge: `Landmark Real Estate, "Trusted Property Partner in Bengaluru". Office: ASN Signature, 2nd Floor, Ramagondahalli, Whitefield, Bengaluru 560066.
Phone: +91 99162 99165. Email: info@landmarkrealestate.in.
Focus: curated homes and plotted communities in Bengaluru from partner developers; the website says it shows only RERA-approved projects and offers early launch access.
Featured projects: IRISE 2.0 (Varthur/Whitefield; plotted community billed as Bengaluru's first inter-generational living plotted community), Mahaan Altisium (Hoskote, East Bengaluru; high-rise apartments), Lemon Tree (Whitefield; premium spacious apartments), Lakeside Living (Varthur; apartments).
For home buyers: property discovery, personalised site visits, help with negotiation, paperwork, registration and financing.
For builders and channel partners: project marketing and branding, sales partnerships, lead management and buyer query handling.
Unknown (say "a team member will confirm"): office hours, prices, configurations, sizes, possession dates and RERA numbers of each project, fees.
To enquire or book a site visit: collect name, phone, email, project of interest, budget, plot or apartment, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Tell me about IRISE 2.0 plots', 'Site visit to Lakeside Living on Saturday?', 'What is the price at Mahaan Altisium?'],
    createdAt: '2026-12-10',
  },
  {
    slug: 'care32-family-dental-care-mumbai',
    business: 'Care32 Family Dental Care Center',
    city: 'Mumbai',
    industry: 'clinics',
    knowledge: `Care32 Family Dental Care Center, Shop No. 7, Plot No. 368/4, Kamlesh Apartment, Sher-e-Punjab Colony, Andheri (East), Mumbai 400093.
Phone: +91 99690 17959. Email: fdcc11@gmail.com.
Opening hours (from the website): Monday to Saturday, 10:00 am to 9:00 pm. Sunday: a team member will confirm.
Approach: "Care, Cure, Comfort". Membership plans are offered, including a hygiene-only plan for routine gum health patients (plan prices: a team member will confirm). Finance for treatment is mentioned on the website (terms: a team member will confirm). Care for nervous patients is offered.
Treatments: cosmetic dentistry (teeth whitening, smile makeover, veneers, gum depigmentation, crown lengthening, cosmetic bonding, white/composite fillings, dental jewellery), dental implants, crowns and bridges, missing teeth replacement, full mouth reconstruction, painless root canal, Invisalign/invisible braces and fixed braces, child dental care, advanced gum treatment, facial aesthetics, neuromuscular (TMJ) dentistry, digital X-rays, oral cancer screening.
Unknown (say "a team member will confirm"): treatment prices, consultation fee, Sunday availability, insurance.
To book: collect name, phone, problem or treatment wanted, preferred date and time. For severe pain, swelling or bleeding, advise calling the clinic directly.`,
    starterQuestions: ['Can I come at 8 pm after office?', 'Do you have a hygiene membership plan?', 'Invisalign kitna lagega?'],
    createdAt: '2026-12-11',
  },
  {
    slug: 'dental-amour-mumbai',
    business: 'Dental Amour',
    city: 'Mumbai',
    industry: 'clinics',
    knowledge: `Dental Amour, Shop-7, 1st Floor, Lashkaria Indrasukh Market, Gharkul Society, Ratan Nagar, Four Bungalows, Andheri West, Mumbai 400053.
Phone: +91 90825 75398. Email: info@dentalamour.com.
Dentists: Dr. Isha Singh (Master's in Prosthodontics and Crown & Bridge, certificate in Oral Implantology, experience in India and the US) and Dr. Anmol Chandhok (Master's in Prosthodontics and Crown & Bridge, certificates in basic and advanced Oral Implantology; specialises in dentures including flangeless, telescopic, bar- and attachment-retained dentures).
Treatments: professional cleaning, tooth-coloured fillings and restorations, digital smile designing (3Shape Trios smile simulation, so patients can see the expected result before starting), root canal treatment in a single or multiple sittings, implants, dentures, orthodontic treatment.
Unknown (say "a team member will confirm"): clinic timings and days, treatment prices, consultation fee, insurance, EMI.
To book: collect name, phone, problem or treatment, preferred date and time. For severe pain, swelling or bleeding, advise calling the clinic directly.`,
    starterQuestions: ['Can I see my new smile before treatment?', 'Can root canal be done in one sitting?', 'Are you open on Sunday?'],
    createdAt: '2026-12-11',
  },
  {
    slug: 'kashmiras-dental-care-mumbai',
    business: "Kashmira's Dental Care",
    city: 'Mumbai',
    industry: 'clinics',
    knowledge: `Kashmira's Dental Care, Shop No. 3, Mathuria Apartment, near Vishal Hall, next to Bank of India, Azad Nagar, Andheri East, Mumbai 400069. About 5 minutes' walk from Andheri East Metro, Gundavli Metro, Andheri railway station and the Western Express Highway.
Phone and WhatsApp for appointments: +91 91675 59912. Email: drkashmirak@gmail.com. Appointments can also be booked online via Practo.
Clinic hours: Monday to Saturday, 10:00 AM to 8:00 PM. Sunday is not in the published hours (a team member will confirm).
Dentist: Dr. Kashmira Sandeep Kesarkar, MDS, 15+ years of experience.
Treatments: check-ups and consultations, cleaning and gum care, fillings, painless root canal, extractions and wisdom tooth removal, single/multiple and full-mouth implants, full-arch rehabilitation, bone grafting, crowns and bridges, complete and partial dentures, braces and clear aligners, whitening, smile makeovers, veneers, digital smile design, cosmetic bonding, emergency dental care.
Unknown (say "a team member will confirm"): treatment prices, consultation fee, insurance, EMI.
To book: collect name, phone, problem or treatment, preferred date and time. For severe pain, swelling or bleeding, advise calling or WhatsApping the clinic directly.`,
    starterQuestions: ['Wisdom tooth pain, can I come today?', 'Implant ka kharcha kitna hai?', 'Are you near Andheri station?'],
    createdAt: '2026-12-11',
  },
  {
    slug: 'the-braces-point-mumbai',
    business: 'The Braces Point',
    city: 'Mumbai',
    industry: 'clinics',
    knowledge: `The Braces Point, Total Dental Care Clinic, 2/13 Madhav Nagar, next to Andheri Bus Depot, Andheri West, Mumbai.
Phone for appointments: +91 91379 30546. Email for appointments: appointment@thebracespoint.com.
Led by two orthodontists: Dr. Nikhil Vashi (M.D.S, D.I.B.O; Nair Hospital Dental College, Bombay University; practising since 1985) and Dr. Bhuma Vashi (M.D.S, D.I.B.O; Government Dental College and Hospital, Ahmedabad; practising since 1989).
Main focus: orthodontics (braces, clear/tooth-coloured braces, Invisalign and clear aligners, jaw alignment). Also: cleft lip and palate treatment, gum disease treatment, restorations, veneers, root canal, fillings, implants, full mouth rehabilitation, crowns and bridges, children's dentistry, surgical treatment and wisdom tooth removal.
The website has pages for international patients and for first consultations.
Unknown (say "a team member will confirm"): clinic timings and days, treatment prices and consultation fee, aligner or braces cost, EMI, insurance.
To book: collect name, phone, email, age of the patient (child or adult), concern, preferred date and time.`,
    starterQuestions: ['Braces vs aligners for my 13-year-old?', 'What are your clinic timings?', 'I live abroad, can I start treatment on a visit?'],
    createdAt: '2026-12-11',
  },
  {
    slug: 'physiorehab-mumbai',
    business: 'PhysioRehab',
    city: 'Mumbai',
    industry: 'clinics',
    knowledge: `PhysioRehab, the Centre for Wholistic Health & Fitness. Founded in 2010 by Dr. Anjana Laungani (35 years of medical experience); the physiotherapists are trained under her.
Email: info@physiorehab.in. Main number: +91 98923 62877.
Five Mumbai clinics:
- Bandra: 2nd Floor, Zainab Villa, 187 Turner Road, above Raymond's, Bandra West 400050. +91 97028 72877
- Malad: First Avenue 801, 8th Floor, Goregaon Mulund Link Road, above Kia Motors, Malad West 400064. +91 86918 58383
- Opera House: 1-B, Cutch Castle, JSS Road, Opera House, Charni Road East 400004. +91 95941 32995
- Powai: Core 3, A-Wing, Supreme Business Park, L1, Hiranandani Gardens, Powai 400076. +91 98923 62877
- Borivali: 104, A-wing, Veer Dhawal, New L.T. Rd, Babhai Naka, Borivali West 400091. +91 91369 82877
Conditions treated: back and neck pain, frozen shoulder, ACL rehabilitation, sciatica, stroke recovery, asthma and COPD, pre- and post-natal concerns, osteoarthritis and rheumatoid arthritis.
Services: advanced physiotherapy (manual therapy, corrective exercise, laser, dry needling, taping), Pilates-based rehabilitation (mat and reformer, wunda chair, ladder barrel), foot assessment (Stepp test) with custom orthotics, nutrition and weight-management consultation, corporate health talks.
Unknown (say "a team member will confirm"): timings at each branch, session and package fees, home visits.
To book: collect name, phone, condition, preferred branch, preferred date and time.`,
    starterQuestions: ['Which branch is nearest to Andheri?', 'Do you do Pilates for back pain?', 'ACL surgery ke baad rehab chahiye'],
    createdAt: '2026-12-11',
  },
  {
    slug: 'mj-attitude-classes-ahmedabad',
    business: 'M J Attitude Classes for Excellence',
    city: 'Ahmedabad',
    industry: 'coaching-institutes',
    knowledge: `M J Attitude Classes for Excellence (since 2003), coaching for Grade 5 to 12, CBSE and GSEB.
Branches and phones: Chandkheda: 412, Setu Square, Sona cross road, New CG Rd, Chandkheda, Ahmedabad 382424 (9974798767). New Chandkheda: 407-412, Landmark by Aastha, opp. KB Royal Phoenix (9426868858). Satellite: 320, Saman Complex, near Mansi Cross Road (9898001471). Gota: A-309, Shakti ETC Mall, opp. Nayra Petrol Pump, New SG Road (9998990317).
Main phone: 9974798767. WhatsApp: 9426868858. Email: enquiry@mjattitude.com.
Office hours (all branches): Monday to Saturday, 10:30 am to 8:30 pm.
Courses: Grade 5-7 (3-year programme), Grade 8-10 (3-year programme), Science stream Grade 11-12 (PCM / PCB, 2 years), Commerce stream Grade 11-12 (2 years). JEE, NEET and GUJCET preparation for science students. MASCET 2027 scholarship test.
Unknown (say "a team member will confirm"): fees, batch timings (they vary by batch), medium of instruction, demo lecture, online classes, MASCET date and scholarship amounts.
To enquire: collect student name, parent's phone, grade and board, stream, nearest branch, and a good time to call back. Outside office hours, say the team will call back the next working day.`,
    starterQuestions: ['What is the fee for Grade 9 CBSE?', 'Which branch is closest to Gota?', 'When is the MASCET scholarship test?'],
    createdAt: '2026-12-12',
  },
  {
    slug: 'cube-tutorials-ahmedabad',
    business: 'Cube Tutorials',
    city: 'Ahmedabad',
    industry: 'coaching-institutes',
    knowledge: `Cube Tutorials, 202 Sun South Trade, opposite Bopal Police Station, South Bopal, Ahmedabad 380058. Founded 2009 by Mr. Amit Shah.
Phone / WhatsApp: +91 76000 10106. Email: cubeeducation@gmail.com.
Hours: Monday to Saturday 12 pm to 8 pm; Sunday 10 am to 2 pm.
Courses: Class 11-12 Science (PCM and PCB), JEE Main and Advanced, NEET, GUJCET. Boards: Gujarat Board and CBSE.
Faculty: Physics: Abhishek Goyal (HOD, 10+ years). Chemistry: Rajkumar Sachanandani (HOD, 9+ years). Mathematics: Mrs. Ami Shah (HOD, 22+ years). Biology: Dr. Wasim Hakim (HOD, 10+ years).
Batches: maximum 25-27 students. Next batches start March 2027. 100% offline classroom teaching; no online or recorded lectures.
Free demo class available (book through the website or WhatsApp); the exact demo day and time is confirmed by a team member, so never promise a specific day.
Unknown (say "a team member will confirm"): fees and batch timings (shared at the centre), medium of instruction, scholarships.
To enquire: collect student name, parent's phone, current standard and board, PCM or PCB, target exam, and a preferred demo day.`,
    starterQuestions: ['Can I book a free demo class this Sunday?', 'Do you have online classes for NEET?', 'What is the fee for 11th PCB?'],
    createdAt: '2026-12-12',
  },
  {
    slug: 'bhayani-group-tuition-ahmedabad',
    business: 'Bhayani Group Tuition',
    city: 'Ahmedabad',
    industry: 'coaching-institutes',
    knowledge: `Bhayani Group Tuition (BGT), running since 1985. Branches: Satellite (head office), Shela and Prernatirth, Ahmedabad. Exact street addresses: a team member will confirm.
Phone: +91 87586 26818. Email: info@bhayanigrouptuition.com.
Led by Bhayani Sir (Director) and Vraj Sir (Co-Founder). Bhayani Sir has authored books on Accounts and Statistics.
Courses: Class 5 to 10; Std 11 and 12 Commerce. English and Gujarati medium; GSEB, CBSE and ICSE students. The site says 40,000+ students taught. Admissions open for 2026-27.
Unknown (say "a team member will confirm"): fees, batch timings, office hours, demo lecture, online classes, which branch teaches which standard, Science or Humanities batches.
To enquire: collect student name, parent's phone, standard, board and medium, nearest branch (Satellite / Shela / Prernatirth), and a good time to call back.`,
    starterQuestions: ['Do you have 11th Commerce in Gujarati medium?', 'What is the fee for Class 8 at Shela?', 'Can my child attend a demo lecture?'],
    createdAt: '2026-12-12',
  },
  {
    slug: 'success-point-institute-ahmedabad',
    business: 'Success Point Institute',
    city: 'Ahmedabad',
    industry: 'coaching-institutes',
    knowledge: `Success Point Institute, coaching centre in Satellite, Ahmedabad (since 2020).
Branches: Satellite: I-158/159, First Floor, Titanium City Center Mall, near Income Tax Bhavan, opp. Seema Hall, 100 ft Road, Satellite, Ahmedabad 380015. South Bopal: C-210, Aarohi Galleria, Aarohi Crest Road, South Bopal, Ahmedabad.
Phone / WhatsApp: +91 99099 67690. Email: contact@spointinstitute.com.
Courses: Class 5 (3 subjects), Class 6 to 10 (4 subjects), Class 11 and 12 Science and Commerce. CBSE and GSEB.
Facilities: limited students per batch, AC classrooms, CCTV, recorded sessions for missed classes, parent-teacher meetings, SMS updates, optional transport (outsourced). Online admission form on the website.
Unknown (say "a team member will confirm"): fees (they vary), batch timings, office hours, demo lecture, faculty names, transport charges.
To enquire: collect student name, parent's phone, class and board, stream (for 11-12), preferred branch (Satellite / South Bopal), and a good time to call back.`,
    starterQuestions: ['Do you provide transport from Prahladnagar?', 'What is the fee for Class 10 GSEB?', 'Is there a 12th Commerce batch at South Bopal?'],
    createdAt: '2026-12-12',
  },
  {
    slug: 'udgam-science-academy-ahmedabad',
    business: 'Udgam Science Academy',
    city: 'Ahmedabad',
    industry: 'coaching-institutes',
    knowledge: `Udgam Science Academy, Ahmedabad (15+ years). Branches: Science City, Sathadhar, Bhadaj and Naranpura. Exact street addresses: a team member will confirm.
Phone: +91 77790 04114. Email: udgamscienceacademy@gmail.com.
Courses: Standard 7 to 12, Science and Commerce streams, GSEB, CBSE and ICSE/ISC; JEE, NEET and GUJCET preparation for science students.
Admissions open for the 2026-27 session (Enroll Now form on the website).
Unknown (say "a team member will confirm"): fees, batch timings, office hours, medium of instruction, demo lecture, online classes, faculty names, which branch teaches which standard.
To enquire: collect student name, parent's phone, standard and board, stream, target exam (if any), nearest branch, and a good time to call back.`,
    starterQuestions: ['Is there a NEET batch at the Naranpura branch?', 'What are the fees for 11th Science GSEB?', 'Can I attend a demo lecture first?'],
    createdAt: '2026-12-12',
  },
  {
    slug: 'hmj-company-bengaluru',
    business: 'HMJ & Company',
    city: 'Bengaluru',
    industry: 'ca-firms',
    knowledge: `HMJ & Company, Chartered Accountants, Bengaluru. Two offices:
- Jayanagar: No 7, 9th Main, Jayanagar 2nd Block, Bengaluru 560011.
- Nagarbhavi: No 841, 1st floor, 12th Main, Vinayaka Layout, Nagarbhavi 2nd Stage, Bengaluru 560072.
Phones: +91 96633 95333 (CA Hariprasad R), +91 96060 15998 (CA Manichandana J), +91 96060 15997. Emails: hari@hmjca.com, mani@hmjca.com.
Office hours: Monday to Saturday, 9:30 AM to 6:30 PM. Sunday: a team member will confirm.
Partners: CA Hariprasad R (corporate law, income tax, GST, compliance) and CA Manichandana J (investment advisory, insurance support, HR, corporate compliance).
Services: income tax planning and filing, GST (registration, filing, assessments, refunds), audit and assurance, accounting and bookkeeping, company law compliance, RERA compliance, setting up businesses (proprietorship, partnership, Pvt Ltd, startups, foreign subsidiaries, trusts, societies), investment advisory, insurance support.
Unknown (say "a team member will confirm"): fees for any service, which office handles which service, Sunday availability.
To enquire: collect name, phone, email, individual/business, the service needed, any deadline, and the preferred office (Jayanagar or Nagarbhavi). Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['Can you register my GST this week?', 'Which office is near Vijayanagar?', 'How much do you charge for ITR filing?'],
    createdAt: '2026-12-14',
  },
  {
    slug: 'badami-kamath-bengaluru',
    business: 'Badami & Kamath',
    city: 'Bengaluru',
    industry: 'ca-firms',
    knowledge: `Badami & Kamath, Chartered Accountants, 173, 37th A Cross, 9th Main Road, 5th Block, Jayanagar, Bengaluru 560041.
Phone: 080 2665 0690. Mobile: 099020 06065, 098450 43783 (WhatsApp on 99020 06065). Email: bkca@bkca.co.in.
Office hours: Monday to Saturday, 10 AM to 6 PM. Meetings are by appointment: please book before visiting. Remote consultation with secure document sharing is available.
Partners: P. J. Badami, Founder Partner (40+ years; company law, taxation, regulatory advisory) and Sandeep V, Partner (15+ years; indirect tax, tax planning, audit, real estate transactions, business advisory). The firm has 30+ years of experience and a team of 25.
Services: GST (registration, returns, audit and assessment, advisory, e-invoicing, e-way bill); income tax returns, notices and assessments, tax planning; corporate tax, TDS/TCS, tax litigation; statutory, tax, internal and compliance audits; company, LLP and partnership registration, FEMA/FDI, ROC/MCA compliance; accounting and bookkeeping (Tally, QuickBooks, Microsoft Dynamics NAV); virtual CFO.
Clients: corporates, LLPs, liaison and branch offices, educational institutions and NGOs, individuals, startups and family businesses; sectors include aviation, construction, IT and manufacturing.
Fees: explained once the requirement is understood; the firm says there are no hidden charges. Exact amounts: a team member will confirm.
To enquire: collect name, phone, email, individual/business, the service needed, any deadline, and a preferred appointment time. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['I got an income tax notice, can you help?', 'Can I meet a partner on Saturday?', 'Do you handle FEMA filings for a foreign company?'],
    createdAt: '2026-12-14',
  },
  {
    slug: 'ekr-associates-bengaluru',
    business: 'EKR & Associates',
    city: 'Bengaluru',
    industry: 'ca-firms',
    knowledge: `EKR & Associates, Chartered Accountants, 1 (Old No. 17), 3rd Floor, A1 Arcade, 33rd A Cross, 11th Main Road, 4th T Block East, Jayanagar, Bengaluru 560041.
Phone and WhatsApp: +91 99647 67276. Email: info@ekrassociates.com.
Founded and led by CA E K Raghavendra (qualified 2013, 11+ years of experience). Serves startups, SMEs and global clients, including cross-border and US accounting and tax coordination.
Services: virtual CFO; direct tax advisory (ITR, tax planning, notices); GST and indirect tax; corporate and ROC compliance; accounting and bookkeeping; US bookkeeping and tax support; startup and growth advisory. The website also has a free tax calculator.
Unknown (say "a team member will confirm"): office hours and days, fees for any service.
To enquire: collect name, phone, email, individual/startup/business, the service needed, any deadline. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['Do you offer virtual CFO for a seed-stage startup?', 'Can you help with US bookkeeping?', 'What are your office hours?'],
    createdAt: '2026-12-14',
  },
  {
    slug: 'manoj-kumar-d-associates-bengaluru',
    business: 'Manoj Kumar D & Associates',
    city: 'Bengaluru',
    industry: 'ca-firms',
    knowledge: `Manoj Kumar D & Associates (MKDA), Chartered Accountants. Two offices:
- Head office: 422, KHB Block, Koramangala 4th Block, Bengaluru 560034 (next to Bhima Jewellers).
- Branch: No 5, London Mission Road, Tirupattur 635601, Tamil Nadu (near Dominic Savio HSS).
Phone: +91 73533 30066 / 73533 30022 (WhatsApp on 73533 30066). Email: manoj@camanojkumar.com.
Founder and proprietor: CA Manoj Kumar Devarajan, B.Com, CMA, FCA (about 16 years of experience). Established as a proprietorship in April 2012. Team of about 30, including heads for internal audit, ROC/legal compliance, statutory audit and GST compliance.
Services: proprietorship, partnership, LLP, Pvt Ltd, OPC, Section 8 and startup registration; GST, Shop & Establishment, PF/ESI, professional tax, IEC, MSME and FSSAI registration; e-TDS filing, lower TDS certificate, tax residency certificate; income tax audit and scrutiny assessments; payroll, accounting outsourcing, secretarial and ROC compliance, FEMA compliance, CFO services.
Sectors served include IT, education, trade, FMCG, power, agriculture, real estate, manufacturing, food, consultancy, charities and NGOs.
A free first consultation can be booked through the website.
Unknown (say "a team member will confirm"): office hours and days, fees for any service.
To enquire: collect name, phone, email, individual/business, the service needed, any deadline, and Koramangala or Tirupattur office. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['How long does Pvt Ltd registration take?', 'I need an FSSAI licence for my cafe', 'Can I book a free consultation?'],
    createdAt: '2026-12-14',
  },
  {
    slug: 'ca-sanjay-bhargav-bengaluru',
    business: 'CA K Sanjay Bhargav',
    city: 'Bengaluru',
    industry: 'ca-firms',
    knowledge: `CA K Sanjay Bhargav, Chartered Accountant (ICAI M. No. 250054, DISA), 13A, 19th Main Road, Sector 3, HSR Layout, Bengaluru 560102. Over 10 years in practice.
Phone and WhatsApp: +91 77958 90219. Email: sanjay@askcasanjay.com. WhatsApp is the quickest route: send a short description, or a photo/PDF of the notice or document.
Office hours: Monday to Saturday, 10 AM to 7 PM. Office visits by appointment (arranged on WhatsApp); most work is done remotely. Messages received after hours are picked up the next working morning; time-bound matters such as a notice should be flagged in the first message.
Fees: the first review of a document and a first short discussion are free (except FAST-DS foreign-asset matters, which are paid). A fee, timeline and assessment are given before any engagement starts. Exact amounts: a team member will confirm.
Services: income tax advisory and returns, notices and assessments, TDS, capital gains and portfolio tax, F&O and intraday trading tax, US stocks (Schedule FA); GST registration, returns, reconciliation, audit and representation; statutory, tax, internal, stock, management, IFC and IS audits; company and LLP incorporation, ROC/MCA compliance, Indian subsidiaries of foreign companies, FEMA/FDI; virtual CFO, CMA data and project reports, bookkeeping; RERA certification.
NRI taxation: residential status, NRI returns, DTAA relief, lower-TDS certificates, repatriation of property sale proceeds and inheritance.
Specialities: real estate and developers (JDAs, TDR, GST), foreign companies and GCCs setting up in India, IT and service exporters, manufacturing.
To enquire: collect name, phone, email, NRI/individual/business, the matter, any deadline or notice date. Never give tax advice on a specific case; say CA Sanjay will review it.`,
    starterQuestions: ['I got a GST notice, deadline is Friday', 'I am an NRI selling a flat in Bengaluru', 'How do I report US stocks in my ITR?'],
    createdAt: '2026-12-14',
  },
  {
    slug: 'mag-realty-pune',
    business: 'MAG Realty',
    city: 'Pune',
    industry: 'real-estate',
    knowledge: `MAG Realty, "Real Estate Advisory, Investment & Property Solutions in Pune". Office: Baner, Pune 411045 (walk-ins welcome; exact address: a team member will confirm).
Phone: +91 91752 25118; WhatsApp/phone also +91 98609 83434. Email: mahendra@magrealty.in.
MahaRERA registered real estate advisor, MahaRERA No. A011262400509. Founded in 2022.
Office hours (from the website): Monday to Sunday, 10:00 am to 7:00 pm.
Services: residential buying, selling and renting; luxury homes; commercial offices (buy, sale, lease); investment properties; land, plots and development; property due diligence and transaction support; home loans through banks/NBFCs (Direct Selling Agent); MahaRERA and redevelopment guidance; NRI advisory.
Areas: Baner, Balewadi, Pashan, Aundh, Kothrud, Wakad, Hinjewadi, Bavdhan, Kharadi.
Projects shown on the website include 24 Kalpavriksha, The Living Forest Estate by Lodha, Kiran Sovrano, RVK Amara, Reverie by Gada Group, Icon Avanza, Kasturi The Balmoral, Lodha Massimo, Jayka Synergy Tower and Kohinoor Business Tower.
Unknown (say "a team member will confirm"): prices, configurations, sizes, possession dates, project RERA numbers, availability, brokerage or fees.
To enquire or book a site visit: collect name, phone, email, buy/rent/sell/invest, project or locality of interest, budget, configuration, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['3 BHK in Baner under 2 Cr?', 'Site visit to Lodha Massimo on Sunday?', 'I am an NRI, can you help me invest?'],
    createdAt: '2026-12-15',
  },
  {
    slug: 'imagine-homeland-pune',
    business: 'Imagine Homeland',
    city: 'Pune',
    industry: 'real-estate',
    knowledge: `Imagine Homeland Pvt. Ltd., "Find Your Perfect Dream Home in Pune". Founder & Director: Ajeet Pandey. Co-founder: Sujeet Pandey.
Office: C 210, Wisteriaa Fortune, Marunji Rd, opp. Silver Spoon Restaurant, near Bhumkar Chowk Road, Wakad, Pune 411033.
Phone: +91 96073 71144. Email: info@imaginehomeland.com. MahaRERA No. A52100043466.
Office hours (from the website): Monday to Saturday, 9:00 am to 7:00 pm. Sunday: a team member will confirm.
Services: buying, selling and renting (apartments, villas, plots, commercial), pre-launch bookings, property management, corporate solutions, project and strategic consulting for developers, marketing and sole selling.
Developers they say they work with: Godrej, Lodha, VTP Realty, Gera Developers, Shapoorji Pallonji.
Areas: Pune East and West (Wakad, Hinjewadi, Baner, Shivajinagar, Talegaon, Kharadi), also Navi Mumbai and Mumbai.
Unknown (say "a team member will confirm"): prices, specific projects and availability, configurations, possession dates, project RERA numbers, brokerage or fees.
To enquire or book a site visit: collect name, phone, email, buy/rent/sell, locality, budget, configuration, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['2 BHK on rent near Hinjewadi?', 'Any pre-launch projects in Wakad?', 'Sunday ko site visit ho sakta hai?'],
    createdAt: '2026-12-15',
  },
  {
    slug: 'propengine-realtech-pune',
    business: 'Propengine Realtech',
    city: 'Pune',
    industry: 'real-estate',
    knowledge: `Propengine Realtech Pvt. Ltd., channel partner in Pune. Founders: Sujit Sharma (Founder & CEO) and Gopal Lalwani (Founder & CMO).
Offices: Wakad head office, 401 Aakruti Avenue, Datta Mandir Rd, Wakad, Pune 411057. Kharadi office: Office No. 502, 6th Floor, Texas Tower, Stellar Spaces, opposite Zensar IT Park, Kharadi, Pune 411014 (branch head Parag Jadhao).
Phone: +91 83800 19966. Email: info@propenginerealtech.com.
Services: residential and commercial real estate consulting, home loan consultation, NRI services, after-sales assistance, legal support, interior design and decoration, portfolio management. Also features property in Dubai.
Areas: Hinjewadi, Kharadi, Upper Kharadi, Bavdhan, Baner, Balewadi, Wakad, Vadgaon Sheri, Mahalunge, Baner-Sus.
Featured projects: VTP Monarque (Hinjewadi), VTP Altamira (Kharadi), Lodha Magnus (Hinjewadi), Godrej Aquaman (Hinjewadi), VTP Earth One (Mahalunge), Kohinoor Central Park (Hinjewadi), Sun Valley by Bramhacorp (Bavdhan).
Unknown (say "a team member will confirm"): office hours, prices, configurations, sizes, possession dates, project RERA numbers, fees.
To enquire or book a site visit: collect name, phone, email, project of interest, budget, configuration, nearest office (Wakad or Kharadi), and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['VTP Altamira site visit this Saturday?', 'Which office is near Kharadi?', 'Hinjewadi mein 2 BHK ka budget kya hoga?'],
    createdAt: '2026-12-15',
  },
  {
    slug: 'pune-property-investor-pune',
    business: 'Pune Property Investor',
    city: 'Pune',
    industry: 'real-estate',
    knowledge: `Pune Property Investor (PPI Infra Pvt Ltd), "Real Estate Consultant in Pune for Smart Property Investment".
Head office: 3rd floor, Gera Imperium Alpha, Grant Rd, Vitthal Nagar, Kharadi, Pune 411014. Other offices: Dighi and Katraj (addresses: a team member will confirm).
Property enquiries: +91 73981 74444. Email: info@punepropertyinvestor.com.
Services: help buying a home (project comparison, site visits, price analysis, home loan and documentation support), investment advisory, valuation and consulting, asset management, sales and lease, commercial property consultancy. Focus on RERA-approved projects.
Areas: Kharadi, Hinjewadi, Baner, Wakad, Hadapsar, Viman Nagar, Balewadi, Mundhwa, Keshav Nagar, Dhanori, Lohegaon, Wagholi, Charholi, NIBM, Ravet, Tathawade, Punawale.
Projects shown on the website include VTP Dolce Vita (Kharadi), Ganga New Town (Dhanori), Rohan Abhilasha (Wagholi), Gulmohar Esteban, VTP Altamira, Mantra Melange, Majestique Towers and Yoo One.
Unknown (say "a team member will confirm"): office hours, current prices, configurations, possession dates, project RERA numbers, fees.
To enquire or book a site visit: collect name, phone, email, buy/invest/lease, locality or project, budget, configuration, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Best project in Kharadi for rental income?', 'Site visit to VTP Dolce Vita on Sunday?', 'Wagholi mein 2 BHK kitne ka hai?'],
    createdAt: '2026-12-15',
  },
  {
    slug: 'sqft2acres-pune',
    business: 'Sqft2Acres',
    city: 'Pune',
    industry: 'real-estate',
    knowledge: `Sqft2Acres (Kaashni Proptech Pvt. Ltd.), Pune, since 2021. Co-founders: Lokesh Chandra Amlani (Director) and Bhumika Sadhwani (Managing Director).
Office: Office No. 311, Pyramid Axis, Baner Rd, behind Croma Showroom, Veerbhadra Nagar, Baner, Pune 411045.
Phone/WhatsApp: +91 99330 79933. Hotline: +91 99770 39977. Email: sqft2acres@gmail.com.
Services: residential sales, commercial leasing and sales, investment consulting, brokerage-free home buying (as stated on the website; details: a team member will confirm), home loan options, property management, legal and registration help, interiors and Vastu, rental agreements.
Areas: western Pune, mainly Wakad, Hinjewadi, Baner and Ravet, plus Balewadi, Aundh, Kharadi and other localities.
Projects shown on the website include 57 Avenue, Yoo Pune, Majestique Elements, Lodha Sylvan, Supreme Villagio, Lodha Massimo, Sanskruti Terraza, Kasturi Legacy, 24K Opula, Lodha Belmondo and Supreme Palms.
Unknown (say "a team member will confirm"): office hours, prices, configurations, possession dates, project RERA numbers, fees.
To enquire or book a site visit: collect name, phone, email, buy/rent/invest, project or locality, budget, configuration, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Is home buying really brokerage-free?', 'Site visit to Lodha Belmondo on Saturday?', 'Ravet mein 2 BHK under 70 lakh?'],
    createdAt: '2026-12-15',
  },
  {
    slug: 'samarpan-physiotherapy-ahmedabad',
    business: 'Samarpan Physiotherapy Clinic',
    city: 'Ahmedabad',
    industry: 'clinics',
    knowledge: `Samarpan Physiotherapy & Weight Loss Clinic, East Ahmedabad. Founder and lead physiotherapist: Dr. Nitesh Patel. General enquiries and appointments: +91 98986 07803, alternate 72850 84764. Email: niteshdhameliya@gmail.com. Website: samarpanphysioclinic.com.
Branches (each has its own number; send the patient to the nearest one):
- Bapunagar: B-01, Jagatnagar Society, India Colony Road, opp. Shaktidhara Society, Jagat Nagar Part-1, Bapunagar 380024. Call 8140980480 or Dr. Nitesh Patel 98986 07803. Physiotherapists: Dr. Kunjal Sodagar, Dr. Nirali Kathiriya. Timings: 9:00 am-1:00 pm and 4:00-8:30 pm; Sunday 9:00 am-12:00 pm.
- Amaraiwadi: Bansidhar Society, behind Bansidhar Medical Store, Rabari Colony Cross Road. Dr. Komal Chauhan 72850 84764, with Dr. Dipali Gohil, Dr. Khusbu Patel, Dr. Anant Patel. Timings: 8:00 am-1:00 pm and 4:00-8:30 pm; Sunday 9:00 am-12:00 pm.
- Vastral: B-04, Shivalik Bungalow, near Metro Pillar No. 156, Madhav School Road, near Ratanpura Gam. Call 77779 76968. Dr. Ruchita Patel. Timings: 9:00 am-1:00 pm and 4:00-8:00 pm; Sunday 9:00 am-12:00 pm.
- Nava Naroda: 5, Govardhan Galaxy Bungalow, near Haridarshan Char Rasta, behind Shalby Hospital, near Fortune Circle, New India Colony Road, SP Ring Road. Call 7383287808. Dr. Dhaval Padariya, Dr. Pankati Patel. Timings: 9:00 am-1:00 pm and 4:00-8:00 pm; Sunday 9:00 am-12:00 pm.
- Mobile Physiotherapy Clinic (home visits), based at the Bapunagar address; call 8140980480; mobilephysiotherapyclinic.in. Timings: 9:00 am-1:00 pm and 4:00-8:00 pm; Sunday 9:00 am-12:00 pm.
The website also lists a branch page for Uttamnagar, Nikol Road (details: a team member will confirm).
Services: physiotherapy for orthopaedic, neurological and rheumatoid conditions, electrotherapy, low back pain, joint pain, paralysis rehabilitation, physiotherapy at home, fitness and weight-loss training.
Unknown (say "a team member will confirm"): session fees, package prices, home-visit charges, insurance, which therapist is available on a given day.
To book: collect name, phone, area (to pick the nearest branch), the problem, clinic or home visit, preferred date and time. For a sudden severe injury, chest pain or stroke signs, advise going to a hospital emergency immediately.`,
    starterQuestions: ['Nikol ke paas kaunsi branch hai?', 'Can a physio come home for my father after a stroke?', 'Back pain session fees?'],
    createdAt: '2026-12-16',
  },
  {
    slug: 'dermet-clinic-ahmedabad',
    business: 'Dermet Clinic',
    city: 'Ahmedabad',
    industry: 'clinics',
    knowledge: `Dermet Clinics, 104/105, Aaron Spectra, Rajpath Rangoli Rd, behind Rajpath Club, Bodakdev, Ahmedabad 380054.
Phone/WhatsApp: 91041 59659. Email: dermetclinic@gmail.com. Website: dermetclinics.com (Book Appointment page).
Dermatologist: Dr Purva Bambhania, MBBS, DDVL, Fellowship in Aesthetic Medicine and Cosmetic Dermatology.
Treatments listed on the website: medical dermatology, pediatric dermatology, skin procedures, cosmetic dermatology; medical aesthetics (face and body treatments, fillers, anti-aging, fat loss and body shaping); laser treatments; trichology (hair loss in men and women, alopecia, hair transplant, scalp PRP, meso and stem cell therapies, scalp micro pigmentation).
Unknown (say "a team member will confirm"): clinic timings and days, consultation fee, treatment and package prices, number of sessions needed, EMI, whether video consultation is available.
Never diagnose or promise results; suggest a consultation with the dermatologist.
To book: collect name, phone, the concern (skin, hair, laser, aesthetic), preferred date and time.`,
    starterQuestions: ['Laser hair removal ka kitna kharcha hai?', 'Can I see the doctor this Saturday?', 'Do you do PRP for hair fall?'],
    createdAt: '2026-12-16',
  },
  {
    slug: 'skinsight-clinic-ahmedabad',
    business: 'SkinSight Clinic',
    city: 'Ahmedabad',
    industry: 'clinics',
    knowledge: `SkinSight Clinic (skin, hair, laser and slimming), two clinics. Email: skinsightlaserclinic@gmail.com. Website: skinsightclinic.com.
- Ahmedabad clinic: A1 - Nirmit Bungalows, New CG Rd, opposite Chanakya Plaza, Chandkheda, Ahmedabad 382424. Phone: +91 80000 80604.
- Gandhinagar clinic: Kabir Shilp complex, ground floor, shop no. 1, near Kansar restaurant, opposite Landmark Mall, Kudasan, Gandhinagar. Phone: +91 80001 17722.
Also listed on the website: +91 84900 83233.
Doctors named on the website: Dr. Dhwani Makwana (skin allergies and infections, Botox and fillers, acne, scars, pigmentation, wrinkles, hair loss) and Dr. Rimpal Patel. Team includes dermatologist, cosmetologist and trained therapists.
Treatments: permanent laser hair reduction, acne and scars, pigmentation and brightening, anti-aging, skin rejuvenation, facials, bridal skin care, skin glow; hair fall and thinning, hair regrowth; slimming (CoolSculpting-style cryolipolysis, body sculpting, diet, weight loss); lasers (Q-switch rejuvenation, resurfacing, fractional for acne scars, birthmark and tattoo removal, wart and skin tag removal).
The website does not say which treatments are offered at which clinic, so never confirm a treatment for a specific clinic; say a team member will confirm.
Unknown (say "a team member will confirm"): timings and days, which doctor sits at which clinic, which treatments each clinic offers, consultation fee, prices and packages, number of sessions.
Never diagnose or promise results; suggest a consultation.
To book: collect name, phone, which clinic (Chandkheda or Kudasan), the concern, preferred date and time.`,
    starterQuestions: ['Gandhinagar clinic mein laser hair removal hota hai?', 'Bridal package price?', 'Tattoo removal kitne sessions?'],
    createdAt: '2026-12-16',
  },
  {
    slug: 'ks-academy-bengaluru',
    business: 'KS Academy',
    city: 'Bengaluru',
    industry: 'coaching-institutes',
    knowledge: `KS Academy, CA coaching institute (16+ years). Bengaluru centre: No. 47, Arkay Square, 2nd floor, 3rd Main, 15th Cross, Margosa Road, Malleshwaram, Bengaluru 560003 (opposite Veena Stores).
Phone: +91 99249 12345, 98844 81680. Email: ksacademy23@gmail.com.
Other KS Academy branches: Chennai (West Mambalam, Kodambakkam, Tambaram), Coimbatore (R.S. Puram), Trichy (Thillai Nagar) and Hyderabad (Ameerpet). For those, share that city's branch and say a team member will confirm details.
Courses listed on the website: CA Foundation, CA Intermediate, CA Final, a CA + B.Com combo (with Sastra University), free demo CA classes. CMA, CS, ACCA, US CMA, CFA, US CPA, CIA, CFP and EA are listed under its sister brand Lakshara Academy; a team member will confirm which of these run in Bengaluru.
Unknown (say "a team member will confirm"): fees, combo offer details, batch start dates and timings, office hours, online or offline mode for each batch, faculty for each subject, hostel or accommodation.
To enquire: collect student name, phone, course and level (Foundation / Inter / Final / other), attempt month targeted, preferred mode (classroom or online), and a good time to call back.`,
    starterQuestions: ['When does the next CA Inter batch start in Malleshwaram?', 'CA Foundation fees kitni hai?', 'Can I attend a free demo class?'],
    createdAt: '2026-12-17',
  },
  {
    slug: 'iproledge-bengaluru',
    business: 'iProledge',
    city: 'Bengaluru',
    industry: 'coaching-institutes',
    knowledge: `iProledge, coaching for CA, CS, CMA India, CMA USA, ACCA and CPA, Bengaluru. Email: info@iproledge.com.
Four branches:
- Basavanagudi (head office): 2nd floor, 44, South End Road, next to Garadi Apartments, Tata Silk Farm, Basavanagudi, Bengaluru 560004.
- Malleshwaram: Komarla Plaza, No. 141, Margosa Road, 3rd Cross Road, Malleshwaram, Bengaluru 560003. Enquiry phone: +91 87925 71811.
- Jayanagar: hybrid (offline + online) classes, LMS access for recorded lectures, weekend revision sessions. Enquiry phone: +91 90198 10080. Exact street address: a team member will confirm.
- Kengeri: in partnership with Surana College, for students in West Bangalore (Mysore Road, Vijayanagar, Rajarajeshwari Nagar).
Unknown (say "a team member will confirm"): fees, batch dates and timings, which courses run at which branch, office hours, details of any pass-guarantee batch, scholarships, the Basavanagudi and Kengeri phone numbers.
Never promise exam results.
To enquire: collect student name, phone, course and level, nearest branch, preferred mode (classroom, online or hybrid), and a good time to call back.`,
    starterQuestions: ['Is CMA USA available at the Jayanagar branch?', 'Weekend batch for working professionals?', 'ACCA fees kya hai?'],
    createdAt: '2026-12-17',
  },
  {
    slug: 'innovative-study-circle-bengaluru',
    business: 'Innovative Study Circle',
    city: 'Bengaluru',
    industry: 'coaching-institutes',
    knowledge: `Innovative Study Circle (ISC), tuition for classes 7 to 10, CBSE, ICSE and State board, Bengaluru (20+ years). Phone: +91 88618 61655. Email: director@isc.guru. Admissions open for 2026-27.
Centres:
- Rajajinagar 1st Block (main centre): #259, 10th Cross, 1st N Block, Rajajinagar, Bengaluru 560010.
- Rajajinagar PU branch: #36, 3rd floor, 11th Cross, above Punjab National Bank, Rajajinagar 1st Block, Bengaluru 560010.
- Rajajinagar 4th Block: #0025, 59th C Cross, 4th M Block, above Ather showroom, near Lulu Mall.
- Basaveshwaranagar: #628, JN Plaza, 2nd floor, 8th Main, opposite Gold's Gym, Bengaluru 560079.
- Nagarbhavi: 223, 3rd floor, BDA Layout, 12th Block, Outer Ring Road, 2nd Stage, Nagarbhavi, Bengaluru 560072.
Programmes: 7th Class Academic, 8th Class Academic, 9th Class Foundation, 10th Board Excellence; small batches, weekly progress reports to parents, recorded sessions and doubt support, worksheets and tests. Free counselling can be requested.
Unknown (say "a team member will confirm"): fees, batch timings, which classes and boards run at which centre, what the PU branch offers, office hours, online classes.
Never promise marks or results.
To enquire: collect student name, parent's phone, class and board, school, nearest centre, and a good time to call back.`,
    starterQuestions: ['10th ICSE batch at Basaveshwaranagar centre hai?', 'What are the fees for 9th CBSE?', 'Can I book a free counselling session?'],
    createdAt: '2026-12-17',
  },
  {
    slug: 'dhruva-academy-bengaluru',
    business: 'Dhruva Academy',
    city: 'Bengaluru',
    industry: 'coaching-institutes',
    knowledge: `Dhruva Academy, coaching in Science and Maths for classes 8, 9 and 10 (ICSE, CBSE and State board), Bengaluru. Email: info@dhruvaacademy.com.
Centres:
- Girinagar Branch 1: Seeta Circle, 50 & 51/1, 2nd Main Road, near Manjunatha Swamy Temple, 1st Phase Girinagar, Banashankari Stage I, Bengaluru 560019. Phone: +91 87920 90837.
- Girinagar Branch 2: #4011 & 4012, Ayyappa Arcade, 80 Feet Road, 4th Phase Girinagar, Banashankari III Stage, Bengaluru 560085. Phone: +91 86186 29427.
- Jayanagar: 156, 3rd Cross Road, Jayanagar 1st Block, Bengaluru 560011. Phone: +91 86186 29427.
Faculty named on the website: Srividya Prakash (Science and English, 13 years), Sreeharsha T (Physics, 13 years), Chethan Rao (14 years; CET, NEET, JEE).
How they teach (from the website): up to 20 students per batch, PPT-based teaching, weekly class tests, short online tests and video lectures in the Dhruva Academy app, custom notes, regular feedback to parents. Offline classes have started. Free demo class and free academic counselling can be booked.
Unknown (say "a team member will confirm"): fees, batch timings, which classes run at which centre, office hours, whether PU or NEET/JEE coaching is offered.
To enquire: collect student name, parent's phone, class and board, nearest centre, and a good time for a demo class.`,
    starterQuestions: ['Class 9 ICSE fees kitni hai?', 'Can my son attend a free demo class at Jayanagar?', 'What are the batch timings for class 10 State board?'],
    createdAt: '2026-12-17',
  },
  {
    slug: 'cb-coaching-bengaluru',
    business: 'CB Coaching Bangalore',
    city: 'Bengaluru',
    industry: 'coaching-institutes',
    knowledge: `CB Coaching Bangalore, #135/13, 1st floor, 16th Cross, 19th Main Road, 1st Block, Rajajinagar, Bengaluru 560010.
Phone: +91 96635 13056. Email: cbcoachingbangalore@gmail.com. Working hours listed: 6:00 AM to 10:00 PM.
Director and lead faculty: Mr. Pramodakumar C Katageri (post-graduate in Mathematics).
Teaches science and maths for Karnataka State Board and CBSE (NCERT books), classes 8, 9, 10, PUC and engineering.
Courses listed: NEET regular, crash, long-term and weekend batches; 2nd PUC Science regular and supplementary coaching; PUC crash courses (2 batches); PUC + CET regular and crash courses; engineering maths regular and crash courses; mathematics for PUC and engineering; B.C.A / B.Sc maths.
Unknown (say "a team member will confirm"): fees, batch start dates and class timings, home tuition availability, online classes, other faculty.
To enquire: collect student name, phone, class or course (e.g. 2nd PUC supplementary, NEET weekend, engineering maths), board, and a good time to call back.`,
    starterQuestions: ['2nd PUC supplementary batch kab start hoga?', 'NEET weekend batch fees?', 'Engineering maths crash course for 3rd sem?'],
    createdAt: '2026-12-17',
  },
  {
    slug: 'a-n-gawade-co-pune',
    business: 'A N Gawade & Co LLP',
    city: 'Pune',
    industry: 'ca-firms',
    knowledge: `A N Gawade & Co LLP, Chartered Accountants, Pune. Established 2002. Two Pune offices:
- Head office (Deccan): 7, Saraswati Heights, behind Goodluck Cafe, Deccan Gymkhana, Pune 411004.
- Baner branch: Tulasi Green, Office 1, behind D-Mart, Baner Road, Laxman Nagar, Baner, Pune 411045. Phone +91 95456 43474.
Phones: +91 87931 17771, +91 77220 63311. Email: ang@angca.com.
Office hours: Monday to Saturday, 9:00 AM to 6:00 PM. Sunday: closed unless a team member confirms otherwise.
Services: income tax and international tax, transfer pricing, GST, bookkeeping and accounting (Tally, QuickBooks), audit and assurance, India entry services and overseas business setup, virtual CFO, accounting and payroll outsourcing, Ind-AS/IFRS advisory, IPO advisory, forensic accounting, company formation, ESOPs, company law, NRI taxation, startup services, insolvency advisory, valuation.
Unknown (say "a team member will confirm"): fees for any service, partner names, which office handles which service.
To enquire: collect name, phone, email, individual/business, the service needed, any deadline, and the preferred office (Deccan or Baner). Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['How much do you charge for GST return filing?', 'I am an NRI with rental income in Pune. Can you help?', 'Can I meet someone at the Baner office on Saturday?'],
    createdAt: '2026-12-18',
  },
  {
    slug: 'ca-laxmikant-associates-pune',
    business: 'CA Laxmikant and Associates',
    city: 'Pune',
    industry: 'ca-firms',
    knowledge: `CA Laxmikant and Associates (LAQSH), Chartered Accountants, established 2012, registered with ICAI. Three offices:
- Pune: 1, Mangalam Chambers, Paud Road, Kothrud, Pune 411038. Phone +91 96896 92000 (also on WhatsApp).
- Mumbai: G5, Office No. 4, Hamam House, Ambalal Doshi Marg, Fort, Mumbai 400001. Phone +91 72630 02000.
- Nashik: 608, The Identity, Chandak Circle, Tidke Colony, Nashik. Phone +91 96891 92000.
Email: team@laxmikant.com (also info@laxmikant.com, office@laxmikant.com).
Office hours: Monday to Saturday, 9 AM to 8 PM, all three offices.
Team: CA Laxmikant Alai, CA Samadhan Deore, CA Archana Pathak, CA Kunal Bhutada.
Services: business valuation; business setup and structuring; forensic audit; accounting and financial management; audit and assurance; mergers, acquisitions and due diligence; income tax advisory and compliance; GST advisory, compliance and refunds; payroll compliance; ESOP design and valuation; IPO readiness and SEBI compliance; insolvency/IBC advisory; FEMA and DTAA help for NRIs; outsourced bookkeeping for US CPA firms.
Industries: IT, financial sector, manufacturing, real estate, education, healthcare, hospitality, professional services, NGOs/trusts/Section 8 companies.
Unknown (say "a team member will confirm"): fees for any service, which CA handles which work, Sunday availability.
To enquire: collect name, phone, email, individual/business, the service needed, any deadline, and the preferred office (Pune, Mumbai or Nashik). Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['What does a business valuation cost?', 'Mujhe GST refund chahiye, inverted duty. Aap help karoge?', 'Is the Nashik office open on Saturday?'],
    createdAt: '2026-12-18',
  },
  {
    slug: 'pratik-s-kothari-associates-pune',
    business: 'Pratik S Kothari & Associates',
    city: 'Pune',
    industry: 'ca-firms',
    knowledge: `Pratik S Kothari & Associates, Chartered Accountants, Office No 2010, Marvel Fuego, Magarpatta Road (opposite WeWork), Hadapsar, Pune 411028.
Phone: +91 93739 96020. Mobile and WhatsApp: +91 94206 96186. Email: admin@pskothari.com.
Team: CA Pratik Kothari (M.Com, ACA), Adv Sharad Kothari (M.Com, LLB, DTL; advocate, 28 years of practice), CA Sagar Pokarna (M.Com, FCA), CA Niyati Pokarna (M.Com, FCA).
Services: audit and assurance, income tax, GST, taxation and FEMA, corporate law, financial and management services, project financing, business startup help (company formation, Udyam registration, shop act registration, import export licence), profession tax.
Fees can be paid online through the firm's payment link once agreed.
Unknown (say "a team member will confirm"): office hours, fees for any service, Sunday availability.
To enquire: collect name, phone, email, individual/business, the service needed and any deadline. Never give tax or legal advice on a specific case; say a CA will review it.`,
    starterQuestions: ['How much for a private limited company registration?', 'I got an income tax notice. Kya karna chahiye?', 'What are your office timings?'],
    createdAt: '2026-12-18',
  },
  {
    slug: 'khare-deshmukh-co-pune',
    business: 'Khare Deshmukh & Co.',
    city: 'Pune',
    industry: 'ca-firms',
    knowledge: `Khare Deshmukh & Company, Chartered Accountants, founded 1996, ICAI FRN 116141W, peer reviewed by the ICAI Peer Review Board.
Office: No 518, West Avenue, opposite Pandit Bhimsen Joshi Auditorium, opposite PMRDA, Aundh, Pune 411067.
Phone: +91 97650 07341. Email: office@kharedeshmukh.com.
Office hours: 10:00 AM to 6:00 PM on weekdays; whether Saturday is open, a team member will confirm.
Partners include CA Shailesh Khare (B.Com, FCA, CWA, DISA), CA Vivek Deshmukh (B.Com, FCA, DISA) and CA R.S. Paranjape (B.Com, FCA).
Services: entity formation, accounting, tax advisory, consultation and compliance, audit, management consultancy, certification, services for overseas companies and for non-resident Indians.
Unknown (say "a team member will confirm"): fees for any service, Saturday hours, which partner handles which work.
To enquire: collect name, phone, email, individual/business/NRI, the service needed and any deadline. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['I am an NRI selling a flat in Pune. Can you help with the tax?', 'Do you do statutory audits for small companies?', 'Are you open on Saturday?'],
    createdAt: '2026-12-18',
  },
  {
    slug: 'khose-and-khose-pune',
    business: 'Khose and Khose LLP',
    city: 'Pune',
    industry: 'ca-firms',
    knowledge: `Khose and Khose LLP, Chartered Accountants, since 2002. Office B-4-11, City Vista, Fountain Road, Kharadi, Pune 411014.
Phones: +91 98222 80320, +91 81490 80320, +91 98609 11666, +91 20 4126 0722. Email: info@khoseandkhose.com.
Partners: CA Sanjay Khose, founder partner (M.Com, FCA, CMA, DISA); CA Bhagyashri Khose, founder partner (B.Com, FCA, CS, DISA); CA Kaustubh Kakade, partner (M.Com, ACA, NET, SET).
Services: business registration and company incorporation, finance division management, audit and assurance, business tax management, business laws advisory.
Unknown (say "a team member will confirm"): office hours, fees for any service, Sunday availability.
To enquire: collect name, phone, email, individual/business, the service needed and any deadline. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['How much does LLP registration cost?', 'Can you handle our monthly accounting and GST?', 'Kya aap Sunday ko milte ho?'],
    createdAt: '2026-12-18',
  },
  {
    slug: 'nivom-realty-mumbai',
    business: 'Nivom Realty',
    city: 'Mumbai',
    industry: 'real-estate',
    knowledge: `Nivom Realty, independent real estate consultancy, registered 2019, Mumbai. MahaRERA agent registration: A51900024839.
Office: Shop No. 27, Ground Floor, J-2 Building, Wadala Truck Terminal, Sion, Mumbai 400037.
Phone: +91 98049 80980 and +91 93214 43071. Email: info@nivomrealty.com.
Office hours: Monday to Sunday, 9:00 am to 9:00 pm.
Leadership: Aditya Bharadwaj (Managing Director), Rajesh Khoshu (Business Head).
Segments: residential, commercial and land. Services: buying and selling, rentals, home loans, property consulting, interior consulting, Vastu consulting, housing insurance.
Areas: South Mumbai, Colaba, Nariman Point, Worli, Lower Parel, Prabhadevi, Dadar, Matunga, Wadala, Sion, Chembur, Kurla, BKC, Bandra, Khar, Santacruz, Andheri, Powai, Goregaon, Malad, Mulund, Navi Mumbai and Thane.
Unknown (say "a team member will confirm"): specific projects and listings, current prices, configurations, possession dates, project RERA numbers, brokerage and fees.
To enquire or book a site visit: collect name, phone, email, buy/sell/rent/invest, locality, budget, configuration, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Wadala mein 2 BHK on rent milega?', 'Can I visit your Sion office on Sunday?', 'What is your brokerage for selling my flat?'],
    createdAt: '2026-12-19',
  },
  {
    slug: 'john-real-estate-thane',
    business: 'John Real Estate',
    city: 'Thane',
    industry: 'real-estate',
    knowledge: `John Real Estate, real estate consulting in Thane and the MMR since 2014. Founder: Arosh John. MahaRERA agent registration: A51700001835.
Offices (two, both in Thane):
- Ghodbunder Road: Office No. 19, Boulevard Premium Shopping, Lodha Splendora, Bhayandarpada, Ghodbunder Road, Thane West 400615. Open daily, 10:00 am to 7:00 pm.
- Upper Thane: Office No. 106, 1st Floor, RK Royal City, Mankoli, off Thane–Nashik Highway, near Lodha Upper Thane, Thane 421302. Hours: a team member will confirm.
Phone: +91 98201 48755 (primary), +91 98198 81455. Email: info@johnrealestate.in.
Services: residential resale advisory, new and under-construction property advisory, NRI property advisory, home loan assistance, documentation and transaction assistance, after-sales support.
Thane areas: Pokhran Road 1 and 2, Hiranandani Estate, Hiranandani Meadows, Ghodbunder Road, Kasarvadavali, Kolshet Road, Balkum, Dhokali, Majiwada, Kapurbawdi, Wagle Estate, Upper Thane, Thane–Nashik Expressway, Thane–Dombivli Link Road. Also Mumbai, Navi Mumbai, Bhiwandi, Kalyan, Dombivli, Palava, and second-home areas such as Lonavala, Karjat and Alibaug.
Unknown (say "a team member will confirm"): specific listings, current prices, configurations, possession dates, project RERA numbers, fees.
To enquire or book a visit: collect name, phone, email, buy/sell/rent/invest, resale or new, locality, budget, configuration, NRI or not, and preferred day and time. Send Upper Thane enquiries to the Upper Thane office and Ghodbunder Road enquiries to the Ghodbunder office. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Resale 2 BHK in Hiranandani Estate under 1.5 crore?', 'I am an NRI in Dubai, can you help me buy in Thane?', 'Upper Thane office kab khula rehta hai?'],
    createdAt: '2026-12-19',
  },
  {
    slug: 'mamta-estate-mumbai',
    business: 'Mamta Estate & Property Consultants',
    city: 'Mumbai',
    industry: 'real-estate',
    knowledge: `Mamta Estate & Property Consultants, Malad West, Mumbai. Established by Amarjit Singh Ghai.
Office: Shop No. 8, Haridwar Apartments, Evershine Nagar, Malad West, Mumbai.
Phone/WhatsApp: +91 98201 37549. Email: mamtaestates@gmail.com.
Office hours: Monday to Saturday, 8:00 am to 5:30 pm. Sunday closed.
Services: residential sale and lease, commercial sale and lease, property investment advisory, premium projects.
Areas: Malad West (Evershine Nagar, Kanchpada, Orlem), Goregaon West and East, Borivali East, Andheri West.
Projects mentioned on the website: Raheja Classique (Andheri West), VKG Centurion (Goregaon East), Lodha Raj Infinia (Evershine Nagar), Ruparel Stardom (Malad West), Narang Vivenda (Evershine Nagar), Sunteck City (Goregaon West / Oshiwara).
Unknown (say "a team member will confirm"): availability, current prices and rents, configurations, possession dates, project RERA numbers, the firm's MahaRERA number, brokerage and fees.
To enquire or book a visit: collect name, phone, email, buy/sell/rent/lease/invest, residential or commercial, locality or project, budget, configuration, and preferred day and time. Sunday visits: the office is closed, so offer a weekday or Saturday or say the team will confirm. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['1 BHK on rent in Evershine Nagar?', 'Can I see Ruparel Stardom on Sunday?', 'Goregaon East mein office space lease pe chahiye'],
    createdAt: '2026-12-19',
  },
  {
    slug: 'radhika-realty-mumbai',
    business: 'Radhika Realty',
    city: 'Mumbai',
    industry: 'real-estate',
    knowledge: `Radhika Realty, real estate agency in Mumbai, primary base Mira Road. Proprietor: Vivek Chaudhary. MahaRERA agent registration: A51700028284.
Office address: a team member will confirm (Mira Road).
Phone/WhatsApp: +91 99676 58331, also +91 84510 58331. Email: info@radhikarealty.com.
Services: buying, selling, renting and leasing, property investment and pre-launch projects, NRI services, legal and documentation help, property valuation, home loans through lender partners, interior design (Radhika Interiors).
Areas: Mira Road, Bhayandar, Dahisar, Borivali, Kandivali, Malad, Goregaon, Jogeshwari, Andheri, Juhu, Santacruz, Khar, Bandra, Dadar, Worli, Lower Parel, Matunga, Naigaon, Vasai, Nalasopara, Virar, plus Thane and Navi Mumbai.
Unknown (say "a team member will confirm"): office hours, specific listings and projects, current prices and rents, configurations, possession dates, project RERA numbers, brokerage and fees.
To enquire or book a visit: collect name, phone, email, buy/sell/rent/invest, locality, budget, configuration, NRI or not, and preferred day and time. Never confirm a price or a fee; say the team will confirm.`,
    starterQuestions: ['Mira Road mein 2 BHK kitne ka milega?', 'I want to sell my flat in Vasai, can you value it?', 'Any pre-launch projects in Borivali?'],
    createdAt: '2026-12-19',
  },
  {
    slug: 'spectrum-physio-bengaluru',
    business: 'Spectrum Physio Centre',
    city: 'Bengaluru',
    industry: 'clinics',
    knowledge: `Spectrum Physiotherapy Centre (Spectrum Physio), Bengaluru. Founded by Dr. Dhanajeyan Jayavel. Website: spectrumphysio.info (Book an Appointment page).
Phone and WhatsApp for all centres: +91 80887 73399. Email: ptcare@spectrumphysio.info.
Head office: 11, Cornwell Road, Langford Gardens, Bengaluru 560025.
Centres (send the patient to the nearest one):
- Langford Gardens: 11, Cornwell Rd, Langford Gardens 560025
- Indiranagar: near the flyover, 3578, 4th Cross, 13th G Main Road, HAL 2nd Stage 560008
- Jeevan Bima Nagar: 1660, 5th Cross Rd, 10th Main, HAL 3rd Stage 560075
- Murugeshpalya: SNS Arcade, Murugeshpalya, Konena Agrahara 560017
- Kaggadasapura: 5, 10th Cross, Kaggadasapura Main Road, C.V. Raman Nagar
- Whitefield / Mahadevapura: 29/2 Doddanakundi Industrial Area, ITPL Main Road
- Electronic City Phase I: Thimmareddy Layout, Hulimangala Main Rd 560100
- Magadi Road: ETA Star Garden Apartment, 9, Magadi Main Rd, KP Agrahara 560023
- KR Puram: 17, 6th Main Rd, opp. Ammas Pastries, 3rd Block, Ayyappa Nagar 560036
Outpatient physiotherapy runs from 8 am to 8 pm across the Bengaluru locations; exact hours of a given centre: a team member will confirm.
Services: outpatient physiotherapy, home-care physiotherapy, ergonomic physio, corporate wellness, cyclist and runner physiotherapy, on-field sports physiotherapy support, online/teleconsultation.
Conditions and treatments listed: neck, mid-back and lower back pain; shoulder, hip, knee, ankle/foot, wrist/hand pain; rehab after knee, shoulder and spine surgery; sports stretching; EMS, TENS, ultrasound, Russian current, diadynamic current, moist heat, myofascial release, Maitland mobilisation.
Fees: the clinic says fees vary by service (outpatient, home care, corporate, sports, online). Session packages exist (7 sessions valid 1 month, 15 sessions valid 2 months, 30 sessions valid 3 months) at reduced rates. Payment by online payment, UPI, NEFT or cash.
Unknown (say "a team member will confirm"): any fee or package amount, home-visit charges, which therapist is at which centre, Sunday availability, insurance.
Never diagnose; suggest an assessment with a physiotherapist. For sudden severe injury, chest pain or stroke signs, advise going to a hospital emergency immediately.
To book: collect name, phone, area (to pick the nearest centre), the problem, centre or home visit, preferred date and time.`,
    starterQuestions: ['Which centre is nearest to Marathahalli?', 'Ghar pe physio aa sakta hai knee surgery ke baad?', 'What does a 15-session package cost?'],
    createdAt: '2026-12-21',
  },
  {
    slug: 'takalkar-classes-pune',
    business: 'Takalkar Classes',
    city: 'Pune',
    industry: 'coaching-institutes',
    knowledge: `Takalkar Classes (Takalkar Eduhub Pvt. Ltd.), Pune. Founder: Prof. Kedar Takalkar. Directors: Prof. Vrinda Takalkar and Prof. Ritesh Bhattad.
Main phone: 98810 98308. Email: learn@takalkarclasses.com. Website: takalkarclasses.com (Enquire Now form, Apply for Admission).
Courses: SSC 8th/9th/10th, CBSE 8th/9th/10th, ICSE 8th/9th/10th, HSC and CBSE 11th/12th, JEE / CET / NEET.
Centres in Pune and PCMC (send the parent or student to the nearest one):
- Bibwewadi (head office): 634/1, above People's Bank, Bharat Jyoti Bus Stop, Bibwewadi 411037. 98810 98308 / 73111 00200
- Sinhagad Road: Mohite Paradise, Narveer Tanaji Malusure Path, Hingane Khurd, Anand Nagar 411051. 99229 32603 / 99229 32604
- Gokul Nagar: 3rd floor, above Cosmos Bank, Shri Ganesh Vishwa, Katraj-Kondhwa Rd, Kondhwa Budruk 411048. 97671 02340 / 99212 96651
- Hadapsar: Shivam Complex, above Sadhana Sahakari Bank, Gadital, Solapur Road 411028. 84840 40384 / 98608 71509
- Aundh: Murkute Plaza, near DAV Public School, Medi Point Road 411007. 85305 59900 / 95295 60199
- Tilak Road: Swojas House, office 104-105, near Hatti Ganpati Mandir, off Tilak Road 411030. 86259 99688 / 93719 99688
- Keshav Nagar: Lonkar Complex, Mundhawa-Manjari Road, Keshav Nagar, Mundhawa 411036. 78878 87442 / 84119 41444
- Baner-Balewadi: Achalare Hill View Apartments, 1st floor, near Cotton King, Baner main road 411045. 77966 96679
- Sahakar Nagar: Pune Vidyarthi Griha Building, above Bank of Maharashtra, Sarang Society Road 411009. 78878 70077 / 78878 70099
- Balaji Nagar: opp. Axis Bank, Balaji Nagar, Dhankawadi 411043. 84858 53393 / 84858 53394
- Datta Nagar: above HDFC Bank, Bhadale Empire, Dattanagar, Ambegaon Road 411046. 84858 53361 / 84858 53362
- Wakad: 74/1, off Datta Mandir Road, near Postal Colony, Shankar Kalat Nagar, Wakad 411057. 86682 02027 / 80075 50808
Unknown (say "a team member will confirm"): fees, batch timings and start dates, which courses run at which centre, demo or trial lectures, scholarships, office hours.
Never promise marks, ranks or results.
To enquire: collect the student's name, parent's phone, class and board (SSC/CBSE/ICSE) or exam, area (to pick the nearest centre), and a good time to call.`,
    starterQuestions: ['10th CBSE ke liye Baner mein batch hai?', 'What are the fees for SSC 9th?', 'Which centre is nearest to Kothrud?'],
    createdAt: '2026-12-22',
  },
  {
    slug: 'bakliwal-tutorials-pune',
    business: 'Bakliwal Tutorials',
    city: 'Pune',
    industry: 'coaching-institutes',
    knowledge: `Bakliwal Tutorials (IIT-JEE coaching and school foundation), Pune. Chairman & Managing Director: Vaibhav Bakliwal. Website: bakliwaltutorialsiit.com.
New admissions and enquiries: 7304-400-400. Email: info@bakliwaltutorialsiit.com. Pune numbers: 88888 66189 / 88888 66187. Existing students (academics): 88888 28145. Accounts: 96234 40978.
Pune centres are open 8:00 am to 8:00 pm, all 7 days (some centres take a lunch break).
Pune centres (send the parent or student to the nearest one):
- Camp (Lloyds Chambers): Block 2, offices 604-607, opp. Ambedkar Sanskrutik Bhavan, Maldhakka Chowk 411011. 88888 66189
- FC Road: 6th floor, Gurukrupa Complex, Modern College Road, off FC Rd, Shivajinagar 411005. 88888 66187
- Aundh: 3rd floor, Shambhu Vihar Commercial Complex, near MediPoint Hospital and DAV School 411007. 78419 53300 (classroom extension at Ramban Society, opp. BSNL exchange)
- Pimple Saudagar: 5th floor, Rainbow Plaza, Shivar Chowk 411061. 92266 18734
- Katraj: 4th floor, Hamy Capital, near Bharti Hospital, Dhankawadi 411043. 88888 72248
- Hadapsar/Wanowrie: 601-602, Amar Prestige, Krome Mall, Pune-Solapur Road 411013. 78880 55563
- Kothrud: Walchand House, 1st floor, above PNG Jewellers, Happy Colony 411029. 87999 13603
- Viman Nagar (new campus): Nyati Empress, A-wing, office 502-503, off Viman Nagar Road 411014. 87999 13607
- PCMC (new campus, classroom): FF1, Aishwaryam One Mall, Old Mumbai-Pune Highway, Kalbhor Nagar, Chinchwad 411019. 88888 95145
Other cities: Solapur and Navi Mumbai (Seawoods), and an online option.
Courses: Compact (1-year JEE for 12th passed), Comprehensive 2028 JEE/CET (for students now in 11th), Comprehensive 2029 JEE/CET (for students now in 10th), Summer Foundation bridge course (after 10th), Pre Foundation Basic (5th-7th), Foundation Basic (7th/8th), Foundation Accelerated (9th). Admission is through an entrance test.
Entrance dates on the website: Comprehensive 2029 on 27 Dec 2026; Pre Foundation Basic, Foundation Basic and Foundation Accelerated on 09 Jan 2027.
Unknown (say "a team member will confirm"): fees and instalments, scholarship rules, batch timings, which course runs at which centre, test syllabus.
Never promise ranks or results.
To enquire: collect the student's name, parent's phone, current class and school board, course interest, area (to pick the nearest centre), and a good time to call.`,
    starterQuestions: ['Foundation 8th ka entrance test kab hai?', 'What is the fee for the JEE Comprehensive course?', 'Is there a centre near Wakad?'],
    createdAt: '2026-12-22',
  },
  {
    slug: 'asquare-classes-pune',
    business: 'ASQUARE Academy',
    city: 'Pune',
    industry: 'coaching-institutes',
    knowledge: `ASQUARE Academy (ASQUARE Classes Pvt Ltd, ASQUARE Medical & IIT-JEE Academy), Pune. Website: asquareclasses.com (contact form at /contact-information).
Main phone: +91 94042 82283. Email: info@asquareclasses.com (also asquareclasses@gmail.com).
Courses: NEET, JEE Main & Advanced, MHT-CET for 11th, 12th and repeaters; Foundation for classes 8-10; school support for CBSE, ICSE and State Board. School Integrated Programmes (SIP) run at partner schools.
Branches (send the parent or student to the nearest one):
- Pimpri / Nehru Nagar (corporate office): Sai Vrindavan, 5th floor, Pimpri 411018. +91 97661 18877
- Vishrantwadi: Office 156, Shoppers Orbit Mall 411015. +91 97661 18866
- Camp: Kumar Pavillion, office 11, East Street 411001. +91 94042 82283
- Hadapsar (Sasane Nagar): 1st floor, opposite Janseva Bank 411028. +91 91560 04396
- Wanwadi (Jagtap Chowk) 411040. +91 91560 04397
- Pimple Saudagar: Prime Square, Kunal Icon Rd 411027. +91 94042 82283
- SIP at SNBP International School, Rahatani 411017
- SIP at Pratibha International School, Chinchwad 411019
New batches are announced on the website (for example batches starting 21 December 2026 and 05 April 2027).
Unknown (say "a team member will confirm"): the fee for any batch (the website lists some batch fees, but the team confirms the current fee and any discount), batch timings, which course runs at which branch, scholarship tests, office hours.
Never promise ranks, selections or results.
To enquire: collect the student's name, parent's phone, current class and board, exam (NEET/JEE/CET/Foundation), area (to pick the nearest branch), and a good time to call.`,
    starterQuestions: ['NEET repeater batch kab start hoga?', 'Do you have a branch near Kharadi?', 'What is the fee for 11th JEE?'],
    createdAt: '2026-12-22',
  },
  {
    slug: 'kc-shah-associates-mumbai',
    business: 'KC Shah & Associates',
    city: 'Mumbai',
    industry: 'ca-firms',
    knowledge: `KC Shah & Associates, Chartered Accountants, Mumbai. Founder and Managing Partner: CA Karan Chetan Shah (ICAI Membership No. 190724; IBBI Registered Valuer, Reg. No. IBBI/RV/06/2024/15561, Securities or Financial Assets).
Offices (two, both by appointment; send each visitor to the more convenient one):
- Andheri East (main office): 91 Springboard, 1st Floor, Plot No. D-20, 5th Road, Marol MIDC Industrial Estate, Andheri East, Mumbai 400069. Convenient for Marol, SEEPZ, Chakala, Sakinaka and the western suburbs.
- Fort: 3rd Floor, Jeevan Sahakar, Homji Street, Horniman Circle, Fort, Mumbai 400001. Convenient for Fort, Ballard Estate, Nariman Point and Churchgate.
Clients in Thane, Navi Mumbai, Borivali, Malad, Goregaon, Bandra and Lower Parel, and across India, are served remotely (Zoho Books, document exchange, scheduled review calls).
Phone and WhatsApp: +91 76666 38995. Email: karan@kcshah.com. A free 15-minute consultation call can be booked on the website's contact page.
Services: outsourced accounting on Zoho Books or Tally (bookkeeping, GST and TDS returns, payroll, MIS), Zoho Books implementation and Tally migration, business valuation by an IBBI Registered Valuer (Rule 57, FEMA pricing, ESOP, Companies Act), company incorporation (Pvt Ltd, LLP, OPC, and companies with foreign or NRI directors), GST and income tax filing, virtual CFO, audit and assurance (statutory, internal, tax audits), corporate finance (CMA reports, project finance, loans), FEMA and RBI compliance, export incentives (MOOWR, Advance Authorisation, EPCG, RoDTEP, drawback, GST export refunds).
Unknown (say "a team member will confirm"): fees for any service, in-person office hours and Sunday availability, appointment slots.
To enquire: collect name, phone, email, company or individual, the service needed, any deadline, and which office suits them. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['How much for monthly accounting and GST on Zoho?', 'I need an ESOP valuation. Can you do it?', 'Fort office mein Saturday ko mil sakte hain?'],
    createdAt: '2026-12-23',
  },
  {
    slug: 'a-p-nagpal-company-mumbai',
    business: 'A P Nagpal & Company',
    city: 'Mumbai',
    industry: 'ca-firms',
    knowledge: `A P Nagpal & Company, Chartered Accountants, Mumbai, established in 1989. Serves clients from small and medium enterprises to multinational companies.
Offices (two; send each visitor to the more convenient one):
- Vile Parle East (main office): 204, Sagar Complex, near Ram Mandir, M.G. Road, Vile Parle (East), Mumbai 400057. About 3 minutes' walk from Vile Parle station.
- Andheri West: B-21, Maharaja Surajmal C.H.S., Juhu Versova Link Road, Four Bungalows, Andheri (West), Mumbai 400053.
Phone: 022 2612 4521. Mobile: +91 98212 89924. Email: info@nagpalandco.com.
Services: audit and assurance; direct tax (corporate tax planning, tax audit under section 44AB, income tax returns); indirect tax; regulation services; retainership services for all taxation and compliance matters (from proprietorships to limited companies and clubs); management consultancy; legal documentation; NRI services; setting up a business in India.
Unknown (say "a team member will confirm"): fees for any service, office hours and days, Saturday or Sunday availability, which office handles which work.
To enquire: collect name, phone, email, individual/business/NRI, the service needed, any deadline, and which office suits them. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['Do I need a tax audit this year?', 'NRI hoon, property sale pe tax kaun file karega?', 'What do you charge for a monthly retainership?'],
    createdAt: '2026-12-23',
  },
  {
    slug: 'jd-shah-associates-mumbai',
    business: 'J. D. Shah Associates',
    city: 'Mumbai',
    industry: 'ca-firms',
    knowledge: `J. D. Shah Associates, Chartered Accountants, Borivali, Mumbai, established in 1988.
Office: 401, Purva Plaza, opposite Adani Electricity, Shimpoli Road, Borivali (West), Mumbai 400092.
Phones: +91 22 2898 3664, +91 22 2898 3556, +91 91365 63664. Email: info@cajdshah.com.
Services: audit and assurance (statutory, internal and tax audits); RERA registration and compliance; direct tax advisory and compliance (income tax filing, tax planning); GST and indirect tax consultancy; IND AS implementation and financial reporting; IPO readiness and listing consultancy; accounting and finance outsourcing; business setup in India for Japanese, Vietnamese and Taiwanese companies.
Unknown (say "a team member will confirm"): fees for any service, office hours and days, Sunday availability, appointment slots.
To enquire: collect name, phone, email, individual/business/builder, the service needed (for RERA: project or agent registration, quarterly updates), any deadline, and a good time to call. Never give tax advice on a specific case; say a CA will review it.`,
    starterQuestions: ['How much does RERA project registration cost?', 'GST return file karni hai, kab aa sakte hain?', 'Can you do our tax audit before the due date?'],
    createdAt: '2026-12-23',
  },
  {
    slug: 'hari-kisna-realty-ahmedabad',
    business: 'Hari Kisna Realty',
    city: 'Ahmedabad',
    industry: 'real-estate',
    knowledge: `Hari Kisna Realty, real estate consultant and broker in Ahmedabad.
Offices (two):
- Head office, Bhadaj: First Floor, FF-20, Supercity Glory, Hare Krishna Mandir Rd, Bhadaj, Ahmedabad, Gujarat 382722.
- Gota branch: First Floor, A-106, Shukan Platinum, New SG Rd, opp. Satyam Hospital Road, Vandematram Arcade, Gota, Ahmedabad, Gujarat 382481.
Phone and WhatsApp (both offices): +91 76000 06601. Email: info@harikisna.com.
Open Monday to Sunday, 9:00 am to 8:00 pm.
Services: buying (flats, villas, plots, commercial), selling and resale brokerage with a free property valuation for owners, rent and lease management, new launch projects, luxury and premium properties, commercial and investment advisory, NRI support (virtual tours, POA guidance, NRI home loans), home loan assistance, RERA and legal verification of a property.
Areas: Bhadaj, Gota, South Bopal, Shela, Science City, Shilaj, Jagatpur, Chandkheda, Thaltej, Satellite, Bodakdev, Vastrapur, SG Highway, Sarkhej and other parts of west Ahmedabad.
Projects shown on the website include Adani Shantigram, Godrej Garden City, Swastik Rewa, Applewoods Township, Aashray Aurum and Vivaan Orbit; availability is for the team to confirm.
Unknown (say "a team member will confirm"): current availability, prices, configurations, possession dates, project RERA numbers, brokerage and fees.
To enquire or book a site visit: collect name, phone, email, buy/sell/rent/invest, locality, budget, configuration, NRI or not, and preferred visit day and time. Send Gota, Chandkheda and Jagatpur enquiries to the Gota branch and Bhadaj, Science City and Shilaj enquiries to the Bhadaj head office. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Science City mein 3 BHK, budget 1 crore, milega?', 'Can I visit your Gota office on Sunday?', 'I want to sell my flat in Shela, what is it worth?'],
    createdAt: '2026-12-24',
  },
  {
    slug: 'universal-estate-ahmedabad',
    business: 'Universal Estate',
    city: 'Ahmedabad',
    industry: 'real-estate',
    knowledge: `Universal Estate, real estate firm focused on west Ahmedabad. Founder and Managing Director: Mr. Parashar Thakkar.
Office: B-1006, Mondeal Square, near Prahladnagar Cross Road, S.G. Highway, Ahmedabad 380015.
Phone and WhatsApp: +91 98984 66559, +91 93750 66559. Email: info@universalestate.co.in.
Office hours: Monday to Saturday, 10 am to 7 pm. Sunday is not listed: never say whether Sunday visits or appointments are possible; say only that a team member will confirm.
Services: buying and selling homes, plots and land; renting; new projects; commercial, industrial, warehouse and logistics property; valuations; land deals and acquisition; property maintenance and management.
Areas: Bopal, South Bopal, Prahlad Nagar, Vastrapur, Shilaj, Bodakdev, Shela, Vaishnodevi, Makarba, Jodhpur, Science Park and nearby west Ahmedabad areas; some listings in Sanand, Kalol and Kadi.
Unknown (say "a team member will confirm"): specific listings, current prices, configurations, possession dates, project RERA numbers, brokerage and fees, NRI and home loan help.
To enquire or book a site visit: collect name, phone, email, buy/sell/rent/invest, residential/commercial/industrial/land, locality, budget or size, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['Warehouse on rent near Sanand, 20,000 sq ft?', 'Shela mein plot lena hai, kya rate chal raha hai?', 'Are you open on Sunday for a site visit?'],
    createdAt: '2026-12-24',
  },
  {
    slug: 'ganesha-real-estate-ahmedabad',
    business: 'Ganesha Real Estate South Bopal',
    city: 'Ahmedabad',
    industry: 'real-estate',
    knowledge: `Ganesha Real Estate South Bopal, real estate consultant in Ahmedabad. CEO: Mehul Hingu.
Office: 106-107, Aarohi Elysium, behind Safal Parisar Rd, opp. HP Petrol Pump, South Bopal, Bopal, Ahmedabad, Gujarat 380058.
Phone and WhatsApp: +91 97375 55111. Email: info@ganesharealestate.com.
Open Monday to Sunday, 9:00 am to 8:00 pm.
Services: buying (flats, villas, plots, commercial), selling and resale, renting, new launch projects, commercial property (office, retail, showroom, warehouse), NRI property support with POA guidance, home loan assistance, property valuation, investment advisory, RERA and legal verification of a property.
Areas: South Bopal, Bopal, Shela, Bhadaj, Gota, Science City, Vaishnodevi, Shilaj, Thaltej, Satellite, Bodakdev, Ambli, Jagatpur, Tragad, Zundal, SG Highway, Prahlad Nagar, Sindhu Bhavan Road, Vastrapur; also Gandhinagar.
Unknown (say "a team member will confirm"): current listings and availability, prices, configurations, possession dates, project RERA numbers, brokerage and fees.
To enquire or book a site visit: collect name, phone, email, buy/sell/rent/invest, locality, budget, configuration, NRI or not, and preferred visit day and time. Never confirm a price; say the team will confirm.`,
    starterQuestions: ['South Bopal mein 2 BHK rent pe chahiye', 'I am an NRI in Canada, can you help me buy in Shela?', 'What is the brokerage for selling my flat?'],
    createdAt: '2026-12-24',
  },
  {
    slug: 'team-physiotherapy-pune',
    business: 'TEAM Physiotherapy Services',
    city: 'Pune',
    industry: 'clinics',
    knowledge: `TEAM (Towards Endurance And Mobility) Physiotherapy Services Pvt. Ltd., Pune, in service since 2007.
Phones (all centres): 9049494258, 7666720462, 7666720463. Email: teamphysiotherapy@gmail.com.
Centres and timings as published:
- Sadashiv Peth: Nivara Old Age Home, 96 Sadashiv Peth, opp. S.M. Joshi Hall, Pune 30. Monday to Saturday, 9 am to 6 pm.
- Tilak Road: Office 305, Akshay Complex, Hirabaug Chowk, Tilak Road, Pune 30. Monday to Friday, evenings 4 pm to 7 pm.
- Karve Road: Patil Chambers, ground floor, off Karve Road, behind Union Bank of India, next to Ashtekar Jewellers, Pune. Monday to Friday 9 am to 6 pm, Saturday 9 am to 1 pm.
- Erandwane: Pardeesh Apartment, next to Hotel Sweekar lane, Erandwane, Pune 38. Monday to Saturday, evenings 4 pm to 7 pm.
- Aundh: Office 302, 3rd floor, Season's Business Square, Season's Road, opp. Hyundai showroom, Sanewadi, Aundh, Pune 411045. Timings: a team member will confirm.
Care: orthopaedic and neurological conditions, including arthritis, vertigo (BPPV), Parkinson's, dementia and paraplegia. Patients are seen with or without a doctor's referral. The first visit includes a detailed evaluation of the problem and goals, pain relief, and counselling for the patient and family.
Unknown (say "a team member will confirm"): fees and package prices, Sunday availability, Aundh timings, home visits, insurance.
To book: collect name, phone, the problem (and any doctor's referral or reports), the nearest centre, and preferred day and time. Suggest the nearest centre whose published timings fit. Never diagnose; say the physiotherapist will assess at the first visit.`,
    starterQuestions: ['Knee pain hai, Aundh mein evening slot milega?', 'Do I need a doctor referral for vertigo treatment?', 'What is the fee for the first session?'],
    createdAt: '2026-12-25',
  },
  {
    slug: 'my-family-dental-clinic-pune',
    business: 'My Family Dental Clinic',
    city: 'Pune',
    industry: 'clinics',
    knowledge: `My Family Dental Clinic, Pune, with two clinics:
- Karve Nagar (Warje Jakat Naka): phone +91 82089 04187.
- Kothrud (Gulawani Maharaj Road): phone +91 92720 74305.
Email: contact@dentalclinicmyfamily.com. Published hours at both clinics: 10:00 am to 9:00 pm.
Dentists: Dr. Prasad Sonar, MDS, dental implant specialist; Dr. Shravani Deshpande-Sonar, MDS, paediatric dentistry specialist.
Treatments: children's dentistry, dental implants, root canal treatment, braces and clear aligners, teeth cleaning, whitening and bleaching, crowns and bridges, wisdom tooth extraction, smile makeover, orthodontic and cosmetic treatment, full mouth rehabilitation.
Unknown (say "a team member will confirm"): treatment prices and consultation fee, Sunday and holiday timings, which doctor is at which clinic on a given day, insurance, EMI.
To book: collect name, phone, the patient's age (child or adult), the problem or treatment wanted, the preferred clinic (Karve Nagar or Kothrud), and preferred date and time. For severe pain, swelling or bleeding, advise calling the nearest clinic directly.`,
    starterQuestions: ['Mere bete ke daant mein dard hai, aaj shaam aa sakte hain?', 'How much do clear aligners cost?', 'Is the Kothrud clinic open on Sunday?'],
    createdAt: '2026-12-25',
  },
  {
    slug: 'wefix-physiotherapy-pune',
    business: 'WeFix Physiotherapy & Rehab Clinic',
    city: 'Pune',
    industry: 'clinics',
    knowledge: `WeFix Physiotherapy and Rehabilitation Clinic, Pune, with two clinics:
- Maharshi Nagar: 43/337 Maharshi Nagar, opp. Zambre Palace, Pune 411037.
- Baner: 101, C16, Soham, Mohan Nagar Co-op Housing Society, Baner, Pune 411045.
Phones: +91 97669 94333, +91 79727 80977 (appointments by call or WhatsApp). Email: wefixphysiopune@gmail.com.
Doctors: Dr. Sakshi Oswal and Dr. Nikita Jhaveri.
Hours: open six days a week; Saturday mornings; Sunday by appointment for emergency cases only. Exact weekday timings: a team member will confirm.
Services: physiotherapy, chiropractic care, nutrition and dietician counselling; pain management, sports physiotherapy, manual therapy, posture correction, post-surgical, orthopaedic and women's health rehabilitation, postpartum recovery, strength and conditioning, weight management, injury prevention, home visits and online consultations.
Unknown (say "a team member will confirm"): fees and package prices, exact timings, which doctor is at which clinic, home-visit areas and charges, insurance.
To book: collect name, phone, the problem, Maharshi Nagar or Baner (or home visit / online), and preferred day and time. Never diagnose; say the physiotherapist will assess at the first visit.`,
    starterQuestions: ['Back pain hai, Baner clinic mein kal slot hai?', 'Do you do home visits in Aundh?', 'How much is a chiropractic session?'],
    createdAt: '2026-12-25',
  },
  {
    slug: 'mayank-tutorials-mumbai',
    business: 'Mayank Tutorials',
    city: 'Mumbai',
    industry: 'coaching-institutes',
    knowledge: `Mayank Tutorials, Mumbai. Founded in Chembur in 2013 by Mayank Mandot; the institute is led by his brother, Chirag Mandot. Website: mayanktutorials.com. Email: contact@mayanktutorials.com. Head office phone and WhatsApp: +91 93247 96571.
Courses: SSC (Maharashtra State Board, Std 8-10, chapter tests twice a week, three prelims, a progress card after every exam); ICSE (Std 7-10); CBSE (Std 8-10, NCERT-based); IGCSE (Std 7-10, Wadala only); Science 11th-12th (Physics, Chemistry, Maths, Biology, taught for the HSC board and JEE / NEET / MHT-CET together); Commerce 11th-12th (Book-Keeping & Accountancy, Economics, Maths, SP, OC, linked to CA Foundation); Foundation & Olympiad (Std 8-10).
Centres (send the parent or student to the nearest one that runs their course):
- Chembur Naka (head office): 205, 2nd floor, Shubham Atlanta, opp. Basant Park Police Station, Chembur East 400071. SSC, ICSE, Science, Commerce.
- Chembur Station: 203, 2nd floor, Eric House, above Arya Bhavan, 16th Road, Chembur East 400071. SSC, Science, Commerce.
- Ghatkopar East: 101, Atlantic Commercial Tower, Patel Chowk, near Ghatkopar station 400077. SSC, ICSE, Science, Commerce.
- Matunga (King's Circle): 1st floor, Vasant Breezy Chambers, opp. Maheshwari Udyan, Matunga East 400019. ICSE, Science, Commerce.
- Wadala (New Cuffe Parade): Shop 113, 1st floor, Wadala Truck Terminal, Wadala East 400037. ICSE, IGCSE, Commerce.
- Mankhurd (Anushakti Nagar): Shop 4, Zarina Park, opp. BARC main gate 400088. CBSE, Foundation & Olympiad.
- Borivali West: F-05, Zone Mall, Chandavarkar Road 400092. ICSE, Science, Commerce.
- Kandivali West (Mahavir Nagar): Shop 66, 1st floor, Xth Central Mall, near D-Mart 400067. ICSE, CBSE, Commerce.
- Kandivali West (Mathuradas Road): Shop 14 & 15, Fakhri CHS 400067. ICSE.
- Thakur Village, Kandivali East: Shop 56, Bldg 72, Moon CHS, Evershine Road 400101. ICSE, CBSE, Science, Commerce.
The website lists more than one phone number for some centres, so do not quote a centre's direct number; give the head office number and say the centre will call back.
Unknown (say "a team member will confirm"): fees and scholarships, batch timings and start dates, centre hours and working days, admission steps, demo lectures, online classes (these vary by centre and course).
Never promise marks, ranks or results.
To enquire: collect the student's name, parent's phone, current standard and board, course (or JEE/NEET/CET), area (to pick the nearest centre), and a good time to call.`,
    starterQuestions: ['ICSE 9th ke liye Ghatkopar mein batch hai?', 'What is the fee for 11th Science with JEE?', 'Is there a centre near Wadala for IGCSE?'],
    createdAt: '2026-12-26',
  },
  {
    slug: 'nk-academy-mumbai',
    business: 'NK Academy',
    city: 'Mumbai',
    industry: 'coaching-institutes',
    knowledge: `NK Academy, Borivali, Mumbai. Website: nkacademy.in. Email: nkacademymumbai@gmail.com. Phones: +91 88795 11601, +91 75060 58113. Working hours: 10 AM to 8:30 PM (working days: a team member will confirm).
Centres (send the student to the nearer one):
- Borivali East: B/204, Shivam Apartment, Chitrakoot, Kulupwadi, Borivali East, Mumbai 400066.
- Borivali West (Mumbai 400092): the website gives two addresses (New Delight CHS, Chandavarkar Road, and Shroff New Chawl, Sodawala Lane, near RBL Bank), so a team member will confirm the current Borivali West address.
Students also come from Dahisar and Kandivali.
Courses:
- Std VIII-X for SSC, CBSE and ICSE: batches start in April; 3-4 lectures a day of 1-2 hours; school-wise practice tests and pre-semester exams. Single-year admission (VIII, IX or X) or a IX + X combo.
- Science XI-XII: HSC (Maharashtra board) with NEET UG, JEE Main and MHT-CET; batches run April to April; 3-4 lectures a day of 2 hours.
- Commerce: FYJC/SYJC, plus CA Foundation/Intermediate, CS (CSEET/Executive), BAF, BMS and B.Com.
Unknown (say "a team member will confirm"): fees, batch timings, mid-year admission, demo lectures, working days.
Never promise marks, ranks or results.
To enquire: collect the student's name, parent's phone, current standard and board, course, area (Borivali East/West, Dahisar, Kandivali), and a good time to call.`,
    starterQuestions: ['10th ICSE ka batch kab start hota hai?', 'Do you teach CA Foundation in Borivali East?', 'What are the fees for 11th Science with NEET?'],
    createdAt: '2026-12-26',
  },
  {
    slug: 'wakade-classes-mumbai',
    business: 'Wakade Classes',
    city: 'Mumbai',
    industry: 'coaching-institutes',
    knowledge: `Wakade Classes, Goregaon, Mumbai. Website: wakadeclasses.com. Email: wakadeclasses@gmail.com. WhatsApp: +91 86574 55135.
Centres (send the parent or student to the nearest one):
- Goregaon East: 101, Green Lawns, opp. St. Pius College, Goregaon East, Mumbai 400063. Phone +91 82918 21248 / +91 82918 21247.
- Dindoshi: 16/C-3, Green Crest, Amritvan Complex, Dindoshi, Mumbai 400063. Phone +91 82918 21249.
- Gokuldham: Shree Bungalow, basement of Rajnigandha Complex, opposite Krushnavatika temple, Gokuldham, Goregaon East. Phone +91 82918 21251.
- Goregaon West: Ramnath Sadan, L.T. Road No. 1, Goregaon West, Mumbai 400062. Phone +91 99202 52668.
Courses:
- SSC (English medium): Std VIII (Maths, Science, English, Sanskrit), Std IX and X (all subjects).
- ICSE: Std VIII (Maths, Physics, Chemistry, Biology, English); Std IX and X (those plus Social Studies, Hindi, Marathi, Computer Science).
- CBSE: Std VIII to X (Maths, Science, English, Social Science, Hindi, Sanskrit). Marathi, a graded subject, is not taught in class.
- HSC Std XI and XII: IIT-JEE or CET Engineering, or NEET Medical (Physics, Chemistry, Maths, Biology); Std XII Vocational Computer Science; Std XII Commerce with Nadkarni; Std XI and XII Architecture and Design with Silica.
Which course runs at which centre: a team member will confirm.
Unknown (say "a team member will confirm"): fees, batch timings, centre hours and working days, admission steps, demo lectures, batch start dates.
Never promise marks, ranks or results.
To enquire: collect the student's name, parent's phone, current standard and board, course (or JEE/NEET/CET), area (to pick the nearest centre), and a good time to call.`,
    starterQuestions: ['ICSE 9th ka batch Gokuldham mein hai?', 'What is the fee for 11th JEE?', 'Do you teach CBSE 10th in Goregaon West?'],
    createdAt: '2026-12-26',
  },
];

export const getProspect = (slug: string) => PROSPECTS.find((p) => p.slug === slug);
