import { cn } from "@/lib/cn";

/** Brand mascot: a running, winged eagle-lion in a navy suit with a briefcase. Decorative (aria-hidden). */
export function EagleLionMascotArt({ idPrefix = "m" }: { idPrefix?: string }): React.JSX.Element {
  const id = (name: string): string => `${idPrefix}-${name}`;
  return (
    <>
      <defs>
        <linearGradient id={id("gold")} x1="0" y1="0" x2="0.8" y2="1"><stop offset="0" stopColor="#ffd56b" /><stop offset=".6" stopColor="#f6b436" /><stop offset="1" stopColor="#e08a24" /></linearGradient>
        <linearGradient id={id("face")} x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stopColor="#ffe391" /><stop offset="1" stopColor="#f6b436" /></linearGradient>
        <linearGradient id={id("wing")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4b04a" /><stop offset="1" stopColor="#c56d1b" /></linearGradient>
        <linearGradient id={id("wing2")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0a53a" /><stop offset="1" stopColor="#b45f15" /></linearGradient>
        <linearGradient id={id("suit")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f5f94" /><stop offset="1" stopColor="#18365a" /></linearGradient>
        <linearGradient id={id("case")} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b06a2b" /><stop offset="1" stopColor="#874a17" /></linearGradient>
        <linearGradient id={id("beak")} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffc043" /><stop offset="1" stopColor="#d97706" /></linearGradient>
      </defs>
      <g className="mascot-body" stroke="#3b2412" strokeLinejoin="round" strokeLinecap="round">
        <g className="mascot-tail">
          <path d="M 244 276 C 300 304 354 288 370 246 C 378 224 364 204 344 212" fill="none" strokeWidth="22" />
          <path d="M 244 276 C 300 304 354 288 370 246 C 378 224 364 204 344 212" fill="none" stroke="#f6b436" strokeWidth="13" />
          <path d="M 354 222 C 370 208 386 194 406 184 C 388 188 374 180 366 162 C 360 182 346 196 336 206 Z" fill="#e6891f" strokeWidth="5" />
        </g>

        <g className="mascot-wing-left">
          <path d="M 234 190 C 208 156 164 108 92 54 C 98 92 114 126 138 152 C 106 138 78 122 48 98 C 62 136 90 168 126 190 C 94 180 68 164 38 144 C 58 186 96 216 146 232 C 184 240 214 226 236 202 Z" fill="#c56d1b" strokeWidth="5" />
          <path d="M 224 188 C 192 150 150 104 92 60 C 110 100 142 142 190 184 Z" fill={`url(#${id("wing")})`} strokeWidth="4" />
          <path d="M 220 196 C 186 166 144 134 82 114 C 106 148 142 180 190 200 Z" fill={`url(#${id("wing")})`} strokeWidth="4" />
          <path d="M 214 206 C 178 190 134 172 82 168 C 112 198 152 218 200 224 Z" fill="#e08a28" strokeWidth="4" />
          <path d="M 184 150 C 164 128 140 104 112 82" fill="none" stroke="#3b2412" strokeWidth="3" opacity=".45" />
          <path d="M 172 172 C 148 152 122 132 98 114" fill="none" stroke="#3b2412" strokeWidth="3" opacity=".4" />
        </g>
        <g className="mascot-wing-right">
          <path d="M 292 192 C 314 158 344 114 392 62 C 386 98 370 132 348 158 C 374 146 396 130 420 110 C 408 146 384 176 352 196 C 378 188 400 178 426 162 C 408 198 378 224 338 238 C 310 244 294 224 292 204 Z" fill="#b45f15" strokeWidth="5" />
          <path d="M 302 190 C 324 152 352 112 390 70 C 376 108 350 150 312 184 Z" fill={`url(#${id("wing2")})`} strokeWidth="4" />
          <path d="M 308 198 C 336 168 368 138 412 120 C 392 154 362 182 320 204 Z" fill={`url(#${id("wing2")})`} strokeWidth="4" />
          <path d="M 312 208 C 342 194 376 180 418 174 C 398 206 364 226 324 232 Z" fill="#d47d22" strokeWidth="4" />
        </g>

        <g className="mascot-leg-back">
          <path d="M 226 286 C 198 296 176 316 160 342 C 152 354 144 364 132 372" fill="none" strokeWidth="26" />
          <path d="M 226 286 C 198 296 176 316 160 342 C 152 354 144 364 132 372" fill="none" stroke="#f6b436" strokeWidth="17" />
          <ellipse cx="124" cy="372" rx="21" ry="12" transform="rotate(-18 124 372)" fill="#ffd56b" strokeWidth="5" />
          <path d="M 112 368 l 7 5 M 121 365 l 7 5 M 130 363 l 6 4" fill="none" stroke="#3b2412" strokeWidth="3" />
        </g>
        <g className="mascot-leg-front">
          <path d="M 252 288 C 276 300 294 322 306 348 C 312 360 324 368 338 372" fill="none" strokeWidth="26" />
          <path d="M 252 288 C 276 300 294 322 306 348 C 312 360 324 368 338 372" fill="none" stroke="#f6b436" strokeWidth="17" />
          <ellipse cx="346" cy="374" rx="21" ry="12" transform="rotate(12 346 374)" fill="#ffd56b" strokeWidth="5" />
          <path d="M 342 366 l 3 8 M 351 368 l 3 8 M 360 371 l 3 7" fill="none" stroke="#3b2412" strokeWidth="3" />
        </g>

        <g className="mascot-torso">
          <path d="M 222 194 C 238 178 278 176 304 190 C 320 214 322 258 308 300 C 286 314 254 314 234 300 C 218 266 212 226 222 194 Z" fill={`url(#${id("suit")})`} strokeWidth="5" />
          <path d="M 252 188 L 284 190 L 282 254 L 268 276 L 252 256 L 244 206 Z" fill="#fff8ec" strokeWidth="4" />
          <path d="M 252 188 L 268 276 L 244 238 L 232 202 Z" fill="#2d5a8c" strokeWidth="4" />
          <path d="M 284 190 L 268 276 L 298 240 L 310 202 Z" fill="#2d5a8c" strokeWidth="4" />
          <path d="M 262 206 L 278 206 L 274 218 L 266 218 Z" fill="#e0322e" strokeWidth="3" />
          <path d="M 266 218 L 274 218 L 278 248 L 270 270 L 262 248 Z" fill="#e0322e" strokeWidth="3" />
          <path d="M 270 222 L 273 248" fill="none" stroke="#ffb4a8" strokeWidth="2" />
          <circle cx="268" cy="282" r="3.5" fill="#f6b436" strokeWidth="2" />
        </g>

        <g className="mascot-arm-back">
          <path d="M 232 212 C 212 222 194 236 178 254" fill="none" strokeWidth="24" />
          <path d="M 232 212 C 212 222 194 236 178 254" fill="none" stroke="#25507f" strokeWidth="15" />
          <ellipse cx="172" cy="266" rx="16" ry="13" transform="rotate(-24 172 266)" fill="#ffd56b" strokeWidth="5" />
          <g className="mascot-case">
            <path d="M 146 300 C 146 274 192 274 192 300" fill="none" strokeWidth="11" />
            <path d="M 146 300 C 146 274 192 274 192 300" fill="none" stroke="#8a4f1c" strokeWidth="5" />
            <rect x="110" y="298" width="116" height="70" rx="14" fill={`url(#${id("case")})`} strokeWidth="5" />
            <path d="M 112 318 C 112 307 118 300 127 300 H 209 C 218 300 224 307 224 318 V 324 H 112 Z" fill="#b56e2c" strokeWidth="4" />
            <path d="M 142 324 V 366 M 194 324 V 366" fill="none" stroke="#6b3c14" strokeWidth="3" />
            <rect x="128" y="334" width="20" height="13" rx="3" fill="#f6b436" strokeWidth="3" />
            <rect x="188" y="334" width="20" height="13" rx="3" fill="#f6b436" strokeWidth="3" />
            <circle cx="168" cy="340" r="8" fill="#f6b436" strokeWidth="3" />
            <circle cx="168" cy="339" r="2.5" fill="#3b2412" stroke="none" />
            <path d="M 124 318 C 140 311 172 310 196 312" fill="none" stroke="#ffe7b0" strokeWidth="2.5" opacity=".5" />
          </g>
        </g>

        <g className="mascot-arm-front">
          <path d="M 302 212 C 324 218 342 226 348 214" fill="none" strokeWidth="24" />
          <path d="M 302 212 C 324 218 342 226 348 214" fill="none" stroke="#25507f" strokeWidth="15" />
          <circle cx="356" cy="204" r="16" fill="#ffd56b" strokeWidth="5" />
          <path d="M 348 195 C 352 192 358 192 362 195 M 347 202 C 352 199 359 199 364 202" fill="none" stroke="#3b2412" strokeWidth="3" />
        </g>

        <g className="mascot-head">
          <path d="M 240 74 C 220 50 224 30 236 16 C 246 36 258 48 270 56 Z" fill="#f6b436" strokeWidth="5" />
          <path d="M 268 58 C 262 34 276 16 294 8 C 294 30 300 44 306 58 Z" fill="#f0a53a" strokeWidth="5" />
          <path d="M 312 66 C 328 44 346 34 364 34 C 352 52 346 68 342 82 Z" fill="#e6891f" strokeWidth="5" />
          <path d="M 212 116 C 190 122 176 134 170 152 C 190 150 204 158 214 168 Z" fill="#f6b436" strokeWidth="5" />
          <path d="M 348 124 C 370 126 386 140 394 158 C 374 156 360 164 350 174 Z" fill="#e6891f" strokeWidth="5" />
          <ellipse cx="278" cy="132" rx="78" ry="74" fill="#e6891f" strokeWidth="5" />
          <path d="M 232 104 C 244 72 286 60 318 78 C 344 92 356 126 346 158 C 336 190 306 206 274 200 C 244 194 218 174 212 144 C 208 126 218 112 232 104 Z" fill={`url(#${id("face")})`} strokeWidth="5" />
          <ellipse cx="276" cy="164" rx="44" ry="28" fill="#ffe59a" strokeWidth="4" />
          <path d="M 232 104 C 246 98 264 100 274 110" fill="none" strokeWidth="8" />
          <path d="M 324 104 C 310 98 292 100 282 110" fill="none" strokeWidth="8" />
          <g className="mascot-eye">
            <ellipse cx="250" cy="132" rx="16" ry="18" transform="rotate(8 250 132)" fill="#fffdf5" strokeWidth="5" />
            <circle cx="253" cy="133" r="10" fill="#f59e0b" strokeWidth="2" />
            <circle cx="255" cy="133" r="5.5" fill="#2b1a0e" stroke="none" />
            <circle cx="252" cy="129" r="2.4" fill="#fff" stroke="none" />
          </g>
          <g className="mascot-eye">
            <ellipse cx="306" cy="132" rx="16" ry="18" transform="rotate(-8 306 132)" fill="#fffdf5" strokeWidth="5" />
            <circle cx="309" cy="133" r="10" fill="#f59e0b" strokeWidth="2" />
            <circle cx="311" cy="133" r="5.5" fill="#2b1a0e" stroke="none" />
            <circle cx="308" cy="129" r="2.4" fill="#fff" stroke="none" />
          </g>
          <path d="M 254 146 C 268 130 296 130 312 146 C 318 152 322 162 328 170 C 316 166 304 168 296 176 C 288 170 276 168 260 170 C 254 162 250 154 254 146 Z" fill={`url(#${id("beak")})`} strokeWidth="4" />
          <path d="M 268 170 C 280 178 296 178 306 172 C 298 184 278 186 266 178 Z" fill="#c9650a" strokeWidth="3" />
          <ellipse cx="292" cy="150" rx="2.5" ry="1.8" fill="#3b2412" stroke="none" />
          <path d="M 270 88 C 266 76 272 66 282 60 C 280 72 284 80 290 86 Z" fill="#f6b436" strokeWidth="4" />
        </g>
      </g>
    </>
  );
}

export function EagleLionMascot({ idPrefix = "m", className }: { idPrefix?: string; className?: string }): React.JSX.Element {
  return (
    <svg viewBox="0 0 440 420" aria-hidden="true" data-mode="running" className={cn("mascot", className)}>
      <EagleLionMascotArt idPrefix={idPrefix} />
    </svg>
  );
}
