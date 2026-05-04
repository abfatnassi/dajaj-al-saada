/* SVG illustrations — chacune renvoie une string SVG.
   Style : illustration plate moderne, palette cohérente avec le thème. */

window.SVG_ART = {
  australorp: () => `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="125" rx="80" ry="8" fill="rgba(0,0,0,.08)"/>
      <!-- Body (dark) -->
      <ellipse cx="100" cy="90" rx="48" ry="35" fill="#1B1B1B"/>
      <ellipse cx="105" cy="85" rx="42" ry="30" fill="#2D2D2D"/>
      <!-- Tail feathers -->
      <path d="M50 80 Q30 60 38 90 Q42 95 55 90 Z" fill="#1B1B1B"/>
      <path d="M48 75 Q28 55 30 75" fill="#2D2D2D"/>
      <!-- Head -->
      <circle cx="138" cy="62" r="20" fill="#1B1B1B"/>
      <!-- Comb -->
      <path d="M132 45 Q138 38 145 45 Q140 42 148 50 Z" fill="#E63946"/>
      <!-- Wattle -->
      <path d="M148 70 Q155 76 148 78 Z" fill="#E63946"/>
      <!-- Beak -->
      <path d="M156 62 L165 64 L156 66 Z" fill="#F4A261"/>
      <!-- Eye -->
      <circle cx="143" cy="58" r="3" fill="#FFE4D2"/>
      <circle cx="144" cy="59" r="1.5" fill="#1B1B1B"/>
      <!-- Legs -->
      <rect x="92" y="118" width="3" height="10" fill="#F4A261"/>
      <rect x="108" y="118" width="3" height="10" fill="#F4A261"/>
    </svg>
  `,

  leghorn: () => `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="125" rx="80" ry="8" fill="rgba(0,0,0,.08)"/>
      <!-- Body (white) -->
      <ellipse cx="100" cy="90" rx="48" ry="35" fill="#FFFFFF" stroke="#E5DDD0" stroke-width="1"/>
      <ellipse cx="105" cy="85" rx="42" ry="30" fill="#FAFAFA"/>
      <path d="M50 80 Q30 60 38 90 Q42 95 55 90 Z" fill="#FFFFFF" stroke="#E5DDD0" stroke-width="1"/>
      <circle cx="138" cy="62" r="20" fill="#FFFFFF" stroke="#E5DDD0" stroke-width="1"/>
      <path d="M130 42 Q138 35 146 45 Q142 38 150 48 Z" fill="#E63946"/>
      <path d="M148 70 Q156 78 148 80 Z" fill="#E63946"/>
      <path d="M156 62 L166 64 L156 66 Z" fill="#F4A261"/>
      <circle cx="143" cy="58" r="3" fill="#1B1B1B"/>
      <circle cx="143.5" cy="57" r="1" fill="#FFF"/>
      <rect x="92" y="118" width="3" height="10" fill="#F4A261"/>
      <rect x="108" y="118" width="3" height="10" fill="#F4A261"/>
    </svg>
  `,

  amrock: () => `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="amrockPattern" width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#E5E5E5"/>
          <rect width="3" height="3" fill="#4A4A4A"/>
          <rect x="3" y="3" width="3" height="3" fill="#4A4A4A"/>
        </pattern>
      </defs>
      <ellipse cx="100" cy="125" rx="80" ry="8" fill="rgba(0,0,0,.08)"/>
      <!-- 3 birds -->
      <g transform="translate(-25 5)">
        <ellipse cx="80" cy="92" rx="28" ry="22" fill="url(#amrockPattern)"/>
        <circle cx="103" cy="76" r="13" fill="url(#amrockPattern)"/>
        <path d="M99 65 Q103 60 108 65 Z" fill="#E63946"/>
        <path d="M115 76 L122 78 L115 80 Z" fill="#F4A261"/>
        <circle cx="106" cy="74" r="2" fill="#1B1B1B"/>
      </g>
      <g>
        <ellipse cx="100" cy="92" rx="28" ry="22" fill="url(#amrockPattern)"/>
        <circle cx="123" cy="76" r="13" fill="url(#amrockPattern)"/>
        <path d="M119 65 Q123 60 128 65 Z" fill="#E63946"/>
        <path d="M135 76 L142 78 L135 80 Z" fill="#F4A261"/>
        <circle cx="126" cy="74" r="2" fill="#1B1B1B"/>
      </g>
      <g transform="translate(25 5)">
        <ellipse cx="120" cy="92" rx="28" ry="22" fill="url(#amrockPattern)"/>
        <circle cx="143" cy="76" r="13" fill="url(#amrockPattern)"/>
        <path d="M139 65 Q143 60 148 65 Z" fill="#E63946"/>
        <path d="M155 76 L162 78 L155 80 Z" fill="#F4A261"/>
        <circle cx="146" cy="74" r="2" fill="#1B1B1B"/>
      </g>
    </svg>
  `,

  fayoumi: () => `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="100" cy="125" rx="80" ry="8" fill="rgba(0,0,0,.08)"/>
      <ellipse cx="100" cy="90" rx="46" ry="33" fill="#C9A87A"/>
      <ellipse cx="105" cy="85" rx="40" ry="28" fill="#D9BB8E"/>
      <path d="M52 80 Q35 55 42 90 Z" fill="#8B6F47"/>
      <circle cx="138" cy="62" r="19" fill="#C9A87A"/>
      <path d="M132 45 Q138 38 145 45 Z" fill="#E63946"/>
      <path d="M148 70 Q155 76 148 78 Z" fill="#E63946"/>
      <path d="M156 62 L165 64 L156 66 Z" fill="#3A3A3A"/>
      <circle cx="143" cy="58" r="2.5" fill="#1B1B1B"/>
      <rect x="92" y="118" width="3" height="10" fill="#F4A261"/>
      <rect x="108" y="118" width="3" height="10" fill="#F4A261"/>
    </svg>
  `,

  "egg-dark": () => `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
      <!-- Carton -->
      <rect x="20" y="80" width="160" height="50" rx="6" fill="#A07856"/>
      <rect x="20" y="80" width="160" height="8" fill="#8B6845"/>
      <!-- Dimples -->
      <ellipse cx="50" cy="105" rx="22" ry="14" fill="#8B6845"/>
      <ellipse cx="100" cy="105" rx="22" ry="14" fill="#8B6845"/>
      <ellipse cx="150" cy="105" rx="22" ry="14" fill="#8B6845"/>
      <!-- Eggs (speckled brown) -->
      <ellipse cx="50" cy="92" rx="14" ry="18" fill="#8B5A3C"/>
      <ellipse cx="100" cy="92" rx="14" ry="18" fill="#9C6B47"/>
      <ellipse cx="150" cy="92" rx="14" ry="18" fill="#7D4F35"/>
      <!-- Speckles -->
      <circle cx="48" cy="88" r="1" fill="#5C3826"/>
      <circle cx="53" cy="95" r="1" fill="#5C3826"/>
      <circle cx="98" cy="90" r="1" fill="#6B4530"/>
      <circle cx="103" cy="96" r="1" fill="#6B4530"/>
      <circle cx="148" cy="88" r="1" fill="#4A2D1F"/>
      <circle cx="152" cy="95" r="1" fill="#4A2D1F"/>
      <!-- Highlights -->
      <ellipse cx="46" cy="86" rx="3" ry="5" fill="rgba(255,255,255,.3)"/>
      <ellipse cx="96" cy="86" rx="3" ry="5" fill="rgba(255,255,255,.3)"/>
      <ellipse cx="146" cy="86" rx="3" ry="5" fill="rgba(255,255,255,.3)"/>
    </svg>
  `,

  "egg-light": () => `
    <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="80" width="160" height="50" rx="6" fill="#A07856"/>
      <rect x="20" y="80" width="160" height="8" fill="#8B6845"/>
      <ellipse cx="50" cy="105" rx="22" ry="14" fill="#8B6845"/>
      <ellipse cx="100" cy="105" rx="22" ry="14" fill="#8B6845"/>
      <ellipse cx="150" cy="105" rx="22" ry="14" fill="#8B6845"/>
      <ellipse cx="50" cy="92" rx="14" ry="18" fill="#E8DCC4"/>
      <ellipse cx="100" cy="92" rx="14" ry="18" fill="#D4E8D8"/>
      <ellipse cx="150" cy="92" rx="14" ry="18" fill="#F2E8D5"/>
      <ellipse cx="46" cy="86" rx="3" ry="5" fill="rgba(255,255,255,.5)"/>
      <ellipse cx="96" cy="86" rx="3" ry="5" fill="rgba(255,255,255,.5)"/>
      <ellipse cx="146" cy="86" rx="3" ry="5" fill="rgba(255,255,255,.5)"/>
    </svg>
  `,

  "feed-bag-1": () => `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <!-- Feed sack -->
      <path d="M30 25 L30 105 Q30 110 35 110 L85 110 Q90 110 90 105 L90 25 Q90 20 85 20 L35 20 Q30 20 30 25 Z" fill="#D4A574"/>
      <!-- Top fold -->
      <path d="M30 20 Q60 15 90 20 L88 30 Q60 26 32 30 Z" fill="#A8835A"/>
      <!-- Label -->
      <rect x="40" y="50" width="40" height="35" rx="3" fill="#FFF8EE"/>
      <text x="60" y="65" text-anchor="middle" font-size="9" font-weight="bold" fill="#E85D2C">LAYER</text>
      <text x="60" y="76" text-anchor="middle" font-size="7" fill="#3A3A3A">50KG</text>
      <!-- Logo dot -->
      <circle cx="60" cy="42" r="4" fill="#E85D2C"/>
      <!-- Stitch -->
      <line x1="32" y1="35" x2="88" y2="35" stroke="#8B6845" stroke-width=".8" stroke-dasharray="2 2"/>
    </svg>
  `,

  "feed-bag-2": () => `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <path d="M30 25 L30 105 Q30 110 35 110 L85 110 Q90 110 90 105 L90 25 Q90 20 85 20 L35 20 Q30 20 30 25 Z" fill="#E5C896"/>
      <path d="M30 20 Q60 15 90 20 L88 30 Q60 26 32 30 Z" fill="#B89A6E"/>
      <rect x="40" y="50" width="40" height="35" rx="3" fill="#FFF8EE"/>
      <text x="60" y="65" text-anchor="middle" font-size="9" font-weight="bold" fill="#1F6F8B">STARTER</text>
      <text x="60" y="76" text-anchor="middle" font-size="7" fill="#3A3A3A">50KG</text>
      <circle cx="60" cy="42" r="4" fill="#1F6F8B"/>
      <line x1="32" y1="35" x2="88" y2="35" stroke="#8B6845" stroke-width=".8" stroke-dasharray="2 2"/>
    </svg>
  `,

  feeder: () => `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Cone top -->
      <path d="M30 20 L70 20 L65 50 L35 50 Z" fill="#E85D2C"/>
      <ellipse cx="50" cy="20" rx="20" ry="4" fill="#C84616"/>
      <!-- Tray -->
      <ellipse cx="50" cy="55" rx="30" ry="6" fill="#F4A261"/>
      <path d="M20 55 Q20 75 50 78 Q80 75 80 55" fill="#F4A261"/>
      <ellipse cx="50" cy="78" rx="30" ry="4" fill="#D9893E"/>
      <!-- Holes -->
      <circle cx="35" cy="65" r="3" fill="#1B1B1B"/>
      <circle cx="50" cy="68" r="3" fill="#1B1B1B"/>
      <circle cx="65" cy="65" r="3" fill="#1B1B1B"/>
    </svg>
  `,

  drinker: () => `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- 4 cups -->
      <g>
        <ellipse cx="30" cy="40" rx="14" ry="5" fill="#E85D2C"/>
        <path d="M16 40 Q16 55 30 56 Q44 55 44 40" fill="#F26A35"/>
        <ellipse cx="30" cy="42" rx="10" ry="3" fill="#1F6F8B"/>
      </g>
      <g>
        <ellipse cx="70" cy="40" rx="14" ry="5" fill="#E85D2C"/>
        <path d="M56 40 Q56 55 70 56 Q84 55 84 40" fill="#F26A35"/>
        <ellipse cx="70" cy="42" rx="10" ry="3" fill="#1F6F8B"/>
      </g>
      <g>
        <ellipse cx="30" cy="75" rx="14" ry="5" fill="#E85D2C"/>
        <path d="M16 75 Q16 90 30 91 Q44 90 44 75" fill="#F26A35"/>
        <ellipse cx="30" cy="77" rx="10" ry="3" fill="#1F6F8B"/>
      </g>
      <g>
        <ellipse cx="70" cy="75" rx="14" ry="5" fill="#E85D2C"/>
        <path d="M56 75 Q56 90 70 91 Q84 90 84 75" fill="#F26A35"/>
        <ellipse cx="70" cy="77" rx="10" ry="3" fill="#1F6F8B"/>
      </g>
    </svg>
  `,

  nest: () => `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Box -->
      <rect x="10" y="35" width="80" height="50" rx="4" fill="#5A5A5A"/>
      <rect x="10" y="35" width="80" height="10" fill="#3A3A3A"/>
      <!-- Roof -->
      <path d="M5 35 L50 15 L95 35 Z" fill="#3A3A3A"/>
      <!-- Compartments -->
      <line x1="36" y1="45" x2="36" y2="85" stroke="#3A3A3A" stroke-width="2"/>
      <line x1="64" y1="45" x2="64" y2="85" stroke="#3A3A3A" stroke-width="2"/>
      <!-- Eggs inside -->
      <ellipse cx="23" cy="70" rx="5" ry="6" fill="#FFF8EE"/>
      <ellipse cx="50" cy="70" rx="5" ry="6" fill="#FFF8EE"/>
      <ellipse cx="77" cy="70" rx="5" ry="6" fill="#FFF8EE"/>
    </svg>
  `,

  kit: () => `
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
      <!-- Lamp top -->
      <path d="M40 15 L60 15 L65 35 L35 35 Z" fill="#C0C0C0"/>
      <circle cx="50" cy="25" r="6" fill="#FFE4A0"/>
      <!-- Box -->
      <rect x="20" y="45" width="60" height="40" rx="4" fill="#D9893E"/>
      <rect x="20" y="45" width="60" height="8" fill="#A86A2A"/>
      <!-- Items inside (silhouettes) -->
      <circle cx="35" cy="68" r="6" fill="#E85D2C"/>
      <circle cx="50" cy="68" r="6" fill="#1F6F8B"/>
      <circle cx="65" cy="68" r="6" fill="#3FAE6A"/>
    </svg>
  `
};
