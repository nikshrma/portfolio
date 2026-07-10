export interface SocialLink {
  label: string;
  url: string;
  handle?: string;
  description?: string;
}

export const social: SocialLink[] = [
  {
    label: "GitHub",
    url: "https://github.com/nikshrma",
    handle: "@nikshrma",
    description: "Source code and open source work",
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/nikhil-sharma-4a1a57350/",
    handle: "Nikhil Sharma",
    description: "Professional network",
  },
  {
    label: "Dev.to",
    url: "https://dev.to/nikhilsharma6",
    handle: "@nikhilsharma6",
    description: "Technical writing and engineering articles",
  },
  {
    label: "Website",
    url: "https://nikshrma.dev",
    handle: "nikshrma.dev",
    description: "Personal site",
  },
];
