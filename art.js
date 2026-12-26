const svg = (paths, box='0 0 100 100') => `<svg viewBox="${box}" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${paths}</svg>`;
const ink = '#573343';
const face = `<g fill="${ink}">
  <ellipse cx="32" cy="55" rx="4.9" ry="6.2"/><ellipse cx="68" cy="55" rx="4.9" ry="6.2"/>
  <path d="M46 60Q50 58 54 60Q54 64 50 65Q46 64 46 60"/>
  <path d="M50 64q-4 8 -10 2M50 64q4 8 10 2" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round"/>
</g><g fill="white"><circle cx="31" cy="53" r="1.7"/><circle cx="67" cy="53" r="1.7"/></g>
<g fill="#f48577" opacity=".8"><ellipse cx="22" cy="65" rx="7" ry="3.5"/><ellipse cx="78" cy="65" rx="7" ry="3.5"/></g>`;
export const cat = svg(`
<g stroke="#8f4627" stroke-width="4" stroke-linejoin="round">
<path fill="#ffb040" d="M11 43Q8 9 16 9Q22 7 36 22Q49 19 64 22Q83 3 87 11Q91 17 89 43Q105 86 50 87Q-4 86 11 43Z"/>
</g>
<path fill="#f98161" d="M16 35L17 16 30 25ZM84 35L83 16 70 25Z"/>
<path fill="#e6822d" d="M36 24Q40 45 44 23M46 23Q50 50 54 23M56 23Q60 45 64 24M10 47L22 50 9 52M90 47L78 50 91 52"/>
<path fill="#fff7df" d="M13 66Q14 57 28 60Q41 61 46 49Q50 41 54 49Q59 61 72 60Q86 57 87 66Q79 85 50 85Q21 85 13 66Z"/>
${face}<path stroke="#904623" stroke-width="2.7" stroke-linecap="round" d="M5 62l10 2M7 73l9 -3M95 62l-10 2M93 73l-9 -3"/>`);
export const dog = svg(`
<path stroke="#61372c" stroke-width="4" fill="#fff7dd" d="M50 15Q85 13 89 53Q96 88 50 89Q4 88 11 53Q15 13 50 15Z"/>
<path fill="#df884e" d="M50 18Q81 12 87 51Q84 68 66 62Q53 56 55 38Q57 20 50 18"/>
<g fill="#ae5f3b" stroke="#673925" stroke-width="4">
<path d="M25 16Q39 15 24 38Q18 63 9 58Q-3 54 7 33Q16 14 25 16Z"/>
<path d="M75 16Q61 15 76 38Q82 63 91 58Q103 54 93 33Q84 14 75 16Z"/>
</g>
<path d="M45 68Q50 65 55 68L55 74Q50 82 45 74Z" fill="#fa7b7f" stroke="${ink}" stroke-width="2.5"/>
${face}<ellipse cx="50" cy="61" rx="6.5" ry="4.5" fill="${ink}"/>`);

export function cabin(night) {
  const roof = night ? '#7851b9' : '#ef7242';
  const edge = night ? '#473975' : '#924738';
  return svg(`<g stroke="${edge}" stroke-width="4" stroke-linejoin="round">
    <path d="M67 40V16H80V47" fill="${roof}"/>
    <path d="M17 45L50 18L83 45V85H17Z" fill="#fff4d5"/>
    <path d="M17 48L50 21L83 48V58L50 31L17 58" fill="#eed1ab" stroke="none"/>
    <path d="M6 44L47 9Q50 6 53 9L94 44L86 54L50 24L14 54Z" fill="${roof}"/>
    <path d="M36 85V67a14 14 0 0 1 28 0V85Z" fill="${edge}"/>
    <circle cx="50" cy="41" r="6" fill="#ffdf78" stroke-width="3"/>
    <path d="M12 86H88" stroke-width="6" stroke-linecap="round"/>
  </g>`);
}
export function hedge(night) {
  const [dark,base,light,sheen] = night ? ['#454387','#695db5','#9283dd','#bfb2ff'] : ['#31725a','#399260','#6cbc55','#afe259'];
  return svg(`
    <rect x="5" y="28" width="90" height="64" rx="23" fill="${dark}"/>
    <rect x="5" y="16" width="90" height="65" rx="23" fill="${base}"/>
    <path d="M10 58Q0 26 22 20Q30 4 50 13Q70 4 78 20Q100 26 90 58Q81 66 72 58Q65 75 50 65Q36 75 28 58Q19 66 10 58Z" fill="${light}"/>
    <path d="M19 36Q26 18 44 21Q33 31 19 36ZM49 29Q59 13 72 26Q61 28 49 29Z" fill="${sheen}"/>
    <circle cx="68" cy="45" r="4" fill="${sheen}"/><circle cx="78" cy="39" r="2.6" fill="${sheen}"/>
    <path d="M25 49l9 3 -4 -9M46 56l10 -5 -4 10" fill="${base}"/>`);
}
export function landscape(night) {
  const [far,mid,near,pine] = night ? ['#8e83d0','#736db2','#5b5c9a','#464981'] : ['#9fd4bb','#7ec3a2','#62af8d','#398470'];
  const sky = night ? `
    <circle cx="79" cy="53" r="50" fill="#e1d2ff" opacity=".12"/>
    <path d="M92 25A30 30 0 1 0 104 70A28 28 0 0 1 92 25" fill="#fff2b5"/>
    ${Array.from({length:21},(_,i)=>`<path fill="#fff2d2" opacity="${i%2?.8:.45}" transform="translate(${9+i*73%387} ${9+i*43%63}) scale(${i%4===1?1:.45})" d="M0 -9Q0 0 7 0Q0 0 0 9Q0 0 -7 0Q0 0 0 -9Z"/>`).join('')}` : `
    <circle cx="79" cy="53" r="53" fill="#fff3a1" opacity=".3"/>
    <circle cx="79" cy="53" r="32" fill="#fff3a1" stroke="#fffacb" stroke-width="3"/>
    <path d="M126 65Q128 54 142 54Q153 31 173 52Q190 51 192 65M256 40Q258 30 272 30Q287 9 298 28Q318 24 324 40" fill="#fffdf2" opacity=".92"/>`;
  const trees = [10,29,49,69,286,309,329,350,369,391].map((x,i)=>`<path fill="${pine}" transform="translate(${x} ${113-(i*13)%12}) scale(${.5+(i*7%6)/10})" d="M-22 0L-9 -19H-17L-6 -37H-12L0 -62L12 -37H6L17 -19H9L22 0Z"/>`).join('');
  return svg(`<g transform="${night?'translate(400) scale(-1 1)':''}">
    ${sky}
    <path fill="${far}" d="M0 52L70 87L130 74L173 87L245 48L274 62L342 33L400 75V120H0"/>
    <path fill="${mid}" d="M0 70Q42 44 104 83T224 83T328 66T400 80V120H0"/>
    <path fill="${near}" d="M0 92Q63 69 146 90T300 87T400 87V120H0"/>
    ${trees}
  </g>`,'0 0 400 116');
}
