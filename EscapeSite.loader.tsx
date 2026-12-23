// Escape website: the one Framer code file (name it EscapeSite).
// It loads the site bundle (escape-site.js, hosted as an asset of this Framer project since Dec 11, 2026) and renders it.
// It also carries the text of every page, so the HTML Framer publishes has real headings, paragraphs
// and links before any JavaScript runs. Search engines and AI crawlers that do not run JavaScript
// read that text, and it is what shows if scripts are blocked or the bundle fails to load.
// The text is generated from the site source (EscapeLLC/geo). Text built: 2026-12-23
import * as React from "react"
import * as JSX from "react/jsx-runtime"
import * as Framer from "framer"
import * as Motion from "framer-motion"
import { addPropertyControls, ControlType, RenderTarget } from "framer"

const BUNDLE = "https://framerusercontent.com/assets/5JRoNKuKrHOuXNhQuLNLOcJE.js"

// Every page's text: "key<TAB>html" lines, ASCII only, raw-deflated, base64. unpack() reads it back.
const PACKED = 
    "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"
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
