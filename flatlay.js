/* PALM UNIFORM – tonal flat-lay: a full scrub set folded on a background of
   the same colour, with a stethoscope, shears, pen and watch.
   PU.flatlay(colourway) returns an <svg> string, viewBox 0 0 600 500.
   Needs garments.js (PU.shade, PU.isLight) loaded first. */
(function () {
  const { shade, isLight } = window.PU;

  // Colourways: garment colour, background, tool accent, Arabic name, who it suits
  const ways = [
    { id: 'olive', c: '#6F7D58', name: 'زيتي', use: 'العيادات وطب الأسنان' },
    { id: 'hunter', c: '#1E5C3A', name: 'أخضر الغابة', use: 'غرف العمليات والجراحة' },
    { id: 'sage', c: '#5E9A84', name: 'ميرمي', use: 'التمريض والأقسام الداخلية' },
    { id: 'sand', c: '#D6CAB6', name: 'رملي', use: 'التجميل والجلدية' },
    { id: 'wine', c: '#5B2340', name: 'عنابي', use: 'الأطفال والطوارئ' },
    { id: 'cocoa', c: '#5A4031', name: 'شوكولاتة', use: 'المختبرات والصيدليات' },
    { id: 'navy', c: '#1F2C4A', name: 'كحلي', use: 'الأطباء والإداريين' },
    { id: 'black', c: '#222326', name: 'أسود', use: 'التخدير والأشعة' },
  ];

  const sh = (d, dx = 5, dy = 7) => `<path d="${d}" transform="translate(${dx} ${dy})" fill="#000" opacity=".16"/>`;

  function top(c, d, l, label) {        // folded V-neck scrub top, 170 x 178
    const body = 'M8 14Q8 4 20 3L56 0Q85 10 114 0L150 3Q162 4 162 14L162 172Q162 178 156 178L14 178Q8 178 8 172Z';
    return `${sh(body)}<path d="${body}" fill="${c}"/>
      <path d="M58 0L85 60L112 0Z" fill="${d}"/>
      <path d="M52 0L85 70L118 0" fill="none" stroke="${l}" stroke-width="9" stroke-linejoin="round"/>
      <path d="M48 1L85 78L122 1" fill="none" stroke="${d}" stroke-width="1.2" opacity=".6"/>
      <path d="M8 26H44M126 26H162" stroke="${d}" stroke-width="1.2" opacity=".5"/>
      <path d="M118 18L164 58L164 116L138 122Z" fill="${l}"/><path d="M118 18L138 122" stroke="${d}" stroke-width="1.4" opacity=".7"/>
      ${label(124, 44)}`;
  }
  function tee(c, d, l) {               // folded crew-neck undershirt, 150 x 180
    const body = 'M4 10Q4 2 14 2L136 2Q146 2 146 10L146 174Q146 180 140 180L10 180Q4 180 4 174Z';
    return `${sh(body)}<path d="${body}" fill="${c}"/>
      <path d="M38 2A37 30 0 0 0 112 2Z" fill="${d}"/>
      <path d="M33 2A42 35 0 0 0 117 2" fill="none" stroke="${l}" stroke-width="8"/>
      <path d="M66 46L75 60L84 46" fill="none" stroke="${d}" stroke-width="2"/>
      <path d="M4 40L30 16M146 40L120 16" stroke="${d}" stroke-width="1.2" opacity=".5"/>`;
  }
  function pants(c, d, l, accent, flip) {   // folded jogger, 150 x 215
    const body = 'M6 6Q6 0 14 0L136 0Q144 0 144 6L146 208Q146 215 138 215L12 215Q4 215 4 208Z';
    const px = flip ? 92 : 12;
    return `${sh(body)}<path d="${body}" fill="${c}"/>
      <rect x="6" y="0" width="138" height="34" rx="6" fill="${l}"/>
      <path d="${Array.from({ length: 33 }, (_, i) => `M${10 + i * 4} 4V30`).join('')}" stroke="${d}" stroke-width=".8" opacity=".35"/>
      <path d="M${flip ? 118 : 30} 34Q${flip ? 108 : 40} 70 ${flip ? 122 : 26} 112" fill="none" stroke="${d}" stroke-width="1.6"/>
      <path d="M75 34V215" stroke="${d}" stroke-width="1" opacity=".35"/>
      <rect x="${px}" y="128" width="46" height="66" rx="3" fill="${c}" stroke="${d}" stroke-width="1.6"/>
      <path d="M${px} 142H${px + 46}" stroke="${d}" stroke-width="1.4"/>
      <rect x="${px + 30}" y="116" width="5" height="22" rx="2" fill="#1C1D1F"/>
      ${flip ? '' : `<path d="M22 8q-6 30 2 52M30 8q2 26-6 46" fill="none" stroke="${shade(c, -0.12)}" stroke-width="3" stroke-linecap="round"/>`}`;
  }
  function scope(a) {                   // stethoscope: chestpiece, looped tube, metal binaurals
    const tube = 'M156 52C118 58 44 36 40 98C36 152 120 156 122 112C124 78 80 88 92 146L96 172';
    return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="${tube}" stroke="#000" stroke-width="10" opacity=".14" transform="translate(4 6)"/>
      <path d="${tube}" stroke="${a}" stroke-width="10"/>
      <path d="M96 172L80 232M96 172L114 230" stroke="#C9CED3" stroke-width="3.5"/></g>
      <circle cx="172" cy="48" r="19" fill="#1C1D1F"/><circle cx="172" cy="48" r="15" fill="#D4D8DC"/><circle cx="172" cy="48" r="8" fill="#A7AEB4"/>
      <circle cx="80" cy="234" r="6" fill="${a}"/><circle cx="114" cy="232" r="6" fill="${a}"/>`;
  }
  function shears(a) {
    return `<g transform="translate(470 58) rotate(32)">
      <path d="M30 10L110 6L112 14L34 22Z" fill="#2C3034"/><path d="M30 18L104 30L100 38L28 26Z" fill="#3A3F44"/>
      <ellipse cx="14" cy="6" rx="15" ry="10" fill="none" stroke="${a}" stroke-width="7"/>
      <ellipse cx="12" cy="28" rx="13" ry="9" fill="none" stroke="${a}" stroke-width="7"/>
      <circle cx="32" cy="17" r="3" fill="#C9CED3"/></g>`;
  }
  const pen = a => `<g transform="translate(244 246)"><rect width="92" height="9" rx="4.5" fill="#F4F4F2"/><rect width="26" height="9" rx="4.5" fill="${a}"/><rect x="88" y="3" width="8" height="3" rx="1.5" fill="#888"/></g>`;
  const watch = () => `<g transform="translate(410 452)"><rect width="130" height="11" rx="5.5" fill="#1C1D1F"/><rect x="50" y="-9" width="30" height="29" rx="7" fill="#111214"/><rect x="54" y="-5" width="22" height="21" rx="4" fill="#2A2D31"/></g>`;

  function flatlay(id, o = {}) {
    const w = ways.find(x => x.id === id) || ways[0];
    const c = w.c, light = isLight(c);
    const bg = light ? shade(c, 0.28) : shade(c, 0.14);
    const d = shade(c, -0.2), l = shade(c, 0.08);
    const accent = light ? '#3E4A44' : (id === 'black' || id === 'navy' ? '#0E3B2E' : shade(c, -0.45));
    const labelBg = id === 'hunter' || id === 'black' ? '#111' : '#0E3B2E';
    const label = (x, y) => `<rect x="${x}" y="${y}" width="22" height="10" rx="1.5" fill="${labelBg}"/><g style="--e-fg:#D4A537;--e-leaf:#D4A537;--e-acc:#EFE6D3"><use href="#emblem" x="${x + 6}" y="${y + 0.5}" width="9" height="9"/></g>`;
    return `<svg viewBox="0 0 600 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${o.label || `طقم سكراب ${w.name}: قميص وبنطالان وتيشيرت داخلي مع سماعة طبية ومقص وقلم`}">
      <rect width="600" height="500" fill="${bg}"/>
      <g transform="translate(22 14)">${scope(accent)}</g>
      ${shears(accent)}
      <g transform="translate(212 52)">${top(c, d, l, label)}</g>
      <g transform="translate(40 270)">${tee(c, d, l)}</g>
      ${pen(accent)}
      <g transform="translate(222 272)">${pants(c, d, l, accent, false)}</g>
      <g transform="translate(406 150)">${pants(c, d, l, accent, true)}</g>
      ${o.watch === false ? '' : watch()}
    </svg>`;
  }

  window.PU.flatlay = flatlay;
  window.PU.ways = ways;
})();
