import * as img from "../../assets/events";

export interface EventItem {
  id: string;
  title: string;
  category: string;
  date: Date;
  endDate?: Date;
  image: string;
  link: string;
  alt: string;
  description?: string;
  location?: string;
  registrationLink?: string;
  gallery?: string[];
}

export const EVENT_DATA: EventItem[] = [
  {
    id: "ieeextreme19",
    title: "IEEEXtreme 19.0 Coding Competition",
    category: "Coding Competition",
    date: new Date("2025-10-25T00:00:00"),
    image: img.ieeextreme,
    link: "/events/ieeextreme19",
    alt: "Participants solving algorithmic challenges during IEEEXtreme 19.0 Coding Competition",
    description: "A 24-hour global programming competition where student teams solve algorithmic challenges and demonstrate teamwork, problem-solving, and technical skills.",
    location: "Wayamba University of Sri Lanka",
  },
  {
    id: "techx-2025",
    title: "TechX Sri Lanka 2025",
    category: "Annual Conference",
    date: new Date("2025-07-26T00:00:00"),
    image: img.techx,
    link: "/events/techx-2025",
    alt: "TechX Sri Lanka annual technology conference banner and keynotes",
    description: "The annual IEEE Computer Society conference featuring technology talks, industry insights, innovation showcases, and networking opportunities.",
    location: "Sri Lanka",
  },
  {
    id: "innova-2025",
    title: "Innova Innovation Summit",
    category: "Innovation Summit",
    date: new Date("2025-07-17T00:00:00"),
    image: img.innova,
    link: "/events/innova-2025",
    alt: "Innova Innovation Summit showcasing student ideation and tech projects",
    description: "An innovation summit designed to help students transform creative ideas into practical technology solutions through presentations and expert discussions.",
    location: "Wayamba University of Sri Lanka",
  },
  {
    id: "spectrum-2025",
    title: "Spectrum of Light 2025 – Vesak Photography Competition",
    category: "Photography Competition",
    date: new Date("2025-05-10T00:00:00"),
    image: img.spectrum,
    link: "/events/spectrum-2025",
    alt: "Spectrum of Light Vesak photography competition celebration and gallery",
    description: "A Vesak-themed photography competition celebrating light, culture, creativity, and meaningful moments through student photography.",
    location: "Wayamba University of Sri Lanka",
  },
  {
    id: "byte-and-build",
    title: "Byte & Build Game Development Workshop",
    category: "Technical Workshop",
    date: new Date("2025-04-30T00:00:00"),
    endDate: new Date("2025-05-01T00:00:00"),
    image: img.byteAndBuild,
    link: "/events/byte-and-build",
    alt: "Hands-on prototype development during the Byte & Build workshop",
    description: "A practical game development workshop introducing participants to design, implementation, testing, and collaborative creation of playable prototypes.",
    location: "Wayamba University of Sri Lanka",
  },
  {
    id: "ignitron",
    title: "IGNITRON Awareness Session",
    category: "Awareness Session",
    date: new Date("2025-03-22T00:00:00"),
    image: img.ignitron,
    link: "/events/ignitron",
    alt: "Students attending the IGNITRON robotics and engineering awareness session",
    description: "An awareness session highlighting robotics and engineering opportunities, practical applications, and pathways for student development.",
    location: "Wayamba University of Sri Lanka",
    gallery: [img.ignitron2],
  },
  {
    id: "humanix",
    title: "HUMANIX – Humanoid Robotics Competition",
    category: "Robotics Competition",
    date: new Date("2027-02-29T08:00:00"),
    image: img.humanix,
    link: "/events/humanix",
    alt: "HUMANIX humanoid robotics competition organized by IEEE Robotics and Automation Society Student Branch Chapter of Wayamba University of Sri Lanka",
    description: "A humanoid robotics competition that challenges teams to design and demonstrate capable robotic systems for a series of technical tasks.",
    location: "Wayamba University of Sri Lanka",
  },

  {
    id: "maze-runner-2026",
    title: "MAZERUNNER – Robotics Competition",
    category: "Robotics Competition",
    date: new Date("2026-12-12T08:00:00"),
    image: img.mazeRunner,
    link: "/events/maze-runner-2026",
    alt: "MAZERUNNER robotics competition team registration poster featuring a maze-solving robot",
    description: "A maze-solving robotics competition where teams program and tune autonomous robots to navigate an unknown course efficiently.",
    location: "Wayamba University of Sri Lanka",
    registrationLink: "https://forms.gle/FSSBR8HX84BjBHEH9",
  },
  {
    id: "wistem-2026",
    title: "WiSTEM 2026 – Women in Data Science & Analytics",
    category: "Data Science & Analytics",
    date: new Date("2026-12-12T10:30:00"),
    image: img.wistem,
    link: "/events/wistem-2026",
    alt: "WiSTEM 2026 event poster promoting Women in Data Science and Analytics",
    description: "A student-focused event highlighting women in data science and analytics through talks, practical insights, and career-building discussions.",
    location: "Wayamba University of Sri Lanka",
    registrationLink: "https://forms.gle/KjXaNnGmJYdKH99y6",
  },
];

export const isEventPast = (event: EventItem, now: Date = new Date()): boolean => {
  const lastEventDate = event.endDate ?? event.date;
  const endOfEventDay = new Date(lastEventDate);
  endOfEventDay.setHours(23, 59, 59, 999);

  return endOfEventDay.getTime() < now.getTime();
};