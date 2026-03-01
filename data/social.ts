export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    url: "https://github.com/ogeetech",
    icon: "github",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    url: "www.linkedin.com/in/wada-gift-b62967164",
    icon: "linkedin",
  },
  {
    id: "email",
    name: "Email",
    url: "mailto:wgift41@gmail.com",
    icon: "mail",
  },
  {
    id: "phone",
    name: "Phone",
    url: "tel:+234 8108 284 356",
    icon: "phone",
  },
];
