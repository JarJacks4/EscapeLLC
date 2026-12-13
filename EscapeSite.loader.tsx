// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (escape-site.js, hosted as an asset of this Framer project since Dec 11, 2026) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-12-11
import * as React from "react"
import * as JSX from "react/jsx-runtime"
import * as Framer from "framer"
import * as Motion from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const BUNDLE = "https://framerusercontent.com/assets/SePKfheOE8waWxm9jRSxDQg0VA.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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" +
    "UI79rwBwn738Pw=="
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
