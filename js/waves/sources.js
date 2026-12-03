const waveField = {
  dx: 5,                    // [px/cell]
  W: 0, H: 0, ox: 0, oy: 0, // ox,oy = セル(0,0)の左上のワールド座標 [px]
  u: null, up: null, un: null,
  cRel2: null, solid: null, sig: null, damp: null, A: null, B: null,
  cMaxRel: 1, hasFree: false, hasAbsorb: false, coefDirty: true,
  emitters: new Set(),      // 波源を抱えていて壁にしない物体のid（waveEmitterBodies 参照）
  canvas: null, cctx: null, img: null,
  acc: 0, wdt: 1 / 60, t: 0,
  geoKey: '', absKey: NaN, R: 0, sub: 1, capped: false,
};


// ─── 出した波の足あと ───
//   {x, y, t, amp, freq}。t は waveField.t。波源がいつ・どこで・どの強さと振動数で鳴ったか。
//   ★出た波は場（u）の状態であって、波源の持ち物ではない。だから格子の広さ（R）と
//     細かさ（dx）は「いまの波源」ではなく「まだ見えている波を出したときの波源」で決める。
//     いまの波源だけで決めると、
//       ・振幅を下げる／波源を消す・止める … R が縮み（最後の1つなら格子ごと畳まれ）、
//         出た波が切り落とされる
//       ・振動数を下げる … dx が粗くなり、まだ残っている短い波が 1波長あたりのセル数を失って崩れる
//     ＝あとから変えた設定が、すでに出た波にさかのぼって効いてしまう。
//   足あとは波が見えなくなる時間（R/v）だけ残し、そのあいだは消した波源のぶんも格子が抱え続ける。
const waveTrail = [];
let waveTrailAmax = 0, waveTrailFmax = 0;   // 生きている足あとの最大振幅・最大振動数（毎 tick 更新）
function waveUpdateTrail() {
  const t = waveField.t;
  for (const s of waveActiveSources()) {
    const o = s.getOrigin();
    waveTrail.push({ x: o.x, y: o.y, t, amp: s.amp, freq: s.freq });
  }
  const life = waveVisibleRadiusM() / Math.max(0.01, world.waveSpeed);   // [s] 波が消えるまで
  let cut = 0;
  while (cut < waveTrail.length && waveTrail[cut].t < t - life) cut++;
  if (waveTrail.length - cut > 20000) cut = waveTrail.length - 20000;    // 安全上限
  if (cut > 0) waveTrail.splice(0, cut);
  let A = 0, F = 0;
  for (const p of waveTrail) { if (p.amp > A) A = p.amp; if (p.freq > F) F = p.freq; }
  waveTrailAmax = A; waveTrailFmax = F;
}
// 場に波が残っているか（波源が1つも無くても、出した波が消えきるまでは true）
function waveFieldLive() { return waveActiveSources().length > 0 || waveTrail.length > 0; }

class WaveSource {
  constructor(opts) {
    opts = opts || {};
    this.id = opts.id !== undefined ? opts.id : ++uidCounter;   // ★IDを保存・復元する（範囲選択の対象になるため）
    if (opts.id !== undefined && opts.id > uidCounter) uidCounter = opts.id;
    this.body = opts.body || null;    // 物体に載せるとドップラー効果が原理から出る
    this.localX = opts.localX || 0;
    this.localY = opts.localY || 0;
    this.freq  = opts.freq  !== undefined ? opts.freq  : waveFreq;   // [Hz] ★保存するのは f
    this.amp   = opts.amp   !== undefined ? opts.amp   : waveAmp;
    this.phase = opts.phase || 0;
    this.enabled = opts.enabled !== undefined ? !!opts.enabled : true;
  }
  getOrigin() {
    const b = this.body;
    if (!b) return { x: this.localX, y: this.localY };
    const c = Math.cos(b.angle), s = Math.sin(b.angle);
    return { x: b.x + this.localX * c - this.localY * s, y: b.y + this.localX * s + this.localY * c };
  }
  // λ は状態として持たない。常に v/f から導出する（二重に持つと必ずずれる）
  wavelength()     { return world.waveSpeed / Math.max(1e-6, this.freq); }
  cellsPerLambda() { return toPx(this.wavelength()) / waveField.dx; }
}
