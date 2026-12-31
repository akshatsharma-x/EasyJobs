import type { JobListItem } from "@easyjobs/contract";
import { CompanyLogo } from "@/components/company/company-logo";
import { LiveDot } from "@/components/live-dot";
import { formatLocations } from "@/lib/format";

/**
 * Hero visual: an illustrated professional woman (ivory blazer, laptop) and man (navy suit, amber tie, coffee)
 * waving hello. Pure CSS motion: they rise in on arrival, wave, blink and bob, the "Hi!" bubbles pop in and
 * sparkles twinkle, while the floating "just posted" role comes from the live feed.
 * Decorative (figcaption); reduced-motion shows the static resting pose.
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
          <linearGradient id="ppl-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e9efff" />
            <stop offset=".55" stopColor="#e6f1ff" />
            <stop offset="1" stopColor="#f1eaff" />
          </linearGradient>
          <linearGradient id="ppl-suit" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#32508c" />
            <stop offset="1" stopColor="#1f345f" />
          </linearGradient>
          <linearGradient id="ppl-lid" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#30456d" />
            <stop offset="1" stopColor="#1f2c45" />
          </linearGradient>
        </defs>

        {/* Backdrop card + soft accents */}
        <rect x="50" y="20" width="460" height="436" rx="50" fill="url(#ppl-bg)" />
        <rect x="50.75" y="20.75" width="458.5" height="434.5" rx="49.25" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity=".8" />
        <circle cx="280" cy="268" r="166" fill="#ffffff" opacity=".28" />
        <circle cx="444" cy="112" r="52" fill="#ffffff" opacity=".55" />
        <circle cx="88" cy="332" r="28" fill="#ffffff" opacity=".6" />
        <g fill="#2b5cff" opacity=".14">
          <circle cx="464" cy="352" r="4" /><circle cx="482" cy="352" r="4" />
          <circle cx="464" cy="370" r="4" /><circle cx="482" cy="370" r="4" />
          <circle cx="72" cy="252" r="4" /><circle cx="90" cy="252" r="4" />
          <circle cx="72" cy="270" r="4" /><circle cx="90" cy="270" r="4" />
        </g>
        <g className="ppl-spark ppl-spark-1" fill="#f5a524" opacity=".9">
          <path d="M 286 46 C 287 53 288 54 295 55 C 288 56 287 57 286 64 C 285 57 284 56 277 55 C 284 54 285 53 286 46 Z" />
        </g>
        <g className="ppl-spark ppl-spark-2" fill="#2b5cff" opacity=".5">
          <path d="M 304 82 C 304.6 86 305.4 86.8 309.4 87.4 C 305.4 88 304.6 88.8 304 92.8 C 303.4 88.8 302.6 88 298.6 87.4 C 302.6 86.8 303.4 86 304 82 Z" />
        </g>
        <g className="ppl-spark ppl-spark-3" fill="#2b5cff" opacity=".45">
          <path d="M 76 380 C 76.8 385 77.8 386 82.8 386.8 C 77.8 387.6 76.8 388.6 76 393.6 C 75.2 388.6 74.2 387.6 69.2 386.8 C 74.2 386 75.2 385 76 380 Z" />
        </g>
        <g className="ppl-spark ppl-spark-4" fill="#f5a524" opacity=".8">
          <path d="M 488 290 C 488.6 294 489.4 294.8 493.4 295.4 C 489.4 296 488.6 296.8 488 300.8 C 487.4 296.8 486.6 296 482.6 295.4 C 486.6 294.8 487.4 294 488 290 Z" />
        </g>

        {/* Ground shadows */}
        <ellipse cx="280" cy="438" rx="190" ry="12" fill="#14213d" opacity=".07" />
        <ellipse cx="190" cy="436" rx="58" ry="7" fill="#14213d" opacity=".1" />
        <ellipse cx="368" cy="438" rx="58" ry="7" fill="#14213d" opacity=".1" />

        {/* ══════════ Woman (left) ══════════ */}
        <g className="ppl-figure">
          <g className="ppl-bob">
            {/* shoes */}
            <path d="M 150 421 C 152 413 164 411 178 413 L 190 415 C 194 420 192 429 180 431 L 158 431 C 151 430 148 426 150 421 Z" fill="#b4764a" />
            <path d="M 151 426 L 190 423" fill="none" stroke="#965c36" strokeWidth="2" strokeLinecap="round" opacity=".55" />
            <path d="M 196 421 C 198 413 210 411 224 413 L 236 415 C 240 420 238 429 226 431 L 204 431 C 197 430 194 426 196 421 Z" fill="#b4764a" />
            <path d="M 197 426 L 236 423" fill="none" stroke="#965c36" strokeWidth="2" strokeLinecap="round" opacity=".55" />
            {/* trousers */}
            <path d="M 160 310 C 157 348 155 388 156 417 L 190 417 C 191 386 193 348 195 314 Z" fill="#1f2a44" />
            <path d="M 195 314 C 197 348 199 386 200 417 L 234 417 C 235 388 233 348 228 310 Z" fill="#243150" />
            <path d="M 165 318 C 163 350 161 384 161 410" fill="none" stroke="#2e3d61" strokeWidth="2" strokeLinecap="round" opacity=".6" />
            <path d="M 222 318 C 224 350 226 384 224 410" fill="none" stroke="#31416a" strokeWidth="2" strokeLinecap="round" opacity=".5" />
            {/* blazer + cobalt blouse */}
            <path d="M 156 216 C 160 199 175 191 192 191 C 209 191 224 199 228 216 L 236 304 C 237 311 231 316 224 316 L 160 316 C 153 316 147 311 148 304 Z" fill="#f7f1e6" />
            <path d="M 224 214 C 228 244 231 276 232 302 C 232 308 228 312 222 314 L 206 316 C 216 288 220 248 214 198 Z" fill="#eae1d1" />
            <path d="M 174 194 L 210 194 L 192 276 Z" fill="#3559e6" />
            <path d="M 192 276 L 210 194 L 201 194 Z" fill="#2a49c8" opacity=".5" />
            {/* neck */}
            <path d="M 180 160 H 204 V 196 C 200 202 184 202 180 196 Z" fill="#eab68d" />
            <path d="M 180 170 C 186 177 198 177 204 170 V 179 C 198 186 186 186 180 179 Z" fill="#d99f78" opacity=".8" />
            {/* lapels + pendant */}
            <path d="M 176 192 L 185 196 L 192 272 L 180 250 L 162 214 Z" fill="#fffdf8" />
            <path d="M 208 192 L 199 196 L 192 272 L 204 250 L 222 214 Z" fill="#ece3d4" />
            <circle cx="192" cy="207" r="3.2" fill="#f0b93a" />
            {/* head */}
            <g transform="translate(0 -10)">
              <path d="M 150 152 C 142 98 166 72 196 72 C 230 72 252 98 244 154 C 244 172 238 188 226 198 L 222 160 L 164 160 L 160 198 C 150 186 148 170 150 152 Z" fill="#2c201c" />
              <circle cx="158" cy="150" r="7" fill="#eab68d" />
              <circle cx="226" cy="150" r="7" fill="#eab68d" />
              <ellipse cx="192" cy="146" rx="33" ry="37" fill="#f4c7a1" />
              <circle cx="158" cy="160" r="3.2" fill="none" stroke="#f0b93a" strokeWidth="2.2" />
              <circle cx="226" cy="160" r="3.2" fill="none" stroke="#f0b93a" strokeWidth="2.2" />
              <path d="M 160 140 C 158 102 178 84 204 84 C 228 86 244 102 244 128 C 234 110 214 104 194 110 C 178 115 168 126 160 140 Z" fill="#2c201c" />
              <path d="M 178 98 C 194 89 216 90 232 102" fill="none" stroke="#49352d" strokeWidth="2.6" strokeLinecap="round" opacity=".85" />
              <path d="M 172 131 Q 179 127 186 130 M 198 130 Q 205 127 212 131" fill="none" stroke="#3a2a24" strokeWidth="2.8" strokeLinecap="round" />
              <g className="ppl-eye">
                <ellipse cx="179" cy="142" rx="3.4" ry="4.5" fill="#241815" />
                <circle cx="180.2" cy="140.6" r="1.1" fill="#ffffff" opacity=".9" />
              </g>
              <g className="ppl-eye">
                <ellipse cx="205" cy="142" rx="3.4" ry="4.5" fill="#241815" />
                <circle cx="206.2" cy="140.6" r="1.1" fill="#ffffff" opacity=".9" />
              </g>
              <path d="M 193 148 q 2 4 -1 6" fill="none" stroke="#d69a76" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 181 160 Q 192 170 203 160" fill="none" stroke="#8a4b3a" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="168" cy="157" r="6" fill="#f39d8a" opacity=".35" />
              <circle cx="216" cy="157" r="6" fill="#f39d8a" opacity=".35" />
            </g>
            {/* inner arm + laptop */}
            <path d="M 226 222 C 242 234 252 252 250 274 C 249 288 244 300 236 308" fill="none" stroke="#f2ecdf" strokeWidth="24" strokeLinecap="round" />
            <g transform="rotate(-4 192 312)">
              <rect x="146" y="278" width="104" height="72" rx="9" fill="url(#ppl-lid)" />
              <rect x="146" y="278" width="104" height="72" rx="9" fill="none" stroke="#18233a" strokeWidth="1.5" opacity=".5" />
              <path d="M 156 284 L 182 284 L 156 320 Z" fill="#ffffff" opacity=".06" />
              <circle cx="222" cy="330" r="7.5" fill="#f0b93a" />
              <circle cx="170" cy="334" r="5.5" fill="#3b63f6" />
              <rect x="136" y="348" width="124" height="8" rx="4" fill="#18233a" />
              <rect x="170" y="350" width="56" height="3" rx="1.5" fill="#2c3a55" />
            </g>
            <g transform="rotate(10 241 306)">
              <rect x="228" y="296" width="28" height="13" rx="6.5" fill="#e7ddcb" />
            </g>
            <circle cx="240" cy="311" r="11.5" fill="#f4c7a1" />
            <ellipse cx="233" cy="304" rx="6" ry="4.2" transform="rotate(-28 233 304)" fill="#f4c7a1" />
            <path d="M 236 306 q 3 2 2 6 M 241 305 q 3 2 2 7" fill="none" stroke="#e3a982" strokeWidth="1.6" strokeLinecap="round" opacity=".6" />
            {/* waving arm */}
            <g className="ppl-wave-w">
              <path d="M 162 222 C 146 214 130 194 121 164" fill="none" stroke="#f7f1e6" strokeWidth="25" strokeLinecap="round" />
              <g transform="rotate(-22 121 160)">
                <rect x="107" y="148" width="28" height="14" rx="7" fill="#e7ddcb" />
              </g>
              <g transform="translate(113 138)">
                <circle r="14" fill="#f4c7a1" />
                <ellipse cx="12" cy="-1" rx="5.5" ry="8" transform="rotate(38 12 -1)" fill="#f4c7a1" />
                <path d="M -5 -12 q 1 6 0 10 M 1 -14 q 1 6 0 11 M 7 -12 q 1 5 0 9" fill="none" stroke="#e3a982" strokeWidth="1.8" strokeLinecap="round" opacity=".7" />
              </g>
            </g>
          </g>
        </g>

        {/* ══════════ Man (right) ══════════ */}
        <g className="ppl-figure ppl-figure-man">
          <g className="ppl-bob">
            {/* shoes */}
            <path d="M 326 422 C 328 414 340 411 354 413 L 366 415 C 370 420 367 430 355 431 L 336 431 C 328 430 324 427 326 422 Z" fill="#4a3526" />
            <path d="M 327 427 L 365 424" fill="none" stroke="#2b1d13" strokeWidth="2" strokeLinecap="round" opacity=".6" />
            <path d="M 368 422 C 370 414 382 411 396 413 L 408 415 C 412 420 409 430 397 431 L 378 431 C 370 430 366 427 368 422 Z" fill="#4a3526" />
            <path d="M 369 427 L 407 424" fill="none" stroke="#2b1d13" strokeWidth="2" strokeLinecap="round" opacity=".6" />
            {/* trousers */}
            <path d="M 338 314 C 336 350 334 388 334 419 L 365 419 C 366 387 368 350 370 318 Z" fill="#2a3348" />
            <path d="M 370 318 C 372 350 374 387 375 419 L 405 419 C 405 388 403 350 400 314 Z" fill="#303b53" />
            <path d="M 350 320 C 348 350 346 384 346 410" fill="none" stroke="#3c4a67" strokeWidth="2" strokeLinecap="round" opacity=".55" />
            <path d="M 388 320 C 390 350 392 384 392 410" fill="none" stroke="#435270" strokeWidth="2" strokeLinecap="round" opacity=".5" />
            {/* belt */}
            <rect x="335" y="307" width="68" height="11" rx="3" fill="#1a2030" />
            <rect x="362" y="308.5" width="14" height="8" rx="2" fill="#cbd5e1" />
            {/* navy suit, white shirt, amber tie */}
            <path d="M 332 214 C 336 196 350 188 368 188 C 386 188 400 196 404 214 L 414 308 C 415 315 409 320 402 320 L 334 320 C 327 320 321 315 322 308 Z" fill="url(#ppl-suit)" />
            <path d="M 398 198 C 404 208 408 224 410 242 L 415 308 C 415 315 409 320 402 320 L 384 320 C 398 290 402 246 392 192 Z" fill="#1c3058" opacity=".55" />
            <path d="M 352 190 L 384 190 L 373 254 L 368 270 L 363 254 Z" fill="#f8fafc" />
            <path d="M 354 158 H 382 V 192 C 376 199 360 199 354 192 Z" fill="#b97f58" />
            <path d="M 354 166 C 360 173 376 173 382 166 V 176 C 376 183 360 183 354 176 Z" fill="#a26b48" opacity=".8" />
            <path d="M 349 189 L 364 196 L 353 206 Z" fill="#ffffff" />
            <path d="M 387 189 L 372 196 L 383 206 Z" fill="#ffffff" />
            <path d="M 360 197 L 376 197 L 373 208 L 363 208 Z" fill="#f5a524" />
            <path d="M 363 208 L 373 208 L 377 258 L 368 277 L 359 258 Z" fill="#f5a524" />
            <path d="M 368 212 V 256" fill="none" stroke="#ffd27a" strokeWidth="2" strokeLinecap="round" opacity=".85" />
            <path d="M 362 216 L 374 226 M 361 234 L 375 245 M 361 252 L 375 262" fill="none" stroke="#c97f12" strokeWidth="1.6" opacity=".55" />
            <path d="M 347 190 L 368 194 L 368 282 L 355 260 L 335 214 Z" fill="#36538e" />
            <path d="M 389 190 L 368 194 L 368 282 L 381 260 L 401 214 Z" fill="#2d487e" />
            <path d="M 368 194 L 368 282" fill="none" stroke="#1c3058" strokeWidth="1.5" opacity=".6" />
            <circle cx="368" cy="290" r="3.4" fill="#d8deea" />
            <circle cx="368" cy="304" r="3.4" fill="#d8deea" />
            {/* head */}
            <g transform="translate(0 -8)">
              <circle cx="336" cy="142" r="6.5" fill="#b97f58" />
              <circle cx="400" cy="142" r="6.5" fill="#b97f58" />
              <ellipse cx="368" cy="140" rx="32" ry="36" fill="#c98e63" />
              <path d="M 335 128 C 331 96 348 78 370 78 C 393 78 407 98 402 130 C 399 116 391 106 378 104 C 362 102 346 108 338 122 Z" fill="#1f1714" />
              <path d="M 336 124 L 334 142 L 340 144 L 345 124 Z M 400 124 L 402 142 L 396 144 L 391 124 Z" fill="#1f1714" />
              <path d="M 354 96 C 364 90 380 90 391 97" fill="none" stroke="#3a2b25" strokeWidth="2.5" strokeLinecap="round" opacity=".85" />
              <path d="M 347 128 Q 354 124 361 127 M 375 127 Q 382 124 389 128" fill="none" stroke="#2a1f1b" strokeWidth="3" strokeLinecap="round" />
              <g className="ppl-eye">
                <ellipse cx="355" cy="142" rx="3.7" ry="4.8" fill="#1f1512" />
                <circle cx="356.3" cy="140.4" r="1.15" fill="#ffffff" opacity=".9" />
              </g>
              <g className="ppl-eye">
                <ellipse cx="381" cy="142" rx="3.7" ry="4.8" fill="#1f1512" />
                <circle cx="382.3" cy="140.4" r="1.15" fill="#ffffff" opacity=".9" />
              </g>
              <path d="M 369 148 q 2 4 -1 6" fill="none" stroke="#a56a47" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 357 161 Q 368 171 379 161" fill="none" stroke="#7a4636" strokeWidth="2.8" strokeLinecap="round" />
              <circle cx="346" cy="157" r="5.5" fill="#a55f42" opacity=".3" />
              <circle cx="390" cy="157" r="5.5" fill="#a55f42" opacity=".3" />
            </g>
            {/* inner arm + coffee */}
            <path d="M 334 222 C 318 234 308 252 309 270 C 310 280 316 290 328 296" fill="none" stroke="#2b467d" strokeWidth="24" strokeLinecap="round" />
            <path d="M 312 277 C 308 272 316 268 312 262 M 323 277 C 319 272 327 268 323 262" fill="none" stroke="#9fb0d4" strokeWidth="2" strokeLinecap="round" opacity=".7" />
            <circle cx="328" cy="303" r="11.5" fill="#c98e63" />
            <rect x="302" y="288" width="30" height="34" rx="6" fill="#ffffff" />
            <rect x="302" y="299" width="30" height="11" fill="#c99b6d" />
            <rect x="298" y="281" width="38" height="8" rx="4" fill="#d7dde8" />
            <g fill="#c98e63">
              <rect x="322" y="292" width="15" height="8" rx="4" />
              <rect x="322" y="301" width="15" height="8" rx="4" />
            </g>
            {/* waving arm */}
            <g className="ppl-wave-m">
              <path d="M 403 222 C 421 214 438 194 447 164" fill="none" stroke="#2b467d" strokeWidth="25" strokeLinecap="round" />
              <g transform="rotate(22 447 160)">
                <rect x="433" y="148" width="28" height="14" rx="7" fill="#ffffff" />
              </g>
              <g transform="translate(455 138)">
                <circle r="14" fill="#c98e63" />
                <ellipse cx="-12" cy="-1" rx="5.5" ry="8" transform="rotate(-38 -12 -1)" fill="#c98e63" />
                <path d="M 5 -12 q -1 6 0 10 M -1 -14 q -1 6 0 11 M -7 -12 q -1 5 0 9" fill="none" stroke="#a8704c" strokeWidth="1.8" strokeLinecap="round" opacity=".7" />
              </g>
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
