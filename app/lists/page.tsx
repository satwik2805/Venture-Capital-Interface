"use client"

import { useState } from "react"
import Link from "next/link"
import { Download, Plus, List as ListIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { CompanyList } from "@/types"
import { MOCK_COMPANIES } from "@/lib/mock-data"

export default function ListsPage() {
    const [lists, setLists] = useLocalStorage<CompanyList[]>("vc-lists", [])
    const [newListName, setNewListName] = useState("")

    const handleCreateList = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newListName.trim()) return

        const newList: CompanyList = {
            id: crypto.randomUUID(),
            name: newListName.trim(),
            companyIds: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        }

        setLists([...lists, newList])
        setNewListName("")
    }

    const handleDeleteList = (id: string) => {
        setLists(lists.filter(list => list.id !== id))
    }

    const exportList = (list: CompanyList, format: 'json' | 'csv') => {
        const companiesInList = MOCK_COMPANIES.filter(c => list.companyIds.includes(c.id))

        let content = ""
        let mimeType = ""
        let extension = format

        if (format === 'json') {
            content = JSON.stringify(companiesInList, null, 2)
            mimeType = "application/json"
        } else {
            // Basic CSV export
            const headers = ["ID", "Name", "URL", "Industry", "Status"]
            const rows = companiesInList.map(c =>
                [c.id, `"${c.name}"`, c.url, `"${c.industry}"`, c.status].join(",")
            )
            content = [headers.join(","), ...rows].join("\n")
            mimeType = "text/csv"
        }

        const blob = new Blob([content], { type: mimeType })
        const url = URL.createObjectURL(blob)
        const a = document.createElement("a")
        a.href = url
        a.download = `${list.name.toLowerCase().replace(/\s+/g, '-')}-export.${extension}`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-muted/20">
            <header className="border-b bg-primary text-primary-foreground px-6 py-8">
                <h1 className="text-2xl font-bold tracking-tight">Lists</h1>
                <p className="text-sm text-primary-foreground/80 mt-1">
                    Manage your saved company lists and export them for external analysis.
                </p>
            </header>

            <main className="flex-1 overflow-auto p-6 max-w-5xl mx-auto w-full space-y-8">
                <section className="bg-card rounded-xl border p-6 shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 text-card-foreground">Create New List</h2>
                    <form onSubmit={handleCreateList} className="flex gap-3 max-w-md">
                        <Input
                            placeholder="e.g. Q3 AI SaaS Targets"
                            value={newListName}
                            onChange={(e) => setNewListName(e.target.value)}
                        />
                        <Button type="submit" disabled={!newListName.trim()}>
                            <Plus className="h-4 w-4 mr-2" />
                            Create
                        </Button>
                    </form>
                </section>

                <section className="space-y-4">
                    <h2 className="text-lg font-semibold text-foreground">Your Lists</h2>

                    {lists.length === 0 ? (
                        <div className="text-center py-12 border border-dashed rounded-xl bg-muted/30">
                            <ListIcon className="h-10 w-10 mx-auto text-muted-foreground opacity-50 mb-3" />
                            <p className="text-muted-foreground">You haven't created any lists yet.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {lists.map(list => (
                                <div key={list.id} className="bg-card rounded-xl border p-5 shadow-sm flex flex-col h-full">
                                    <div className="flex-1">
                                        <h3 className="font-medium text-lg text-card-foreground">{list.name}</h3>
                                        <p className="text-sm text-muted-foreground mt-1">
                                            {list.companyIds.length} {list.companyIds.length === 1 ? 'company' : 'companies'}
                                        </p>
                                        <p className="text-xs text-muted-foreground mt-3">
                                            Created: {new Date(list.createdAt).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <div className="mt-6 pt-4 border-t flex items-center justify-between gap-2">
                                        <div className="flex gap-2">
                                            <Button size="sm" variant="outline" onClick={() => exportList(list, 'csv')} disabled={list.companyIds.length === 0} title="Export CSV">
                                                CSV <Download className="h-3 w-3 ml-1" />
                                            </Button>
                                            <Button size="sm" variant="outline" onClick={() => exportList(list, 'json')} disabled={list.companyIds.length === 0} title="Export JSON">
                                                JSON <Download className="h-3 w-3 ml-1" />
                                            </Button>
                                        </div>
                                        <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10 hover:text-destructive" onClick={() => handleDeleteList(list.id)}>
                                            Delete
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </main>
        </div>
    )
}
