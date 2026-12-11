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

const BUNDLE = "https://framerusercontent.com/assets/RLk8azuIBWpg2tJCRJ2l7L0AAk.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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"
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
