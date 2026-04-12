import { Lead, LeadSource, LeadStats } from "../features/leads/types";

const sources: LeadSource[] = [
  "website",
  "referral",
  "linkedin",
  "cold-call",
  "advertisement",
  "event",
];

const statuses: Lead["status"][] = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
  "lost",
];

const companies = [
  "TechCorp Solutions",
  "Innovate Labs",
  "Digital Dynamics",
  "CloudFirst Inc",
  "DataStream Analytics",
  "Quantum Tech",
  "NexGen Systems",
  "PrimeSoft",
  "ByteForce",
  "CyberScale",
  "NetWorks Pro",
  "AppVenture",
  "CodeCraft Studios",
  "DevOps Hub",
  "AI Matrix",
];

const firstNames = [
  "John",
  "Sarah",
  "Michael",
  "Emily",
  "David",
  "Jessica",
  "Robert",
  "Amanda",
  "James",
  "Ashley",
  "William",
  "Stephanie",
  "Daniel",
  "Nicole",
  "Christopher",
  "Elizabeth",
  "Matthew",
  "Jennifer",
  "Andrew",
  "Laura",
];

const lastNames = [
  "Smith",
  "Johnson",
  "Williams",
  "Brown",
  "Jones",
  "Garcia",
  "Miller",
  "Davis",
  "Martinez",
  "Hernandez",
  "Lopez",
  "Wilson",
  "Anderson",
  "Thomas",
  "Taylor",
  "Moore",
  "Jackson",
  "Martin",
  "Lee",
  "Thompson",
];

const positions = [
  "CEO",
  "CTO",
  "VP of Sales",
  "Marketing Director",
  "Product Manager",
  "Engineering Lead",
  "Operations Manager",
  "Founder",
  "Director of IT",
  "Business Development Manager",
];

function randomDate(daysAgo: number): string {
  const date = new Date();
  date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
  return date.toISOString();
}

function generateLead(index: number): Lead {
  const firstName = firstNames[index % firstNames.length];
  const lastName = lastNames[Math.floor(index / firstNames.length) % lastNames.length];
  const company = companies[index % companies.length];
  const createdAt = randomDate(90);

  return {
    id: `lead-${index + 1}`,
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${company.toLowerCase().replace(/\s/g, "")}.com`,
    phone: `+1 (${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
    company,
    position: positions[index % positions.length],
    source: sources[index % sources.length],
    budget: Math.floor(Math.random() * 50000) + 5000,
    status: statuses[index % statuses.length],
    notes: "",
    createdAt,
    updatedAt: createdAt,
  };
}

export const mockLeads: Lead[] = Array.from({ length: 50 }, (_, i) => generateLead(i));

export function getLeads(): Promise<Lead[]> {
  return new Promise((resolve) => {
    setTimeout(() => resolve([...mockLeads]), 300);
  });
}

export function getLeadStats(): Promise<LeadStats> {
  return new Promise((resolve) => {
    const now = new Date();
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const bySource: Record<LeadSource, number> = {
      website: 0,
      referral: 0,
      linkedin: 0,
      "cold-call": 0,
      advertisement: 0,
      event: 0,
    };

    mockLeads.forEach((lead) => {
      bySource[lead.source]++;
    });

    const last7Days = mockLeads.filter(
      (lead) => new Date(lead.createdAt) >= sevenDaysAgo
    ).length;

    const totalBudget = mockLeads.reduce((sum, lead) => sum + lead.budget, 0);
    const averageBudget = mockLeads.length > 0 ? totalBudget / mockLeads.length : 0;

    resolve({
      total: mockLeads.length,
      bySource,
      averageBudget,
      last7Days,
    });
  });
}