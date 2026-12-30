/** Brand mark SVG shared by generated icons and social cards (mirrors LogoMark). */
const BRAND_MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
<defs>
<linearGradient id="ej-logo-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#235180"/><stop offset="1" stop-color="#122f4d"/></linearGradient>
<linearGradient id="ej-logo-gold" x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f0a12a"/></linearGradient>
<linearGradient id="ej-logo-wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd56b"/><stop offset="1" stop-color="#d9811f"/></linearGradient>
</defs>
<rect width="48" height="48" rx="14" fill="url(#ej-logo-bg)"/>
<rect x="1.2" y="1.2" width="45.6" height="45.6" rx="12.8" fill="none" stroke="#ffd56b" stroke-opacity=".28" stroke-width="1.4"/>
<g stroke="#3b2412" stroke-linejoin="round" stroke-linecap="round">
<path d="M 20 20 C 16 16 11 12 5 9 C 8 14 12 18 17 21 C 12 20 8 18 5 15 C 8 20 12 24 17 26 Z" fill="url(#ej-logo-wing)" stroke-width="2"/>
<path d="M 28 20 C 32 16 37 12 43 9 C 40 14 36 18 31 21 C 36 20 40 18 43 15 C 40 20 36 24 31 26 Z" fill="url(#ej-logo-wing)" stroke-width="2"/>
<path d="M 21 11 C 19 8 20 5 22 3 C 23 6 25 8 26 10 Z" fill="#f6b436" stroke-width="1.8"/>
<path d="M 25 10 C 25 6 27 4 30 3 C 29 6 30 8 31 11 Z" fill="#e6891f" stroke-width="1.8"/>
<path d="M 31 13 C 34 10 37 9 40 10 C 37 12 36 15 35 18 Z" fill="#e6891f" stroke-width="1.8"/>
<path d="M 16 17 C 12 18 10 21 9 24 C 12 23 14 24 16 26 Z" fill="#f6b436" stroke-width="1.8"/>
<path d="M 33 18 C 37 19 39 22 40 25 C 37 24 35 25 33 27 Z" fill="#e6891f" stroke-width="1.8"/>
<circle cx="24" cy="23" r="11.5" fill="url(#ej-logo-gold)" stroke-width="2.2"/>
<path d="M 15.5 21.5 C 17 20 19 20 21 21.5" fill="none" stroke-width="2"/>
<path d="M 32.5 21.5 C 31 20 29 20 27 21.5" fill="none" stroke-width="2"/>
<ellipse cx="19.5" cy="24" rx="3.1" ry="3.6" fill="#fffdf5" stroke-width="1.8"/>
<circle cx="20.3" cy="24.3" r="1.6" fill="#2b1a0e" stroke="none"/>
<ellipse cx="28.5" cy="24" rx="3.1" ry="3.6" fill="#fffdf5" stroke-width="1.8"/>
<circle cx="29.3" cy="24.3" r="1.6" fill="#2b1a0e" stroke="none"/>
<path d="M 21 27.5 C 23 26 25 26 27 27.5 C 27.4 29 28 30.4 29 31.4 C 26.8 30.6 24.8 31 23.2 32.4 C 22.6 31 21.6 30.4 20.4 30.4 C 20.1 29.4 20.3 28.4 21 27.5 Z" fill="#f59e0b" stroke-width="1.8"/>
</g>
</svg>`;

export const BRAND_MARK_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(BRAND_MARK_SVG).toString("base64")}`;
