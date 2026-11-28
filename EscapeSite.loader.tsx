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
