import { Company } from "@/types"

export const MOCK_COMPANIES: Company[] = [
    {
        id: "comp_1",
        name: "Acme Corp",
        url: "https://acmecorp.example.com",
        domain: "acmecorp.example.com",
        description: "Leading provider of anvils and roadrunner catching equipment.",
        industry: "Manufacturing",
        foundedYear: 1949,
        employeeCount: "10,000+",
        location: "Desert Springs, NV",
        lastFundingRound: "Series E",
        totalFunding: "$500M",
        status: "active"
    },
    {
        id: "comp_2",
        name: "Globex",
        url: "https://globex.example.com",
        domain: "globex.example.com",
        description: "Multinational conglomerate with diverse interests.",
        industry: "Technology",
        foundedYear: 1996,
        employeeCount: "5,000-10,000",
        location: "Cypress Creek, WA",
        lastFundingRound: "Post-IPO",
        totalFunding: "$2B",
        status: "active"
    },
    {
        id: "comp_3",
        name: "Initech",
        url: "https://initech.example.com",
        domain: "initech.example.com",
        description: "Software company focusing on bank transaction processing.",
        industry: "Enterprise Software",
        foundedYear: 1999,
        employeeCount: "1,000-5,000",
        location: "Austin, TX",
        status: "active"
    },
    {
        id: "comp_4",
        name: "Pied Piper",
        url: "https://piedpiper.example.com",
        domain: "piedpiper.example.com",
        description: "Middle-out compression algorithm platform.",
        industry: "SaaS",
        foundedYear: 2014,
        employeeCount: "50-200",
        location: "Palo Alto, CA",
        lastFundingRound: "Series B",
        totalFunding: "$25M",
        status: "active"
    },
    {
        id: "comp_5",
        name: "Hooli",
        url: "https://hooli.example.com",
        domain: "hooli.example.com",
        description: "Multinational technology company and search engine.",
        industry: "Technology",
        employeeCount: "50,000+",
        location: "Mountain View, CA",
        status: "acquired"
    }
]
