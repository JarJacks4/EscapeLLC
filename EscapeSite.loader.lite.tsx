// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (media/site/escape-site.js in the Escape media bucket) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-11-28 (lite: legal pages carry their title and summary only)
import * as React from "react"
import * as JSX from "react/jsx-runtime"
import * as Framer from "framer"
import * as Motion from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const BUNDLE = "https://storage.googleapis.com/escape-self-care-505618-escape-media/web/site/escape-site.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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" +
    "f1kSamM2UrgDZx9+/3X69D88xv8B"
const NAV = "<nav aria-label=\"Escape pages\"><a href=\"/\">Home</a> &#183; <a href=\"/lucille-ai\">Lucille AI</a> &#183; <a href=\"/community\">Marketplace</a> &#183; <a href=\"/pricing\">Pricing</a> &#183; <a href=\"/innerverse\">Innerverse</a> &#183; <a href=\"/beta-test\">App testing</a> &#183; <a href=\"/demo-app\">App demo</a></nav>"
const FOOT = "<footer><p><a href=\"/privacy-policy\">Privacy Policy</a> &#183; <a href=\"/consumer-health-data\">Consumer Health Data</a> &#183; <a href=\"/terms\">Terms of Service</a> &#183; <a href=\"/safety\">Safety</a> &#183; <a href=\"/cookie-policy\">Cookie Policy</a> &#183; <a href=\"/delete-account\">Delete your account</a></p><p><a href=\"https://discord.gg/WnASA2SfA\">Discord</a> &#183; <a href=\"https://escape-influencer.web.app/\">Influencer program</a> &#183; <a href=\"https://www.indiegogo.com/\">Back us on Indiegogo</a> &#183; <a href=\"mailto:hello@escapeapp.ai\">Contact</a> &#183; <a href=\"https://www.instagram.com/escapeselfcare\">Instagram</a> &#183; <a href=\"https://www.tiktok.com/@escapeselfcare\">TikTok</a> &#183; <a href=\"https://www.facebook.com/profile.php?id=61596011750533\">Facebook</a> &#183; <a href=\"https://www.linkedin.com/company/escapeappai/\">LinkedIn</a></p><p>Escape is a self-care app from Escape Enterprises LLC. It is not therapy or medical care.</p></footer>"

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
