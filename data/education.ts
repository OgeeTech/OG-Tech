export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  description?: string;
}

export const education: Education[] = [
  {
    id: "unical",
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Calabar",
    location: "Calabar, Nigeria",
    startDate: "February 2018",
    endDate: "March 2024",
  },
  {
    id: "altschool",
    degree: "Diploma in Backend Engineering",
    institution: "Altschool Africa",
    location: "Lagos, Nigeria",
    startDate: "January 2025",
    endDate: "March 2026",
  
  },
];
