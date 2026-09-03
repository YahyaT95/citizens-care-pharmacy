import type { BusinessConfig } from "@/domain/types";

// THE replicability seam — this is the only file that changes per client.
// Fill in real values before going live. Placeholder values are marked with TODO.
const config: BusinessConfig = {
  businessName: "Citizens Care Pharmacy",
  tagline: "Find what you need, call ahead to save time, or visit us for personalized care. We make your pharmacy experience seamless — from health guidance to prescription delivery.",
  aboutText:
    "Citizens Care Pharmacy has served the Westland community with personalized pharmaceutical care. " +
    "We take the time to know our patients by name, answer your questions, and make sure every prescription is right. " +
    "Come in and experience the difference a neighborhood pharmacy makes.",
  established: 2025,
  comingSoon: true, // Set to false when the pharmacy opens

  contact: {
    phone: "(734) 710-3003", // TODO: real phone number
    fax: "(734) 710-3004",   // TODO: real fax number or remove
    email: "citizenscarepharmacy@gmail.com", // TODO: real email or remove
    address: {
      street: "32888 Warren Rd",
      city: "Westland",
      state: "MI",
      zip: "48185",
      googleMapsUrl: "https://maps.app.goo.gl/BKELTo6eqgQGnHZ9A",
      googleMapsEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3191.0347645255697!2d-83.36704652379623!3d42.34006803636427!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883b4dce9ca7760d%3A0xf0d572678629cdaa!2sCitizens%20Care%20Pharmacy!5e1!3m2!1sen!2sus!4v1778035444405!5m2!1sen!2sus",
    },
  },

  hours: {
    regular: {
      monday:    { open: "09:30", close: "18:00" },
      tuesday:   { open: "09:30", close: "18:00" },
      wednesday: { open: "09:30", close: "18:00" },
      thursday:  { open: "09:30", close: "18:00" },
      friday:    { open: "09:30", close: "18:00" },
      saturday:  { open: "10:00", close: "14:00" },
      sunday:    "closed",
    },
    holidayNote: "Hours may vary on holidays. Call ahead to confirm.",
  },

  services: [
    {
      id: "prescription-filling",
      name: "Prescription Filling",
      category: "prescription",
      description:
        "Fast, accurate filling of new and transferred prescriptions. We work with all major insurance plans.",
      requiresPrescription: true,
      callToSchedule: false,
      highlightOnHome: true,
    },
    {
      id: "prescription-refills",
      name: "Prescription Refills",
      category: "prescription",
      description:
        "Refill your prescriptions quickly by phone, or in person.",
      requiresPrescription: true,
      callToSchedule: false,
      highlightOnHome: true,
    },
    {
      id: "immunizations",
      name: "Immunizations",
      category: "immunization",
      description:
        "Flu shots, COVID-19 vaccines, travel immunizations, and more — no appointment needed for most vaccines.",
      requiresPrescription: false,
      callToSchedule: false,
      highlightOnHome: true,
    },
    {
      id: "medication-consultation",
      name: "Medication Consultation",
      category: "consultation",
      description:
        "Speak one-on-one with our pharmacist about your medications, interactions, and side effects.",
      requiresPrescription: false,
      callToSchedule: false,
      highlightOnHome: true,
    },
    {
      id: "compounding",
      name: "Compounding",
      category: "compounding",
      description:
        "Custom-formulated medications tailored to your specific dosage, form, or flavor needs.",
      requiresPrescription: true,
      callToSchedule: true,
      highlightOnHome: false,
    },
    {
      id: "medication-delivery",
      name: "Medication Delivery",
      category: "delivery",
      description:
        "Free local delivery for patients who cannot make it to the pharmacy. Ask us about eligibility.",
      requiresPrescription: false,
      callToSchedule: true,
      highlightOnHome: false,
    },
    {
      id: "dme",
      name: "Medical Supplies & Equipment",
      category: "dme",
      description:
        "Canes, walkers, blood pressure monitors, diabetic supplies, and more available in store.",
      requiresPrescription: false,
      callToSchedule: false,
      highlightOnHome: false,
    },
  ],

  staff: [
    {
      id: "nada-joudi",
      name: "Dr. Nada Joudi",
      role: "Lead Pharmacist",
      bio: "Dr. Joudi brings over 15 years of pharmaceutical expertise to Citizens Care Pharmacy. She is passionate about patient education and takes the time to ensure every patient fully understands their medications and treatment plans.",
    },
    {
      id: "alex-darwich",
      name: "Alex Darwich",
      role: "Driver",
      bio: "Alex is a dependable pharmacy driver who makes sure prescriptions are delivered safely, accurately, and on time. He treats every delivery with care and works hard to provide a reliable service for our patients.",
    },
    {
      id: "sara",
      name: "Sara",
      role: "Customer Service",
      bio: "Sara is the friendly face you see when you walk through our doors. She goes above and beyond to make every patient feel welcome and ensures your visit to Citizens Care Pharmacy is a pleasant one.",
    },
  ],

  faq: [
    {
      question: "Is there parking available at Citizens Care Pharmacy?",
      answer:
        "Yes! We have ample free parking available directly in front of our pharmacy. You'll find it easy and convenient to park when visiting us at 32888 Warren Rd, Westland, MI.",
    },
    {
      question: "How do I request a prescription refill?",
      answer:
        "You can request refills through our Patient Portal, by calling us directly, or by visiting in person. We strive to have most refills ready within 2 hours of your request.",
    },
    {
      question: "Can I get advice on over-the-counter medications?",
      answer:
        "Absolutely! Our pharmacists are always available for free consultations on OTC medications. We can help you choose the right product for your needs and ensure it won't interact with any prescriptions you're currently taking.",
    },
    {
      question: "Do you accept my insurance?",
      answer:
        "We work with most major insurance plans including Medicare, Medicaid, Blue Cross Blue Shield, and many more. Visit our Insurance page or call us to confirm your specific plan.",
    },
    {
      question: "How do you ensure my medications are safe?",
      answer:
        "Our pharmacists perform thorough drug interaction checks with every prescription. We review your complete medication profile to identify and prevent potential interactions, and we're always available to answer any questions about your medications.",
    },
    {
      question: "Do you offer services in languages other than English?",
      answer:
        "Yes! Our staff is fluent in Arabic, allowing us to serve our diverse community more effectively. We strive to make every patient feel comfortable and understood.",
    },
    {
      question: "Do you carry specialty or hard-to-find products?",
      answer:
        "We carry a wide range of specialty products and can often source hard-to-find items. If we don't have what you need in stock, we can typically order it and have it available within 1-2 business days. Ask our staff for assistance.",
    },
  ],

  insurance: [
    {
      category: "Medicare & Medicaid",
      providers: [
        "Medicare Part D",
        "Michigan Medicaid",
        "Medicare Advantage",
        "Dual Eligible Plans",
        "Blue Cross Complete (Medicaid)",
        "Molina Healthcare",
        "McLaren Health Plan",
        "Priority Health (Medicaid)",
        "United Healthcare Community Plan",
        "Aetna Better Health (Medicaid)",
      ],
    },
    {
      category: "Commercial Insurance",
      providers: [
        "Blue Cross Blue Shield of Michigan",
        "Blue Care Network",
        "United Healthcare",
        "Aetna",
        "Cigna",
        "Humana",
        "Priority Health",
        "HAP (Health Alliance Plan)",
        "McLaren Health Plan",
        "Cofinity",
        "Physicians Health Plan (PHP)",
        "Total Health Care",
      ],
    },
    {
      category: "Pharmacy Benefit Managers (PBMs)",
      providers: [
        "Express Scripts",
        "CVS Caremark",
        "OptumRx",
        "MedImpact",
        "Prime Therapeutics",
        "Magellan Rx",
        "Navitus Health Solutions",
        "WellDyneRx",
        "Catamaran",
        "SXC Health Solutions",
      ],
    },
    {
      category: "Workers' Compensation",
      providers: [
        "Michigan Workers' Compensation",
        "Sedgwick",
        "Travelers",
        "Liberty Mutual",
        "Zurich",
        "Hartford",
        "Accident Fund",
        "CompWest",
      ],
    },
    {
      category: "Discount & Assistance Programs",
      providers: [
        "GoodRx",
        "RxSaver",
        "NeedyMeds",
        "Partnership for Prescription Assistance",
        "Michigan Low Income Home Energy Assistance Program (LIHEAP)",
        "340B Drug Pricing Program",
      ],
    },
    {
      category: "Auto & No-Fault",
      providers: [
        "Michigan No-Fault Auto Insurance",
        "State Farm",
        "Allstate",
        "Progressive",
        "Farmers Insurance",
        "USAA",
      ],
    },
  ],

  nearbyAreas: [
    "Garden City",
    "Livonia",
    "Canton",
    "Inkster",
    "Wayne",
    "Dearborn Heights",
  ],

  brand: {
    primaryColor: "#255418",
    accentColor: "#a7aaa8",
    logoPath: "/logo.svg", // TODO: add real logo file to /public/logo.svg
  },

  seo: {
    metaTitle: "Citizens Care Pharmacy | Westland, MI",
    metaDescription:
      "Your neighborhood pharmacy in Westland, MI. Prescription filling, immunizations, compounding, and more. Call us today.",
  },

  patientPortalUrl: undefined, // TODO: add PMS patient portal URL once known

  social: {
    facebook: undefined, // TODO: add Facebook page URL
    instagram: undefined, // TODO: add Instagram profile URL
  },
};

export default config;
