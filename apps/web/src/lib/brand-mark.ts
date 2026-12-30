/** Brand mark SVG shared by generated icons and social cards (mirrors LogoMark). */
const BRAND_MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">
<defs>
<linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff9ed"/><stop offset="1" stop-color="#f8ead0"/></linearGradient>
<linearGradient id="b" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#ffd874"/><stop offset=".55" stop-color="#f7b23f"/><stop offset="1" stop-color="#e8952a"/></linearGradient>
<linearGradient id="c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d58f38"/><stop offset="1" stop-color="#ad6520"/></linearGradient>
<linearGradient id="d" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#c78432"/><stop offset="1" stop-color="#b77128"/></linearGradient>
<linearGradient id="e" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6f93be"/><stop offset="1" stop-color="#456691"/></linearGradient>
<linearGradient id="f" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffcb4d"/><stop offset="1" stop-color="#ec9315"/></linearGradient>
<clipPath id="cl"><rect width="48" height="48" rx="12"/></clipPath>
</defs>
<g clip-path="url(#cl)">
<rect width="48" height="48" fill="url(#a)"/>
<path d="M12 0V48M24 0V48M36 0V48M0 12H48M0 24H48M0 36H48" stroke="#c9b48c" stroke-width=".5" opacity=".55"/>
<g stroke="#3a2314" stroke-linejoin="round" stroke-linecap="round">
<path d="M18 23C13 19 8 14 4 8c1 5 4 11 9 16z" fill="url(#d)" stroke-width="1.8"/>
<path d="M16 27C11 26 6 22 3 17c2 6 6 11 12 13z" fill="url(#d)" stroke-width="1.8"/>
<path d="M30 23c5-4 10-9 14-15-1 5-4 11-9 16z" fill="url(#d)" stroke-width="1.8"/>
<path d="M32 27c5-1 10-5 13-10-2 6-6 11-12 13z" fill="url(#d)" stroke-width="1.8"/>
<g fill="url(#c)" stroke-width="1.8">
<path d="M19 14c-3-3-4-7-2-10 3 2 5 5 5 8z"/>
<path d="M24 13c0-4 2-7 5-9 1 3 1 6 0 9z"/>
<path d="M12 20c-2-2-4-5-4-8 3 1 5 3 7 6z"/>
<path d="M13 30c-2 3-4 5-7 5 2-3 3-6 5-8z"/>
<path d="M35 30c2 3 4 5 7 5-2-3-3-6-5-8z"/>
</g>
<path d="M13.5 26C13 21 17 15.5 24 15.5S35 21 34.5 26C34 32 30 36 24 36s-10-4-10.5-10z" fill="url(#b)" stroke-width="2"/>
<path d="M16.5 29c1.5 4 4.5 6 7.5 6s6-2 7.5-6c-2.5 2.5-12.5 2.5-15 0z" fill="#ffe0a0" stroke="none"/>
<ellipse cx="20" cy="23.5" rx="3.5" ry="3.8" fill="#fffdf5" stroke-width="1.5"/>
<circle cx="20.9" cy="23.7" r="1.9" fill="#2b1a0e" stroke="none"/>
<ellipse cx="28.4" cy="23.3" rx="3.5" ry="3.8" fill="#fffdf5" stroke-width="1.5"/>
<circle cx="29.3" cy="23.5" r="1.9" fill="#2b1a0e" stroke="none"/>
<path d="M16 19.4c1.6-1.4 3.8-1.4 5.4-.2M32.2 18.8c-1.6-1.2-3.8-1.1-5.4.2" fill="none" stroke-width="1.9"/>
<path d="M22 26c2.6-2.2 6.6-2.2 9.6-.4 1.4 1 2.1 2.6 1.4 4-1.3-1.6-3.2-2.2-5.2-2-2 .2-3.8.4-5.2-.4-.8-.4-1-.8-.6-1.2z" fill="url(#f)" stroke-width="1.9"/>
<path d="M23.6 27.8c2.2.8 5 1 7.4.2-.8 2.2-3.6 3.2-6.2 2-1.2-.6-1.6-1.4-1.2-2.2z" fill="#e28c17" stroke-width="1.7"/>
<path d="M8 48c1-6.5 7.5-10 16-10s15 3.5 16 10z" fill="url(#e)" stroke-width="2"/>
<path d="M20.4 38.6h7.2L24 45z" fill="#fdf6e8" stroke-width="1.5"/>
<path d="M22.5 40h3l-.4 3L24 47.4 22.9 43z" fill="#d9352f" stroke-width="1.3"/>
</g>
</g>
<rect x=".9" y=".9" width="46.2" height="46.2" rx="11.2" fill="none" stroke="#3a2314" stroke-width="1.8"/>
</svg>`;

export const BRAND_MARK_DATA_URI = `data:image/svg+xml;base64,${Buffer.from(BRAND_MARK_SVG).toString("base64")}`;
