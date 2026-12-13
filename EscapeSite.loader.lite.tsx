// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (escape-site.js, hosted as an asset of this Framer project since Dec 11, 2026) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-12-11 (lite: legal pages carry their title and summary only)
import * as React from "react"
import * as JSX from "react/jsx-runtime"
import * as Framer from "framer"
import * as Motion from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const BUNDLE = "https://framerusercontent.com/assets/SePKfheOE8waWxm9jRSxDQg0VA.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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" +
    "vzXG/wE="
const NAV = "<nav aria-label=\"Escape pages\"><a href=\"/\">Home</a> &#183; <a href=\"/lucille-ai\">Lucille AI</a> &#183; <a href=\"/community\">Marketplace</a> &#183; <a href=\"/pricing\">Pricing</a> &#183; <a href=\"/innerverse\">Innerverse</a> &#183; <a href=\"/beta-test\">App testing</a> &#183; <a href=\"/demo-app\">App demo</a> &#183; <a href=\"/answers\">Answers</a></nav>"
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
