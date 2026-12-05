// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (media/site/escape-site.js in the Escape media bucket) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-12-04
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
