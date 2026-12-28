import {
  Eye,
  Scissors,
  ScanEye,
  Activity,
  Baby,
  Glasses,
  Siren,
  Scan,
  Droplet,
  Stethoscope,
  Building2,
  ShieldCheck,
} from "lucide-react";

export const business = {
  name: "Anand Super Speciality Eye Hospital",
  shortName: "Anand Eye Hospital",
  tagline: "Excellence in Eye Care",
  city: "Medak, Telangana",
  description:
    "Advanced laser eye care, cataract & retina center in Medak — led by Dr. Anand Manne (Ex-AIIMS New Delhi, Ex-LVPEI).",
  phoneDisplay: "091829 50616",
  phoneTel: "+919182950616",
  whatsapp: "919182950616",
  email: "info@anandeyehospital.in",
  address: {
    line1: "2nd Floor, Above Swapna General Store",
    line2: "Opp. Vaibhavam Shopping Mall, M.G. Road",
    line3: "Medak, Telangana 502110",
  },
  hours: [
    { days: "Monday – Saturday", time: "10:00 AM – 7:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  rating: { value: 4.9, count: 15 },
  promo: "Every Friday — Free Eye Checkup",
  mapsQuery: "Anand+super+speciality+eye+hospital+Medak",
  mapsEmbedQuery: "Anand super speciality eye hospital, M.G. Road, Medak, Telangana",
  instagram: "https://www.instagram.com/anand_eye_hospital_medak/",
  bookingApi: "https://booking.unitywebworks.com/api/anand-super-speciality-eye-hospital",
  stats: [
    { label: "Google Rating", value: "4.9/5" },
    { label: "Happy Patients", value: "1000+" },
    { label: "Lead Surgeon Background", value: "AIIMS & LVPEI" },
    { label: "Days Open", value: "6 / week" },
  ],
};

export const doctor = {
  name: "Dr. Anand Manne",
  credentials: "MBBS, DO, DNB, FVRS & UVEA",
  background: "Vitreo-Retinal Surgeon and Uvea Specialist",
  role: "Founder & Chief Ophthalmologist",
  bio: "Dr. Anand Manne is a trained Vitreo-Retinal Surgeon and Uvea Specialist, bringing specialist retina and inflammatory eye disease expertise to Medak. He leads Anand Super Speciality Eye Hospital with a focus on precise cataract surgery, advanced retina care and accessible, compassionate treatment for every age group, from children to seniors.",
};

export const services = [
  {
    icon: Eye,
    title: "Cataract Surgery",
    description:
      "Modern micro-incision cataract removal with lens replacement for fast visual recovery.",
    image: "surgery-1.jpg",
  },
  {
    icon: Scissors,
    title: "Laser Eye Care",
    description:
      "Advanced laser-based treatment and procedures for a range of vision correction needs.",
    image: "surgery-2.jpg",
  },
  {
    icon: ScanEye,
    title: "Retina Screening",
    description:
      "Comprehensive retina evaluation including diabetic retinopathy screening and management.",
    image: "eye-macro-2.jpg",
  },
  {
    icon: Activity,
    title: "Glaucoma Care",
    description:
      "Early detection and ongoing management of glaucoma to protect long-term vision.",
    image: "autorefractor-1.jpg",
  },
  {
    icon: Baby,
    title: "Pediatric Eye Care",
    description:
      "Gentle, thorough eye exams and vision screening designed for children and families.",
    image: "child-eye-1.jpg",
  },
  {
    icon: Glasses,
    title: "Contact Lens & Glasses",
    description:
      "Professional contact lens fitting plus a curated range of prescription eyewear.",
    image: "glasses-1.jpg",
  },
  {
    icon: Droplet,
    title: "Eye Allergy Treatment",
    description:
      "Diagnosis and relief for seasonal and chronic eye allergies, irritation and dryness.",
    image: "contact-lens-1.jpg",
  },
  {
    icon: Siren,
    title: "Emergency Eye Care",
    description:
      "Prompt attention for eye injuries, sudden vision changes and urgent concerns.",
    image: "doctor-patient-2.jpg",
  },
  {
    icon: Scan,
    title: "Diabetic Retinopathy",
    description:
      "Specialized screening and treatment for diabetes-related eye complications.",
    image: "iris-2.jpg",
  },
  {
    icon: Stethoscope,
    title: "Comprehensive Eye Exams",
    description:
      "Full vision and eye-health checkups using modern diagnostic equipment.",
    image: "phoropter-1.jpg",
  },
  {
    icon: Building2,
    title: "Senior Eye Care",
    description:
      "Focused care for age-related conditions, from presbyopia to cataract monitoring.",
    image: "doctor-patient-1.jpg",
  },
  {
    icon: ShieldCheck,
    title: "Routine Family Checkups",
    description:
      "Preventive eye health visits for every member of the family, at every age.",
    image: "iris-1.jpg",
  },
];

export const testimonials = [
  {
    quote:
      "I suffered with eye allergy, after Anand sir consultation it was cured within three days. Perfect diagnosis and perfect treatment in our Medak — excellent doctor.",
    name: "Ashok Kumar Bide",
  },
  {
    quote:
      "I had a wonderful experience at this eye hospital. The reception staff were incredibly welcoming and the check-in process was fast and efficient. Doctor was highly professional, thorough, and patient while answering all of my questions.",
    name: "Sunny Paul",
  },
  {
    quote:
      "I had an excellent experience. The doctor is highly skilled, professional, and takes the time to explain every aspect of the treatment clearly. The staff is friendly, caring, and ensures patients feel comfortable throughout their visit.",
    name: "Naveen Nani",
  },
];

export const galleryImages = [
  "reception-1.jpg",
  "doctor-patient-1.jpg",
  "ot-1.jpg",
  "waiting-room-1.jpg",
  "surgery-2.jpg",
  "child-eye-2.jpg",
  "autorefractor-1.jpg",
  "glasses-2.jpg",
];
