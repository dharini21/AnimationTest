export default function Earth() {
  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, width: "100%", pointerEvents: "none" }}>
      <svg width="100%" viewBox="0 0 680 200" preserveAspectRatio="xMidYMax meet">
        <defs>
          <clipPath id="earthClip">
            <ellipse cx="340" cy="260" rx="400" ry="265" />
          </clipPath>
          <radialGradient id="oceanG" cx="42%" cy="28%" r="65%">
            <stop offset="0%" stopColor="#4db8e8" />
            <stop offset="45%" stopColor="#2a8fd4" />
            <stop offset="100%" stopColor="#1060a8" />
          </radialGradient>
          <radialGradient id="landG" cx="40%" cy="30%" r="60%">
            <stop offset="0%" stopColor="#5ecf5e" />
            <stop offset="100%" stopColor="#2d9e40" />
          </radialGradient>
        </defs>

        {/* Ocean base */}
        <ellipse cx="340" cy="260" rx="400" ry="265" fill="url(#oceanG)" />

        <g clipPath="url(#earthClip)">
          {/* North America */}
          <path
            d="M105,185 C118,158 148,140 178,138 C200,137 222,145 238,158
               C252,170 258,186 252,200 C245,216 226,225 204,228
               C182,231 158,226 140,214 C120,202 96,210 105,185 Z"
            fill="url(#landG)"
          />
          <path
            d="M135,145 C150,132 172,128 192,133 C208,138 220,150 218,163
               C215,176 198,183 178,181 C158,179 136,168 135,145 Z"
            fill="#3db850"
          />
          {/* Greenland */}
          <path
            d="M200,108 C212,102 228,104 236,114 C244,124 240,138 228,142
               C216,146 202,140 196,130 C190,120 190,114 200,108 Z"
            fill="#4cc45e"
          />
          {/* Central America */}
          <path
            d="M210,235 C220,228 234,228 240,238 C246,248 240,260 228,262
               C218,264 208,256 210,235 Z"
            fill="#3db850"
          />
          {/* South America */}
          <path
            d="M195,258 C212,245 238,244 256,256 C274,268 280,290 272,310
               C264,328 244,336 224,332 C202,328 186,310 184,290
               C182,272 180,270 195,258 Z"
            fill="url(#landG)"
          />

          {/* Europe */}
          <path
            d="M330,128 C340,120 356,120 364,130 C372,140 368,154 356,158
               C344,162 330,156 326,144 C322,134 322,136 330,128 Z"
            fill="#4cc45e"
          />
          <path
            d="M344,110 C352,104 364,106 370,116 C376,126 370,136 358,138
               C348,140 338,132 340,120 C341,114 344,110 344,110 Z"
            fill="#3db850"
          />
          {/* Scandinavia */}
          <path
            d="M350,95 C358,88 370,90 374,100 C378,110 372,118 362,118
               C352,118 344,110 350,95 Z"
            fill="#4cc45e"
          />

          {/* Africa */}
          <path
            d="M336,162 C352,155 372,158 382,172 C392,186 390,206 378,220
               C366,234 346,238 330,230 C314,222 308,202 314,184
               C318,170 322,168 336,162 Z"
            fill="url(#landG)"
          />
          <path
            d="M330,230 C338,225 350,228 356,240 C362,252 356,264 344,266
               C332,268 322,258 326,246 C328,238 330,230 330,230 Z"
            fill="#3db850"
          />
          {/* Madagascar */}
          <path
            d="M388,222 C394,218 400,220 402,228 C404,236 400,244 392,244
               C386,244 382,236 386,228 Z"
            fill="#4cc45e"
          />

          {/* Middle East */}
          <path
            d="M385,155 C396,148 410,150 416,162 C422,174 416,186 404,188
               C392,190 382,180 384,168 C385,160 385,155 385,155 Z"
            fill="#4cc45e"
          />

          {/* Asia main */}
          <path
            d="M408,108 C432,94 470,92 500,104 C530,116 548,138 544,160
               C540,182 520,196 496,198 C470,200 444,188 428,170
               C412,152 386,120 408,108 Z"
            fill="url(#landG)"
          />
          <path
            d="M460,90 C478,82 500,84 514,96 C528,108 526,126 510,132
               C494,138 472,132 464,118 C456,106 444,98 460,90 Z"
            fill="#4cc45e"
          />
          {/* India */}
          <path
            d="M446,172 C456,165 468,167 474,178 C480,190 474,204 462,208
               C450,212 440,202 440,190 C440,180 438,178 446,172 Z"
            fill="#3db850"
          />
          {/* SE Asia */}
          <path
            d="M530,118 C538,112 548,114 552,124 C556,134 550,142 540,142
               C530,142 524,134 530,118 Z"
            fill="#4cc45e"
          />
          <path
            d="M510,145 C520,140 532,143 536,153 C540,163 532,172 520,172
               C510,172 504,163 510,145 Z"
            fill="#3db850"
          />

          {/* Australia */}
          <path
            d="M540,195 C558,186 580,188 592,202 C604,216 600,234 586,242
               C572,250 552,246 542,232 C532,220 524,204 540,195 Z"
            fill="url(#landG)"
          />
          <path
            d="M580,188 C590,182 602,185 606,196 C610,207 604,216 592,216
               C582,216 574,206 580,188 Z"
            fill="#3db850"
          />

          {/* Antarctica */}
          <path
            d="M160,310 C200,298 260,295 320,296 C380,297 440,298 500,300
               C540,302 580,306 610,315 C640,324 660,338 660,350 L160,350 Z"
            fill="#ddf0ff"
            opacity="0.55"
          />

          {/* Ocean sheen */}
          <ellipse cx="200" cy="175" rx="60" ry="18" fill="#6dcef5" opacity="0.12" />
          <ellipse cx="460" cy="150" rx="70" ry="20" fill="#6dcef5" opacity="0.1" />
          <ellipse cx="340" cy="200" rx="200" ry="15" fill="#5bc8f0" opacity="0.08" />
          {/* Globe highlight */}
          <ellipse cx="240" cy="148" rx="80" ry="40" fill="white" opacity="0.08" />
        </g>

        {/* Atmosphere rim */}
        <ellipse cx="340" cy="260" rx="400" ry="265" fill="none" stroke="#70d8ff" strokeWidth="3" opacity="0.22" />
        <ellipse cx="340" cy="260" rx="398" ry="263" fill="none" stroke="#b0eeff" strokeWidth="1" opacity="0.12" />
      </svg>
    </div>
  );
}
