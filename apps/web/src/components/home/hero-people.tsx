import type { JobListItem } from "@easyjobs/contract";
import { CompanyLogo } from "@/components/company/company-logo";
import { LiveDot } from "@/components/live-dot";
import { formatLocations } from "@/lib/format";

/**
 * Hero visual: an illustrated professional woman (cream blazer, laptop) and man (navy suit, coffee) waving hello.
 * Pure CSS motion: they rise in on arrival, wave, blink and bob, while "Hi!" bubbles pop in; the floating
 * "just posted" role comes from the live feed. Decorative; reduced-motion shows the static resting pose.
 */
export function HeroPeople({ job }: { job?: JobListItem }): React.JSX.Element {
  return (
    <figure className="relative mx-auto aspect-[7/6] w-full max-w-[520px] lg:max-w-none">
      <figcaption className="sr-only">A professional woman and man in office attire waving hello and saying Hi</figcaption>
      <div
        aria-hidden="true"
        className="absolute inset-x-8 bottom-4 top-8 rounded-[44px] bg-gradient-to-br from-brand/20 via-[#7c5cff]/10 to-[#0ea5e9]/20 blur-2xl"
      />

      <span aria-hidden="true" className="ppl-bubble ppl-bubble-w [--in:420ms]">
        Hi!
      </span>
      <span aria-hidden="true" className="ppl-bubble ppl-bubble-m [--in:640ms]">
        Hi!
      </span>

      <svg viewBox="0 0 560 480" aria-hidden="true" className="relative block h-full w-full">
        <defs>
          <linearGradient id="ppl-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9efff" /><stop offset=".55" stopColor="#e6f1ff" /><stop offset="1" stopColor="#f1eaff" /></linearGradient>
          <linearGradient id="ppl-suit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b4477" /><stop offset="1" stopColor="#213763" /></linearGradient>
        </defs>

        {/* Backdrop card + soft accents */}
        <rect x="58" y="20" width="444" height="440" rx="46" fill="url(#ppl-bg)" />
        <rect x="58.75" y="20.75" width="442.5" height="438.5" rx="45.25" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity=".7" />
        <g fill="#2b5cff" opacity=".1">
          <circle cx="104" cy="74" r="5" /><circle cx="128" cy="74" r="5" /><circle cx="104" cy="98" r="5" /><circle cx="128" cy="98" r="5" />
          <circle cx="462" cy="330" r="5" /><circle cx="486" cy="330" r="5" /><circle cx="462" cy="354" r="5" /><circle cx="486" cy="354" r="5" />
        </g>
        <circle cx="452" cy="104" r="46" fill="#ffffff" opacity=".55" />
        <circle cx="96" cy="330" r="26" fill="#ffffff" opacity=".6" />

        {/* Ground shadows */}
        <ellipse cx="206" cy="436" rx="66" ry="9" fill="#14213d" opacity=".1" />
        <ellipse cx="362" cy="436" rx="68" ry="9" fill="#14213d" opacity=".1" />

        {/* ══════════ Woman (left) ══════════ */}
        <g className="ppl-figure">
          <g className="ppl-bob">
            <ellipse cx="176" cy="429" rx="26" ry="10" fill="#b4764a" />
            <ellipse cx="240" cy="429" rx="26" ry="10" fill="#b4764a" />
            <path d="M 168 298 C 165 338 161 384 155 420 L 197 420 C 199 388 202 344 206 304 Z" fill="#1f2a44" />
            <path d="M 206 304 C 210 344 214 388 216 420 L 258 420 C 251 384 247 338 245 298 Z" fill="#243150" />
            {/* inner arm holding the laptop */}
            <path d="M 246 212 C 262 230 272 250 270 268 C 268 284 258 296 244 302" fill="none" stroke="#efe8dc" strokeWidth="26" strokeLinecap="round" />
            <g transform="rotate(-4 214 318)">
              <rect x="150" y="282" width="126" height="82" rx="9" fill="#2b3a55" />
              <rect x="157" y="289" width="112" height="68" rx="5" fill="#3a4d70" />
              <circle cx="213" cy="323" r="7" fill="#7dd3fc" opacity=".85" />
              <rect x="146" y="360" width="134" height="7" rx="3.5" fill="#1f2c44" />
            </g>
            <circle cx="254" cy="306" r="12.5" fill="#efbe97" />
            {/* blazer + cobalt top */}
            <path d="M 164 208 C 168 192 184 185 206 185 C 228 185 244 192 248 208 L 256 300 C 257 307 251 312 244 312 L 168 312 C 161 312 156 307 157 300 Z" fill="#f6f0e6" />
            <path d="M 246 212 C 250 240 253 272 252 300 L 244 312 L 230 312 C 238 286 240 244 236 204 Z" fill="#e7dfd2" />
            <path d="M 192 186 L 220 186 L 214 264 L 206 280 L 198 264 Z" fill="#3b63f6" />
            <path d="M 194 160 H 218 V 188 C 214 194 198 194 194 188 Z" fill="#eab68d" />
            <circle cx="206" cy="200" r="3" fill="#f5c451" />
            <path d="M 190 186 L 206 188 L 206 284 L 194 264 L 176 212 Z" fill="#fffdf8" />
            <path d="M 222 186 L 206 188 L 206 284 L 218 264 L 236 212 Z" fill="#efe8dc" />
            <circle cx="206" cy="286" r="4" fill="#d8cdbb" />
            {/* head */}
            <path d="M 158 142 C 150 94 174 66 208 66 C 244 66 264 94 256 144 C 256 162 250 176 240 184 L 236 150 L 176 150 L 170 184 C 162 176 158 160 158 142 Z" fill="#2e2320" />
            <ellipse cx="206" cy="130" rx="36" ry="39" fill="#f2c49d" />
            <circle cx="170" cy="136" r="7" fill="#eab68d" />
            <path d="M 170 122 C 172 92 190 76 212 76 C 234 78 250 94 250 118 C 240 100 224 94 204 98 C 188 102 178 112 170 122 Z" fill="#2e2320" />
            <path d="M 186 88 C 200 80 220 80 236 90" fill="none" stroke="#4a3831" strokeWidth="3" strokeLinecap="round" opacity=".8" />
            <path d="M 185 120 Q 193 115 201 119 M 213 119 Q 221 115 229 120" fill="none" stroke="#4a352c" strokeWidth="3" strokeLinecap="round" />
            <g className="ppl-eye"><ellipse cx="193" cy="131" rx="3.7" ry="4.8" fill="#2a1c18" /></g>
            <g className="ppl-eye"><ellipse cx="221" cy="131" rx="3.7" ry="4.8" fill="#2a1c18" /></g>
            <path d="M 207 137 q 2 3 0 5" fill="none" stroke="#d69a76" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 196 149 Q 207 159 218 149" fill="none" stroke="#8a4b3a" strokeWidth="3" strokeLinecap="round" />
            <circle cx="182" cy="144" r="6.5" fill="#f39d8a" opacity=".4" />
            <circle cx="230" cy="144" r="6.5" fill="#f39d8a" opacity=".4" />
            <circle cx="171" cy="150" r="3.2" fill="#f5c451" />
            <circle cx="241" cy="150" r="3.2" fill="#f5c451" />
            {/* waving arm (viewer left) */}
            <g className="ppl-wave-w">
              <path d="M 166 208 C 148 186 136 162 130 142" fill="none" stroke="#f6f0e6" strokeWidth="26" strokeLinecap="round" />
              <path d="M 133 152 L 127 136" fill="none" stroke="#e7dfd2" strokeWidth="24" strokeLinecap="round" />
              <circle cx="124" cy="118" r="15.5" fill="#efbe97" />
              <ellipse cx="138" cy="110" rx="6" ry="8" transform="rotate(28 138 110)" fill="#efbe97" />
            </g>
          </g>
        </g>

        {/* ══════════ Man (right) ══════════ */}
        <g className="ppl-figure ppl-figure-man">
          <g className="ppl-bob">
            <ellipse cx="332" cy="430" rx="27" ry="10" fill="#6b4a33" />
            <ellipse cx="392" cy="430" rx="27" ry="10" fill="#6b4a33" />
            <path d="M 324 300 C 320 344 316 388 311 422 L 351 422 C 353 388 356 344 360 306 Z" fill="#2b3345" />
            <path d="M 360 306 C 364 344 368 388 370 422 L 410 422 C 405 388 401 344 399 300 Z" fill="#333c52" />
            <rect x="322" y="294" width="80" height="11" rx="3" fill="#1b2233" />
            <rect x="354" y="295" width="15" height="9" rx="2" fill="#cbd5e1" />
            {/* inner arm holding coffee */}
            <path d="M 322 212 C 306 230 297 248 298 266 C 299 280 308 290 320 296" fill="none" stroke="#2b4477" strokeWidth="26" strokeLinecap="round" />
            <rect x="296" y="284" width="33" height="38" rx="5" fill="#ffffff" />
            <rect x="296" y="296" width="33" height="11" fill="#d6a878" />
            <rect x="293" y="278" width="39" height="8" rx="4" fill="#cbd5e1" />
            <circle cx="322" cy="302" r="12.5" fill="#cb9067" />
            {/* navy suit, white shirt, amber tie */}
            <path d="M 322 208 C 326 190 342 181 362 181 C 382 181 398 190 402 208 L 410 302 C 411 309 405 314 398 314 L 326 314 C 319 314 313 309 314 302 Z" fill="url(#ppl-suit)" />
            <path d="M 348 182 L 376 182 L 366 258 L 362 274 L 358 258 Z" fill="#f8fafc" />
            <path d="M 351 154 H 373 V 184 C 369 190 355 190 351 184 Z" fill="#b97f58" />
            <path d="M 346 180 L 358 186 L 350 194 Z M 378 180 L 366 186 L 374 194 Z" fill="#ffffff" />
            <path d="M 356 186 L 368 186 L 366 198 L 358 198 Z" fill="#f5a524" />
            <path d="M 358 198 L 366 198 L 370 248 L 362 266 L 354 248 Z" fill="#f5a524" />
            <path d="M 362 202 V 246" fill="none" stroke="#ffd27a" strokeWidth="2.2" strokeLinecap="round" opacity=".8" />
            <path d="M 344 183 L 362 186 L 362 280 L 350 258 L 332 208 Z" fill="#314c80" />
            <path d="M 380 183 L 362 186 L 362 280 L 374 258 L 392 208 Z" fill="#2a4272" />
            <circle cx="362" cy="286" r="3.6" fill="#d8deea" />
            <circle cx="362" cy="298" r="3.6" fill="#d8deea" />
            {/* head */}
            <circle cx="326" cy="126" r="7" fill="#b97f58" />
            <circle cx="398" cy="126" r="7" fill="#b97f58" />
            <ellipse cx="362" cy="122" rx="36" ry="39" fill="#cb9067" />
            <path d="M 325 112 C 322 82 342 64 365 64 C 390 64 403 84 400 114 C 394 98 382 90 364 90 C 346 90 333 98 325 112 Z" fill="#231a17" />
            <path d="M 325 108 L 323 128 L 330 130 L 335 108 Z M 399 108 L 401 128 L 394 130 L 389 108 Z" fill="#231a17" />
            <path d="M 344 82 C 354 74 372 74 384 82" fill="none" stroke="#3d2c26" strokeWidth="3" strokeLinecap="round" opacity=".8" />
            <path d="M 340 114 Q 349 109 357 113 M 369 113 Q 377 109 386 114" fill="none" stroke="#2a1f1b" strokeWidth="3.2" strokeLinecap="round" />
            <g className="ppl-eye"><ellipse cx="349" cy="125" rx="3.7" ry="4.8" fill="#1f1512" /></g>
            <g className="ppl-eye"><ellipse cx="377" cy="125" rx="3.7" ry="4.8" fill="#1f1512" /></g>
            <path d="M 363 131 q 2 3 0 5" fill="none" stroke="#a56a47" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 351 143 Q 363 153 375 143" fill="none" stroke="#7a4636" strokeWidth="3" strokeLinecap="round" />
            <circle cx="338" cy="138" r="6" fill="#c27a58" opacity=".35" />
            <circle cx="386" cy="138" r="6" fill="#c27a58" opacity=".35" />
            {/* waving arm (viewer right) */}
            <g className="ppl-wave-m">
              <path d="M 404 210 C 420 188 432 164 440 142" fill="none" stroke="#2b4477" strokeWidth="26" strokeLinecap="round" />
              <path d="M 436 152 L 442 138" fill="none" stroke="#ffffff" strokeWidth="24" strokeLinecap="round" />
              <circle cx="452" cy="118" r="15.5" fill="#cb9067" />
              <ellipse cx="438" cy="110" rx="6" ry="8" transform="rotate(-28 438 110)" fill="#cb9067" />
            </g>
          </g>
        </g>
      </svg>

      {job && (
        <div
          aria-hidden="true"
          className="hero-float absolute -bottom-1 right-0 z-10 w-[60%] max-w-[250px] rounded-2xl border border-border/80 bg-card/90 p-3 shadow-[0_22px_48px_-24px_hsl(var(--shadow-color)/0.45)] backdrop-blur-md [--fl:-2s] [--in:520ms] sm:-bottom-2 sm:right-2"
        >
          <div className="flex items-center gap-2.5">
            <CompanyLogo company={job.company} size={36} defer />
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-live-foreground">
                <LiveDot className="size-1.5" /> Just posted
              </span>
              <span className="mt-0.5 block truncate text-[13px] font-semibold tracking-[-0.01em]">{job.title}</span>
              <span className="block truncate text-[11.5px] text-muted-foreground">
                {job.company.name} · {formatLocations(job.locations, job.isRemote)}
              </span>
            </span>
          </div>
        </div>
      )}
    </figure>
  );
}
