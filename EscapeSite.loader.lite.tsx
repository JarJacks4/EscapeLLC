// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (media/site/escape-site.js in the Escape media bucket) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-12-04 (lite: legal pages carry their title and summary only)
import * as React from "react"
import * as JSX from "react/jsx-runtime"
import * as Framer from "framer"
import * as Motion from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const BUNDLE = "https://storage.googleapis.com/escape-self-care-505618-escape-media/web/site/escape-site.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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"
const NAV = "<nav aria-label=\"Escape pages\"><a href=\"/\">Home</a> &#183; <a href=\"/lucille-ai\">Lucille AI</a> &#183; <a href=\"/community\">Marketplace</a> &#183; <a href=\"/pricing\">Pricing</a> &#183; <a href=\"/innerverse\">Innerverse</a> &#183; <a href=\"/beta-test\">App testing</a> &#183; <a href=\"/demo-app\">App demo</a></nav>"
const FOOT = "<footer><p><a href=\"/privacy-policy\">Privacy Policy</a> &#183; <a href=\"/consumer-health-data\">Consumer Health Data</a> &#183; <a href=\"/terms\">Terms of Service</a> &#183; <a href=\"/safety\">Safety</a> &#183; <a href=\"/cookie-policy\">Cookie Policy</a> &#183; <a href=\"/delete-account\">Delete your account</a></p><p><a href=\"https://discord.gg/WnASA2SfA\">Discord</a> &#183; <a href=\"https://escape-influencer.web.app/\">Influencer program</a> &#183; <a href=\"https://www.indiegogo.com/\">Back us on Indiegogo</a> &#183; <a href=\"mailto:hello@escapeapp.ai\">Contact</a> &#183; <a href=\"https://apps.apple.com/app/escape-ai-self-care-companion/id6751171187\">Download on the App Store</a> &#183; <a href=\"https://www.instagram.com/escapeselfcare\">Instagram</a> &#183; <a href=\"https://www.tiktok.com/@escapeselfcare\">TikTok</a> &#183; <a href=\"https://www.facebook.com/profile.php?id=61596011750533\">Facebook</a> &#183; <a href=\"https://www.linkedin.com/company/escapeappai/\">LinkedIn</a></p><p>Escape is a self-care app from Escape Enterprises LLC. It is not therapy or medical care.</p></footer>"

// Public paths -> page. Both the Framer page names and the site's own route names are listed.
const PATH_KEY: Record<string, string> = {
    "/": "home", "/home": "home", "/lucille-ai": "lucille", "/community": "marketplace", "/marketplace": "marketplace",
    "/pricing": "pricing", "/innerverse": "innerverse", "/beta-test": "beta", "/app-testing": "beta",
    "/demo-app": "demo", "/app-demo": "demo", "/privacy-policy": "privacy", "/consumer-health-data": "health",
    "/terms": "terms", "/safety": "safety", "/delete-account": "deleteAccount", "/cookie-policy": "cookies",
}
const cleanPath = (s: any) => (typeof s === "string" ? s.replace(/[?#].*$/, "").replace(/\/+$/, "") || "/" : "")

// ---- unpack: base64 -> raw inflate (RFC 1951) -> text. No browser or Node APIs, so it also runs when Framer pre-renders the page. ----
const B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"
const LBASE = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258]
const LEXT = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0]
const DBASE = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577]
const DEXT = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13]
const CLORDER = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]

const B64T: number[] = []
for (let i = 0; i < 64; i++) B64T[B64.charCodeAt(i)] = i

function unpack(s: string): string {
    const src: number[] = []
    let acc = 0, nb = 0
    for (let i = 0; i < s.length; i++) {
        const v = B64T[s.charCodeAt(i)]
        if (v === undefined) continue
        acc = (acc << 6) | v; nb += 6
        if (nb >= 8) { nb -= 8; src.push((acc >> nb) & 255); acc &= (1 << nb) - 1 }
    }
    let pos = 0, buf = 0, cnt = 0
    const out: number[] = []
    const bits = (n: number) => {
        while (cnt < n) {
            if (pos >= src.length) throw new Error("short")
            buf |= src[pos++] << cnt; cnt += 8
        }
        const v = buf & ((1 << n) - 1)
        buf >>>= n; cnt -= n
        return v
    }
    const table = (lens: number[]) => {
        const count: number[] = [], offs: number[] = [], symbol: number[] = []
        for (let i = 0; i < 16; i++) count[i] = 0
        for (let i = 0; i < lens.length; i++) count[lens[i]]++
        count[0] = 0
        offs[0] = 0; offs[1] = 0
        for (let i = 1; i < 15; i++) offs[i + 1] = offs[i] + count[i]
        for (let i = 0; i < lens.length; i++) if (lens[i]) symbol[offs[lens[i]]++] = i
        return { count, symbol }
    }
    const decode = (h: { count: number[]; symbol: number[] }) => {
        let code = 0, first = 0, index = 0
        for (let len = 1; len <= 15; len++) {
            if (cnt === 0) {
                if (pos >= src.length) throw new Error("short")
                buf = src[pos++]; cnt = 8
            }
            code |= buf & 1; buf >>>= 1; cnt--
            const c = h.count[len]
            if (code - c < first) return h.symbol[index + (code - first)]
            index += c; first += c; first <<= 1; code <<= 1
        }
        throw new Error("code")
    }
    let last = 0
    do {
        last = bits(1)
        const type = bits(2)
        if (type === 0) {
            buf = 0; cnt = 0
            if (pos + 4 > src.length) throw new Error("short")
            const len = src[pos] | (src[pos + 1] << 8)
            pos += 4
            if (pos + len > src.length) throw new Error("short")
            for (let i = 0; i < len; i++) out.push(src[pos++])
        } else if (type === 1 || type === 2) {
            let lit, dist
            if (type === 1) {
                const l: number[] = []
                for (let i = 0; i < 288; i++) l[i] = i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8
                const d: number[] = []
                for (let i = 0; i < 30; i++) d[i] = 5
                lit = table(l); dist = table(d)
            } else {
                const nlen = bits(5) + 257, ndist = bits(5) + 1, ncode = bits(4) + 4
                const cl: number[] = []
                for (let i = 0; i < 19; i++) cl[i] = 0
                for (let i = 0; i < ncode; i++) cl[CLORDER[i]] = bits(3)
                const ch = table(cl)
                const lens: number[] = []
                while (lens.length < nlen + ndist) {
                    const sym = decode(ch)
                    if (sym < 16) lens.push(sym)
                    else {
                        let prev = 0, rep = 0
                        if (sym === 16) { if (!lens.length) throw new Error("rep"); prev = lens[lens.length - 1]; rep = 3 + bits(2) }
                        else if (sym === 17) rep = 3 + bits(3)
                        else rep = 11 + bits(7)
                        while (rep--) lens.push(prev)
                    }
                }
                lit = table(lens.slice(0, nlen)); dist = table(lens.slice(nlen, nlen + ndist))
            }
            for (;;) {
                const sym = decode(lit)
                if (sym < 256) out.push(sym)
                else if (sym === 256) break
                else {
                    const k = sym - 257
                    if (k > 28) throw new Error("len")
                    const len = LBASE[k] + bits(LEXT[k])
                    const ds = decode(dist)
                    if (ds > 29) throw new Error("dist")
                    const start = out.length - (DBASE[ds] + bits(DEXT[ds]))
                    if (start < 0) throw new Error("far")
                    for (let j = 0; j < len; j++) out.push(out[start + j])
                }
            }
        } else throw new Error("type")
    } while (!last)
    let text = ""
    for (let i = 0; i < out.length; i += 4096) text += String.fromCharCode.apply(null, out.slice(i, i + 4096) as any)
    return text
}

let pages: Record<string, string> | null = null
/** The readable HTML for one page: its text, then the site links. Empty if anything goes wrong. */
function pageHtml(key: string): string {
    if (!pages) {
        pages = {}
        try {
            for (const line of unpack(PACKED).split("\n")) { const i = line.indexOf("\t"); if (i > 0) pages[line.slice(0, i)] = line.slice(i + 1) }
        } catch (e) { pages = {} }
    }
    const body = pages[key] || pages.home
    return body ? "<main>" + body + "</main>" + NAV + FOOT : ""
}

/** True in the browser when the published HTML already holds the page text (Framer pre-rendered it). */
function textAlreadyInPage(): boolean {
    try {
        const el = typeof document !== "undefined" ? document.querySelector(".esc-pre-text") : null
        return !!(el && el.firstChild)
    } catch (e) { return false }
}

const CSS =
    ".esc-pre{width:100%;background:#0B1230;color:#E6EAF4;font:16px/1.6 system-ui,-apple-system,'Segoe UI',sans-serif;-webkit-text-size-adjust:100%}" +
    ".esc-pre-cover{min-height:100vh;display:grid;place-items:center;font-size:14px}" +
    ".esc-pre-text{box-sizing:border-box;max-width:760px;margin:0 auto;padding:40px 20px 72px}" +
    ".esc-pre-text h1{font-size:32px;line-height:1.2;margin:8px 0 14px;font-weight:600}" +
    ".esc-pre-text h2{font-size:23px;line-height:1.3;margin:36px 0 10px;font-weight:600}" +
    ".esc-pre-text h3{font-size:18px;line-height:1.35;margin:22px 0 6px;font-weight:600}" +
    ".esc-pre-text p,.esc-pre-text ul,.esc-pre-text ol{margin:0 0 12px}" +
    ".esc-pre-text ul,.esc-pre-text ol{padding-left:22px}" +
    ".esc-pre-text li{margin:0 0 4px}" +
    ".esc-pre-text a{color:#F2D79B;text-decoration:underline}" +
    ".esc-pre-text nav,.esc-pre-text footer{font-size:14px;line-height:1.9;margin-top:36px;padding-top:18px;border-top:1px solid rgba(230,234,244,.18)}" +
    ".esc-pre-note{box-sizing:border-box;max-width:760px;margin:0 auto;padding:24px 20px 0;font-size:14px;opacity:.75}" +
    "@media (scripting:none){.esc-pre-cover{display:none!important}}"

interface SiteProps { startPage: string; gateFirst: boolean; pageTitles: boolean; bundleUrl: string }

let modP: Promise<any> | null = null
function load(url: string) {
    if (modP) return modP
    modP = new Promise((resolve, reject) => {
        const w = window as any
        if (w.__escapeSiteFactory) return resolve(w.__escapeSiteFactory(React, Framer, Motion, JSX))
        const s = document.createElement("script")
        s.src = url + (url.includes("?") ? "&" : "?") + "v=" + Math.floor(Date.now() / 3600000)
        s.async = true
        s.onload = () => (w.__escapeSiteFactory ? resolve(w.__escapeSiteFactory(React, Framer, Motion, JSX)) : reject(new Error("bundle loaded but no factory")))
        s.onerror = () => reject(new Error("could not load " + url))
        document.head.appendChild(s)
    })
    return modP
}

// Framer's own router, when it is there: it knows which page is being rendered, also while Framer pre-renders.
const useFramerRouter: any = (Framer as any).useRouter
const useFramerRouteId: any = (Framer as any).useCurrentRouteId
function useRoutePage(): string {
    let key = ""
    try {
        const router = typeof useFramerRouter === "function" ? useFramerRouter() : null
        const id = typeof useFramerRouteId === "function" ? useFramerRouteId() : router && router.currentRouteId
        const route = router && router.routes && id ? router.routes[id] : null
        key = PATH_KEY[cleanPath(route && route.path)] || ""
    } catch (e) { key = "" }
    return key
}

/** @framerSupportedLayoutWidth any @framerSupportedLayoutHeight any */
export default function EscapeSite(p: SiteProps) {
    const [Site, setSite] = React.useState<any>(null)
    const [err, setErr] = React.useState("")
    const routePage = useRoutePage()
    const [inPage] = React.useState(textAlreadyInPage)
    React.useEffect(() => {
        let on = true
        load(p.bundleUrl || BUNDLE).then((m) => { if (on) setSite(() => m.default) }, (e) => { if (on) setErr(String((e && e.message) || e)) })
        return () => { on = false }
    }, [p.bundleUrl])
    const canvas = RenderTarget.current() === RenderTarget.canvas
    if (Site) {
        // The address decides the page: a component left on "Home" still shows Pricing on /pricing, and the orb gate only opens the home page.
        const here = canvas || typeof window === "undefined" ? "" : cleanPath(window.location.pathname)
        const fromPath = here && here !== "/" ? PATH_KEY[here] : ""
        const page = fromPath || p.startPage
        const gate = fromPath ? false : p.gateFirst && (canvas || page === "home" || page === "gate")
        return <Site startPage={page} gateFirst={gate} pageTitles={p.pageTitles} />
    }
    if (canvas) {
        return (
            <div style={{ minHeight: 320, width: "100%", background: "#0B1230", color: "#E6EAF4", display: "grid", placeItems: "center", fontFamily: "system-ui, sans-serif", fontSize: 14 }}>
                {err ? <span>Escape site did not load: {err}</span> : <span style={{ opacity: 0.5 }}>Escape</span>}
            </div>
        )
    }
    const key = routePage && routePage !== "home" ? routePage : p.startPage === "gate" ? "home" : p.startPage
    // When Framer has already put the text in the published HTML, leave it as it is: the browser does not need to unpack it again.
    const html = inPage && !err ? "" : pageHtml(key)
    return (
        <div className="esc-pre">
            <style dangerouslySetInnerHTML={{ __html: CSS }} />
            <noscript dangerouslySetInnerHTML={{ __html: "<style>.esc-pre-cover{display:none!important}</style>" }} />
            {err
                ? <p className="esc-pre-note">The full Escape site did not load, so this is the text version of the page. Reload to try again.</p>
                : <div className="esc-pre-cover"><span style={{ opacity: 0.5 }}>Escape</span></div>}
            <div className="esc-pre-text" suppressHydrationWarning dangerouslySetInnerHTML={{ __html: html }} />
        </div>
    )
}

EscapeSite.defaultProps = { startPage: "home", gateFirst: true, pageTitles: true, bundleUrl: BUNDLE }
addPropertyControls(EscapeSite, {
    gateFirst: { type: ControlType.Boolean, title: "Start at orb gate", defaultValue: true, enabledTitle: "Yes", disabledTitle: "No", description: "Only the home page opens with the orb gate. Other pages ignore this." },
    startPage: {
        type: ControlType.Enum, title: "Show page", defaultValue: "home",
        description: "Set this to the page this Framer page is. It picks the text that search engines read, the page on the canvas, and the first page when the orb gate is off.",
        options: ["gate", "home", "lucille", "marketplace", "pricing", "innerverse", "beta", "demo", "privacy", "health", "terms", "safety", "deleteAccount", "cookies"],
        optionTitles: ["Orb gate", "Home", "Lucille AI", "Marketplace", "Pricing", "Innerverse", "App testing (beta)", "App demo", "Privacy", "Health data", "Terms", "Safety", "Delete account", "Cookies"],
    },
    pageTitles: { type: ControlType.Boolean, title: "Tab titles", defaultValue: true, enabledTitle: "Per page", disabledTitle: "Framer's" },
    bundleUrl: { type: ControlType.String, title: "Bundle URL", defaultValue: BUNDLE },
})
