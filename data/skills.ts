// data/skills.ts
export type SkillCategory =
  | "Languages"
  | "Frameworks/Libraries"
  | "Cloud/DevOps"
  | "Concepts";

export interface Skill {
  name: string;
  category: SkillCategory;
  logoKey: string; // Used to generate the CDN URL
}

export const skills: Record<SkillCategory, Skill[]> = {
  Languages: [
    { name: "C++", category: "Languages", logoKey: "cplusplus" },
    { name: "Java", category: "Languages", logoKey: "java" },
    { name: "Python", category: "Languages", logoKey: "python" },
    { name: "JavaScript", category: "Languages", logoKey: "javascript" },
    { name: "TypeScript", category: "Languages", logoKey: "typescript" },
    { name: "Dart", category: "Languages", logoKey: "dart" },
    { name: "Kotlin", category: "Languages", logoKey: "kotlin" },
    { name: "Solidity", category: "Languages", logoKey: "solidity" },
    { name: "SQL", category: "Languages", logoKey: "mysql" },
    { name: "Rust", category: "Languages", logoKey: "rust" },
    { name: "Go", category: "Languages", logoKey: "go" },
    { name: "Ruby", category: "Languages", logoKey: "ruby" },
    { name: "Swift", category: "Languages", logoKey: "swift" },
  ],
  "Frameworks/Libraries": [
    { name: "React.js", category: "Frameworks/Libraries", logoKey: "react" },
    { name: "Node.js", category: "Frameworks/Libraries", logoKey: "nodejs" },
    { name: "Next.js", category: "Frameworks/Libraries", logoKey: "nextjs" },
    { name: "Flask", category: "Frameworks/Libraries", logoKey: "flask" },
    { name: "Express.js", category: "Frameworks/Libraries", logoKey: "express" },
    { name: "Tailwind CSS", category: "Frameworks/Libraries", logoKey: "tailwindcss" },
    { name: "Android SDK", category: "Frameworks/Libraries", logoKey: "android" },
    { name: "Three.js", category: "Frameworks/Libraries", logoKey: "threejs" },
    { name: "Vue.js", category: "Frameworks/Libraries", logoKey: "vuejs" },
    { name: "Angular", category: "Frameworks/Libraries", logoKey: "angularjs" },
    { name: "Svelte", category: "Frameworks/Libraries", logoKey: "svelte" },
    { name: "Django", category: "Frameworks/Libraries", logoKey: "django" },
    { name: "Spring Boot", category: "Frameworks/Libraries", logoKey: "spring" },
    { name: "Flutter", category: "Frameworks/Libraries", logoKey: "flutter" },
    { name: "React Native", category: "Frameworks/Libraries", logoKey: "react" },
  ],
 

  "Cloud/DevOps": [
    { name: "AWS", category: "Cloud/DevOps", logoKey: "amazonwebservices" },
    { name: "GCP", category: "Cloud/DevOps", logoKey: "googlecloud" },
    { name: "Docker", category: "Cloud/DevOps", logoKey: "docker" },
    { name: "Kubernetes", category: "Cloud/DevOps", logoKey: "kubernetes" },
    { name: "Jenkins", category: "Cloud/DevOps", logoKey: "jenkins" },
    { name: "Firebase", category: "Cloud/DevOps", logoKey: "firebase" },
    { name: "MongoDB", category: "Cloud/DevOps", logoKey: "mongodb" },
    { name: "PostgreSQL", category: "Cloud/DevOps", logoKey: "postgresql" },
  ],
  Concepts: [
    { name: "System Design", category: "Concepts", logoKey: "github" },
    { name: "Data Structures & Algorithms", category: "Concepts", logoKey: "github" },
    { name: "Distributed Systems", category: "Concepts", logoKey: "github" },
    { name: "API Design", category: "Concepts", logoKey: "swagger" },
    { name: "Microservices", category: "Concepts", logoKey: "docker" },
    { name: "Security", category: "Concepts", logoKey: "github" },
  ],
};
