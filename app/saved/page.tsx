"use client"

import { useState } from "react"
import { Search, Bookmark, Trash2, Play } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useLocalStorage } from "@/hooks/use-local-storage"
import { SavedSearch } from "@/types"

export default function SavedSearchesPage() {
    const [savedSearches, setSavedSearches] = useLocalStorage<SavedSearch[]>("vc-saved-searches", [])
    const [newSearchName, setNewSearchName] = useState("")
    const [newSearchQuery, setNewSearchQuery] = useState("")
    const [newSearchNotes, setNewSearchNotes] = useState("")
    const [editingNoteId, setEditingNoteId] = useState<string | null>(null)
    const [editNoteContent, setEditNoteContent] = useState("")

    const handleSaveSearch = (e: React.FormEvent) => {
        e.preventDefault()
        if (!newSearchName.trim() || !newSearchQuery.trim()) return

        const newSearch: SavedSearch = {
            id: crypto.randomUUID(),
            name: newSearchName.trim(),
            query: newSearchQuery.trim(),
            filters: {}, // Mock filters for now
            notes: newSearchNotes.trim(),
            createdAt: new Date().toISOString()
        }

        setSavedSearches([...savedSearches, newSearch])
        setNewSearchName("")
        setNewSearchQuery("")
        setNewSearchNotes("")
    }

    const handleSaveNote = (id: string) => {
        setSavedSearches(savedSearches.map(s =>
            s.id === id ? { ...s, notes: editNoteContent } : s
        ))
        setEditingNoteId(null)
    }

    const handleDeleteSearch = (id: string) => {
        setSavedSearches(savedSearches.filter(s => s.id !== id))
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-muted/20">
            <header className="border-b bg-primary text-primary-foreground px-6 py-8">
                <h1 className="text-2xl font-bold tracking-tight">Saved Searches</h1>
                <p className="text-sm text-primary-foreground/80 mt-1">
                    Quickly access your frequent queries and filtering criteria.
                </p>
            </header>

            <main className="flex-1 overflow-auto p-6 max-w-4xl mx-auto w-full space-y-8">
                {/* Helper UI to mock saving a search from this page for testing */}
                <section className="bg-card rounded-xl border p-6 shadow-sm">
                    <h2 className="text-lg font-semibold mb-4 text-card-foreground">Save a New Search (Test Utility)</h2>
                    <form onSubmit={handleSaveSearch} className="grid sm:grid-cols-2 gap-4 items-end">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Search Name</label>
                            <Input
                                placeholder="e.g. AI Startups in CA"
                                value={newSearchName}
                                onChange={(e) => setNewSearchName(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Query String</label>
                            <Input
                                placeholder="e.g. artificial intelligence"
                                value={newSearchQuery}
                                onChange={(e) => setNewSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2 sm:col-span-2">
                            <label className="text-sm font-medium">Notes (Optional)</label>
                            <Textarea
                                placeholder="Add any context or reminders about this search..."
                                value={newSearchNotes}
                                onChange={(e) => setNewSearchNotes(e.target.value)}
                                className="resize-none"
                                rows={2}
                            />
                        </div>
                        <Button type="submit" disabled={!newSearchName.trim() || !newSearchQuery.trim()} className="sm:col-span-2">
                            <Bookmark className="h-4 w-4 mr-2" />
                            Save Search
                        </Button>
                    </form>
                </section>

                <section className="space-y-4">
                    <h2 className="text-lg font-semibold text-foreground">Your Saved Searches</h2>

                    {savedSearches.length === 0 ? (
                        <div className="text-center py-12 border border-dashed rounded-xl bg-muted/30">
                            <Search className="h-10 w-10 mx-auto text-muted-foreground opacity-50 mb-3" />
                            <p className="text-muted-foreground">You don't have any saved searches yet.</p>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {savedSearches.map(search => (
                                <div key={search.id} className="bg-card rounded-xl border p-4 shadow-sm flex items-center justify-between gap-4 transition-colors hover:border-primary/50">
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-semibold text-card-foreground truncate">{search.name}</h3>
                                        <div className="flex items-center gap-3 mt-1">
                                            <code className="text-xs bg-muted px-1.5 py-0.5 rounded text-muted-foreground">"{search.query}"</code>
                                            <span className="text-xs text-muted-foreground border-l pl-3">
                                                {new Date(search.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        {editingNoteId === search.id ? (
                                            <div className="mt-3 flex gap-2">
                                                <Input
                                                    value={editNoteContent}
                                                    onChange={(e) => setEditNoteContent(e.target.value)}
                                                    className="h-8 text-sm"
                                                    placeholder="Add a note..."
                                                    autoFocus
                                                    onKeyDown={(e: React.KeyboardEvent) => e.key === 'Enter' && handleSaveNote(search.id)}
                                                />
                                                <Button size="sm" onClick={() => handleSaveNote(search.id)}>Save</Button>
                                                <Button size="sm" variant="ghost" onClick={() => setEditingNoteId(null)}>Cancel</Button>
                                            </div>
                                        ) : (
                                            <div className="mt-3 text-sm text-muted-foreground break-words group cursor-pointer hover:text-foreground transition-colors"
                                                onClick={() => { setEditingNoteId(search.id); setEditNoteContent(search.notes || ""); }}>
                                                {search.notes ? (
                                                    <p>{search.notes}</p>
                                                ) : (
                                                    <p className="italic opacity-50">Click to add a note...</p>
                                                )}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <Button variant="outline" size="sm" onClick={() => window.location.href = `/companies?q=${encodeURIComponent(search.query)}`}>
                                            <Play className="h-4 w-4 mr-2" />
                                            Run
                                        </Button>
                                        <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/10" onClick={() => handleDeleteSearch(search.id)}>
                                            <Trash2 className="h-4 w-4" />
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
