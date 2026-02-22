export type Company = {
    id: string
    name: string
    url: string
    domain: string
    description: string
    industry: string
    foundedYear?: number
    employeeCount?: string
    location?: string
    lastFundingRound?: string
    totalFunding?: string
    status: 'active' | 'acquired' | 'inactive'
}

export type EnrichmentData = {
    summary: string
    whatTheyDo: string[]
    keywords: string[]
    derivedSignals: string[]
    sources: { url: string; timestamp: string }[]
}

export type Note = {
    id: string
    companyId: string
    content: string
    createdAt: string
    updatedAt: string
}

export type CompanyList = {
    id: string
    name: string
    companyIds: string[]
    createdAt: string
    updatedAt: string
}

export type SavedSearch = {
    id: string
    name: string
    query: string
    filters: Record<string, any>
    notes?: string
    createdAt: string
}
