import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'
import * as cheerio from 'cheerio'


export async function POST(request: Request) {
    try {
        const { url, companyName } = await request.json()

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 })
        }

        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_api_key_here') {
            return NextResponse.json({
                error: 'GEMINI_API_KEY is missing or invalid. Please add a valid key to .env.local'
            }, { status: 500 })
        }

        // Initialize the Gemini client
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

        // 1. Fetch website content
        console.log(`Fetching content from: ${url}`)

        // We add a realistic user agent to avoid basic blocks
        const fetchResponse = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
            },
            signal: AbortSignal.timeout(10000) // 10 second timeout for fetch
        }).catch(err => {
            console.error("Fetch failed:", err)
            throw new Error(`Failed to fetch the website: ${err.message}`)
        })

        if (!fetchResponse.ok) {
            throw new Error(`Website returned status ${fetchResponse.status}`)
        }

        const html = await fetchResponse.text()

        // 2. Parse HTML and extract raw text securely with Cheerio
        const $ = cheerio.load(html)

        // Remove unnecessary noisy elements that consume tokens
        $('script, style, noscript, iframe, img, svg, video, audio, link, meta').remove()

        // Extract visible text, normalize whitespace
        const rawText = $('body').text().replace(/\s+/g, ' ').trim()

        // Limit text to avoid exceeding token limits (appx 15k chars is very safe for flash)
        const textContent = rawText.slice(0, 15000)

        if (!textContent || textContent.length < 50) {
            throw new Error('Extracted text is too short or empty. The site might be an SPA requiring a real browser to render.')
        }

        // 3. Ask Gemini to extract structured signals using JSON schema
        console.log(`Calling Gemini to extract signals for ${companyName || 'company'}`)

        const prompt = `
Analyze the following text extracted from the corporate website of "${companyName || 'the company'}".
Extract the following exact structured information:
1. summary: A 1-2 sentence high-level summary of the company.
2. whatTheyDo: An array of 3-6 bullet points detailing their core products, services, or value propositions.
3. keywords: An array of 5-10 technical or industry keywords directly relevant to them.
4. derivedSignals: An array of 2-4 signals inferred from the text (e.g., "Hiring engineers", "Recently launched new product", "Enterprise focus", "SOC2 Compliant").

Respond ONLY with valid JSON matching this exact structure, with no markdown formatting or backticks around it:
{
  "summary": "...",
  "whatTheyDo": ["...", "..."],
  "keywords": ["...", "..."],
  "derivedSignals": ["...", "..."]
}

Website Text:
${textContent}
`

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.1, // Keep it deterministic
                responseMimeType: "application/json"
            }
        })

        let responseText = response.text
        if (!responseText) {
            throw new Error("Gemini returned an empty response")
        }

        // Remove markdown formatting if Gemini included it despite instructions
        responseText = responseText.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()

        // Parse the JSON. Gemini guarantees it if responseMimeType is set.
        let extractedData
        try {
            extractedData = JSON.parse(responseText)
        } catch (e) {
            console.error("Gemini returned invalid JSON:", responseText)
            throw new Error("Failed to parse structured data from AI.")
        }

        // 4. Return standard EnrichmentData payload
        const enrichedPayload = {
            summary: extractedData.summary || "No summary available.",
            whatTheyDo: Array.isArray(extractedData.whatTheyDo) ? extractedData.whatTheyDo : ["No details available."],
            keywords: Array.isArray(extractedData.keywords) ? extractedData.keywords : [],
            derivedSignals: Array.isArray(extractedData.derivedSignals) ? extractedData.derivedSignals : [],
            sources: [
                {
                    url: url,
                    timestamp: new Date().toISOString() // ISO timestamp of scrape
                }
            ]
        }

        return NextResponse.json(enrichedPayload)

    } catch (error: any) {
        console.error('Enrichment Error:', error)
        return NextResponse.json(
            { error: error.message || 'An unexpected error occurred during enrichment.' },
            { status: 500 }
        )
    }
}
