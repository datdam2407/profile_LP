import React from "react";

export type WallpaperId = "kyoto-twilight" | "sky-citadel" | "moon-sakura";

export interface WallpaperMeta {
  id: WallpaperId;
  titleEn: string;
  titleVi: string;
  tagEn: string;
  tagVi: string;
  swatch: string;
  resolution: string;
}

export const WALLPAPERS: WallpaperMeta[] = [
  {
    id: "kyoto-twilight",
    titleEn: "Kyoto twilight",
    titleVi: "Kyoto hoàng hôn",
    tagEn: "Higashiyama · 60fps",
    tagVi: "Higashiyama · 60fps",
    swatch: "#E86535",
    resolution: "4K LIVE",
  },
  {
    id: "sky-citadel",
    titleEn: "Sky citadel",
    titleVi: "Thành cổ trên mây",
    tagEn: "Cloud sea · 60fps",
    tagVi: "Biển mây · 60fps",
    swatch: "#3C85B8",
    resolution: "4K LIVE",
  },
  {
    id: "moon-sakura",
    titleEn: "Moon sakura",
    titleVi: "Anh đào dưới trăng",
    tagEn: "Night pond · 60fps",
    tagVi: "Hồ đêm · 60fps",
    swatch: "#E8A298",
    resolution: "4K LIVE",
  },
];

function KyotoTwilightSvg() {
  return (
    <svg
      viewBox="0 0 360 720"
      preserveAspectRatio="xMidYMid slice"
      className="wallpaper-svg"
      role="img"
      aria-label="Kyoto twilight 4K anime wallpaper"
    >
      <defs>
        <linearGradient id="kt-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0E1A2B" />
          <stop offset="28%" stopColor="#1F2F44" />
          <stop offset="52%" stopColor="#7C3427" />
          <stop offset="70%" stopColor="#DA6133" />
          <stop offset="84%" stopColor="#F5BA72" />
          <stop offset="100%" stopColor="#261B1A" />
        </linearGradient>
        <radialGradient id="kt-sun-glow" cx="56%" cy="56%" r="44%">
          <stop offset="0%" stopColor="#FFE1A3" stopOpacity="0.88" />
          <stop offset="38%" stopColor="#EF7E42" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#EF7E42" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="kt-lantern-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD28A" stopOpacity="0.92" />
          <stop offset="48%" stopColor="#EB622D" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#EB622D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="kt-road" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B2724" />
          <stop offset="45%" stopColor="#261C1D" />
          <stop offset="100%" stopColor="#141114" />
        </linearGradient>
        <linearGradient id="kt-reflection" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4B269" stopOpacity="0.46" />
          <stop offset="60%" stopColor="#DC5E2E" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#141114" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Twilight sky */}
      <rect width="360" height="720" fill="url(#kt-sky)" />
      <rect width="360" height="520" fill="url(#kt-sun-glow)" />

      {/* Early evening stars & crescent moon */}
      <g fill="#FFF2D6" opacity="0.82">
        <circle cx="52" cy="74" r="1.1" />
        <circle cx="118" cy="54" r="1.4" />
        <circle cx="182" cy="88" r="0.9" />
        <circle cx="268" cy="64" r="1.2" />
        <circle cx="312" cy="112" r="1.0" />
        <circle cx="78" cy="136" r="0.9" />
      </g>
      <path
        d="M286 96C278 97 272 104 273 113C274 121 281 127 290 126C283 129 274 126 269 119C264 111 267 100 275 95C279 93 283 94 286 96Z"
        fill="#FCE9C2"
        opacity="0.9"
      />

      {/* Painterly sunset clouds */}
      <g className="wp-anim-cloud-slow">
        <path
          d="M-20 220C28 194 76 196 124 212C154 222 198 205 240 218C284 232 332 214 385 228V264H-20V220Z"
          fill="#3E2C28"
          opacity="0.58"
        />
        <path
          d="M-10 264C45 244 102 252 152 268C204 284 260 250 326 266C350 272 370 274 384 272V296H-10V264Z"
          fill="#B6492B"
          opacity="0.52"
        />
        <ellipse cx="105" cy="248" rx="74" ry="12" fill="#F29B59" opacity="0.48" />
        <ellipse cx="268" cy="282" rx="88" ry="13" fill="#F8C881" opacity="0.55" />
      </g>

      {/* Layered Higashiyama ridges */}
      <path
        d="M0 430C55 398 118 394 176 414C236 434 295 384 360 398V505H0V430Z"
        fill="#392A27"
        opacity="0.85"
      />
      <path
        d="M0 456C68 432 130 436 196 452C258 467 308 424 360 436V525H0V456Z"
        fill="#241C1A"
      />

      {/* Five-story Yasaka Pagoda silhouette */}
      <g fill="#1A1514">
        {/* Spire (Sorin) */}
        <rect x="200.5" y="196" width="3" height="44" />
        <circle cx="202" cy="204" r="2.6" />
        <rect x="197" y="213" width="10" height="2" rx="1" />
        <rect x="198" y="218" width="8" height="2" rx="1" />
        <rect x="198" y="223" width="8" height="2" rx="1" />
        {/* Tier 5 */}
        <path d="M202 237L232 254C224 257 216 258 202 258C188 258 180 257 172 254L202 237Z" />
        <rect x="186" y="257" width="32" height="20" />
        {/* Tier 4 */}
        <path d="M167 278L185 268H219L237 278C228 282 216 283 202 283C188 283 176 282 167 278Z" />
        <rect x="183" y="282" width="38" height="23" />
        {/* Tier 3 */}
        <path d="M161 306L182 295H222L243 306C232 311 218 312 202 312C186 312 172 311 161 306Z" />
        <rect x="180" y="311" width="44" height="26" />
        {/* Tier 2 */}
        <path d="M155 339L179 327H225L249 339C236 344 220 346 202 346C184 346 168 344 155 339Z" />
        <rect x="177" y="345" width="50" height="30" />
        {/* Tier 1 */}
        <path d="M148 377L175 364H229L256 377C242 383 223 385 202 385C181 385 162 383 148 377Z" />
        <rect x="172" y="384" width="60" height="60" />
        {/* Subtle warm sunset rim on left pagoda eaves */}
        <path
          d="M172 254L202 237M167 278L185 268M161 306L182 295M155 339L179 327M148 377L175 364"
          stroke="#F4A564"
          strokeWidth="1.2"
          opacity="0.55"
        />
      </g>

      {/* Cobblestone street in perspective */}
      <polygon points="154,462 216,462 360,720 0,720" fill="url(#kt-road)" />
      <polygon points="168,466 206,466 254,720 112,720" fill="url(#kt-reflection)" />
      {/* Stone step lines */}
      <g stroke="#503530" strokeWidth="1" opacity="0.45">
        <line x1="138" y1="504" x2="232" y2="504" />
        <line x1="118" y1="542" x2="254" y2="542" />
        <line x1="94" y1="588" x2="280" y2="588" />
        <line x1="64" y1="642" x2="312" y2="642" />
      </g>

      {/* Left Machiya wooden houses */}
      <g>
        <polygon points="0,382 146,448 146,612 0,720" fill="#181414" />
        <polygon points="0,368 158,442 148,454 0,388" fill="#120F0E" />
        <polygon points="0,466 132,504 124,515 0,484" fill="#14100F" />
        {/* Warm lit shoji windows */}
        <polygon points="16,520 56,530 56,586 16,580" fill="#F29F4B" opacity="0.88" />
        <polygon points="68,532 98,540 98,582 68,578" fill="#E87D37" opacity="0.78" />
        <polygon points="108,540 128,544 128,574 108,572" fill="#F5BA67" opacity="0.68" />
        {/* Lattice mullions */}
        <g stroke="#241717" strokeWidth="1.5">
          <line x1="36" y1="525" x2="36" y2="583" />
          <line x1="16" y1="550" x2="56" y2="558" />
          <line x1="83" y1="536" x2="83" y2="580" />
        </g>
      </g>

      {/* Right Machiya wooden houses */}
      <g>
        <polygon points="360,398 224,458 224,616 360,720" fill="#171312" />
        <polygon points="360,384 214,452 224,462 360,404" fill="#110E0D" />
        <polygon points="360,480 238,514 246,525 360,498" fill="#13100F" />
        <polygon points="296,532 342,522 342,586 296,590" fill="#F19B48" opacity="0.86" />
        <polygon points="256,542 284,536 284,580 256,584" fill="#DC6D2E" opacity="0.76" />
        <g stroke="#241717" strokeWidth="1.5">
          <line x1="319" y1="527" x2="319" y2="588" />
          <line x1="296" y1="558" x2="342" y2="552" />
        </g>
      </g>

      {/* Hanging warm lanterns with glow */}
      <g className="wp-anim-glow">
        <circle cx="96" cy="526" r="46" fill="url(#kt-lantern-glow)" />
        <ellipse cx="96" cy="526" rx="7" ry="10" fill="#FFCE7A" stroke="#C9411E" strokeWidth="1.8" />
        <rect x="92" y="514" width="8" height="2.4" fill="#191312" />
        <rect x="92" y="536" width="8" height="2.4" fill="#191312" />

        <circle cx="268" cy="534" r="44" fill="url(#kt-lantern-glow)" />
        <ellipse cx="268" cy="534" rx="6.5" ry="9.5" fill="#FFCE7A" stroke="#C9411E" strokeWidth="1.8" />
        <rect x="264.5" y="522.5" width="7" height="2.4" fill="#191312" />
        <rect x="264.5" y="543.5" width="7" height="2.4" fill="#191312" />

        <circle cx="150" cy="492" r="24" fill="url(#kt-lantern-glow)" />
        <ellipse cx="150" cy="492" rx="4" ry="6" fill="#FFD98E" stroke="#C9411E" strokeWidth="1.2" />
      </g>

      {/* Drifting twilight embers / autumn leaves */}
      <g className="wp-anim-float-up">
        <circle cx="88" cy="442" r="2.2" fill="#FFD584" opacity="0.88" />
        <circle cx="148" cy="396" r="1.8" fill="#FF9E57" opacity="0.82" />
        <circle cx="246" cy="436" r="2.4" fill="#FFD584" opacity="0.85" />
        <circle cx="292" cy="364" r="1.7" fill="#FF9E57" opacity="0.78" />
        <circle cx="122" cy="574" r="2.0" fill="#FFE09C" opacity="0.9" />
        <circle cx="222" cy="592" r="2.3" fill="#FFAE63" opacity="0.84" />
        <path d="M72 324L79 321L76 329Z" fill="#E85A2B" opacity="0.9" />
        <path d="M276 312L284 309L280 318Z" fill="#F07C3E" opacity="0.88" />
      </g>
    </svg>
  );
}

function SkyCitadelSvg() {
  return (
    <svg
      viewBox="0 0 360 720"
      preserveAspectRatio="xMidYMid slice"
      className="wallpaper-svg"
      role="img"
      aria-label="Sky citadel 4K anime wallpaper"
    >
      <defs>
        <linearGradient id="sc-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#124778" />
          <stop offset="34%" stopColor="#2D74A8" />
          <stop offset="64%" stopColor="#7AB4D2" />
          <stop offset="86%" stopColor="#E6D9BF" />
          <stop offset="100%" stopColor="#F5DFBA" />
        </linearGradient>
        <radialGradient id="sc-sun" cx="82%" cy="18%" r="48%">
          <stop offset="0%" stopColor="#FFF9E6" stopOpacity="0.92" />
          <stop offset="35%" stopColor="#FCE1AF" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FCE1AF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sc-rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5D646B" />
          <stop offset="48%" stopColor="#3B4552" />
          <stop offset="100%" stopColor="#232D3B" />
        </linearGradient>
        <linearGradient id="sc-waterfall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#CDECF8" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sc-beam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF7DE" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#FFF7DE" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Daylight anime sky */}
      <rect width="360" height="720" fill="url(#sc-sky)" />
      <rect width="360" height="460" fill="url(#sc-sun)" />

      {/* Sunbeams */}
      <polygon points="240,0 360,0 180,520 96,520" fill="url(#sc-beam)" />
      <polygon points="310,0 360,40 264,500 202,500" fill="url(#sc-beam)" />

      {/* Distant towering cumulus clouds */}
      <g className="wp-anim-cloud-slow">
        <path
          d="M-24 446C6 392 54 378 96 404C116 350 176 340 218 378C252 346 312 360 334 404C358 394 378 408 386 436V560H-24V446Z"
          fill="#FFF8EC"
          opacity="0.94"
        />
        <path
          d="M-24 476C26 438 82 442 128 468C178 430 246 434 294 468C328 450 360 456 386 476V570H-24V476Z"
          fill="#B9CFE0"
          opacity="0.62"
        />
      </g>

      {/* Floating Sky Citadel Island */}
      <g className="wp-anim-hover">
        {/* Craggy floating rock underside */}
        <polygon
          points="86,326 278,326 254,368 228,392 198,448 182,424 166,466 144,398 112,374"
          fill="url(#sc-rock)"
        />
        {/* Sunlit rock facet */}
        <polygon points="190,326 278,326 254,368 228,392 198,448" fill="#6F7982" opacity="0.48" />

        {/* Cascading waterfall ribbons */}
        <path d="M148 332C146 382 142 436 138 518H146C150 436 154 382 155 332Z" fill="url(#sc-waterfall)" />
        <path d="M230 334C231 384 234 432 237 492H242C239 432 236 384 235 334Z" fill="url(#sc-waterfall)" />

        {/* Lush emerald island meadow terraces */}
        <path
          d="M80 326C106 306 146 300 184 302C226 304 260 310 284 326C254 338 220 342 184 342C144 342 108 338 80 326Z"
          fill="#2E7454"
        />
        <path
          d="M96 318C128 302 164 298 198 300C234 302 258 309 272 320C244 326 212 329 182 329C148 329 118 325 96 318Z"
          fill="#4A9B6A"
        />

        {/* Limestone viaduct arches & citadel walls */}
        <rect x="114" y="278" width="136" height="32" rx="3" fill="#EAE1D0" />
        <rect x="114" y="278" width="66" height="32" rx="3" fill="#C9C0B0" />
        <g fill="#2A4660">
          <path d="M126 310V295C126 291 129 288 133 288C137 288 140 291 140 295V310Z" />
          <path d="M148 310V295C148 291 151 288 155 288C159 288 162 291 162 295V310Z" />
          <path d="M170 310V295C170 291 173 288 177 288C181 288 184 291 184 295V310Z" />
          <path d="M192 310V295C192 291 195 288 199 288C203 288 206 291 206 295V310Z" />
          <path d="M214 310V295C214 291 217 288 221 288C225 288 228 291 228 295V310Z" />
        </g>

        {/* Central observatory keep & terracotta roofs */}
        <rect x="158" y="232" width="46" height="48" fill="#F2EAD9" />
        <rect x="158" y="232" width="22" height="48" fill="#D5CCBB" />
        <path d="M154 234C158 210 204 210 208 234Z" fill="#D85B33" />
        <rect x="179" y="198" width="3" height="18" fill="#2A3A4A" />
        <circle cx="180.5" cy="197" r="3.2" fill="#F3B85B" />

        {/* Side towers */}
        <rect x="122" y="248" width="24" height="32" fill="#D8CFBE" />
        <polygon points="118,250 134,230 150,250" fill="#C94F2A" />
        <rect x="218" y="244" width="24" height="36" fill="#F4ECDC" />
        <polygon points="214,246 230,224 246,246" fill="#E36538" />

        {/* Secondary floating satellite rock */}
        <polygon points="48,376 76,376 68,396 58,408 50,392" fill="#465260" />
        <ellipse cx="62" cy="376" rx="15" ry="4.5" fill="#4B9568" />
        <polygon points="292,356 322,356 314,376 304,386 295,372" fill="#525F6E" />
        <ellipse cx="307" cy="356" rx="16" ry="4.5" fill="#4E9C6D" />
      </g>

      {/* Gliding white birds */}
      <g stroke="#FFFDF7" strokeWidth="1.8" fill="none" strokeLinecap="round" className="wp-anim-birds">
        <path d="M62 240C67 235 72 235 76 240C80 235 85 235 90 240" />
        <path d="M92 214C96 210 100 210 103 214C106 210 110 210 114 214" />
        <path d="M266 206C271 201 276 201 280 206C284 201 289 201 294 206" />
      </g>

      {/* Lush foreground sunlit cloud sea */}
      <g className="wp-anim-cloud-fast">
        <path
          d="M-30 568C14 522 72 518 118 552C154 504 226 502 266 544C304 514 352 522 392 560V720H-30V568Z"
          fill="#FFFDF6"
        />
        <path
          d="M-30 618C28 574 96 580 148 614C204 574 282 580 340 616C364 606 380 610 392 620V720H-30V618Z"
          fill="#C5D9E8"
          opacity="0.72"
        />
        <path
          d="M-20 666C48 632 126 638 192 666C252 636 322 642 384 672V720H-20V666Z"
          fill="#78A1C0"
          opacity="0.45"
        />
      </g>
    </svg>
  );
}

function MoonSakuraSvg() {
  return (
    <svg
      viewBox="0 0 360 720"
      preserveAspectRatio="xMidYMid slice"
      className="wallpaper-svg"
      role="img"
      aria-label="Moon sakura 4K anime wallpaper"
    >
      <defs>
        <linearGradient id="ms-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#07131B" />
          <stop offset="36%" stopColor="#0E2632" />
          <stop offset="62%" stopColor="#1B414D" />
          <stop offset="68%" stopColor="#122B35" />
          <stop offset="100%" stopColor="#071219" />
        </linearGradient>
        <radialGradient id="ms-moon-halo" cx="50%" cy="33%" r="44%">
          <stop offset="0%" stopColor="#FFF7E2" stopOpacity="0.96" />
          <stop offset="28%" stopColor="#E6E1CE" stopOpacity="0.34" />
          <stop offset="62%" stopColor="#588A94" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0E2632" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ms-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#163844" />
          <stop offset="52%" stopColor="#0D232E" />
          <stop offset="100%" stopColor="#061017" />
        </linearGradient>
        <radialGradient id="ms-stone-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFD385" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#E87C38" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#E87C38" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Midnight-teal sky (zero purple) */}
      <rect width="360" height="720" fill="url(#ms-sky)" />
      <rect width="360" height="500" fill="url(#ms-moon-halo)" />

      {/* Crisp stars */}
      <g fill="#F6EEDD" opacity="0.72">
        <circle cx="44" cy="82" r="1.1" />
        <circle cx="96" cy="54" r="1.4" />
        <circle cx="294" cy="72" r="1.3" />
        <circle cx="322" cy="134" r="0.9" />
        <circle cx="58" cy="186" r="1.0" />
        <circle cx="308" cy="236" r="1.1" />
      </g>

      {/* Giant luminous full moon */}
      <circle cx="180" cy="238" r="68" fill="#FFF7E4" />
      <g fill="#E7DEC7" opacity="0.45">
        <circle cx="158" cy="222" r="16" />
        <circle cx="204" cy="252" r="20" />
        <circle cx="176" cy="264" r="11" />
      </g>

      {/* Subtle night cloud band across lower moon */}
      <g className="wp-anim-cloud-slow" opacity="0.44">
        <ellipse cx="118" cy="288" rx="92" ry="11" fill="#214B57" />
        <ellipse cx="256" cy="272" rx="84" ry="9" fill="#1A3F4B" />
      </g>

      {/* Distant dark garden shoreline & pines */}
      <path
        d="M0 442C68 424 130 432 186 444C244 456 302 420 360 432V486H0V442Z"
        fill="#0B1E27"
      />

      {/* Temple pond */}
      <rect x="0" y="476" width="360" height="244" fill="url(#ms-water)" />

      {/* Shimmering moon reflection on water */}
      <g className="wp-anim-shimmer" fill="#FFF3D6">
        <rect x="132" y="492" width="96" height="4" rx="2" opacity="0.56" />
        <rect x="142" y="506" width="76" height="3.5" rx="2" opacity="0.48" />
        <rect x="128" y="522" width="104" height="3.5" rx="2" opacity="0.42" />
        <rect x="148" y="540" width="64" height="3" rx="1.5" opacity="0.36" />
        <rect x="136" y="560" width="88" height="3" rx="1.5" opacity="0.30" />
        <rect x="154" y="582" width="52" height="2.6" rx="1.3" opacity="0.24" />
        <rect x="144" y="606" width="72" height="2.4" rx="1.2" opacity="0.18" />
        <rect x="160" y="634" width="40" height="2.2" rx="1.1" opacity="0.14" />
      </g>

      {/* Arched shrine drum bridge (Taikobashi) */}
      <g>
        <path
          d="M52 478C108 424 252 424 308 478H288C240 440 120 440 72 478H52Z"
          fill="#0B161E"
        />
        <path
          d="M66 462C118 416 242 416 294 462"
          stroke="#B9472B"
          strokeWidth="3.5"
          fill="none"
          opacity="0.88"
        />
        <g stroke="#9F3B22" strokeWidth="2.2" opacity="0.82">
          <line x1="108" y1="437" x2="108" y2="452" />
          <line x1="146" y1="427" x2="146" y2="442" />
          <line x1="180" y1="425" x2="180" y2="440" />
          <line x1="214" y1="427" x2="214" y2="442" />
          <line x1="252" y1="437" x2="252" y2="452" />
        </g>
      </g>

      {/* Stone lantern (Ishidoro) on right shore with amber flame */}
      <g className="wp-anim-glow">
        <circle cx="304" cy="442" r="36" fill="url(#ms-stone-glow)" />
        <path d="M292 432L304 422L316 432H292Z" fill="#0B1820" />
        <rect x="298" y="432" width="12" height="12" fill="#0B1820" />
        <rect x="301" y="434.5" width="6" height="7" rx="1" fill="#FFD684" />
        <rect x="296" y="444" width="16" height="4" fill="#0B1820" />
        <rect x="301" y="448" width="6" height="28" fill="#0B1820" />
        {/* Warm reflection in pond */}
        <ellipse cx="304" cy="516" rx="14" ry="3" fill="#F2AA52" opacity="0.34" />
        <ellipse cx="304" cy="530" rx="9" ry="2.2" fill="#F2AA52" opacity="0.22" />
      </g>

      {/* Overhanging Sakura Branches */}
      <g stroke="#1B1513" strokeLinecap="round" fill="none">
        <path d="M-12 92C44 102 96 124 148 158" strokeWidth="7" />
        <path d="M54 112C76 140 84 166 106 184" strokeWidth="4" />
        <path d="M372 128C320 138 272 162 224 196" strokeWidth="6.5" />
        <path d="M302 148C284 176 270 198 252 216" strokeWidth="3.5" />
      </g>

      {/* Sakura blossom clusters (soft ivory & warm blush-coral) */}
      <g>
        {/* Left branch blossoms */}
        <circle cx="28" cy="96" r="24" fill="#F6C8BE" opacity="0.92" />
        <circle cx="58" cy="112" r="22" fill="#FCE6DF" opacity="0.95" />
        <circle cx="94" cy="126" r="19" fill="#F2B4A8" opacity="0.9" />
        <circle cx="128" cy="146" r="16" fill="#FCE9E2" opacity="0.92" />
        <circle cx="78" cy="156" r="18" fill="#F7CCC2" opacity="0.88" />
        <circle cx="106" cy="178" r="13" fill="#FDECE6" opacity="0.9" />
        <circle cx="150" cy="160" r="11" fill="#F2B3A6" opacity="0.88" />
        {/* Right branch blossoms */}
        <circle cx="336" cy="132" r="26" fill="#F5C4B9" opacity="0.92" />
        <circle cx="298" cy="148" r="22" fill="#FCE7E0" opacity="0.94" />
        <circle cx="264" cy="168" r="19" fill="#F1B2A5" opacity="0.9" />
        <circle cx="232" cy="192" r="15" fill="#FDEBE5" opacity="0.92" />
        <circle cx="278" cy="198" r="16" fill="#F7C9BE" opacity="0.88" />
        <circle cx="250" cy="214" r="11" fill="#FCE7E0" opacity="0.9" />
      </g>

      {/* Gently drifting sakura petals */}
      <g className="wp-anim-petals" fill="#FCE4DC">
        <ellipse cx="92" cy="248" rx="4.5" ry="2.2" transform="rotate(28 92 248)" opacity="0.9" />
        <ellipse cx="242" cy="296" rx="4.2" ry="2.1" transform="rotate(-22 242 296)" opacity="0.86" />
        <ellipse cx="146" cy="342" rx="4.8" ry="2.3" transform="rotate(36 146 342)" opacity="0.84" />
        <ellipse cx="64" cy="396" rx="3.8" ry="1.9" transform="rotate(-18 64 396)" opacity="0.8" />
        <ellipse cx="284" cy="378" rx="4.4" ry="2.1" transform="rotate(24 284 378)" opacity="0.85" />
        <ellipse cx="196" cy="404" rx="3.9" ry="1.9" transform="rotate(-30 196 404)" opacity="0.82" />
        <ellipse cx="118" cy="548" rx="4.4" ry="1.6" opacity="0.58" />
        <ellipse cx="246" cy="574" rx="4.0" ry="1.5" opacity="0.5" />
      </g>
    </svg>
  );
}

export function WallpaperStage({
  activeId,
  motionEnabled,
}: {
  activeId: WallpaperId;
  motionEnabled: boolean;
}) {
  return (
    <div
      className={`wallpaper-stage ${motionEnabled ? "motion-on" : "motion-off"}`}
      aria-live="polite"
    >
      <div
        className={`wallpaper-layer ${activeId === "kyoto-twilight" ? "is-active" : ""}`}
        aria-hidden={activeId !== "kyoto-twilight"}
      >
        <KyotoTwilightSvg />
      </div>
      <div
        className={`wallpaper-layer ${activeId === "sky-citadel" ? "is-active" : ""}`}
        aria-hidden={activeId !== "sky-citadel"}
      >
        <SkyCitadelSvg />
      </div>
      <div
        className={`wallpaper-layer ${activeId === "moon-sakura" ? "is-active" : ""}`}
        aria-hidden={activeId !== "moon-sakura"}
      >
        <MoonSakuraSvg />
      </div>
    </div>
  );
}
