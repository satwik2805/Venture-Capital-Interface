"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { Search, SlidersHorizontal, ArrowUpDown } from "lucide-react"

import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

import { MOCK_COMPANIES } from "@/lib/mock-data"
import { Company } from "@/types"

export default function CompaniesPage() {
    const [searchQuery, setSearchQuery] = useState("")
    const [statusFilter, setStatusFilter] = useState<string>("all")
    const [sortField, setSortField] = useState<keyof Company>("name")
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc")

    // Filtering and Sorting logic
    const filteredCompanies = useMemo(() => {
        return MOCK_COMPANIES.filter((company) => {
            const matchesSearch =
                company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                company.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                company.domain.toLowerCase().includes(searchQuery.toLowerCase())

            const matchesStatus = statusFilter === "all" || company.status === statusFilter

            return matchesSearch && matchesStatus
        }).sort((a, b) => {
            const fieldA = a[sortField] || ""
            const fieldB = b[sortField] || ""

            if (fieldA < fieldB) return sortDirection === "asc" ? -1 : 1
            if (fieldA > fieldB) return sortDirection === "asc" ? 1 : -1
            return 0
        })
    }, [searchQuery, statusFilter, sortField, sortDirection])

    const toggleSort = (field: keyof Company) => {
        if (sortField === field) {
            setSortDirection(sortDirection === "asc" ? "desc" : "asc")
        } else {
            setSortField(field)
            setSortDirection("asc")
        }
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-muted/20">
            {/* Header Area */}
            <header className="border-b bg-primary text-primary-foreground px-6 py-8 flex flex-col gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Companies</h1>
                    <p className="text-sm text-primary-foreground/80 mt-1">
                        Search and discover potential investment targets.
                    </p>
                </div>

                {/* Search and Filters */}
                <div className="flex items-center gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search by name, domain, or description..."
                            className="pl-8"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <Button variant="outline" className="gap-2">
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                    </Button>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-auto p-6">
                <div className="rounded-md border bg-background shadow-sm">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>
                                    <Button variant="ghost" onClick={() => toggleSort("name")} className="-ml-4 font-semibold">
                                        Company Name <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </Button>
                                </TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Industry</TableHead>
                                <TableHead>
                                    <Button variant="ghost" onClick={() => toggleSort("status")} className="-ml-4 font-semibold">
                                        Status <ArrowUpDown className="ml-2 h-4 w-4" />
                                    </Button>
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredCompanies.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={4} className="h-24 text-center">
                                        No results found.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                filteredCompanies.map((company) => (
                                    <TableRow key={company.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                                        <TableCell className="font-medium">
                                            <Link href={`/companies/${company.id}`} className="block hover:underline">
                                                {company.name}
                                                <div className="text-xs text-muted-foreground font-normal mt-1">{company.domain}</div>
                                            </Link>
                                        </TableCell>
                                        <TableCell className="max-w-[300px] truncate" title={company.description}>
                                            {company.description}
                                        </TableCell>
                                        <TableCell>{company.industry}</TableCell>
                                        <TableCell>
                                            <Badge variant={company.status === "active" ? "default" : "secondary"}>
                                                {company.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </div>
                <div className="mt-4 flex items-center justify-between px-2 text-sm text-muted-foreground">
                    Showing {filteredCompanies.length} companies
                </div>
            </main>
        </div>
    )
}
