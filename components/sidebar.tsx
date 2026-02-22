"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, LayoutGrid, Bookmark, Search, ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export function Sidebar() {
    const pathname = usePathname()
    const [isCollapsed, setIsCollapsed] = useState(false)

    const navItems = [
        { href: "/companies", label: "Companies", icon: Building2 },
        { href: "/lists", label: "Lists", icon: LayoutGrid },
        { href: "/saved", label: "Saved Searches", icon: Bookmark },
    ]

    if (pathname === "/") {
        return null;
    }

    return (
        <div className={cn(
            "flex flex-col border-r border-[#7aa1c4]/30 bg-[#9ccfdf] text-[#2f5671] transition-all duration-300 relative z-20",
            isCollapsed ? "w-16" : "w-64"
        )}>
            <Button
                variant="ghost"
                size="icon"
                className="absolute -right-4 top-4 z-10 h-8 w-8 rounded-full border bg-background/80 shadow-sm hover:bg-muted hidden md:flex backdrop-blur-md"
                onClick={() => setIsCollapsed(!isCollapsed)}
            >
                {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
            </Button>

            <div className="flex-1 overflow-auto py-4 overflow-x-hidden pt-6">
                {!isCollapsed ? (
                    <div className="px-4 pb-4">
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Global search..."
                                className="w-full bg-background pl-8"
                            />
                        </div>
                    </div>
                ) : (
                    <div className="px-4 pb-4 flex justify-center">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Search className="h-4 w-4 text-muted-foreground" />
                        </Button>
                    </div>
                )}

                <nav className="space-y-1 px-2">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href)
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-white/50 hover:text-[#2f5671]",
                                    isActive ? "bg-white/60 text-[#2f5671] shadow-sm" : "text-[#2f5671]/80",
                                    isCollapsed ? "justify-center" : "gap-3"
                                )}
                                title={isCollapsed ? item.label : undefined}
                            >
                                <item.icon className="h-4 w-4 flex-shrink-0" />
                                {!isCollapsed && <span className="truncate">{item.label}</span>}
                            </Link>
                        )
                    })}
                </nav>
            </div>

            <div className="border-t p-4">
                <div className={cn("flex items-center", isCollapsed ? "justify-center" : "gap-3")}>
                    <div className="h-8 w-8 flex-shrink-0 rounded-full bg-muted flex items-center justify-center">
                        <span className="text-xs font-medium">U</span>
                    </div>
                    {!isCollapsed && (
                        <div className="flex flex-col truncate">
                            <span className="text-sm font-medium">User</span>
                            <span className="text-xs text-muted-foreground">Analyst</span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
