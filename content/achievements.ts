import { z } from "zod";

export const AchievementLinkSchema = z.object({
  label: z.string().min(1),
  url: z.string(),
});

export const AchievementSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  organization: z.string().min(1),
  year: z.string().min(1),
  badge: z.string().min(1),
  summary: z.string().min(1),
  details: z.string().min(1),
  highlights: z.array(z.string().min(1)).readonly(),
  tags: z.array(z.string().min(1)).readonly(),
  links: z.array(AchievementLinkSchema).readonly(),
});

export type AchievementLink = z.infer<typeof AchievementLinkSchema>;
export type Achievement = z.infer<typeof AchievementSchema>;

const RAW_ACHIEVEMENTS: readonly Achievement[] = [
  {
    id: "google-solution-challenge-2026",
    title: "Google Solution Challenge 2026 — Top 106 Teams",
    organization: "Google Developer Groups On Campus · Build with AI",
    year: "2026",
    badge: "Top 106",
    summary:
      "Shortlisted among the Top 106 teams nationally in the Google Solution Challenge 2026 (Build with AI), selected based on innovation, feasibility, impact, and technical implementation of the submitted prototype.",
    details:
      "Selected among the Top 106 teams nationally out of thousands of submissions in the Google Solution Challenge 2026, organized under the Build with AI initiative by Google Developer Groups On Campus. Teams were evaluated on innovation, real-world feasibility, social impact, and the technical depth of their submitted prototype.",
    highlights: [
      "Competed against thousands of student teams across India",
      "Evaluated on innovation, feasibility, impact, and technical implementation",
      "Built a functional AI-powered prototype addressing a real-world problem",
    ],
    tags: ["AI", "Google", "Hackathon", "National"],
    links: [],
  },
  {
    id: "nec-2025",
    title: "National Entrepreneurship Challenge 2025 — 1st Runner-Up",
    organization: "IIT Bombay · All-India Competition",
    year: "2025",
    badge: "Cash Prize: Rs. 75,000",
    summary:
      "Secured 1st Runner-Up among student teams across India, demonstrating problem-solving, data-driven decision-making, and presentation skills.",
    details:
      "Secured 1st Runner-Up at the National Entrepreneurship Challenge 2025 organized by IIT Bombay, an all-India competition that tests entrepreneurial thinking, business strategy, and presentation ability. The team demonstrated strong problem-solving, data-driven decision-making, and communication skills across multiple competitive rounds.",
    highlights: [
      "All-India competition organized by IIT Bombay",
      "Awarded a cash prize of Rs. 75,000",
      "Demonstrated data-driven decision-making and business strategy",
    ],
    tags: ["Entrepreneurship", "IIT Bombay", "National", "Business"],
    links: [],
  },
  {
    id: "ijirt-certchain-publication",
    title: "Research Publication — CertChain",
    organization: "International Journal of Innovative Research in Technology (IJIRT)",
    year: "2026",
    badge: "Published Paper",
    summary:
      "Published a research paper titled \u201CCertChain: Decentralized Certificate Verification System\u201D in IJIRT, showcasing blockchain-based secure certificate verification architecture.",
    details:
      "Authored and published a research paper titled \u201CCertChain: Decentralized Certificate Verification System\u201D in the International Journal of Innovative Research in Technology (IJIRT). The paper presents a blockchain-based architecture for tamper-proof, decentralized certificate issuance and verification, addressing fraud and trust challenges in academic credentialing.",
    highlights: [
      "Peer-reviewed publication in IJIRT",
      "Proposed a decentralized blockchain architecture for certificate verification",
      "Addressed real-world credential fraud and trust challenges",
    ],
    tags: ["Research", "Blockchain", "Publication", "Security"],
    links: [
      { label: "Paper", url: "" },
      { label: "Certificate", url: "" },
    ],
  },
  {
    id: "ieee-drone-2026",
    title: "IEEE Drone Building Competition — 2nd Place",
    organization: "IEEE Student Branch MGMCET · IEEE Tech Week 2026",
    year: "2026",
    badge: "2nd Place",
    summary:
      "Secured 2nd place in the IEEE Drone Building Competition, demonstrating technical knowledge, analytical thinking, teamwork, and problem-solving abilities.",
    details:
      "Secured 2nd place in the IEEE Drone Building Competition held during IEEE Tech Week 2026, organized by the IEEE Student Branch at MGMCET. The competition involved designing, assembling, and flying a custom-built drone, testing participants on hardware integration, aerodynamics understanding, and real-time problem-solving under constraints.",
    highlights: [
      "Designed and assembled a custom-built drone from components",
      "Demonstrated hardware integration and aerodynamics knowledge",
      "Collaborated under time and resource constraints",
    ],
    tags: ["IEEE", "Robotics", "Hardware", "Competition"],
    links: [],
  },
  {
    id: "ncc-certificate-a",
    title: "NCC Certificate 'A'",
    organization: "National Cadet Corps — 1 MAH Air Squadron (Flying Cadet)",
    year: "NCC",
    badge: "Certificate 'A'",
    summary:
      "Earned NCC Certificate \u2018A\u2019, reflecting discipline, leadership, and structured teamwork through military camps, drills, and community service initiatives.",
    details:
      "Earned NCC Certificate \u2018A\u2019 as a Flying Cadet under 1 MAH Air Squadron, National Cadet Corps. Training included military drills, discipline routines, physical fitness camps, map reading, and community service initiatives, building leadership, teamwork, and a sense of civic responsibility.",
    highlights: [
      "Trained as a Flying Cadet under 1 MAH Air Squadron",
      "Completed military drills, fitness camps, and community service",
      "Developed leadership, discipline, and civic responsibility",
    ],
    tags: ["NCC", "Leadership", "Discipline", "Service"],
    links: [],
  },
] as const;

export function getAchievements(): readonly Achievement[] {
  return z.array(AchievementSchema).readonly().parse(RAW_ACHIEVEMENTS);
}
