"use client"

import { Building2, Moon, Sun, Settings, Search } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"

import { Input } from "@/components/ui/input"

export function Navbar() {

    return (
        <div className="flex h-16 w-full items-center justify-between border-b bg-blue-50 dark:bg-background px-4">
            <div className="flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2 font-semibold">
                    <div className="rounded-lg bg-primary p-1">
                        <Building2 className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl leading-none">VC Intelligence</span>
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-medium mt-1">The Private Market Bloomberg</span>
                    </div>
                </Link>
            </div>

            <nav className="hidden md:flex items-center gap-4 absolute left-1/2 -translate-x-1/2">
                <Link href="/companies" className="text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-4 py-2 rounded-full shadow-sm">Companies</Link>
                <Link href="/lists" className="text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-4 py-2 rounded-full shadow-sm">Lists</Link>
                <Link href="/saved" className="text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors px-4 py-2 rounded-full shadow-sm">Saved Searches</Link>
            </nav>

            <div className="flex items-center gap-4">
                <div className="relative hidden md:block">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        type="search"
                        placeholder="Global search..."
                        className="w-64 bg-background pl-8"
                    />
                </div>
            </div>
        </div>
    )
}
