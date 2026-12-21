/* PALM UNIFORM – garment drawings shared by the site and the brand guide.
   PU.garment(type, {color, logo, place, name}) returns an <svg> string.
   viewBox 0 0 200 220; light from the top left, so the right side is in shade. */
(function () {
  const shade = (hex, f) => {            // f < 0 darker, f > 0 lighter
    const n = parseInt(hex.slice(1), 16);
    const c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f));
    return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
  };
  const isLight = hex => {
    const n = parseInt(hex.slice(1), 16);
    return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150;
  };

  const shapes = {
    polo: {
      body: 'M72 22L48 30L16 52L30 90L48 82L48 202Q100 210 152 202L152 82L170 90L184 52L152 30L128 22Q100 40 72 22Z',
      extra: (c, d, l) => `
        <path d="M30 90L48 82L46 76L27 84Z" fill="${d}"/><path d="M170 90L152 82L154 76L173 84Z" fill="${d}"/>
        <path d="M72 22Q100 40 128 22L124 14Q100 30 76 14Z" fill="${d}"/>
        <path d="M76 15L100 44L88 52L66 26Z" fill="${l}"/><path d="M124 15L100 44L112 52L134 26Z" fill="${c}"/>
        <rect x="94" y="44" width="12" height="44" rx="2" fill="${d}" opacity=".55"/>
        <circle cx="100" cy="58" r="2.4" fill="${l}"/><circle cx="100" cy="74" r="2.4" fill="${l}"/>`,
      chest: [[128, 104], [72, 104]], sleeve: [36, 66], neck: 36,
    },
    scrub: {
      body: 'M74 20L50 27L20 52L33 90L50 83L50 202Q100 208 150 202L150 83L167 90L180 52L150 27L126 20L100 64Z',
      extra: (c, d, l) => `
        <path d="M74 20L100 64L126 20L132 22L100 74L68 22Z" fill="${d}"/>
        <path d="M33 90L50 83L48 77L30 84Z" fill="${d}"/><path d="M167 90L150 83L152 77L170 84Z" fill="${d}"/>
        <rect x="116" y="118" width="28" height="30" rx="3" fill="${d}" opacity=".5"/>
        <rect x="58" y="160" width="34" height="30" rx="3" fill="${d}" opacity=".4"/><rect x="108" y="160" width="34" height="30" rx="3" fill="${d}" opacity=".4"/>`,
      chest: [[128, 100], [72, 100]], sleeve: [38, 66], neck: 30,
    },
    chef: {
      body: 'M74 24L52 30L22 62L14 172L34 175L46 96L46 204L154 204L154 96L166 175L186 172L178 62L148 30L126 24Z',
      extra: (c, d, l) => `
        <path d="M74 24L126 24L124 10L76 10Z" fill="${d}"/>
        <path d="M14 172L34 175L35 166L15 163Z" fill="${d}"/><path d="M186 172L166 175L165 166L185 163Z" fill="${d}"/>
        <path d="M126 26Q122 60 80 68L80 204" fill="none" stroke="${d}" stroke-width="2.5"/>
        ${[86, 114, 142, 170].map(y => `<circle cx="92" cy="${y}" r="3.6" fill="${d}"/><circle cx="130" cy="${y}" r="3.6" fill="${d}"/>`).join('')}`,
      chest: [[132, 66], [64, 96]], sleeve: [34, 80], neck: 30,
    },
    blazer: {
      body: 'M70 20L48 28L22 60L14 178L34 180L46 98L46 206L154 206L154 98L166 180L186 178L178 60L152 28L130 20Z',
      extra: (c, d, l) => `
        <path d="M70 20L100 118L130 20L116 15L100 44L84 15Z" fill="#F4F1EA"/>
        <path d="M100 44L94 54L100 104L106 54Z" fill="#0E3B2E"/>
        <path d="M70 20L58 52L70 58L62 66L100 118Z" fill="${l}"/><path d="M130 20L142 52L130 58L138 66L100 118Z" fill="${d}"/>
        <path d="M14 178L34 180L35 171L15 169Z" fill="${d}"/><path d="M186 178L166 180L165 171L185 169Z" fill="${d}"/>
        <circle cx="100" cy="142" r="3.4" fill="${d}"/><circle cx="100" cy="166" r="3.4" fill="${d}"/>
        <path d="M60 168H86M114 168H140" stroke="${d}" stroke-width="2.5"/>`,
      chest: [[132, 92], [68, 92]], sleeve: [32, 84], neck: 30,
    },
    tunic: {   // mandarin collar, asymmetric front closed with snaps
      body: 'M76 22L52 28L20 52L33 90L50 83L50 202Q100 208 150 202L150 83L167 90L180 52L148 28L124 22Q100 32 76 22Z',
      extra: (c, d, l) => `
        <path d="M76 22Q100 32 124 22L122 11Q100 21 78 11Z" fill="${d}"/>
        <path d="M33 90L50 83L48 77L30 84Z" fill="${d}"/><path d="M167 90L150 83L152 77L170 84Z" fill="${d}"/>
        <path d="M98 27L130 62L130 204" fill="none" stroke="${d}" stroke-width="2.2"/>
        ${[[104, 36], [113, 46], [122, 56]].map(([x, y]) => `<rect x="${x}" y="${y}" width="7" height="2.4" rx="1" fill="#C4C9CE" transform="rotate(42 ${x} ${y})"/>`).join('')}
        ${[76, 98, 120, 142, 164].map(y => `<rect x="125" y="${y}" width="9" height="2.6" rx="1" fill="#C4C9CE"/>`).join('')}
        <path d="M62 54L76 38M138 38L150 52" stroke="${d}" stroke-width="1.4" opacity=".6"/>`,
      chest: [[110, 104], [72, 104]], sleeve: [38, 66], neck: 30,
    },
    jacket: {  // zip-front warm-up jacket
      body: 'M74 22L52 28L22 62L14 172L34 175L46 96L46 204L154 204L154 96L166 175L186 172L178 62L148 28L126 22Z',
      extra: (c, d, l) => `
        <path d="M74 22L126 22L124 5L76 5Z" fill="${d}"/>
        <path d="M14 172L34 175L35 164L15 161Z" fill="${d}"/><path d="M186 172L166 175L165 164L185 161Z" fill="${d}"/>
        <rect x="46" y="194" width="108" height="10" fill="${d}"/>
        <path d="M100 5V204" stroke="${shade(c, -0.38)}" stroke-width="2.6"/>
        <rect x="97" y="26" width="6" height="11" rx="1.5" fill="#C4C9CE"/>
        <path d="M112 156H142" stroke="${d}" stroke-width="2.4" stroke-linecap="round"/>`,
      chest: [[128, 70], [72, 70]], sleeve: [32, 84], neck: 30,
    },
    vest: {
      body: 'M60 16L82 16L100 72L118 16L140 16L150 40Q144 74 160 92L160 202Q100 208 40 202L40 92Q56 74 50 40Z',
      extra: (c, d, l) => `
        <path d="M66 18L78 18L78 202L66 202Z M122 18L134 18L134 202L122 202Z" fill="#D9DEE2"/>
        <path d="M40 132H160V146H40Z M40 166H160V180H40Z" fill="#D9DEE2"/>
        <path d="M40 137H160M40 171H160M72 18V202M128 18V202" stroke="#fff" stroke-width="2"/>`,
      chest: [[104, 108], [96, 108]], sleeve: [104, 108], neck: 30, clip: true,
    },
  };

  function garment(type, o = {}) {
    const s = shapes[type] || shapes.polo;
    const c = o.color || '#0E3B2E';
    const d = shade(c, -0.22), l = shade(c, 0.12);
    const thread = o.thread || (isLight(c) ? '#0E3B2E' : '#D4A537');
    const leafThread = isLight(c) ? '#1F6B4F' : '#EFE6D3';
    const at = o.place === 'right' ? s.chest[1] : o.place === 'sleeve' ? s.sleeve : s.chest[0];
    const size = o.place === 'sleeve' ? 16 : 22;
    let logo = '';
    if (o.logo !== false) {
      logo = `<g style="--e-fg:${thread};--e-leaf:${leafThread};--e-acc:${isLight(c) ? '#D4A537' : '#fff'}"><use href="#emblem" x="${at[0] - size / 2}" y="${at[1] - size / 2}" width="${size}" height="${size}"/></g>`;
      if (o.name && o.place !== 'sleeve') {
        const t = String(o.name).slice(0, 18).replace(/[&<>"']/g, ch => '&#' + ch.charCodeAt(0) + ';');
        logo += `<text x="${at[0]}" y="${at[1] + size / 2 + 9}" text-anchor="middle" font-family="Readex Pro, sans-serif" font-size="7.5" font-weight="600" fill="${thread}">${t}</text>`;
      }
    }
    const uid = 'g' + Math.random().toString(36).slice(2, 8);
    return `<svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label || type}">
      <defs><clipPath id="${uid}"><path d="${s.body}"/></clipPath>
      <linearGradient id="${uid}s" x1="0" x2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>
      <ellipse cx="100" cy="212" rx="64" ry="6" fill="#000" opacity=".12"/>
      <path d="${s.body}" fill="${c}"/>
      ${s.clip ? '' : s.extra(c, d, l)}
      <g clip-path="url(#${uid})">${s.clip ? s.extra(c, d, l) : ''}<rect width="200" height="220" fill="url(#${uid}s)"/><path d="M48 20L60 20L30 220L18 220Z" fill="#fff" opacity=".07"/></g>
      ${logo}
    </svg>`;
  }

  window.PU = { garment, shade, isLight, types: Object.keys(shapes) };
})();
