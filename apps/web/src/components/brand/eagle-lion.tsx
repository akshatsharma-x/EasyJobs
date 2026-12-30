import { cn } from "@/lib/cn";

/**
 * Brand mascot: a running griffin — eagle head with a lion mane, spread wings, blue suit with a red tie,
 * briefcase in the trailing hand and fist driving forward. Decorative (aria-hidden) and animated via CSS
 * hooks (`mascot-wing-left/right`, `mascot-leg-back/front`, `mascot-arm-back/front`, `mascot-case`,
 * `mascot-tail`, `mascot-head`, `mascot-eye`).
 */
export function EagleLionMascotArt({ idPrefix = "m" }: { idPrefix?: string }): React.JSX.Element {
  const u = (name: string): string => `url(#${idPrefix}-${name})`;
  return (
    <>
      <defs>
        <linearGradient id={`${idPrefix}-gold`} x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor="#ffd874" /><stop offset=".55" stopColor="#f7b23f" /><stop offset="1" stopColor="#e8952a" /></linearGradient>
        <linearGradient id={`${idPrefix}-face`} x1="0" y1="0" x2=".5" y2="1"><stop offset="0" stopColor="#ffe391" /><stop offset="1" stopColor="#f8b23c" /></linearGradient>
        <linearGradient id={`${idPrefix}-mane`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#d58f38" /><stop offset="1" stopColor="#ad6520" /></linearGradient>
        <linearGradient id={`${idPrefix}-wing`} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#c78432" /><stop offset=".55" stopColor="#dc9c47" /><stop offset="1" stopColor="#b77128" /></linearGradient>
        <linearGradient id={`${idPrefix}-wing2`} x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#b9732a" /><stop offset="1" stopColor="#cf8c3b" /></linearGradient>
        <linearGradient id={`${idPrefix}-suit`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7699c4" /><stop offset=".5" stopColor="#5b80aa" /><stop offset="1" stopColor="#456691" /></linearGradient>
        <linearGradient id={`${idPrefix}-case`} x1="0" y1="0" x2=".4" y2="1"><stop offset="0" stopColor="#b47a3d" /><stop offset="1" stopColor="#8c5828" /></linearGradient>
        <linearGradient id={`${idPrefix}-beak`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffcb4d" /><stop offset=".6" stopColor="#f7a01f" /><stop offset="1" stopColor="#e68912" /></linearGradient>
      </defs>
      <g stroke="#3a2314" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <g className="mascot-tail">
          <path d="M 224 318 C 190 336 144 342 110 324 C 96 316 86 304 78 290" fill="none" strokeWidth="16" />
          <path d="M 224 318 C 190 336 144 342 110 324 C 96 316 86 304 78 290" fill="none" stroke="#f4ac3d" strokeWidth="7" />
          <path d="M 82 292 C 62 286 44 270 38 248 C 58 256 76 270 88 286 Z" fill={u("mane")} />
        </g>

        <g className="mascot-wing-left">
          <path d="M 252 176 C 198 118 118 78 44 62 C 96 118 178 178 240 204 Z" fill={u("wing")} />
          <path d="M 246 190 C 184 152 108 120 32 112 C 74 148 140 186 236 212 Z" fill={u("wing2")} />
          <path d="M 240 200 C 178 182 102 160 34 160 C 84 196 152 218 234 222 Z" fill={u("wing")} />
          <path d="M 238 210 C 190 212 128 210 68 214 C 106 234 156 240 204 234 C 218 232 232 226 240 220 Z" fill={u("wing2")} />
          <path d="M 214 168 C 172 128 120 96 76 76" fill="none" stroke="#fbe0a6" strokeWidth="3.5" opacity=".55" />
          <path d="M 202 186 C 160 158 108 136 64 124" fill="none" stroke="#fbe0a6" strokeWidth="3.5" opacity=".5" />
          <path d="M 196 202 C 152 190 104 178 68 170" fill="none" stroke="#fbe0a6" strokeWidth="3" opacity=".45" />
          <path d="M 250 184 C 220 150 184 130 150 124 C 168 152 200 184 240 202 Z" fill="#dfa450" />
          <path d="M 244 198 C 214 186 180 180 150 182 C 174 198 206 212 238 214 Z" fill="#d7963f" />
          <path d="M 240 208 C 214 210 186 216 162 226 C 188 234 214 234 238 224 Z" fill="#cf8c3b" />
        </g>
        <g className="mascot-wing-right">
          <path d="M 322 176 C 372 126 438 86 486 64 C 430 120 372 172 336 200 Z" fill={u("wing")} />
          <path d="M 330 188 C 382 156 450 126 498 116 C 452 162 396 200 338 208 Z" fill={u("wing2")} />
          <path d="M 334 200 C 380 186 440 172 486 170 C 444 206 392 228 338 220 Z" fill={u("wing")} />
          <path d="M 332 214 C 370 220 414 226 450 230 C 420 250 374 250 334 234 Z" fill={u("wing2")} />
          <path d="M 378 152 C 410 118 444 92 472 78" fill="none" stroke="#fbe0a6" strokeWidth="3.5" opacity=".55" />
          <path d="M 386 174 C 420 152 458 134 482 126" fill="none" stroke="#fbe0a6" strokeWidth="3.5" opacity=".5" />
          <path d="M 384 196 C 416 186 450 180 474 178" fill="none" stroke="#fbe0a6" strokeWidth="3" opacity=".45" />
          <path d="M 330 186 C 366 152 404 132 438 128 C 414 154 378 184 340 204 Z" fill="#dfa450" />
          <path d="M 336 198 C 370 184 408 178 440 182 C 412 198 374 210 342 214 Z" fill="#d7963f" />
          <path d="M 336 210 C 364 212 398 220 424 230 C 396 236 362 234 338 222 Z" fill="#cf8c3b" />
        </g>

        <g className="mascot-arm-back">
          <g className="mascot-case">
            <path d="M 104 300 C 104 270 146 270 146 300" fill="none" strokeWidth="15" />
            <path d="M 104 300 C 104 270 146 270 146 300" fill="none" stroke="#8c5828" strokeWidth="7" />
            <g transform="rotate(-8 124 342)">
              <rect x="62" y="298" width="124" height="88" rx="16" fill={u("case")} />
              <path d="M 78 298 H 170 C 177 298 182 304 180 312 L 176 330 C 150 342 98 342 72 330 L 68 312 C 66 304 71 298 78 298 Z" fill="#b97e40" />
              <path d="M 72 330 C 98 342 150 342 176 330" fill="none" strokeWidth="4" />
              <path d="M 98 336 V 386 M 150 336 V 386" fill="none" stroke="#6b4420" strokeWidth="3.5" />
              <rect x="87" y="330" width="22" height="17" rx="4" fill="#f6c453" />
              <rect x="139" y="330" width="22" height="17" rx="4" fill="#f6c453" />
              <circle cx="98" cy="338" r="2.5" fill="#3a2314" stroke="none" />
              <circle cx="150" cy="338" r="2.5" fill="#3a2314" stroke="none" />
              <path d="M 82 312 C 100 308 148 308 166 312" fill="none" stroke="#ffe2ab" strokeWidth="3" opacity=".5" />
            </g>
          </g>
          <path d="M 280 206 C 254 216 224 238 198 262 C 180 278 164 290 148 296" fill="none" strokeWidth="38" />
          <path d="M 280 206 C 254 216 224 238 198 262 C 180 278 164 290 148 296" fill="none" stroke="#587da7" strokeWidth="28" />
          <path d="M 148 296 L 136 314" fill="none" strokeWidth="30" />
          <path d="M 148 296 L 136 314" fill="none" stroke="#fdf6e8" strokeWidth="20" />
          <ellipse cx="126" cy="300" rx="19" ry="16" transform="rotate(-24 126 300)" fill={u("gold")} />
          <path d="M 114 298 C 122 296 132 298 138 304 M 116 306 C 124 304 132 306 136 310" fill="none" strokeWidth="3.2" />
        </g>

        <g className="mascot-leg-back">
          <path d="M 168 372 C 148 380 126 384 104 386 C 86 388 72 394 70 404 C 68 414 86 420 106 418 C 132 416 160 410 186 400 C 204 392 208 378 196 370 Z" fill={u("gold")} />
          <path d="M 84 398 C 94 400 100 406 98 414 M 102 395 C 112 397 118 403 116 412 M 120 393 C 128 395 134 400 134 407" fill="none" strokeWidth="3.2" />
          <path d="M 254 302 C 226 300 198 314 178 334 C 162 350 152 366 164 382 C 176 398 204 390 224 374 C 240 360 254 344 264 330 Z" fill={u("gold")} />
          <path d="M 196 330 C 216 312 238 306 252 308" fill="none" stroke="#ffe0a0" strokeWidth="4" opacity=".55" />
        </g>
        <g className="mascot-leg-front">
          <path d="M 364 356 C 384 360 404 364 426 368 C 446 370 464 376 466 388 C 468 400 450 408 432 406 C 412 404 388 398 366 392 C 348 386 340 366 352 360 Z" fill={u("gold")} />
          <path d="M 442 384 C 452 384 460 388 462 396 M 432 398 C 442 396 450 398 454 404 M 420 402 C 428 400 434 401 440 404" fill="none" strokeWidth="3.2" />
          <path d="M 274 308 C 302 296 338 300 364 318 C 384 332 388 354 372 372 C 354 390 324 382 302 366 C 284 354 268 340 260 332 Z" fill={u("gold")} />
          <path d="M 308 316 C 332 318 352 328 368 342" fill="none" stroke="#ffe0a0" strokeWidth="4" opacity=".55" />
        </g>

        <path d="M 222 286 C 210 304 212 326 230 340 C 252 356 292 358 316 344 C 328 334 334 314 330 292 Z" fill={u("gold")} />
        <path d="M 262 338 C 282 348 306 346 320 334 C 316 348 294 356 272 350 C 266 346 262 342 262 338 Z" fill="#ffe0a0" opacity=".6" stroke="none" />

        <g transform="rotate(16 292 250)">
          <path d="M 248 190 C 238 226 234 270 240 306 L 346 306 C 352 272 350 226 340 190 C 316 172 272 172 248 190 Z" fill={u("suit")} />
          <path d="M 258 194 C 250 226 246 266 250 300" fill="none" stroke="#89aad2" strokeWidth="6" opacity=".5" />
          <path d="M 292 188 L 316 188 L 304 256 L 292 240 Z" fill="#fdf6e8" />
          <path d="M 298 190 L 326 194 L 320 236 L 304 252 Z" fill="#4a6d97" />
          <path d="M 284 190 L 258 196 L 266 238 L 292 252 Z" fill="#4a6d97" />
          <path d="M 296 192 L 308 192 L 305 206 L 293 206 Z" fill="#d9352f" />
          <path d="M 294 206 L 304 206 L 307 238 L 298 258 L 290 238 Z" fill="#d9352f" />
          <path d="M 299 210 L 301 236" fill="none" stroke="#ff8d7e" strokeWidth="2.5" />
          <circle cx="297" cy="280" r="4.5" fill="#f6c453" />
          <circle cx="299" cy="296" r="4.5" fill="#f6c453" />
        </g>

        <g className="mascot-arm-front">
          <path d="M 350 212 C 372 228 390 238 404 240 C 414 232 422 220 428 204" fill="none" strokeWidth="38" />
          <path d="M 350 212 C 372 228 390 238 404 240 C 414 232 422 220 428 204" fill="none" stroke="#587da7" strokeWidth="28" />
          <path d="M 427 206 L 433 196" fill="none" strokeWidth="30" />
          <path d="M 427 206 L 433 196" fill="none" stroke="#fdf6e8" strokeWidth="21" />
          <circle cx="442" cy="182" r="23" fill={u("gold")} />
          <path d="M 432 174 C 438 172 444 174 448 178 M 430 184 C 438 182 444 184 448 188 M 434 194 C 440 192 446 194 450 197" fill="none" strokeWidth="3.2" />
        </g>

        <g className="mascot-head">
          <g fill={u("mane")}>
            <path d="M 292 92 C 276 76 268 54 274 32 C 290 46 304 62 312 80 Z" />
            <path d="M 318 78 C 317 54 328 34 346 24 C 352 44 352 64 346 82 Z" />
            <path d="M 352 86 C 366 66 386 54 406 52 C 396 70 388 88 384 106 Z" />
            <path d="M 270 112 C 248 102 232 82 228 60 C 248 70 268 86 280 100 Z" />
            <path d="M 262 152 C 240 152 218 142 204 126 C 226 124 244 116 260 104 Z" />
            <path d="M 272 176 C 256 184 238 184 222 176 C 236 168 248 156 258 146 Z" />
          </g>
          <path d="M 272 132 C 270 98 296 70 328 68 C 362 66 388 92 390 124 C 392 154 372 180 342 190 C 312 198 282 182 272 158 C 269 148 270 140 272 132 Z" fill={u("face")} />
          <path d="M 284 162 C 296 180 318 190 342 188 C 362 184 378 170 384 150 C 364 164 322 170 284 162 Z" fill="#ffd97e" stroke="none" opacity=".7" />
          <path d="M 290 104 C 300 82 324 66 354 68 C 342 76 334 88 330 100 C 318 92 302 96 290 104 Z" fill="#e99f30" strokeWidth="3.5" />
          <path d="M 322 74 C 336 68 350 70 362 80" fill="none" stroke="#ffe391" strokeWidth="3" opacity=".6" />
          <g className="mascot-eye">
            <ellipse cx="308" cy="128" rx="16" ry="17" fill="#fffdf5" strokeWidth="4" />
            <circle cx="312" cy="129" r="10" fill="#f7a51a" stroke="#b86a10" strokeWidth="2" />
            <circle cx="314" cy="129" r="5.5" fill="#2b1a0e" stroke="none" />
            <circle cx="310.5" cy="125.5" r="2.5" fill="#fff" stroke="none" />
          </g>
          <g className="mascot-eye">
            <ellipse cx="350" cy="126" rx="16" ry="17" fill="#fffdf5" strokeWidth="4" />
            <circle cx="354" cy="127" r="10" fill="#f7a51a" stroke="#b86a10" strokeWidth="2" />
            <circle cx="356" cy="127" r="5.5" fill="#2b1a0e" stroke="none" />
            <circle cx="352.5" cy="123.5" r="2.5" fill="#fff" stroke="none" />
          </g>
          <path d="M 282 96 C 296 90 314 94 326 104" fill="none" strokeWidth="9" />
          <path d="M 378 92 C 364 86 346 90 334 100" fill="none" strokeWidth="9" />
          <path d="M 334 146 C 352 134 378 136 396 148 C 408 156 414 168 410 182 C 402 172 390 166 376 166 C 362 168 348 170 338 164 C 330 158 330 150 334 146 Z" fill={u("beak")} />
          <path d="M 343 142 C 358 137 378 140 392 150" fill="none" stroke="#ffe391" strokeWidth="3.5" opacity=".7" />
          <ellipse cx="362" cy="154" rx="3.5" ry="2.4" transform="rotate(18 362 154)" fill="#3a2314" stroke="none" />
          <path d="M 340 166 C 352 172 370 174 386 168 C 380 182 364 190 346 184 C 338 180 336 172 340 166 Z" fill="#e28c17" />
          <path d="M 350 176 C 362 180 374 180 382 176" fill="none" stroke="#ffc94d" strokeWidth="3" opacity=".6" />
        </g>
      </g>
    </>
  );
}

export function EagleLionMascot({ idPrefix = "m", className }: { idPrefix?: string; className?: string }): React.JSX.Element {
  return (
    <svg viewBox="0 0 520 440" aria-hidden="true" data-mode="running" className={cn("mascot", className)}>
      <EagleLionMascotArt idPrefix={idPrefix} />
    </svg>
  );
}
