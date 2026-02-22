"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Globe, MapPin, Users, Calendar, Building, Sparkles } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { MOCK_COMPANIES } from "@/lib/mock-data"
import { Company, EnrichmentData } from "@/types"

export default function CompanyProfilePage() {
    const params = useParams()
    const id = params.id as string

    const [company, setCompany] = useState<Company | null>(null)
    const [isEnriching, setIsEnriching] = useState(false)
    const [enrichmentData, setEnrichmentData] = useState<EnrichmentData | null>(null)

    useEffect(() => {
        // In a real app, this would fetch from a database or API API route
        const found = MOCK_COMPANIES.find((c) => c.id === id)
        setCompany(found || null)
    }, [id])

    const handleEnrich = async () => {
        if (!company) return

        setIsEnriching(true)
        try {
            const response = await fetch('/api/enrich', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: company.url, companyName: company.name }),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || 'Failed to enrich')
            }

            setEnrichmentData(data)
        } catch (error) {
            console.error("Failed to enrich data:", error)
            alert("Enrichment failed. Please check your API keys or try again.")
        } finally {
            setIsEnriching(false)
        }
    }

    if (!company) {
        return (
            <div className="p-8 space-y-4">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-32 w-full" />
            </div>
        )
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-background overflow-auto">
            {/* Top Navigation */}
            <div className="border-b px-6 py-4 flex items-center justify-between sticky top-0 bg-background/95 backdrop-blur z-10">
                <div className="flex items-center gap-4">
                    <Link href="/companies">
                        <Button variant="ghost" size="icon" className="-ml-2">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="flex flex-col">
                        <h1 className="text-xl font-bold flex items-center gap-2">
                            {company.name}
                            <Badge variant={company.status === "active" ? "default" : "secondary"} className="ml-2">
                                {company.status}
                            </Badge>
                        </h1>
                        <a href={company.url} target="_blank" rel="noreferrer" className="text-sm text-muted-foreground hover:underline flex items-center gap-1">
                            <Globe className="h-3 w-3" />
                            {company.domain}
                        </a>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="outline">Save to List</Button>
                    <Button onClick={handleEnrich} disabled={isEnriching || !!enrichmentData} className="gap-2">
                        <Sparkles className="h-4 w-4" />
                        {isEnriching ? "Enriching..." : enrichmentData ? "Enriched" : "Live Enrich"}
                    </Button>
                </div>
            </div>

            <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 max-w-7xl mx-auto w-full">
                {/* Left Column: Overview Details */}
                <div className="lg:col-span-1 space-y-6">
                    <section className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                        <h3 className="font-semibold text-lg">Overview</h3>
                        <p className="text-sm">{company.description}</p>

                        <dl className="space-y-3 text-sm pt-4 border-t">
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground flex items-center gap-2"><Building className="h-4 w-4" /> Industry</dt>
                                <dd className="font-medium text-right">{company.industry}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground flex items-center gap-2"><MapPin className="h-4 w-4" /> Location</dt>
                                <dd className="font-medium text-right">{company.location || '—'}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground flex items-center gap-2"><Users className="h-4 w-4" /> Employees</dt>
                                <dd className="font-medium text-right">{company.employeeCount || '—'}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4" /> Founded</dt>
                                <dd className="font-medium text-right">{company.foundedYear || '—'}</dd>
                            </div>
                        </dl>
                    </section>

                    <section className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                        <h3 className="font-semibold text-lg">Funding</h3>
                        <dl className="space-y-3 text-sm">
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground">Last Round</dt>
                                <dd className="font-medium">{company.lastFundingRound || '—'}</dd>
                            </div>
                            <div className="flex justify-between">
                                <dt className="text-muted-foreground">Total Raised</dt>
                                <dd className="font-medium">{company.totalFunding || '—'}</dd>
                            </div>
                        </dl>
                    </section>
                </div>

                {/* Right Column: Enrichment Data & Signals */}
                <div className="lg:col-span-2 space-y-6">
                    {isEnriching && (
                        <div className="rounded-xl border bg-card shadow-sm p-6 space-y-6 animate-pulse">
                            <div className="space-y-2">
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                            </div>
                            <div className="space-y-2">
                                <Skeleton className="h-6 w-1/4" />
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-4 w-4/5" />
                            </div>
                        </div>
                    )}

                    {enrichmentData && (
                        <section className="rounded-xl border-2 border-primary/20 bg-card shadow-sm overflow-hidden relative">
                            <div className="absolute top-0 right-0 rounded-bl-xl bg-primary/10 px-3 py-1 text-xs font-semibold text-primary flex items-center gap-1">
                                <Sparkles className="h-3 w-3" /> AI Enriched
                            </div>

                            <div className="p-6 space-y-6">
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Summary</h3>
                                    <p className="text-sm leading-relaxed">{enrichmentData.summary}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2">What they do</h3>
                                    <ul className="list-disc pl-5 space-y-1 text-sm">
                                        {enrichmentData.whatTheyDo.map((item, i) => (
                                            <li key={i}>{item}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div>
                                        <h3 className="font-semibold text-sm mb-2 text-muted-foreground">Derived Signals</h3>
                                        <ul className="space-y-2 text-sm">
                                            {enrichmentData.derivedSignals.map((signal, i) => (
                                                <li key={i} className="flex items-start gap-2">
                                                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                                                    <span>{signal}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-sm mb-2 text-muted-foreground">Keywords</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {enrichmentData.keywords.map((kw, i) => (
                                                <Badge key={i} variant="secondary" className="font-normal">{kw}</Badge>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 border-t text-xs text-muted-foreground">
                                    Data sourced from: {enrichmentData.sources.map(s => (
                                        <span key={s.url} className="inline-flex items-center gap-1 ml-1 bg-muted px-1.5 py-0.5 rounded">
                                            {s.url} at {new Date(s.timestamp).toLocaleTimeString()}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </section>
                    )}

                    {!isEnriching && !enrichmentData && (
                        <div className="rounded-xl border border-dashed bg-muted/30 p-12 text-center flex flex-col items-center justify-center text-muted-foreground">
                            <Sparkles className="h-12 w-12 mb-4 opacity-50 text-primary" />
                            <h3 className="text-lg font-medium text-foreground mb-1">Live AI Enrichment</h3>
                            <p className="text-sm max-w-sm">
                                Click the "Live Enrich" button above to scrape the company's website and extract deep signals using AI.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
