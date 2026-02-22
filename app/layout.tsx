import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import { Navbar } from '@/components/navbar'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Investor Centre',
    description: 'Find your next investment',
}

import { Sidebar } from '@/components/sidebar'

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={inter.className}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="light"
                    forcedTheme="light"
                    disableTransitionOnChange
                >
                    <div className="flex flex-col h-screen overflow-hidden bg-background">
                        <Navbar />
                        <div className="flex flex-1 overflow-hidden">
                            <Sidebar />
                            <div className="flex-1 flex flex-col overflow-hidden">
                                {children}
                            </div>
                        </div>
                    </div>
                </ThemeProvider>
            </body>
        </html>
    )
}
