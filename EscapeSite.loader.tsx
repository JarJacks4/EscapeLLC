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
    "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"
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
