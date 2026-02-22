"use client"

import { motion, Variants } from "framer-motion"
import Image from "next/image"
import { ArrowRight, Building2, LayoutGrid, Bookmark } from "lucide-react"

import { Button } from "@/components/ui/button"
import Link from "next/link"

const fadeUp: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
}

const stagger: Variants = {
    visible: { transition: { staggerChildren: 0.2 } }
}

export default function Home() {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    return (
        <main className="flex-1 overflow-y-auto w-full scroll-smooth">
            {/* HERO SECTION */}
            <section className="relative w-full h-[85vh] flex flex-col items-center justify-center overflow-hidden">
                <div className="absolute inset-0 -z-10">
                    <Image
                        src="/images/nasa-Q1p7bh3SHj8-unsplash.jpg"
                        alt="Abstract finance"
                        fill
                        className="object-cover object-center opacity-70"
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/40 to-background" />
                </div>

                <motion.div
                    initial="hidden"
                    animate="visible"
                    variants={stagger}
                    className="max-w-4xl mx-auto px-6 text-center z-10 space-y-8"
                >
                    <motion.h1
                        variants={fadeUp}
                        className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tighter text-foreground"
                    >
                        Intelligence, <br />
                        <span className="text-muted-foreground">redefined.</span>
                    </motion.h1>

                    <motion.p
                        variants={fadeUp}
                        className="text-lg md:text-2xl text-muted-foreground max-w-2xl mx-auto font-medium"
                    >
                        Discover, enrich, and track the next generation of industry-defining companies with unparalleled precision.
                    </motion.p>

                    <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
                        <Button size="lg" className="rounded-full px-8 text-base font-medium h-14" onClick={() => scrollToSection('features')}>
                            Explore Features
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </motion.div>
                </motion.div>
            </section>

            {/* FEATURES SHOWCASE */}
            <div id="features" className="bg-background pt-16">

                {/* 1. COMPANIES */}
                <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto border-b">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
                    >
                        <div className="order-2 lg:order-1 relative aspect-[4/3] w-full max-w-xl mx-auto lg:max-w-none rounded-[2rem] overflow-hidden border bg-muted/20">
                            <Image
                                src="/images/conny-schneider-xuTJZ7uD7PI-unsplash.jpg"
                                alt="Companies Data"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.5)] pointer-events-none" />
                        </div>
                        <div className="order-1 lg:order-2 space-y-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                <Building2 className="h-4 w-4" /> Comprehensive Data
                            </div>
                            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
                                Deep Company Intelligence
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Dive deep into the private markets. Access enriched profiles, funding rounds, founder details, and AI-driven growth signals for millions of companies.
                            </p>
                            <Button size="lg" className="rounded-full px-8 text-base font-medium h-12 mt-4" asChild>
                                <Link href="/companies">
                                    Search Companies
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                </section>

                {/* 2. LISTS */}
                <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto border-b bg-muted/5">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
                    >
                        <div className="space-y-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                <LayoutGrid className="h-4 w-4" /> Watchlists
                            </div>
                            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
                                Curate Your Deal Flow
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Build custom tracking lists to monitor the companies you care about most. Organize prospects by thesis, stage, or geography and never miss a critical update.
                            </p>
                            <Button size="lg" className="rounded-full px-8 text-base font-medium h-12 mt-4" asChild>
                                <Link href="/lists">
                                    Manage Lists
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                        <div className="relative aspect-[4/3] w-full max-w-xl mx-auto lg:max-w-none rounded-[2rem] overflow-hidden border bg-background flex items-center justify-center shadow-xl">
                            <div className="text-center p-8 border border-dashed rounded-xl bg-muted/20 w-3/4 max-w-sm">
                                <LayoutGrid className="h-12 w-12 mx-auto text-primary/50 mb-4" />
                                <div className="h-4 bg-muted rounded w-3/4 mx-auto mb-2"></div>
                                <div className="h-3 bg-muted/60 rounded w-1/2 mx-auto"></div>
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* 3. SAVED SEARCHES */}
                <section className="py-24 px-6 lg:px-12 max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
                    >
                        <div className="order-2 lg:order-1 relative aspect-[4/3] w-full max-w-xl mx-auto lg:max-w-none rounded-[2rem] overflow-hidden border bg-background flex items-center justify-center shadow-xl">
                            <div className="w-3/4 max-w-sm space-y-3">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="p-4 border rounded-xl bg-muted/10 flex items-center gap-4">
                                        <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                                            <Bookmark className="h-4 w-4 text-primary" />
                                        </div>
                                        <div className="space-y-1 flex-1">
                                            <div className="h-3 bg-muted rounded w-3/4"></div>
                                            <div className="h-2 bg-muted/60 rounded w-1/2"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="order-1 lg:order-2 space-y-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                                <Bookmark className="h-4 w-4" /> Saved Intelligence
                            </div>
                            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
                                Automate Sourcing
                            </h2>
                            <p className="text-lg text-muted-foreground leading-relaxed">
                                Save complex queries and filter criteria to rapidly surface new companies matching your exact investment thesis as soon as they enter our database.
                            </p>
                            <Button size="lg" className="rounded-full px-8 text-base font-medium h-12 mt-4" asChild>
                                <Link href="/saved">
                                    View Saved Searches
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                </section>

                {/* FOOTER CALL TO ACTION */}
                <section className="relative py-32 text-center px-6 overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src="/images/nasa-Q1p7bh3SHj8-unsplash.jpg"
                            alt="Space background"
                            fill
                            className="object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-[#2f5671]/70" />
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="max-w-3xl mx-auto space-y-8 relative z-10"
                    >
                        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight drop-shadow-md" style={{ color: "white" }}>
                            Ready to shape the future?
                        </h2>
                        <Button size="lg" className="rounded-full px-8 h-14 text-base font-medium mt-4 bg-white text-[#2f5671] hover:bg-white/90 shadow-lg" asChild>
                            <Link href="/companies">Get Started</Link>
                        </Button>
                    </motion.div>
                </section>

                {/* FOOTER */}
                <footer className="border-t bg-background py-12 px-6">
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                        <div className="flex items-center gap-2">
                            <div className="rounded-lg bg-primary p-1">
                                <Building2 className="h-6 w-6 text-primary-foreground" />
                            </div>
                            <span className="font-semibold text-xl">VC Intelligence</span>
                        </div>
                        <div className="text-center md:text-left text-sm text-muted-foreground">
                            <p>Contact us for enterprise pricing and API access.</p>
                            <a href="mailto:satwik.sortur@gmail.com" className="text-primary hover:underline font-medium mt-1 inline-block">
                                satwik.sortur@gmail.com
                            </a>
                        </div>
                        <div className="text-center md:text-right text-sm text-muted-foreground">
                            <p>&copy; {new Date().getFullYear()} VC Intelligence.</p>
                            <p>All rights reserved.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </main>
    )
}
