// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (escape-site.js, hosted as an asset of this Framer project since Dec 11, 2026) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-12-23 (lite: legal pages carry their title and summary only)
import * as React from "react"
import * as JSX from "react/jsx-runtime"
import * as Framer from "framer"
import * as Motion from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const BUNDLE = "https://framerusercontent.com/assets/5JRoNKuKrHOuXNhQuLNLOcJE.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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" +
    "v99pUf9vjfH/AA=="
const NAV = "<nav aria-label=\"Escape pages\"><a href=\"/\">Home</a> &#183; <a href=\"/lucille-ai\">Lucille AI</a> &#183; <a href=\"/community\">Marketplace</a> &#183; <a href=\"/pricing\">Pricing</a> &#183; <a href=\"/innerverse\">Innerverse</a> &#183; <a href=\"/beta-test\">App testing</a> &#183; <a href=\"/benefits\">For employers</a> &#183; <a href=\"/demo-app\">App demo</a> &#183; <a href=\"/answers\">Answers</a></nav>"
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
