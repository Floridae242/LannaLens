// LannaLens brand directions — 3 explorations, each with palette + tokens

window.LL_BRANDS = {
  heritage: {
    id: 'heritage',
    name: 'Heritage',
    sub: 'Warm Lanna · terracotta, jade & gold',
    note: 'Default. Rooted in the original brief — terracotta walls, gilded chedis, jade pools. Confident, hospitable, mature.',
    fonts: { display: '"Noto Serif Display", "Noto Serif Thai", Georgia, serif',
             ui: '"Sarabun", "Noto Sans Thai", "Noto Sans KR", "Noto Sans SC", system-ui, sans-serif',
             mono: '"IBM Plex Mono", ui-monospace, monospace' },
    color: {
      bg:    '#F5F1E8',  // warm off-white
      surf:  '#FBF8F0',
      ink:   '#2A1F14',
      muted: '#776B57',
      line:  '#E5DCC8',
      brand: '#B85C38',  // terracotta
      brand2:'#4A7C59',  // jade
      gold:  '#E5A823',
      ok:    '#4A7C59',
      warn:  '#E5A823',
      bad:   '#C0432B',
    },
    // bot bubble + rich menu hero
    chat: { bot: '#FBF8F0', botInk: '#2A1F14', user: '#E5DCC8', userInk: '#2A1F14',
            wallpaper: '#EFE6D5' },
  },

  mist: {
    id: 'mist',
    name: 'Mountain Mist',
    sub: 'Cool ivory · jade primary, airy minimal',
    note: 'Quiet, modern, expensive-feeling. Reads more like a contemporary travel app than a traditional badge.',
    fonts: { display: '"Fraunces", "Noto Serif Thai", Georgia, serif',
             ui: '"Sarabun", "Noto Sans Thai", "Noto Sans KR", "Noto Sans SC", system-ui, sans-serif',
             mono: '"JetBrains Mono", ui-monospace, monospace' },
    color: {
      bg:    '#F4F2EC',
      surf:  '#FFFFFF',
      ink:   '#1B2A24',
      muted: '#6F7E78',
      line:  '#DCDFD8',
      brand: '#2F6E5A',  // jade
      brand2:'#7A6A4F',
      gold:  '#B89656',
      ok:    '#2F6E5A',
      warn:  '#B89656',
      bad:   '#A94235',
    },
    chat: { bot: '#FFFFFF', botInk: '#1B2A24', user: '#E2E6DD', userInk: '#1B2A24',
            wallpaper: '#ECEEE6' },
  },

  burning: {
    id: 'burning',
    name: 'Burning Sky',
    sub: 'Dark mode · urgent, the haze pitch',
    note: 'High-contrast, smoky background. Leans into the “why now” PM2.5 narrative — designed to read on the projector during the live demo.',
    fonts: { display: '"Space Grotesk", "Noto Sans Thai", system-ui, sans-serif',
             ui: '"Sarabun", "Noto Sans Thai", "Noto Sans KR", "Noto Sans SC", system-ui, sans-serif',
             mono: '"JetBrains Mono", ui-monospace, monospace' },
    color: {
      bg:    '#16140F',
      surf:  '#1F1C16',
      ink:   '#F4ECDD',
      muted: '#9A8E78',
      line:  '#332D24',
      brand: '#E86C3A',  // burning orange
      brand2:'#6FAE83',  // moss
      gold:  '#F2C94C',
      ok:    '#6FAE83',
      warn:  '#F2C94C',
      bad:   '#EE5B43',
    },
    chat: { bot: '#26221A', botInk: '#F4ECDD', user: '#3A2A1E', userInk: '#F4ECDD',
            wallpaper: '#0F0E0A' },
  },
};
