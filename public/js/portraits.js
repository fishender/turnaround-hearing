/**
 * Stylized SVG bust generator. No external assets, no image downloads.
 * Each character is described in data.js and rendered as a layered
 * comic-book / courtroom-sketch portrait with expressions.
 */

import { PORTRAIT_PHOTOS } from './portraits-photos.js';

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const PARTY = {
  R: { bg1: '#32151a', bg2: '#0d0b0e', glow: '#c84b4b', label: 'REPUBLICAN' },
  D: { bg1: '#111d33', bg2: '#0a0d14', glow: '#4b7ec8', label: 'DEMOCRAT' },
  W: { bg1: '#17240d', bg2: '#0a0d08', glow: '#76b900', label: 'WITNESS' },
  H: { bg1: '#241a10', bg2: '#0d0b08', glow: '#c9a227', label: 'HOUSE' },
  X: { bg1: '#1c1c22', bg2: '#0a0a0c', glow: '#9aa0a6', label: 'EXECUTIVE' },
  J: { bg1: '#171326', bg2: '#08070c', glow: '#b9a7ff', label: 'DEFENSE COUNSEL' }
};

/*
 * Expression variants, not just one generic "shocked" face.
 *
 * Official portraits are nearly all smiling, so strong emotions switch to the
 * SVG sketch. But a Senate hearing cannot have fifteen people making the exact
 * same O-face: the chairman gasps, the law professor winces, the hawk bares his
 * teeth. These variants control brows, eyes, mouth and reaction marks while
 * keeping hair, face shape, glasses and suit character-specific.
 */
const REACTION_STYLES = {
  jensen: { shock: 'freeze', angry: 'cold' },
  scott: { shock: 'gasp', angry: 'scowl' },
  warren: { shock: 'wince', angry: 'grit' },
  kennedy: { shock: 'o', angry: 'sneer' },
  banks: { shock: 'wide', angry: 'grit' },
  ricketts: { shock: 'freeze', angry: 'cold' },
  cortez: { shock: 'wince', angry: 'scowl' },
  gallego: { shock: 'gasp', angry: 'grit' },
  britt: { shock: 'lip', angry: 'sneer' },
  rounds: { shock: 'freeze', angry: 'cold' },
  warnock: { shock: 'o', angry: 'scowl' },
  vanhollen: { shock: 'lip', angry: 'grit' },
  reed: { shock: 'freeze', angry: 'sneer' },
  blunt: { shock: 'gasp', angry: 'cold' },
  alsobrooks: { shock: 'wince', angry: 'scowl' },
  cramer: { shock: 'o', angry: 'grit' }
};

const SHOCK_STYLES = ['o', 'gasp', 'wince', 'freeze', 'lip', 'wide'];
const ANGRY_STYLES = ['scowl', 'grit', 'sneer', 'cold'];

function reactionStyle(c, expr) {
  if (expr !== 'shock' && expr !== 'angry') return '';
  const id = String(c?.id || '');
  const fixed = REACTION_STYLES[id]?.[expr];
  if (fixed) return fixed;
  let n = 0;
  for (const ch of id) n += ch.charCodeAt(0);
  return expr === 'angry' ? ANGRY_STYLES[n % ANGRY_STYLES.length] : SHOCK_STYLES[n % SHOCK_STYLES.length];
}

function facePath(shape) {
  if (shape === 'square') {
    return 'M210 96 C266 96 290 138 290 200 C290 258 268 296 210 306 C152 296 130 258 130 200 C130 138 154 96 210 96 Z';
  }
  if (shape === 'round') {
    return 'M210 98 C270 98 294 146 294 204 C294 264 258 300 210 300 C162 300 126 264 126 204 C126 146 150 98 210 98 Z';
  }
  return 'M210 96 C268 96 291 142 289 202 C287 264 256 300 210 302 C164 300 133 264 131 202 C129 142 152 96 210 96 Z';
}

function hairBehind(c) {
  const p = c.portrait;
  const col = p.hair;
  if (p.hairStyle === 'bob') {
    return `<path d="M118 200 C108 128 150 80 210 80 C272 80 314 128 302 206 L306 292 C296 318 280 328 268 330 L252 286 L168 286 L152 330 C138 326 124 314 116 292 Z" fill="${col}" opacity=".96"/>
      <path d="M126 170 C140 112 176 92 210 92 C250 92 282 116 294 168" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="7"/>`;
  }
  if (p.hairStyle === 'longbob' || p.hairStyle === 'shoulder') {
    return `<path d="M112 200 C102 124 148 74 210 74 C274 74 318 124 308 204 L316 400 C302 426 284 438 266 440 L250 292 L170 292 L154 440 C136 438 118 426 104 400 Z" fill="${col}" opacity=".97"/>
      <path d="M128 168 C142 108 178 88 212 88 C254 88 284 112 296 166" fill="none" stroke="rgba(255,255,255,.13)" stroke-width="8"/>`;
  }
  if (p.hairStyle === 'curly') {
    const circles = [
      [150, 112, 40], [192, 94, 42], [238, 94, 42], [278, 118, 38],
      [132, 160, 30], [294, 164, 30], [136, 210, 22], [290, 214, 22]
    ];
    return circles.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`).join('') +
      `<path d="M140 206 C142 140 174 108 210 104 C248 104 282 138 286 206" fill="${col}"/>`;
  }
  return '';
}

function hairFront(c) {
  const p = c.portrait;
  const col = p.hair;
  const shade = 'rgba(0,0,0,.28)';
  switch (p.hairStyle) {
    case 'swept':
      return `
        <path d="M124 202 C116 136 150 88 206 84 C250 82 286 102 298 142 C280 118 252 108 222 110 C196 112 174 126 160 148 C180 132 206 126 232 132 C196 140 168 160 154 190 C146 208 142 226 142 242 C132 234 126 220 124 202 Z" fill="${col}"/>
        <path d="M156 120 C186 98 236 94 268 116" fill="none" stroke="rgba(255,255,255,.34)" stroke-width="6" stroke-linecap="round"/>
        <path d="M126 196 C128 166 140 142 160 126" fill="none" stroke="${shade}" stroke-width="8" stroke-linecap="round"/>`;
    case 'military':
      return `
        <path d="M134 194 C132 140 160 102 210 100 C258 100 288 138 286 190 C270 158 246 144 210 144 C174 144 150 160 134 194 Z" fill="${col}"/>
        <path d="M138 188 C148 158 174 142 210 142 C246 142 270 158 282 186" fill="none" stroke="rgba(255,255,255,.16)" stroke-width="5"/>`;
    case 'wave':
      return `
        <path d="M126 200 C120 140 154 96 208 92 C260 90 292 126 294 178 C278 146 254 128 224 126 C198 124 174 134 158 154 C172 142 192 136 214 140 C186 150 164 170 154 198 C148 218 146 236 148 250 C136 238 128 220 126 200 Z" fill="${col}"/>
        <path d="M160 112 C190 96 236 96 264 116" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="5" stroke-linecap="round"/>`;
    case 'short':
      return `
        <path d="M132 196 C130 140 160 100 210 98 C260 98 290 138 288 196 C276 162 252 144 210 144 C168 144 144 162 132 196 Z" fill="${col}"/>
        <path d="M146 172 C160 144 184 132 214 132" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="5"/>`;
    case 'bob':
      return `
        <path d="M124 200 C118 136 154 92 210 92 C266 92 302 136 296 200 C284 156 254 136 210 136 C166 136 136 156 124 200 Z" fill="${col}"/>
        <path d="M148 154 C172 122 202 114 232 120" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="5"/>`;
    case 'longbob':
    case 'shoulder':
      return `
        <path d="M120 200 C114 132 152 86 210 86 C268 86 306 132 300 200 C288 152 254 132 210 132 C166 132 132 152 120 200 Z" fill="${col}"/>
        <path d="M146 150 C172 118 204 110 236 118" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="5"/>`;
    case 'curly':
      return `<path d="M136 188 C140 136 170 112 210 110 C250 110 282 136 284 188 C268 154 244 140 210 140 C176 140 152 154 136 188 Z" fill="${col}"/>`;
    default:
      return '';
  }
}

function browGroup(c, expr, style = '') {
  const p = c.portrait;
  let thick = p.brow === 'thick' ? 10 : p.brow === 'arched' ? 5 : 7;
  const col = p.hair === '#b9bcc2' || p.hair === '#c4c4c4' || p.hair === '#9a9a9a' || p.hair === '#8f8f8f' || p.hair === '#a0a0a0' || p.hair === '#9c9c9c' || p.hair === '#b0b0b0' ? '#5b5b60' : '#3a2b25';
  let ly = 174, ry = 174, lr = 0, rr = 0;
  let arch = p.brow === 'arched' ? 6 : 2;
  if (expr === 'angry') {
    if (style === 'grit') { ly = 182; ry = 182; lr = 18; rr = -18; arch = 0; thick += 1; }
    else if (style === 'sneer') { ly = 168; ry = 184; lr = 4; rr = -16; arch = 8; }
    else if (style === 'cold') { ly = 177; ry = 177; lr = 3; rr = -3; arch = 0; }
    else { ly = 180; ry = 180; lr = 12; rr = -12; }
  }
  if (expr === 'shock') {
    if (style === 'gasp') { ly = 160; ry = 168; lr = -9; rr = 10; arch = 8; }
    else if (style === 'wince') { ly = 178; ry = 160; lr = 16; rr = -4; arch = 4; }
    else if (style === 'freeze') { ly = 166; ry = 166; lr = 0; rr = 0; arch = 10; }
    else if (style === 'lip') { ly = 170; ry = 158; lr = -2; rr = 7; arch = 6; }
    else if (style === 'wide') { ly = 158; ry = 158; lr = -6; rr = 6; arch = 12; thick += 1; }
    else { ly = 164; ry = 164; lr = -4; rr = 4; }
  }
  if (expr === 'smug') { ly = 170; ry = 176; lr = 2; rr = -8; }
  if (expr === 'sweat') { ly = 168; ry = 176; lr = -6; rr = 2; }
  if (expr === 'tired') { ly = 178; ry = 178; lr = -2; rr = 2; }
  return `
    <path d="M164 ${ly + 4} Q 184 ${ly - arch} 204 ${ly + 2}" fill="none" stroke="${col}" stroke-width="${thick}" stroke-linecap="round" transform="rotate(${lr} 184 ${ly})"/>
    <path d="M216 ${ly + 2} Q 236 ${ly - arch} 256 ${ly + 4}" fill="none" stroke="${col}" stroke-width="${thick}" stroke-linecap="round" transform="rotate(${rr} 236 ${ly})"/>`;
}

function eyeGroup(c, expr, style = '') {
  const p = c.portrait;
  const iris = p.gender === 'f' ? '#4a3426' : '#33261f';
  const narrow = p.eyeStyle === 'narrow';
  const shockOpen = { o: 1.35, gasp: 1.5, wince: 1.45, freeze: 1.7, lip: 1.3, wide: 1.65 }[style] || 1.35;
  const angryOpen = { scowl: 0.72, grit: 0.56, sneer: 0.62, cold: 0.6 }[style] || 0.72;
  const open = expr === 'shock' ? shockOpen : expr === 'angry' ? angryOpen : expr === 'tired' ? 0.55 : 1;
  const ry = (narrow ? 6.3 : 8.8) * open;
  const pupilScale = expr === 'shock'
    ? ({ freeze: 0.46, wide: 0.62, gasp: 0.78, wince: 0.82, lip: 0.9, o: 1 }[style] ?? 1)
    : 1;
  const pupilY = expr === 'shock' && style === 'lip' ? 204 : 202;
  const lash = p.gender === 'f' ? `<path d="M165 199 Q 183 188 201 199" fill="none" stroke="#1b1210" stroke-width="2.8" stroke-linecap="round"/>` : '';
  const lash2 = p.gender === 'f' ? `<path d="M219 199 Q 237 188 255 199" fill="none" stroke="#1b1210" stroke-width="2.8" stroke-linecap="round"/>` : '';
  const lid = narrow
    ? `<path d="M164 199 Q 183 193 202 199" fill="none" stroke="rgba(70,35,25,.45)" stroke-width="1.6" stroke-linecap="round"/>
       <path d="M218 199 Q 237 193 256 199" fill="none" stroke="rgba(70,35,25,.45)" stroke-width="1.6" stroke-linecap="round"/>
       <path d="M166 195 Q 183 203 200 196" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1.2"/>`
    : '';

  // One eye squeezed shut, the other wide and wet. Visibly different from the
  // generic O-face and instantly readable even in the small speaker row.
  if (expr === 'shock' && style === 'wince') {
    return `<g class="eyes-open">
      <path d="M164 201 Q 183 193 202 202" fill="none" stroke="#2a1b16" stroke-width="3" stroke-linecap="round"/>
      <path d="M168 196 L158 190 M198 196 L208 190" stroke="#2a1b16" stroke-width="2" stroke-linecap="round"/>
      <path d="M167 204 Q 183 210 199 204" fill="none" stroke="rgba(90,50,40,.3)" stroke-width="1.4" stroke-linecap="round"/>
      <ellipse cx="237" cy="201" rx="15" ry="${(narrow ? 6.3 : 8.8) * 1.55}" fill="#f7f1e6"/>
      <circle cx="235" cy="201" r="${6.5 * 0.82}" fill="${iris}"/>
      <circle cx="235" cy="201" r="${3.1 * 0.82}" fill="#0d0907"/>
      <circle cx="232.5" cy="198.5" r="1.8" fill="#fff" opacity=".95"/>
      <path d="M249 218 C 243 225 244 231 250 233 C 257 231 255 224 249 218 Z" fill="#9ed8ff" opacity=".9"/>
      ${lash2}
      <path d="M221 202 Q 237 208 253 202" fill="none" stroke="rgba(90,50,40,.22)" stroke-width="1.2"/>
    </g>
    <g class="eyes-closed" opacity="0">
      <path d="M168 202 Q 183 208 198 202" fill="none" stroke="#2a1b16" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M222 202 Q 237 208 252 202" fill="none" stroke="#2a1b16" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
  }

  return `
    <g class="eyes-open">
      <ellipse cx="183" cy="202" rx="15" ry="${ry}" fill="#f7f1e6"/>
      <ellipse cx="237" cy="202" rx="15" ry="${ry}" fill="#f7f1e6"/>
      <circle cx="185" cy="${pupilY}" r="${6.5 * Math.min(1, open) * pupilScale}" fill="${iris}"/>
      <circle cx="235" cy="${pupilY}" r="${6.5 * Math.min(1, open) * pupilScale}" fill="${iris}"/>
      <circle cx="185" cy="${pupilY}" r="${3.1 * Math.min(1, open) * pupilScale}" fill="#0d0907"/>
      <circle cx="235" cy="${pupilY}" r="${3.1 * Math.min(1, open) * pupilScale}" fill="#0d0907"/>
      <circle cx="182.5" cy="${pupilY - 2.5}" r="1.8" fill="#fff" opacity=".95"/>
      <circle cx="232.5" cy="${pupilY - 2.5}" r="1.8" fill="#fff" opacity=".95"/>
      ${lid}
      ${lash}${lash2}
      <path d="M167 202 Q 183 207 199 202" fill="none" stroke="rgba(90,50,40,.22)" stroke-width="1.2"/>
      <path d="M221 202 Q 237 207 253 202" fill="none" stroke="rgba(90,50,40,.22)" stroke-width="1.2"/>
    </g>
    <g class="eyes-closed" opacity="0">
      <path d="M168 202 Q 183 208 198 202" fill="none" stroke="#2a1b16" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M222 202 Q 237 208 252 202" fill="none" stroke="#2a1b16" stroke-width="2.4" stroke-linecap="round"/>
    </g>`;
}

function glasses(c) {
  const p = c.portrait;
  if (!p.glasses) return '';
  const stroke = 'rgba(30,28,32,.78)';
  if (p.glasses === 'round') {
    return `<g fill="none" stroke="${stroke}" stroke-width="3.2">
      <circle cx="183" cy="202" r="23" fill="rgba(210,235,255,.07)"/>
      <circle cx="237" cy="202" r="23" fill="rgba(210,235,255,.07)"/>
      <path d="M206 202 Q 210 196 214 202"/>
      <path d="M160 197 L146 194"/><path d="M260 197 L274 194"/>
    </g>`;
  }
  return `<g fill="none" stroke="${stroke}" stroke-width="3.4">
    <rect x="160" y="187" width="45" height="30" rx="5" fill="rgba(210,235,255,.06)"/>
    <rect x="215" y="187" width="45" height="30" rx="5" fill="rgba(210,235,255,.06)"/>
    <path d="M205 199 Q 210 194 215 199"/>
    <path d="M160 194 L146 191"/><path d="M260 194 L274 191"/>
  </g>`;
}

function nose(c) {
  const p = c.portrait;
  const shade = p.heritage === 'east_asian' ? 'rgba(95,50,40,.32)' : 'rgba(95,50,40,.24)';
  return `<g>
    <path d="M210 212 C 205 228 201 238 206 244 C 209 247 214 247 217 244" fill="none" stroke="${shade}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M202 244 Q 210 249 219 244" fill="none" stroke="rgba(70,35,25,.28)" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="203" cy="243" rx="2.2" ry="1.2" fill="rgba(60,30,20,.35)"/>
    <ellipse cx="217" cy="243" rx="2.2" ry="1.2" fill="rgba(60,30,20,.35)"/>
  </g>`;
}

function faceShade(c) {
  const p = c.portrait;
  return `<g>
    <path d="M132 190 C 138 262 170 300 210 302 C 250 300 282 262 288 190 C 282 240 258 272 210 276 C 162 272 138 240 132 190 Z" fill="rgba(60,28,18,.18)"/>
    <ellipse cx="210" cy="150" rx="52" ry="26" fill="rgba(255,240,220,.10)"/>
    <ellipse cx="166" cy="236" rx="24" ry="13" fill="rgba(130,55,40,.13)" transform="rotate(-12 166 236)"/>
    <ellipse cx="254" cy="236" rx="24" ry="13" fill="rgba(130,55,40,.13)" transform="rotate(12 254 236)"/>
    <path d="M162 256 Q 172 268 170 280" fill="none" stroke="rgba(70,35,25,.20)" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M258 256 Q 248 268 250 280" fill="none" stroke="rgba(70,35,25,.20)" stroke-width="1.6" stroke-linecap="round"/>
    ${(p.age || 0) > 58 ? `<path d="M170 165 Q 186 160 200 164 M220 164 Q 234 160 250 165" fill="none" stroke="rgba(80,40,30,.20)" stroke-width="1.4" stroke-linecap="round"/>` : ''}
  </g>`;
}

function mouth(c, expr, style = '') {
  const p = c.portrait;
  const lip = p.gender === 'f' ? '#8f3f47' : '#7a3a34';
  const line = '#4a2220';
  const teeth = (d) => `<path d="${d}" fill="none" stroke="#f4ede0" stroke-width="2" opacity=".8"/>`;
  if (expr === 'smile') {
    return `<path d="M188 252 Q 210 272 232 252" fill="none" stroke="${line}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M194 255 Q 210 264 226 255 Q 210 260 194 255 Z" fill="${lip}" opacity=".55"/>
      ${teeth('M197 257 Q 210 263 223 257')}`;
  }
  if (expr === 'smug') {
    return `<path d="M186 255 Q 208 267 234 250" fill="none" stroke="${line}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M198 258 Q 214 263 228 254" fill="${lip}" opacity=".32"/>`;
  }
  if (expr === 'angry') {
    if (style === 'grit') {
      return `<path d="M185 254 Q 210 248 235 254 L233 269 Q 210 262 187 269 Z" fill="#f4ede0" stroke="${line}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M197 253 L196 266 M208 251 L208 264 M219 251 L219 264 M229 253 L230 266" stroke="#b9a99a" stroke-width="1.2"/>
        <path d="M186 270 Q 210 263 234 270" fill="none" stroke="${line}" stroke-width="2.4" stroke-linecap="round"/>`;
    }
    if (style === 'sneer') {
      return `<path d="M186 263 Q 208 252 234 249" fill="none" stroke="${line}" stroke-width="3.8" stroke-linecap="round"/>
        <path d="M196 260 Q 210 259 225 254" fill="#f4ede0" opacity=".85"/>
        <path d="M202 266 Q 216 269 228 259" fill="${lip}" opacity=".38"/>
        <path d="M230 247 L238 243" stroke="${line}" stroke-width="1.8" stroke-linecap="round"/>`;
    }
    if (style === 'cold') {
      return `<path d="M190 258 Q 210 256 230 258" fill="none" stroke="${line}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M194 264 Q 210 267 226 264" fill="${lip}" opacity=".35"/>
        <path d="M188 252 Q 210 244 232 252" fill="none" stroke="rgba(74,34,32,.45)" stroke-width="1.2"/>`;
    }
    return `<path d="M187 259 Q 210 245 233 259" fill="none" stroke="${line}" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M195 257 Q 210 252 225 257" fill="${lip}" opacity=".28"/>`;
  }
  if (expr === 'shock') {
    if (style === 'gasp') {
      return `<ellipse cx="210" cy="260" rx="17" ry="23" fill="#2a0e0e"/>
        <path d="M194 245 Q 210 240 226 245 L225 252 Q 210 247 195 252 Z" fill="#f4ede0" opacity=".92"/>
        <ellipse cx="210" cy="274" rx="9" ry="4" fill="#9b4a4a" opacity=".85"/>
        <path d="M186 254 Q 180 260 186 266 M234 254 Q 240 260 234 266" fill="none" stroke="${lip}" stroke-width="2" opacity=".55"/>`;
    }
    if (style === 'wide') {
      return `<path d="M181 244 Q 210 235 239 244 Q 237 277 210 281 Q 183 277 181 244 Z" fill="#2a0e0e"/>
        <path d="M187 245 Q 210 239 233 245 L232 254 Q 210 247 188 254 Z" fill="#f4ede0" opacity=".95"/>
        <path d="M196 273 Q 210 266 224 273 Q 220 280 210 281 Q 200 280 196 273 Z" fill="#9b4a4a" opacity=".9"/>
        <path d="M181 244 Q 210 235 239 244" fill="none" stroke="${line}" stroke-width="2.2"/>`;
    }
    if (style === 'wince') {
      return `<path d="M187 254 Q 210 248 233 254 L232 266 Q 210 260 188 266 Z" fill="#f4ede0" stroke="${line}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M198 253 L197 265 M208 251 L208 263 M219 251 L219 263 M229 253 L229 265" stroke="#b9a99a" stroke-width="1.1"/>
        <path d="M186 268 Q 210 261 234 268" fill="none" stroke="${line}" stroke-width="2.2" stroke-linecap="round"/>
        <path d="M194 271 Q 210 275 226 271" fill="none" stroke="${lip}" stroke-width="1.6" opacity=".6"/>`;
    }
    if (style === 'freeze') {
      return `<path d="M191 257 Q 210 253 229 257" fill="none" stroke="${line}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M195 262 Q 210 265 225 262" fill="none" stroke="${lip}" stroke-width="2.2" opacity=".65"/>
        <path d="M202 256 L218 256" stroke="rgba(255,255,255,.5)" stroke-width="1.2"/>`;
    }
    if (style === 'lip') {
      return `<path d="M188 256 Q 210 249 232 256" fill="none" stroke="${line}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M194 259 Q 210 273 226 259 Q 210 266 194 259 Z" fill="${lip}" opacity=".6"/>
        <path d="M198 261 Q 210 258 222 261" fill="none" stroke="#f4ede0" stroke-width="2.2" opacity=".8"/>`;
    }
    return `<ellipse cx="210" cy="259" rx="13" ry="18" fill="#3a1616"/><ellipse cx="210" cy="252" rx="9" ry="4" fill="#fff" opacity=".85"/>`;
  }
  if (expr === 'sweat') {
    return `<path d="M191 257 Q 210 266 229 257" fill="none" stroke="${line}" stroke-width="3.4" stroke-linecap="round"/>`;
  }
  if (expr === 'tired') {
    return `<path d="M190 257 L230 257" fill="none" stroke="${line}" stroke-width="3.2" stroke-linecap="round"/>`;
  }
  return `<path d="M190 254 Q 210 263 230 254" fill="none" stroke="${line}" stroke-width="3.4" stroke-linecap="round"/>
    <path d="M195 257 Q 210 264 225 257 Q 210 261 195 257 Z" fill="${lip}" opacity=".42"/>
    <path d="M197 255 Q 210 259 223 255" fill="none" stroke="rgba(255,255,255,.15)" stroke-width="1"/>`;
}

function facialHair(c) {
  const p = c.portrait;
  if (!p.facialHair || p.facialHair === 'none') return '';
  const col = p.hair;
  if (p.facialHair === 'mustache') {
    return `<path d="M188 240 Q 210 230 232 240 Q 210 250 188 240 Z" fill="${col}" opacity=".9"/>`;
  }
  if (p.facialHair === 'goatee') {
    return `<path d="M188 240 Q 210 231 232 240 Q 228 252 210 254 Q 192 252 188 240 Z" fill="${col}" opacity=".9"/>
      <path d="M196 276 Q 210 290 224 276 Q 218 296 210 298 Q 202 296 196 276 Z" fill="${col}" opacity=".85"/>`;
  }
  if (p.facialHair === 'beard') {
    return `<path d="M144 214 C150 274 174 296 210 298 C246 296 270 274 276 214 C272 264 250 280 210 280 C170 280 148 264 144 214 Z" fill="${col}" opacity=".75"/>`;
  }
  return '';
}

function accessories(c) {
  const p = c.portrait;
  let out = '';
  if (p.earrings) {
    out += `<circle cx="126" cy="228" r="5" fill="#d8b45a"/><circle cx="294" cy="228" r="5" fill="#d8b45a"/>`;
  }
  if (p.necklace) {
    out += `<path d="M172 322 Q 210 352 248 322" fill="none" stroke="#e8e2d2" stroke-width="6" opacity=".9"/>`;
    for (let i = 0; i < 9; i++) {
      const x = 176 + i * 8;
      const y = 330 + Math.sin((i / 8) * Math.PI) * 15;
      out += `<circle cx="${x}" cy="${y}" r="3.3" fill="#f4eddc" stroke="#b9a77b" stroke-width="1"/>`;
    }
  }
  if (p.accessory === 'flag') {
    out += `<g transform="translate(150 386) rotate(-8)">
      <rect width="22" height="14" rx="2" fill="#f4f1e8" stroke="#c9c4b8" stroke-width="1"/>
      <rect width="22" height="2.2" fill="#b83b3b"/><rect y="4.4" width="22" height="2.2" fill="#b83b3b"/><rect y="8.8" width="22" height="2.2" fill="#b83b3b"/>
      <rect width="9" height="7" fill="#2f4d7a"/>
      <circle cx="4.5" cy="3.5" r="1" fill="#fff"/><circle cx="4.5" cy="7" r=".8" fill="#fff"/>
    </g>`;
  }
  if (p.judicial) {
    out += `<g>
      <path d="M176 366 L196 410 L210 430 L224 410 L244 366 L232 358 L210 392 L188 358 Z" fill="#0c0d10" stroke="rgba(255,255,255,.10)" stroke-width="1.5"/>
      <path d="M188 358 L210 392 L232 358" fill="none" stroke="#f4f1e8" stroke-width="5" opacity=".9"/>
      <path d="M198 396 L210 416 L222 396" fill="none" stroke="#f4f1e8" stroke-width="3" opacity=".75"/>
      <path d="M210 416 L210 520" stroke="#1f2026" stroke-width="2"/>
    </g>`;
  }
  if (p.accessory === 'scales') {
    out += `<g transform="translate(150 402) rotate(-6)" stroke="#d8b45a" fill="none" stroke-width="1.6">
      <path d="M12 2 V 20 M4 20 H20 M6 6 H18"/>
      <path d="M6 6 L2 13 H10 Z M18 6 L14 13 H22 Z"/>
      <circle cx="12" cy="2" r="1.5" fill="#d8b45a"/>
    </g>`;
  }
  if (p.accessory === 'nvidia') {
    out += `<g>
      <path d="M185 358 C 192 398 200 414 210 416 C 220 414 228 398 235 358" fill="none" stroke="#4f7a0a" stroke-width="5" opacity=".9"/>
      <path d="M185 358 C 192 398 200 414 210 416 C 220 414 228 398 235 358" fill="none" stroke="#9ade2e" stroke-width="1.5" opacity=".55" stroke-dasharray="2 4"/>
      <g transform="translate(162 424)">
        <rect width="96" height="26" rx="5" fill="#0f120c" stroke="#76b900" stroke-width="2"/>
        <path d="M11 13 C 11 7, 25 7, 25 13 C 25 19, 11 19, 11 13 Z" fill="none" stroke="#76b900" stroke-width="2.2"/>
        <path d="M25 13 L 35 7 L 35 19 Z" fill="#76b900"/>
        <text x="42" y="17.5" font-family="Arial, Helvetica, sans-serif" font-size="10.5" font-weight="700" fill="#76b900" letter-spacing="1.3">NVIDIA</text>
      </g>
    </g>`;
  }
  if (p.accessory === 'pearls' && !p.necklace) {
    out += `<path d="M174 322 Q 210 348 246 322" fill="none" stroke="#e8e2d2" stroke-width="5" opacity=".85"/>`;
  }
  return out;
}

function sweat(expr, style = '') {
  if (expr !== 'sweat' && expr !== 'shock') return '';
  const drop = (x, y, s = 1, o = '.8') => `<path d="M${x} ${y} C ${x + 10 * s} ${y + 18 * s} ${x + 14 * s} ${y + 28 * s} ${x + 6 * s} ${y + 36 * s} C ${x - 2 * s} ${y + 44 * s} ${x - 12 * s} ${y + 34 * s} ${x - 10 * s} ${y + 22 * s} C ${x - 8 * s} ${y + 14 * s} ${x - 4 * s} ${y + 6 * s} ${x} ${y} Z" fill="#9ed8ff" opacity="${o}"/>`;
  if (expr === 'sweat') {
    return `<g class="sweat">${drop(296, 166, 1, '.85')}${drop(118, 190, .82, '.65')}</g>`;
  }
  if (style === 'freeze') return `<g class="sweat">${drop(298, 174, .62, '.55')}</g>`;
  if (style === 'wince') return `<g class="sweat">${drop(126, 214, .7, '.6')}</g>`;
  if (style === 'lip') return `<g class="sweat">${drop(300, 184, .78, '.7')}</g>`;
  if (style === 'wide') {
    return `<g class="sweat">${drop(298, 158, 1.15, '.9')}${drop(112, 190, .9, '.7')}${drop(320, 224, .62, '.55')}</g>`;
  }
  if (style === 'gasp') {
    return `<g class="sweat">${drop(298, 162, 1.05, '.85')}${drop(114, 184, .85, '.7')}${drop(318, 222, .58, '.5')}</g>`;
  }
  return `<g class="sweat">${drop(296, 166, 1, '.85')}${drop(118, 190, .82, '.65')}</g>`;
}

function reactionMarks(c, expr, style = '') {
  const glow = (PARTY[c.party] || PARTY.W).glow;
  if (expr === 'shock') {
    if (style === 'gasp' || style === 'wide') {
      const s = style === 'wide' ? 1.2 : 1;
      return `<g class="reaction-marks" stroke="#f4ede0" stroke-linecap="round" opacity=".55">
        <path d="M310 136 L${310 + 26 * s} 122" stroke-width="2.4"/>
        <path d="M318 156 L${318 + 30 * s} 148" stroke-width="1.8"/>
        <path d="M110 142 L${110 - 24 * s} 128" stroke-width="2.2"/>
        <path d="M104 164 L${104 - 22 * s} 156" stroke-width="1.6"/>
      </g>`;
    }
    if (style === 'freeze') {
      return `<g class="reaction-marks" stroke="#dce9ff" stroke-linecap="round" opacity=".45">
        <path d="M312 148 L312 178 M324 142 L324 172 M336 150 L336 176" stroke-width="1.4"/>
        <path d="M96 152 L96 178 M84 158 L84 184" stroke-width="1.2"/>
      </g>`;
    }
    if (style === 'wince') {
      return `<g class="reaction-marks" fill="${glow}" opacity=".7">
        <path d="M306 132 l4 10 10 3 -10 4 -4 10 -4 -10 -10 -4 10 -3 Z"/>
        <path d="M86 178 l3 7 7 2 -7 3 -3 7 -3 -7 -7 -3 7 -2 Z" opacity=".6"/>
      </g>`;
    }
    if (style === 'lip') {
      return `<g class="reaction-marks" stroke="#f4ede0" opacity=".55" stroke-linecap="round">
        <path d="M306 142 L306 168 M298 148 L298 162" stroke-width="1.5"/>
      </g>`;
    }
    return '';
  }
  if (expr === 'angry') {
    if (style === 'grit') {
      return `<g class="reaction-marks" fill="none" stroke="#d75b5b" stroke-linecap="round" stroke-linejoin="round">
        <path d="M296 144 L306 136 L302 148 L314 142 L308 154 L320 150" stroke-width="2.6" opacity=".85"/>
        <path d="M104 164 L92 152 M108 178 L94 172" stroke-width="1.5" opacity=".45"/>
      </g>`;
    }
    if (style === 'sneer') {
      return `<g class="reaction-marks" fill="none" stroke="${glow}" stroke-linecap="round" opacity=".55">
        <path d="M302 154 L318 146 M306 166 L322 162" stroke-width="1.6"/>
      </g>`;
    }
    if (style === 'scowl') {
      return `<g class="reaction-marks" fill="none" stroke="#d75b5b" stroke-linecap="round" opacity=".55">
        <path d="M98 146 L84 138 M102 160 L86 158" stroke-width="1.5"/>
      </g>`;
    }
  }
  return '';
}

function wrinkles(c) {
  const p = c.portrait;
  if ((p.age || 50) < 55) return '';
  return `<g stroke="rgba(80,45,35,.25)" stroke-width="1.8" fill="none" stroke-linecap="round">
    <path d="M158 232 Q 166 250 160 264"/>
    <path d="M262 232 Q 254 250 260 264"/>
    <path d="M188 232 Q 210 238 232 232" opacity=".45"/>
    <path d="M170 170 Q 184 166 198 169" opacity=".45"/>
    <path d="M222 169 Q 236 166 250 170" opacity=".45"/>
  </g>`;
}

function renderPortraitSvg(char, opts = {}) {
  const { expression = 'neutral', talking = false, className = '', showParty = true } = opts;
  const p = char.portrait || {};
  const party = PARTY[char.party] || PARTY.W;
  const style = reactionStyle(char, expression);
  const uid = `p_${char.id}_${Math.random().toString(36).slice(2, 7)}`;
  const skinGrad = `${uid}_skin`;
  const suitGrad = `${uid}_suit`;
  const bgGrad = `${uid}_bg`;
  const hairGrad = `${uid}_hair`;
  const face = facePath(p.face);
  const isF = p.gender === 'f';

  return `<svg class="portrait-svg ${className} ${talking ? 'is-talking' : ''}" data-reaction="${esc(style || expression)}" viewBox="0 0 420 520" role="img" aria-label="${esc(char.name)} portrait" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${skinGrad}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${p.skin || '#d8a77a'}"/>
        <stop offset="1" stop-color="${p.shade || '#a86a45'}"/>
        <stop offset="1" stop-color="${p.shade || '#a86a45'}"/>
      </linearGradient>
      <linearGradient id="${hairGrad}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${p.hair || '#333'}"/>
        <stop offset="1" stop-color="#1a1a1f"/>
      </linearGradient>
      <linearGradient id="${suitGrad}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${p.suit || '#1b2432'}"/>
        <stop offset="1" stop-color="#0c1017"/>
      </linearGradient>
      <radialGradient id="${bgGrad}" cx="50%" cy="34%" r="72%">
        <stop offset="0" stop-color="${party.glow}" stop-opacity=".55"/>
        <stop offset=".42" stop-color="${party.bg1}"/>
        <stop offset=".55" stop-color="${party.bg1}"/>
        <stop offset="1" stop-color="${party.bg2}"/>
      </radialGradient>
      <pattern id="${uid}_dots" width="9" height="9" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.1" fill="${party.glow}" opacity=".16"/>
      </pattern>
      <filter id="${uid}_shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#000" flood-opacity=".45"/>
      </filter>
      <clipPath id="${uid}_clip"><rect width="420" height="520" rx="18"/></clipPath>
    </defs>

    <g clip-path="url(#${uid}_clip)">
      <rect width="420" height="520" fill="${party.bg2}"/>
      <rect width="420" height="520" fill="url(#${bgGrad})"/>
      <rect width="420" height="520" fill="url(#${uid}_dots)"/>
      <ellipse cx="210" cy="180" rx="150" ry="160" fill="${party.glow}" opacity=".10"/>
      <g opacity=".22" stroke="${party.glow}" stroke-width="2">
        <path d="M-30 470 L 180 -20"/><path d="M20 500 L 230 -10"/><path d="M70 530 L 280 0"/>
        <path d="M120 560 L 330 20"/><path d="M170 590 L 380 40"/>
      </g>
      <circle cx="210" cy="212" r="142" fill="none" stroke="${party.glow}" stroke-width="1.6" opacity=".28"/>
      <circle cx="210" cy="212" r="168" fill="none" stroke="${party.glow}" stroke-width="1" opacity=".14" stroke-dasharray="2 10"/>
      ${showParty ? `<text x="22" y="36" font-family="Arial, Helvetica, sans-serif" font-size="10" letter-spacing="3" fill="${party.glow}" opacity=".65">${party.label}</text>` : ''}
      <text x="398" y="36" text-anchor="end" font-family="Arial, Helvetica, sans-serif" font-size="10" letter-spacing="2" fill="#fff" opacity=".3">S. HRG. 119-1203</text>

      <ellipse cx="210" cy="500" rx="190" ry="46" fill="#000" opacity=".5"/>
      ${hairBehind(char)}

      <!-- shoulders -->
      <path d="M52 520 L64 452 C 82 406 138 378 176 366 L 244 366 C 282 378 338 406 356 452 L 368 520 Z" fill="url(#${suitGrad})" filter="url(#${uid}_shadow)"/>
      <path d="M176 366 L244 366 L258 428 L210 520 L162 428 Z" fill="${p.shirt || '#f4f1e8'}"/>
      ${p.tie ? `<path d="M199 368 L221 368 L228 424 L210 516 L192 424 Z" fill="${p.tie}"/>
        <path d="M199 368 L221 368 L219 380 L201 380 Z" fill="#fff" opacity=".18"/>` : ''}
      <!-- lapels -->
      <path d="M176 366 L162 428 L198 520 L188 404 Z" fill="#000" opacity=".24"/>
      <path d="M244 366 L258 428 L222 520 L232 404 Z" fill="#000" opacity=".24"/>
      <path d="M176 366 L210 410 L244 366 L238 356 L210 388 L182 356 Z" fill="#f4f1e8" opacity=".08"/>
      <path d="M64 452 C 90 414 136 388 176 372" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"/>
      <path d="M356 452 C 330 414 284 388 244 372" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="3"/>
      ${p.leather ? `<g>
        <path d="M176 366 L210 412 L244 366 L236 354 L210 390 L184 354 Z" fill="#242424" stroke="#3f3f3f" stroke-width="2"/>
        <path d="M210 412 L210 520" stroke="#4a4a4a" stroke-width="2.4"/>
        <path d="M204 418 L210 520 L216 418" fill="none" stroke="#6a6a6a" stroke-width="1.2" stroke-dasharray="2 3"/>
        <path d="M168 402 C 180 430 198 452 210 456 C 222 452 240 430 252 402" fill="none" stroke="#2f2f2f" stroke-width="8" opacity=".7"/>
        <path d="M118 470 C 140 440 160 426 176 420 M302 470 C 280 440 260 426 244 420" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="2"/>
        <path d="M92 500 L 110 468 M328 500 L 310 468" stroke="#0a0a0a" stroke-width="3" opacity=".8"/>
      </g>` : ''}

      <!-- neck -->
      <path d="M180 286 L240 286 L246 366 L174 366 Z" fill="url(#${skinGrad})"/>
      <path d="M180 286 L240 286 L242 306 C 228 320 192 320 178 306 Z" fill="#000" opacity=".16"/>

      <!-- ears -->
      <ellipse cx="128" cy="216" rx="15" ry="24" fill="url(#${skinGrad})"/>
      <ellipse cx="292" cy="216" rx="15" ry="24" fill="url(#${skinGrad})"/>
      <path d="M122 208 Q 128 216 124 228" fill="none" stroke="rgba(80,40,30,.35)" stroke-width="2"/>

      <!-- head -->
      <path d="${face}" fill="url(#${skinGrad})"/>
      <path d="${face}" fill="rgba(255,255,255,.05)" transform="translate(-4 -3) scale(.98)" style="transform-origin:210px 210px"/>
      ${faceShade(char)}
      <path d="M210 212 C 205 228 201 238 206 244 C 209 247 214 247 217 244" fill="none" stroke="rgba(95,50,40,.28)" stroke-width="2.2" stroke-linecap="round"/>

      ${hairFront(char)}
      ${browGroup(char, expression, style)}
      ${eyeGroup(char, expression, style)}
      ${glasses(char)}
      ${nose(char)}
      ${wrinkles(char)}
      ${facialHair(char)}
      ${mouth(char, expression, style)}
      <g class="mouth-open" opacity="0">
        <ellipse cx="210" cy="260" rx="${isF ? 12 : 13}" ry="10" fill="#3a1616"/>
        <path d="M198 255 Q 210 251 222 255" fill="none" stroke="#f4ede0" stroke-width="3" stroke-linecap="round"/>
      </g>
      ${sweat(expression, style)}
      ${reactionMarks(char, expression, style)}
      ${accessories(char)}

      <!-- rim light -->
      <path d="${face}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="2" transform="translate(-3 -2)"/>
      <path d="M64 452 C 82 414 120 388 158 372" fill="none" stroke="rgba(255,255,255,.14)" stroke-width="2"/>
      <!-- bottom fade -->
      <rect y="470" width="420" height="50" fill="url(#${uid}_fade)"/>
      <linearGradient id="${uid}_fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#000" stop-opacity=".55"/>
      </linearGradient>
    </g>
  </svg>`;
}

export function renderPortrait(char, opts = {}) {
  const expression = String(opts.expression || 'neutral').replace(/[^a-z-]/gi, '');
  // The SVG generator uses "shock"; the photo state uses "shocked".
  const svgExpression = expression === 'shocked' ? 'shock' : expression;
  const svg = renderPortraitSvg(char, { ...opts, expression: svgExpression });
  const photo = char?.noPhoto ? null : (char?.id ? PORTRAIT_PHOTOS[char.id] : null);
  if (!photo?.src) return svg;
  const alt = `${char.name || char.en || char.id} portrait`;
  // Strong emotions cut to a character-specific courtroom sketch. Official
  // portraits are nearly all smiling; a smiling "shocked" photo looks wrong.
  if (!opts.forcePhoto && (expression === 'angry' || expression === 'shocked')) {
    return `<div class="portrait-sketch" data-expression="${expression}" role="img" aria-label="${esc(alt)} (court sketch)">${svg}</div>`;
  }
  return `<img class="portrait-photo expression-${expression}" data-expression="${expression}" src="${esc(photo.src)}" alt="${esc(alt)}" loading="lazy" decoding="async" referrerpolicy="no-referrer" data-photo-credit="${esc(photo.credit || '')}" onerror="this.classList.add('is-broken')">${svg}`;
}

export function portraitHTML(char, opts = {}) {
  return `<div class="portrait portrait--${char.party || 'W'} ${opts.containerClass || ''}" data-char="${char.id}">${renderPortrait(char, opts)}</div>`;
}

export function renderAvatar(char, opts = {}) {
  return renderPortrait(char, { ...opts, showParty: false });
}
