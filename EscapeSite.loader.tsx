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
