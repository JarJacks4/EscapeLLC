// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (media/site/escape-site.js in the Escape media bucket) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-11-28
import * as React from "react"
import * as JSX from "react/jsx-runtime"
import * as Framer from "framer"
import * as Motion from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const BUNDLE = "https://storage.googleapis.com/escape-self-care-505618-escape-media/web/site/escape-site.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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" +
    "iVP8buLkdIYV0Ex9poz2/5cg6/8B"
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
