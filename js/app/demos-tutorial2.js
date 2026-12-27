// ════════════════════════════════════════
//  チュートリアル（37〜88）— 1〜36（demos-tutorial.js）で扱っていない機能
// ════════════════════════════════════════
//  ★2026-09-29、ユーザーの指示で新設（「全機能のチュートリアルを。1つの機能に1つのデモでなくていい」）。
//    書き方・部品は demos-tutorial.js と同じ（tutBegin / tutText / tutBadge …をそのまま使う）。
//    読み手も同じく生徒で、1枚に1つの題材だけを置く。
//  ★2026-09-29、ユーザーの指示で基本（1〜36）と同じ「チュートリアル」のタブに統合し、番号を 37 から通した。
//    合わせて 87 枚で丸数字（㊿ まで）が足りないため、番号は両ファイルとも算用数字にそろえてある。
//    本文から別の回を指すときは「23 と同じように」のように番号で書く。
//  ★ツールの窓の設定（描いたらその場に固定・ばね定数など）はデモを開き直しても戻らない
//    （resetDemoWorld は world だけを揃える）。生徒に変えさせた窓の設定は、
//    本文の最後で「元に戻しておく」ところまで書く。戻し忘れると、次に 3 で描いた
//    形が全部宙に留まる、のように別の回が壊れて見える。

// ════════════════════════════════════════
//  組み立ての続き
// ════════════════════════════════════════

// ── 37 その場に留めて、速度で放つ ───────────────────────────
//   ★「描いたらその場に固定」は緑のナット＝解放できる溶接（applyNewBodyDefaults）。
//     速度ツールで初速を与えると外れる（releaseFixjointsFor）。宙に置いた球を狙って
//     撃ち出せるので、予想軌跡と組にして見せる。
function demoTut2Launch() {
  const gy = tutBegin();
  const cx = tutScreenX(640), cy = gy - 300;
  tutGuideCircle(cx, cy, 30);
  tutBadge(cx + 50, cy - 75, 2, 'ここに円');
  // 的：右の台の上の積み木
  const BX = tutScreenX(900), S = 34;
  tutWall(BX, gy - 110, 150, 220);
  for (let row = 0; row < 3; row++)
    tutBody({ type:'box', x:BX + (row % 2 ? 0 : 0), y:gy - 220 - S / 2 - row * S, w:S, h:S, mass:0.2,
      fillColor:['#42a5f5', '#66bb6a', '#ffca28'][row] });
  tutText('37 その場に留めて、速度で放つ', [
    '1. 左の {t-circle} ボタンの窓の',
    '　 「描いたらその場に固定」にチェック',
    '2. 2 の点線に円を描く → 緑のナットで宙に留まる',
    '3. 左の {t-velocity} ボタンの窓で、',
    '　 「予想軌跡を表示」にチェックが入っているのを見る',
    '4. {btn-play} して球を左下へ引く → 道すじが先に出る',
    '5. 放すとナットが外れて飛び出す',
    '',
    '溶接 の窓の「速度ツールで解放する」も同じ。',
    '終わったら 1 のチェックを外しておく']);
}

// ── 38 ばね定数とダンパー ────────────────────────────────
//   ★ばねツールの窓の k は次に置くばねの値（slinkySpringK）。k = 0 で置くとダンパー
//     （復元力なし・F = −c·v だけ）。置いたあとは右パネルの「減衰係数 c」で効きを変える。
//   ★A（300 N/m）と B（30 N/m）で伸びが 3.3cm と 33cm。並べると一目で違う（実測 3cm・32cm）。
//   ★ダンパーは置いた既定の c = 3.5 N·s/m だと終端速度 mg/c = 2.8 m/s で、2m を 1 秒で落ちきる
//     （実測）＝自由落下と見分けがつかない。c = 50 にさせる：実測 毎秒 0.20 m で一定に下がる。
function demoTut2Spring() {
  const gy = tutBegin();
  const cx = tutScreenX(770), top = gy - 640;
  tutWall(cx, top, 420, 20);
  demoLabel(cx - 40, top - 50, '天井', '#eceff1', 24);
  const xs = [cx - 140, cx, cx + 140], names = ['A', 'B', 'C'];
  xs.forEach((x, i) => {
    tutBody({ type:'circle', x, y:top + 200, radius:22, mass:1, fillColor:['#42a5f5', '#66bb6a', '#ffca28'][i] });
    demoLabel(x - 10, top + 240, names[i], '#eceff1', 26);
  });
  tutText('38 ばね定数とダンパー', [
    '1. 左の {t-slinky} ボタンを押すと窓が出る（k = 300）。',
    '　 天井 → 球A の順にクリック',
    '2. 窓の「ばね定数 k」を 30 に下げ、天井 → 球B',
    '3. 窓の k を 0 にして、天井 → 球C',
    '　 → k = 0 で置くと ダンパー になる',
    '4. 右に出たダンパーのプロパティで',
    '　 「減衰係数 c」を 50 にする',
    '5. {btn-play} → 3つの動き方のちがいを見る',
    '',
    '終わったら窓の k を 300 に戻しておく']);
}

// ── 39 可動域とモーターの設定 ─────────────────────────────
//   ★遮断機の棒：左端をモーターで背景に留め、可動域 0〜90° で止める。
//     モーターは上限に押し当てたまま止まる（joint.js の angleLimit）。
//     回転速度を負にすると下限まで戻る＝上げ下げが1つの数字で切り替わる。
function demoTut2Limit() {
  const gy = tutBegin();
  const px = tutScreenX(640);
  tutWall(px, gy - 60, 40, 120);                                         // 柱
  tutBody({ type:'box', x:px + 150, y:gy - 135, w:320, h:18, mass:1, fillColor:'#ef5350' });
  tutWall(px + 290, gy - 60, 20, 120);                                   // 棒を受ける台
  tutDot(px, gy - 135, TUT_BADGE_COLOR);
  tutBadge(px - 5, gy - 200, 1, 'ここ');
  demoLabel(px + 110, gy - 180, '遮断機の棒', '#eceff1', 22);
  tutText('39 可動域とモーターの設定', [
    '1. 左の {t-axle} ボタンの窓の「回転速度 ω」を 2 にして、',
    '　 棒の左の端 1 をクリック',
    '2. {t-pointer} ボタンでモーターの印をクリック',
    '　 → 右にモーターのプロパティが出る',
    '3. 「可動域を制限する」にチェックし、',
    '　 「下限」を 0、「上限」を 90 にする',
    '4. {btn-play} → 棒は真上まで上がって止まる',
    '5. 「回転速度」を -2 にする → 下がって台に戻る',
    '',
    'ヒンジ にも同じ「可動域を制限する」がある']);
}

// ── 40 ロープの先端おもりと杭 ─────────────────────────────
//   ★何もない所で終わったロープの端は背景に留まり、動かせない。窓で「先端おもり」を入れると
//     その端が小さなおもりになり、つかむ で引ける（mouse.js の addRopeTip）。
//     地面の上で終わった端は杭（地面に留まる）＝おもりは付かない。2つを並べて見せる。
function demoTut2Rope() {
  const gy = tutBegin();
  const bx = tutScreenX(640);
  tutBody({ type:'box', x:bx, y:gy - 30, w:70, h:60, mass:2, fillColor:'#42a5f5' });
  demoLabel(bx - 20, gy - 100, '箱', '#eceff1', 24);
  const ex = tutScreenX(820), ey = gy - 200;
  tutDot(ex, ey, TUT_BADGE_COLOR); tutBadge(ex + 35, ey, 2, '');
  const kx = tutScreenX(930);
  tutDot(kx, gy, TUT_BADGE_COLOR); tutBadge(kx - 5, gy - 50, 5, '地面');
  tutText('40 ロープの先端おもりと杭', [
    '1. 左の {t-rope} ボタンの窓の',
    '　 「…端に先端おもりを付ける」にチェック',
    '2. 箱の右の面 → 何もない所の 2 の順にクリック',
    '　 → ロープの端に小さなおもりが付く',
    '3. {btn-play} して、{t-pan} ボタンでおもりを引く',
    '4. 窓のチェックを外して 箱 → 2 の辺りへ引くと、',
    '　 端は背景に留まる',
    '5. 端を地面の上の 5 でクリックすると、杭になる',
    '',
    '置いたあとは、ロープのプロパティの',
    '「端Bに先端おもりを付ける」で付けられる']);
}

// ════════════════════════════════════════
//  編集の技
// ════════════════════════════════════════

// ── 41 回転・反転・位置揃え ─────────────────────────────────
//   ★宙に高さばらばらの箱を3つ。止めたまま「下辺で揃える」→ 実行すると3つが同時に着地する
//     ＝揃ったことが動きでも確かめられる。坂は左右反転の題材（向きが変わると一目で分かる形）。
function demoTut2Align() {
  const gy = tutBegin();
  const cols = ['#42a5f5', '#66bb6a', '#ffca28'];
  [[590, 380, 50], [690, 300, 70], [790, 440, 40]].forEach(([sx, h, s], i) =>
    tutBody({ type:'box', x:tutScreenX(sx), y:gy - h, w:s, h:s, mass:0.5, fillColor:cols[i] }));
  const RX = tutScreenX(930), RW = 80, RH = 80;
  tutBody({ type:'polygon', isStatic:true, x:RX, y:gy, fillColor:'#78909c',
    verts:[{ x:-RW, y:-RH }, { x:RW, y:0 }, { x:-RW, y:0 }] });
  demoLabel(RX - 30, gy - RH - 50, '坂', '#eceff1', 24);
  tutText('41 回転・反転・位置揃え', [
    '1. {t-pointer} ボタンで坂をクリックし、上の 編集 →',
    '　 「図形回転・反転」→「左右反転」',
    '　 （「時計回りに90°」などもある。右クリックでも）',
    '2. 何もない所からドラッグして、3つの箱だけを囲む',
    '3. 編集 →「位置揃え」→「下辺で揃える」',
    '　 → 下の辺が同じ高さに並ぶ',
    '4. 同じ所の「横に均等に並べる」→ 間がそろう']);
}

// ── 42 まとめて選ぶ・まとめて変える ─────────────────────────────
//   ★範囲選択が直接選ぶのは物体だけ。ばねは「範囲選択の中から種別で選び直す」でしか
//     まとめて選べない（menubar.js の bulkFilterMenuDefs の★）。4本のばねを一度に変えさせる。
//   ★右クリックは「何もない所をクリックしてから」。範囲選択の枠の中で右クリックすると、
//     枠の中身のメニュー（種別で選び直す…）が出て「同じ種類」が出ない（実測）。
//     球のまん中はばねの端と重なっていて、ばねのほうが選ばれる（実測）＝下のほうを押させる。
function demoTut2Bulk() {
  const gy = tutBegin();
  const cx = tutScreenX(770), top = gy - 640;
  const ceil = tutWall(cx, top, 440, 20);
  for (let i = 0; i < 4; i++) {
    const x = cx - 165 + i * 110;
    const b = tutBody({ type:'circle', x, y:top + 220, radius:20, mass:1,
      fillColor:['#42a5f5', '#66bb6a', '#ffca28', '#ef5350'][i] });
    demoSpring({ bodyA:ceil, anchorAx:x - cx, anchorAy:10, bodyB:b, stiffness:300 });
  }
  tutText('42 まとめて選ぶ・まとめて変える', [
    '1. {t-pointer} ボタンで何もない所からドラッグして、',
    '　 天井も球もばねも全部囲む',
    '2. 上の 編集 →「範囲選択の中から種別で選び直す」の',
    '　 「ばねのみ選択（4）」',
    '3. 右のプロパティで「ばね定数 k」を 30 にする',
    '　 → 4本が一度に変わる',
    '4. 何もない所をクリックして選ぶのをやめ、球の下のほうを',
    '　 右クリック →「同じ種類（円）をすべて選択」',
    '',
    '設定をほかの物体へ写すには、編集 →',
    '「プロパティをコピー」→ 別の物体で「貼り付け」']);
}

// ── 43 歯車コートでラックをつくる ──────────────────────────
//   ★歯車コートは面に歯を刻む（gear-tools.js）。直線の面はラックになる。
//     棒は摩擦 0（合成は積なので床とも摩擦なし）で、歯車に押されるまま横へ動く。
//   ★歯車は描かせる（27 と同じ操作）。ラックの歯に重なるように描けば吸い付いて
//     かみ合う位置に置き直される（gear.js の gearMeshPose：ラックは半径無限大の外歯車）。
//     点線の円は歯数 20（モジュール 10cm・半径 1m）の目安で、ラックの基準線に接する。
//   ★モーターは ω = 1 に下げさせる。既定の 12 rad/s だと基準円の周速が 12 m/s で、
//     ラックは 0.5 秒もたたずに止めへ当たる（実測：30 tick 目にはもう止めに着いていた）。
//     1 rad/s ＝ 1 m/s で、止めまでの 1.2m を 1.2 秒かけて進む。
function demoTut2Rack() {
  const gy = tutBegin();
  const bx = tutScreenX(760), bh = 40, by = gy - bh / 2;
  tutBody({ type:'box', x:bx, y:by, w:360, h:bh, mass:2, friction:0, frictionStatic:0, fillColor:'#90a4ae' });
  // 止め（左右に 1.2m ずつ動ける）。★ラックの端には歯の無い角が残り、歯車がそこまで来ると
  //   歯が外れて引っかかる（実測：止めを 1.5m 先に置いたら 1.3m で歯車が逆に弾かれた）。
  //   歯が外れる前に止めに当たる位置に置く。
  tutWall(bx - 310, gy - 40, 20, 80); tutWall(bx + 310, gy - 40, 20, 80);
  const R = 100, gx = bx, gcy = gy - bh - R;
  tutGuideCircle(gx, gcy, R); tutDot(gx, gcy, TUT_BADGE_COLOR);
  tutBadge(bx + 120, gy - bh - 45, 1, '棒の上の面');
  tutBadge(gx + 30, gcy - 20, 3, '');
  tutText('43 歯車コートでラックをつくる', [
    '1. 左の {t-gear} ボタンの窓で「歯車コート」を選び、',
    '　 棒の上の面をクリック → 面に歯が刻まれる',
    '2. 窓で「歯車を描く」に切り替える',
    '3. 3 の中心の ○ から点線の円までドラッグ',
    '　 → 棒の歯にかみ合う位置に吸い付く',
    '4. 左の {t-axle} ボタンの窓の「回転速度 ω」を 1 にして、',
    '　 歯車の中心をクリック',
    '5. {btn-play} → 歯車が回って棒が動く',
    '',
    '歯車コートは円の縁や穴の内側にも付けられる']);
}

// ════════════════════════════════════════
//  世界の設定
// ════════════════════════════════════════

// ── 44 壁で囲う・地面を傾ける ────────────────────────────────
//   ★球は右向きの初速つき。何もしないと画面の外へ転がり去る＝壁の効きが一目で分かる。
//     設定は シミュレーション › 地面・壁・背景 の窓（全体設定タブの同じ欄と同じもの）。
//   ★壁の幅は 14m に変えさせる。既定の 24m（±12m）はこの倍率の画面（±7.6m）の外で、
//     壁が見えないまま球が画面から出ていく。反発係数も既定の 0.4 では球の 0.8 と掛けて 0.32、
//     一度当たると壁ぎわで止まって見える（実測）ので 1 にさせる。
function demoTut2Walls() {
  const gy = tutBegin();
  const b = tutBody({ type:'circle', x:tutScreenX(700), y:gy - 25, radius:25, mass:1, restitution:0.8,
    fillColor:'#ef5350' });
  b.vx = 400;                                           // [px/s] = 4 m/s
  demoArrow(tutScreenX(700) + 40, gy - 38, 80, 1, '#ffca28');
  tutText('44 壁で囲う・地面を傾ける', [
    '1. 上の シミュレーション →「地面・壁・背景」を開き、',
    '　 「壁で囲う」にチェックし、「壁の幅」を 14 にする',
    '　 → 画面の左右の端に壁が立つ',
    '2. 「壁の反発係数」を 1 にして {btn-play}',
    '　 → 球が壁で跳ね返る',
    '3. 同じ窓の「傾き」を 10 にする → 地面が傾く',
    '4. 「傾きをリセット」で水平に戻る',
    '',
    '同じ設定は、右の「全体設定」タブにもある',
    '（壁と傾きは、別のデモを開くと元に戻る）']);
}

// ── 45 真上から見た机（背景の摩擦）──────────────────────────
//   ★重力 0・地面なし＝机を真上から見下ろした図。背景の摩擦（world.bgFriction）は
//     「面に垂直な重力」×質量 を垂直抗力として効く（body.js の背景摩擦）。
//     既定は 0（resetDemoWorld）なので、最初はどこまでも滑っていく。
function demoTut2Table() {
  resetDemoWorld();
  setDemoGravity(0);
  updateGroundTerrain(false);
  setDemoCam(0, 0.65);
  const cy = cam.y + 80;
  tutBody({ type:'box', x:tutScreenX(620), y:cy, w:60, h:60, mass:1, fillColor:'#42a5f5' });
  demoLabel(tutScreenX(620) - 12, cy - 80, 'A', '#eceff1', 28);
  tutGuideBox(tutScreenX(570), cy - 220, tutScreenX(985), cy + 220);
  demoLabel(tutScreenX(880), cy - 270, '机（真上から）', '#90a4ae', 22);
  tutText('45 背景の摩擦（真上から見た机）', [
    '机を真上から見た図（重力なし・床なし）',
    '1. 上の シミュレーション →「地面・壁・背景」の',
    '　 「面動摩擦係数 μk」を 0.3 にする',
    '2. 左の {t-velocity} ボタンで A を押し、左へ引いて放す',
    '3. {btn-play} → 背景との摩擦で止まる（0 なら止まらない）',
    '',
    '「面静止摩擦係数 μs」は動き出すとき、',
    '「面に垂直な重力」は摩擦の強さに効く']);
}

// ── 46 万有引力で回る ─────────────────────────────────────
//   ★星は背景に固定（静的な物体は引力の源になるが、自分は引かれない。gravitation.js）。
//     円軌道の速さ v = √(G·M/r)：G_sim = 6000・M = 1667 kg・r = 250px で 200 px/s = 2.0 m/s。
//     速度ツールはドラッグ中に速さを m/s で出すので、「2 m/s くらい」と書ける。
function demoTut2Orbit() {
  resetDemoWorld();
  setDemoGravity(0);
  updateGroundTerrain(false);
  setDemoCam(0, 0.65);
  const cx = tutScreenX(740), cy = cam.y + 60;
  const star = tutBody({ type:'circle', isStatic:true, x:cx, y:cy, radius:45, fillColor:'#ffb300' });
  star.setMass(1667);
  tutBody({ type:'circle', x:cx + 250, y:cy, radius:14, mass:1, fillColor:'#42a5f5' });
  demoLabel(cx - 20, cy - 90, '星', '#eceff1', 26);
  demoLabel(cx + 272, cy - 15, '惑星', '#eceff1', 22);
  tutGuideCircle(cx, cy, 250);
  tutText('46 万有引力を入れる', [
    '重力なし。星は背景に固定してある',
    '1. 上の シミュレーション →「重力」の',
    '　 「万有引力（物体間に引力）」にチェック',
    '2. {t-velocity} ボタンで惑星を押し、下へ引く',
    '　 → 引力も入れた予想軌跡が出る',
    '3. 速さ 2 m/s くらいで放して {btn-play}',
    '　 → 点線の円の上を回る',
    '',
    '万有引力定数・引力のぼかし も同じ窓で変えられる']);
}

// ════════════════════════════════════════
//  見せ方をくふうする
// ════════════════════════════════════════

// ── 47 重心を表示する ─────────────────────────────────────
//   ★連結棒でつないだ大小2つの球（鉄アレイ）。片方だけに初速を与えると回りながら飛ぶが、
//     重心の印は放物線を描く。★押させるのは重い赤（3kg）。軽い青を押すと重心は青の 1/4 の
//     速さしか持たず（実測：9 m/s で押しても重心は 2.2 m/s）、放物線がすぐ床に着いて見えない。
//     重心の印は「表示を入れたとき選んでいた物体」で決まり
//     （toggleCOM）、あとで選ぶのをやめても残る。
function demoTut2Com() {
  const gy = tutBegin();
  const x = tutScreenX(600), y = gy - 200;
  const a = tutBody({ type:'circle', x, y, radius:30, mass:3, fillColor:'#ef5350' });
  const b = tutBody({ type:'circle', x:x + 140, y, radius:16, mass:1, fillColor:'#42a5f5' });
  const j = new Joint({ type:'rod', bodyA:a, bodyB:b, restLength:140, maxLength:140 });
  setJointEnd(j, 'A', a, a.x, a.y, false); setJointEnd(j, 'B', b, b.x, b.y, false);
  joints.push(j);
  tutText('47 重心を表示する', [
    '1. {t-pointer} ボタンで、何もない所からドラッグして',
    '　 2つの球を囲む',
    '2. 上の 表示 →「選択系の重心を表示」',
    '　 → 2つの球の重心に印が出る',
    '3. 左の {t-velocity} ボタンで赤い球を左下へ引いて放し、',
    '　 {btn-play} → 印も一緒に動く',
    '',
    'もう一度「選択系の重心を表示」を押すと消える']);
}

// ── 48 選んだ物体を追う・全物体を静止 ─────────────────────────────
//   ★速さの違う2台。2つ選んで「追う」を入れると「範囲の中心＋全体が収まるまでズームアウト」に
//     自動で切り替わる（sim-controls.js の toggleFollow）。画面が動くので本文は画面に貼る。
function demoTut2Follow() {
  const gy = tutBegin();
  const x = tutScreenX(640);
  // ★摩擦 0（合成は積なので床とも 0）＝与えた速さのまま走り続ける。速いほうを前に置き、
  //   追い越し・衝突が起きないようにする。
  const a = tutBody({ type:'box', x:x + 60, y:gy - 20, w:70, h:40, mass:1, friction:0, frictionStatic:0, fillColor:'#42a5f5' });
  const b = tutBody({ type:'box', x:x - 60, y:gy - 20, w:70, h:40, mass:1, friction:0, frictionStatic:0, fillColor:'#ffca28' });
  a.vx = 300; b.vx = 150;   // [px/s]
  tutText('48 選んだ物体を追う・全物体を静止', [
    '1. {t-pointer} ボタンで2台をドラッグで囲んで選ぶ',
    '2. 上の {btn-follow|カメラ} ボタン →「選んだ物体を追う」',
    '3. {btn-play} → 画面が2台についていく。離れると、',
    '　 2台が収まるように縮小される',
    '4. 上の シミュレーション →「その他」→「全物体を静止」',
    '　 → 動いている物がその場で止まる',
    '5. カメラ →「選んだ物体を追う」を外すとやめる'], true);
}

// ════════════════════════════════════════
//  光
// ════════════════════════════════════════
//  ★光と波の回はどれも真上から見た図（重力 0・地面なし・tutTopBegin）。置いたレンズや鏡が落ちないように
//    するためで、光学ツールの窓の「置いたら固定する」を毎回言わずに済む。
//  ★レーザーは最初から置いておく（置き方は18）。背景に置く（body:null）＝世界座標で向きが決まる。
function tutTopBegin() {
  resetDemoWorld();
  setDemoGravity(0);
  updateGroundTerrain(false);
  setDemoCam(0, 0.65);
  return cam.y;
}
// 平行な光の束（細いレーザーを n 本、幅 w[px] に並べる）
function tutBeam(x, y, w, n, wl) {
  const L = new Laser({ body:null, localX:x, localY:y, angle:0, wavelength:wl || 633,
                        width:w, beamMode:'array', rayNum:n });
  lasers.push(L);
  return L;
}

// ── 49 鏡で反射させる ────────────────────────────────────
//   ★上は1本の光に平面鏡、下は平行な光の束に曲面鏡（集まる点＝焦点が見える）。
function demoTut2Mirror() {
  const cy = tutTopBegin();
  const y1 = cy - 180, y2 = cy + 170;
  tutBeam(tutScreenX(560), y1, 0, 1);
  const mx = tutScreenX(760);
  demoDashedPath(mx - 60, y1 + 60, mx + 60, y1 - 60, '#90a4ae');
  tutBadge(mx + 60, y1 + 40, 1, '平面鏡');
  tutBeam(tutScreenX(560), y2, 160, 5);
  const cx = tutScreenX(930);
  demoDashedPath(cx, y2 - 120, cx, y2 + 120, '#90a4ae');
  tutBadge(cx - 60, y2 - 150, 3, '曲面鏡');
  tutText('49 鏡を置く', [
    '真上から見た図。レーザーは置いてある',
    '1. 左の {t-optic} ボタンの窓で 平面鏡 を選び、',
    '　 1 の点線を、左下から右上へドラッグ',
    '2. {t-pointer} ボタンで鏡を選ぶと、○ で向きを変えられる',
    '3. 窓で 曲面鏡 を選び、3 の点線を上から下へドラッグ',
    '4. 曲面鏡を選び、プロパティの「焦点距離」を変える',
    '　 → 光の集まる所が動く']);
}

// ── 50 凸レンズと凹レンズ ─────────────────────────────────
//   ★平行な束を上下に2本。凸は1点に集め、凹は1点から出たように広げる。
function demoTut2Lens() {
  const cy = tutTopBegin();
  const y1 = cy - 170, y2 = cy + 170, lx = tutScreenX(760);
  tutBeam(tutScreenX(560), y1, 160, 5);
  tutBeam(tutScreenX(560), y2, 160, 5);
  demoDashedPath(lx, y1 - 110, lx, y1 + 110, '#90a4ae');
  demoDashedPath(lx, y2 - 110, lx, y2 + 110, '#90a4ae');
  tutBadge(lx + 40, y1 - 130, 1, '凸レンズ');
  tutBadge(lx + 40, y2 - 130, 2, '凹レンズ');
  tutText('50 凸レンズと凹レンズ', [
    '真上から見た図。レーザーは置いてある',
    '1. 左の {t-optic} ボタンの窓で 凸レンズ を選び、',
    '　 1 の点線を上から下へドラッグ',
    '2. 窓で 凹レンズ を選び、2 の点線をドラッグ',
    '3. {t-pointer} ボタンでレンズを選び、プロパティの',
    '　 「焦点距離」を 3 にする → 光の曲がり方が変わる',
    '',
    '「理想レンズ・理想鏡にする（収差なし）」を外すと、',
    '実物のレンズのように光が1点からずれる']);
}

// ── 51 プリズムで光を分ける ────────────────────────────────
//   ★白色光は波長プリセットの全色を同時に出す（laser.js の whiteLight）。三角をフリント
//     （アッベ数 36・ガラスの 64 より分散が大きい）にすると色の広がりが一目で分かる。
//     プリズムは描かせる。真上から見た図なので描いても落ちない。
//   ★光は 20° 上向きに入れる。水平に入れると左の面への入射角が 30° で、中で 18° に曲がった光が
//     右の面に 42° で当たり、フリントの臨界角 38° を超えて全反射する（実測：下の面から白いまま
//     抜けた）。20° 上げると入射角 50° → 中で 28° → 右の面に 32° で当たって外へ出る。
function demoTut2Prism() {
  const cy = tutTopBegin();
  const px = tutScreenX(720), s = 170;
  const th = 20 * Math.PI / 180, sx = tutScreenX(560);
  const hx = px - s / 4, hy = cy + 110 - s * 0.87 / 2;          // 左の面のまん中
  const L = new Laser({ body:null, localX:sx, localY:hy + (hx - sx) * Math.tan(th), angle:-th,
                        wavelength:633, whiteLight:true });
  lasers.push(L);
  const tri = [{ x:px - s / 2, y:cy + 110 }, { x:px + s / 2, y:cy + 110 }, { x:px, y:cy + 110 - s * 0.87 }];
  for (let i = 0; i < 3; i++) demoDashedPath(tri[i].x, tri[i].y, tri[(i + 1) % 3].x, tri[(i + 1) % 3].y, '#90a4ae');
  tutBadge(px + 60, cy - 90, 1, '三角');
  tutText('51 白色光と素材の分散', [
    '白色光のレーザーが置いてある',
    '1. {t-polygon} ボタンで 1 の点線の三角の角を順にクリック',
    '　 し、最初の角をもう一度クリックして閉じる',
    '2. {t-pointer} ボタンで三角を選び、プロパティの',
    '　 素材プリセット の「フリント」を押す → 光が色に分かれる',
    '3. 「ガラス」にすると、色の広がり方が変わる',
    '4. プロパティの「波長により屈折率を変える（分散）」を',
    '　 外すと、色に分かれなくなる']);
}

// ── 52 反射防止コート ──────────────────────────────────
//   ★ガラスの板の「フレネルの式で反射率を自動計算」を入れると、面ごとに一部が反射して
//     光が枝分かれする。反射防止コートは面の一部に付けて、そこでの反射だけを消す（arcoat.js）。
//   ★実測（入射角 30°）：コートなし 左の面の反射 0.044・中へ 0.956 → 左の面にコート 反射 0・中へ 1.000。
//     中へ入る光の明るさの差（4%）は目では分からないので、本文は「反射の光が消える」だけを書く。
function demoTut2Coat() {
  const cy = tutTopBegin();
  const gx = tutScreenX(820);
  const glass = tutBody({ type:'box', x:gx, y:cy, w:120, h:300, isStatic:true, ior:1.52, dispersion:false,
    fresnel:true, fillColor:'rgba(178,235,242,0.5)', strokeColor:'#82b1ff' });
  glass.label = 'ガラス';
  const L = new Laser({ body:null, localX:tutScreenX(570), localY:cy - 160, angle:Math.PI / 6, wavelength:633 });
  lasers.push(L);
  tutBadge(gx - 110, cy - 175, 2, '左の面');
  tutText('52 反射防止コート', [
    'ガラスの板は、プロパティの「フレネルの式で反射率を',
    '自動計算」を入れてある（面で光の一部が反射する）',
    '1. 左の {t-optic} ボタンの窓のいちばん下の',
    '　 反射防止コート を選ぶ',
    '2. 板の 左の面 をクリック → コートが付き、',
    '　 左下へ跳ね返っていた光が消える',
    '',
    'コートを選ぶと「このコートを外す」で取れる']);
}

// ── 53 二重スリットと回折格子 ─────────────────────────────
//   ★光は幅のある1本の束（beamMode:'solid'）で、位相をそろえて干渉させる（coherent）。
//     細い光を並べた束だとスリットの間に当たって吸収され、スクリーンに届かない
//     （demos-waves.js のヤングの実験の★）。
//   ★回折格子ツールの既定は N=2・d=40px（units.js）＝ヤングの二重スリット。
//     格子→スクリーンを 5.2m にとると縞の間隔 λL/d = 12.66×520/40 = 165px。
//   ★光の束の幅（2.2m）は格子（点線 2.6m）より狭くする。広いと格子の上下をすり抜けた光が
//     そのままスクリーンに当たり、縞より明るい帯が2本立つ（実測：幅 3m で ±145px に最大の山）。
//   ★N は 4 までにさせる。格子に近すぎず遠方の縞として読めるのは L > N·d²/λ のときで、
//     d=40px・L=520px なら N ≦ 4（N=6 は 758px が要る）。実測（受光面の山の位置[px]）：
//       N=2 d=0.4m  0, ±155〜190（幅の広い山）            理論 ±165
//       N=4 d=0.4m  0, ±170（鋭い）と間に ±51・±111（小）   主極大の間に N−2 個の副極大
//       N=6 d=0.4m  山が 19 個に崩れる（近接場）
//       N=4 d=0.3m  0, ±235                                 理論 ±219
//   ★倍率 0.65 で λ_sim は画面 8.2px。7px を切ると空中の縞が薄まる（interference.js の
//     IF_FADE_HI）ので、ほかの回と同じ 0.65 のままでよい。
function demoTut2Grating() {
  const cy = tutTopBegin();
  const gx = tutScreenX(610), L = 520;
  lasers.push(new Laser({ body:null, localX:tutScreenX(560), localY:cy, angle:0, wavelength:633,
                          width:220, beamMode:'solid', rayNum:121, coherent:true }));
  const sc = createOptic('screen', gx + L, cy, 300, 0);
  sc.isStatic = true; sc.label = 'スクリーン';
  objects.push(sc);
  demoDashedPath(gx, cy - 130, gx, cy + 130, '#90a4ae');
  tutBadge(gx + 30, cy - 160, 1, '回折格子');
  tutText('53 回折格子とスクリーン', [
    '赤い光と、右にスクリーンが置いてある',
    '1. 左の {t-optic} ボタンの窓で 回折格子 を選び、',
    '　 1 の点線を上から下へドラッグ → スクリーンに縞が出る',
    '2. {t-pointer} ボタンで格子を選び、プロパティの',
    '　 「スリット数 N」を 4 にする',
    '3. 「スリット間隔 d」を 0.3 にする',
    '4. レーザーを選んで「波長」を変える',
    '　 → どれを変えても、縞の出方が変わる']);
}

// ════════════════════════════════════════
//  波
// ════════════════════════════════════════
//  ★水面を真上から見た図（tutTopBegin）。波源の既定は f = 2 Hz、波速は 2 m/s（resetDemoWorld）で、
//    波長 λ = v/f = 1 m。
function tutWaveSource(x, y, o) {
  const S = new WaveSource(Object.assign({ body:null, localX:x, localY:y }, o || {}));
  waveSources.push(S);
  return S;
}

// ── 54 波源の振動数と表示 ────────────────────────────────
//   ★計算の上限は、計算する広さ（媒質の吸収から決まる到達半径）が上限を超えたときだけ効く。
//     既定の吸収 0.15 では格子 528×528 で上限に届かず、どの段でも何も変わらない（実測）。
//     吸収を 0.02 に下げさせてから「軽い」にする：格子 1168×1232 → 528×528（計算する広さ ±36m → ±16m）。
//     どちらも画面（±7.6m）より広いので絵は変わらず、パネルの数字と「上限で切られています」で読ませる。
function demoTut2WaveSet() {
  const cy = tutTopBegin();
  tutWaveSource(tutScreenX(770), cy + 40);
  tutText('54 波源の振動数と表示', [
    '水面を真上から見た図。波源が1つ置いてある',
    '1. {btn-play} して、{t-pointer} ボタンで波源（まん中の点）',
    '　 をクリック → 右にプロパティが出る',
    '2. 「振動数 f」を 1 にする → 波の間隔が変わる',
    '3. 「表示」を「山だけ」にすると、山の線だけになる',
    '4. 「発振する」を外すと、波を出すのをやめる',
    '5. 「媒質の吸収」を 0.02 にすると、波が遠くまで届く',
    '　 （計算が重くなる）',
    '6. 「計算の上限」を「軽い」にすると、計算する広さが',
    '　 狭まる（画面が重いときに下げる）']);
}

// ── 55 2つの波源と位相 ──────────────────────────────────
//   ★間隔 2.5λ（250px）。同じ位相なら中央（垂直二等分線）が強め合う線、
//     位相を 180° ずらすと中央が弱め合う線（節線）に入れ替わる。
function demoTut2Interf() {
  const cy = tutTopBegin();
  const x = tutScreenX(600);
  tutWaveSource(x, cy - 85);
  tutWaveSource(x, cy + 165);
  demoLabel(x - 50, cy - 105, 'A', '#eceff1', 26);
  demoLabel(x - 50, cy + 145, 'B', '#eceff1', 26);
  demoDashedPath(x, cy + 40, tutScreenX(990), cy + 40, '#90a4ae');
  tutText('55 2つの波源と位相', [
    '水面を真上から見た図。波源 A・B が置いてある',
    '1. {btn-play} → 2つの波が重なる',
    '2. {t-pointer} ボタンで B を選び、「位相」を 180 にする',
    '　 → 波を出すタイミングが半周期ずれ、模様が変わる',
    '3. 波源はドラッグで動かせる']);
}

// ── 56 波の反射と屈折 ───────────────────────────────────
//   ★物体の「波に対する扱い」の既定は固定端反射（body.js の waveMode）。上は壁、下は媒質の板
//     （媒質＝屈折する・波屈折率 n：中での波長が 1/n になる）。
function demoTut2WaveWall() {
  const cy = tutTopBegin();
  tutWaveSource(tutScreenX(620), cy + 40);
  // ★板は幅 2m・半透明。媒質にしたとき中の波（波長 0.5m）が見えるように（不透明だと塗りに隠れる）
  const w = tutBody({ type:'box', isStatic:true, x:tutScreenX(880), y:cy + 40, w:200, h:520,
    fillColor:'rgba(120,144,156,0.25)', strokeColor:'#b0bec5' });
  w.label = '板';
  demoLabel(tutScreenX(880) - 12, cy - 270, '板', '#eceff1', 24);
  tutText('56 物体の「波に対する扱い」', [
    '1. {btn-play} → 波が右の板ではね返る',
    '2. {t-pointer} ボタンで板を選び、プロパティの',
    '　 「波に対する扱い」を切り替える',
    '　 固定端反射・自由端反射 … はね返す',
    '　 無反射（吸収する） … はね返さない',
    '　 媒質（屈折する） … 中へ通す',
    '3. 「媒質（屈折する）」のときは「波屈折率 n」が出る。',
    '　 2 にすると、板の中で波の間隔がせまくなる']);
}

// ── 57 動く波源（ドップラー効果）─────────────────────────────
//   ★波源ツールで物体をクリックすると、その物体に載る（mouse.js：WaveSource の body）。
//     物体が動けば波源も動き、ドップラー効果が原理から出る（sources.js の★）。
//   ★台車 1 m/s・波速 2 m/s・f = 2 Hz。近づいてくる側の観測者には f' = f·v/(v − u) = 4 Hz。
//   ★台車と受信器は「波に対する扱い」を素通りにしておく。既定の固定端反射のままだと、
//     台車の後ろに影ができ、受信器も波をはね返して自分の読みを乱す。
function demoTut2Doppler() {
  const cy = tutTopBegin();
  const cart = tutBody({ type:'circle', x:tutScreenX(600), y:cy + 40, radius:22, mass:1, fillColor:'#42a5f5' });
  cart.vx = 100;                      // [px/s] = 1 m/s
  cart.waveMode = 'pass';
  const ear = tutBody({ type:'circle', isStatic:true, x:tutScreenX(960), y:cy + 40, radius:12, fillColor:'#ffca28' });
  ear.waveMode = 'pass';
  demoLabel(tutScreenX(600) - 30, cy - 20, '台車', '#eceff1', 22);
  demoLabel(tutScreenX(960) - 45, cy - 10, '受信器', '#eceff1', 22);
  demoArrow(tutScreenX(600) + 30, cy - 20, 70, 1, '#90a4ae');
  tutText('57 物体に波源を載せる・波の受信', [
    '台車は右へ進むようにしてある',
    '1. 左の {t-wave} ボタンを選び、台車 をクリック',
    '　 → 波源が台車に載り、一緒に動く',
    '2. {t-pointer} ボタンで 受信器 を選び、プロパティの',
    '　 「波の受信（y-t と振動数）」を押す → グラフの窓が出る',
    '3. {btn-play} → 届いた波の変位と振動数がグラフに出る']);
}

// ── 58 ばねを伝わる波（スリンキー）───────────────────────────
//   ★実体のばね（理想ばねでない＝節点に質量がある）は、ばね自体を波が伝わる。
//     ツールの窓で「理想ばねにする」を外すと作れるが、この回では張った状態で置いておく：
//     ツールで引いたばねは引いた長さが自然長（slinkyStretch=0）＝張力 0 で、横波が伝わらない。
//   ★ばねの節点はつかめない。波は端を揺すって起こす。左端は取っ手（小さな箱）に付け、取っ手は
//     「運動方向固定」で上下にしか動かない＝張力に引かれて右へ寄っていかない。右端は柱（固定端）。
//   ★真上から見た机の上の図（重力 0）。重力があると垂れて波が読みにくい。
function demoTut2Slinky() {
  const cy = tutTopBegin();
  const xl = tutScreenX(600), xr = tutScreenX(960), y = cy + 40;
  const post = tutWall(xr + 12, y, 24, 90);
  const handle = tutBody({ type:'box', x:xl, y, w:30, h:30, mass:0.2, fillColor:'#ffca28',
    guideEnabled:true, guideAngle:Math.PI / 2 });
  // ★横波の速さ v = √(T/μ)。最初は自然長 0.6 倍・k=20 で張ったら T=44N・v=19m/s で、端から端まで
  //   0.3 秒＝手で揺すった形がばね全体の傾きにしかならなかった（実測）。自然長 0.85 倍・EA=5・
  //   線密度 0.5 で T≈4N・μ≈0.43 → v≈3m/s、端から端まで約 1.8 秒＝山が走るのが見える。
  const span = (xr - xl) * PX2M, restM = span * 0.85;
  slinkies.push(new Slinky({ ax:xl, ay:y, bx:xr, by:y, restM, stiffEA:5, linDensity:0.5,
    idealSpring:false, endA:'body', bodyA:handle, anchorAx:0, anchorAy:0,
    endB:'body', bodyB:post, anchorBx:-12, anchorBy:0 }));
  demoLabel(xl - 30, y - 70, '取っ手', '#eceff1', 22);
  tutText('58 質量のあるばねと観測点', [
    '真上から見た図。取っ手は上下にだけ動く',
    '1. {btn-play} し、{t-pan} ボタンで取っ手をすばやく',
    '　 上へ引いて戻す → ばねを波が伝わる',
    '2. {t-pointer} ボタンでばねを選び、',
    '　 「波を消す（静止させる）」で止まる',
    '3. 「観測点」を 2 にして「この点の y-t グラフ」を押す',
    '　 → その点の揺れがグラフになる',
    '',
    'ばね の窓で「理想ばねにする」を外すと、',
    'このような質量のあるばねを張れる']);
}

// ════════════════════════════════════════
//  電気と磁気の続き
// ════════════════════════════════════════

// ── 59 電気力線と等電位線 ───────────────────────────────
//   ★A(+)・B(−) は背景に固定。小さな C は試験電荷：電荷を入れると C からも力線が出て
//     場の形が変わるので、「電気力線の源にする」を外させる（charge-field.js の fieldSourceBodies）。
//     外しても C が受ける力は変わらない（源にするのは描く線の話だけ）。
function demoTut2FieldLines() {
  const cy = tutTopBegin();
  const xa = tutScreenX(640), xb = tutScreenX(900), y = cy + 40;
  //   ★電荷は ±2 C。力線は 1 C あたり 8 本（FIELDLINE_PER_C）で、21 の 0.5 C では
  //     4 本しか出ず、場の形が読めない（実測）。C は 0.5 C を入れさせる（4 本出て、曲がりが見える）。
  tutBody({ type:'circle', isStatic:true, x:xa, y, radius:22, charge:2, fillColor:'#ef5350' });
  tutBody({ type:'circle', isStatic:true, x:xb, y, radius:22, charge:-2, fillColor:'#42a5f5' });
  tutBody({ type:'circle', x:xa + 50, y:y - 90, radius:9, mass:0.2, fillColor:'#ffca28' });
  demoLabel(xa - 30, y - 70, 'A +', '#eceff1', 24);
  demoLabel(xb - 30, y - 70, 'B −', '#eceff1', 24);
  demoLabel(xa + 65, y - 125, 'C', '#eceff1', 22);
  tutText('59 電気力線と等電位線', [
    'A（+）と B（−）は背景に固定してある',
    '1. 上の 表示 →「場の表示」→「電気力線を表示」',
    '2. 同じ所の「等電位線を表示」→ もう1種類の線が出る',
    '3. {t-pointer} ボタンで B をドラッグすると、線もついてくる',
    '4. 小さな C を選び、「電荷 q」を 0.5 にする',
    '　 → C からも線が出る',
    '5. C の「電気力線の源にする」を外す',
    '　 → C の線だけ消える（C が受ける力は変わらない）']);
}

// ── 回路の部品 ─────────────────────────────────────────
//   ★回路の回は、組むのに手間のかかる輪（導線と電源）を置いておき、その回の主役の素子だけを
//     生徒に入れさせる（入れ方は23：導線の上の ○ を2つクリック）。
//   ★素子どうしは端の点を共有してつながる（circuit.js の NODE_MERGE_PX）。辺の途中に素子を
//     入れるときは、導線 → 素子 → 導線 と端をそろえて並べる。
function tutC(type, ax, ay, bx, by, o) {
  const e = new CircuitElement(type, ax, ay, bx, by);
  Object.assign(e, o || {});
  circuitElements.push(e);
  return e;
}
// 折れ線 pts を導線でつなぐ。parts[i] = { type, o, len } があれば、i 番目の辺のまん中に
//   長さ len の素子を入れる（向きは辺の向き：1点目が a 端＝電源なら＋極）。返り値は parts と同じ添字の素子
function tutWires(pts, parts) {
  const out = {};
  parts = parts || {};
  for (let i = 0; i + 1 < pts.length; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[i + 1], p = parts[i];
    if (!p) { tutC('wire', x1, y1, x2, y2); continue; }
    const L = Math.hypot(x2 - x1, y2 - y1), h = (p.len || 90) / 2 / L;
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1;
    const ax = mx - dx * h, ay = my - dy * h, bx = mx + dx * h, by = my + dy * h;
    tutC('wire', x1, y1, ax, ay);
    out[i] = tutC(p.type, ax, ay, bx, by, p.o);
    tutC('wire', bx, by, x2, y2);
  }
  return out;
}

// ── 60 電圧計と回路の表 ──────────────────────────────────
//   ★電圧計は並列につなぐ。抵抗の両端から上へ枝（コの字の導線）を出しておき、その上の辺に
//     電圧計を入れさせる（直列に入れると電流が流れなくなる、は本文の最後に一言だけ）。
//   ★電源は内部抵抗 0（理想電源）。I = V/R がぴったり出る（circuit.js の dcsource の★）。
function demoTut2Voltmeter() {
  const cy = tutTopBegin();
  const L = tutScreenX(600), R = tutScreenX(930), T = cy - 20, B = cy + 240;
  const mx = (L + R) / 2, r1 = mx - 50, r2 = mx + 50, TB = T - 140;
  tutC('dcsource', L, (T + B) / 2 - 45, L, (T + B) / 2 + 45, { V:6, r:0 });
  tutWires([[L, (T + B) / 2 + 45], [L, B], [R, B], [R, T], [r2, T]]);
  tutC('resistor', r1, T, r2, T, { R:10 });
  tutWires([[r1, T], [L, T], [L, (T + B) / 2 - 45]]);
  // 電圧計を入れる枝。★上の辺はすき間を空けておく。つないでおくと枝の導線が R をショートさせる
  //   （実測：電源に 6000 A 流れ、R は 0 A）。すき間の両端の ○ に電圧計を渡させる。
  tutWires([[r1, T], [r1, TB], [mx - 45, TB]]);
  tutWires([[mx + 45, TB], [r2, TB], [r2, T]]);
  tutSlot(mx - 45, TB, mx + 45, TB);
  tutBadge(mx - 30, TB - 45, 1, '電圧計');
  demoLabel(mx - 8, T + 34, 'R', '#ffd54f', 24);
  tutText('60 電圧計と回路の表', [
    '電源 6 V と抵抗 R（10 Ω）の回路が置いてある',
    '1. 左の {t-circuit} ボタンの窓で 電圧計 を選び、',
    '　 1 の導線のすき間の両はしの ○ を、順にクリック',
    '2. {btn-play} → 電圧計に R の電圧が出る',
    '3. 上の 表示 →「回路の表を表示」',
    '　 → どの素子にも、電圧と電流の表が付く',
    '4. {t-pointer} ボタンで R を選び、「抵抗 R」を 20 にする',
    '　 → 表の値が変わる']);
}

// ── 61 コンデンサーの充電と放電 ───────────────────────────
//   ★時定数を教室で見える長さにする：充電 τ = RC = 20Ω×0.2F = 4 秒。放電は豆電球
//     （2.5V・0.75W の定格 R = 8.3Ω）を通して τ ≈ 1.7 秒＝一瞬光って消えていく。
//   ★S1 で充電、S2 で放電。どちらも最初は開いておく。
//   ★トリガ捕捉（circuitgraph.js）は速い過渡のためのもの。C を 0.001F（τ = 20ms）に下げさせて使う。
//     チェックは実行してから入れる：実行前に入れておくと、動き出した最初の不連続でトリガが
//     かかり、スイッチを入れた瞬間は窓の端に寄って「0.6 秒では応答が終わりません」と出た（実測）。
//     実行中に入れてから S1 を閉じると、τ = 20ms と出て横軸が τ の目盛りになる（実測）。
function demoTut2Capacitor() {
  const cy = tutTopBegin();
  const L = tutScreenX(570), R = tutScreenX(810), R2 = tutScreenX(960), T = cy - 60, B = cy + 220;
  const ym = (T + B) / 2;
  tutC('dcsource', L, ym - 45, L, ym + 45, { V:2.5, r:0 });
  tutWires([[L, ym - 45], [L, T]]);
  const top = tutWires([[L, T], [(L + R) / 2 + 10, T], [R, T]],
    { 0:{ type:'switch', o:{ closed:false }, len:70 }, 1:{ type:'resistor', o:{ R:20 }, len:70 } });
  const cap = tutWires([[R, T], [R, B]], { 0:{ type:'capacitor', o:{ C:0.2 }, len:70 } })[0];
  tutWires([[R, B], [L, B], [L, ym + 45]]);
  // 放電の枝（C と並列）：S2 と豆電球
  tutWires([[R, T], [R2, T]]);
  tutWires([[R2, T], [R2, ym], [R2, B]],
    { 0:{ type:'switch', o:{ closed:false }, len:60 }, 1:{ type:'bulb', len:60 } });
  tutWires([[R2, B], [R, B]]);
  demoLabel((L + (L + R) / 2 + 10) / 2 - 15, T - 50, 'S1', '#ffd54f', 24);
  demoLabel(R + 25, ym - 14, 'C', '#ffd54f', 24);
  demoLabel(R2 - 50, (T + ym) / 2 - 14, 'S2', '#ffd54f', 24);
  tutText('61 回路のグラフとトリガ捕捉', [
    'S1 で C にためて、S2 で豆電球へ流す回路',
    '1. C を右クリック →「グラフに追加」→ グラフの窓が出る',
    '2. {t-pointer} ボタンで S1 を選び「閉じる（ON）」にして',
    '　 {btn-play} → C の電圧と電流がグラフに出る',
    '3. S1 の「閉じる（ON）」を外し、S2 を「閉じる（ON）」に',
    '4. 「実行前に戻す」で戻し、C の「容量 C」を 0.001 に',
    '　 → 変化が速すぎて、ふつうのグラフでは読めない',
    '5. S1 を開いたまま {btn-play}。窓の「トリガ捕捉」に',
    '　 チェックしてから S1 を「閉じる（ON）」',
    '　 → 切り替えた瞬間が細かく記録される']);
}

// ── 62 交流とベクトル図（フェーザ図）───────────────────────
//   ★R・L・C を直列に。f = 1 Hz で X_L = 2πfL = 10.05Ω、X_C = 1/(2πfC) = 9.95Ω ＝ R と同じ大きさ
//     にそろえ、3 段のベクトル図で位相の違い（R は同相・L は V が 90° 進む・C は 90° 遅れる）を
//     並べて見せる。X_L ≒ X_C なので共振に近く、f を変えると電流が減る、も続けて読める。
//   ★ベクトル図は定常の正弦波でしか出ない（CLAUDE.md の不変条件）。入れてしばらくは出ず、
//     理由が書かれる＝本文で「数秒待つ」と書く。
function demoTut2Phasor() {
  const cy = tutTopBegin();
  const L = tutScreenX(600), R = tutScreenX(930), T = cy - 60, B = cy + 200;
  const ym = (T + B) / 2;
  const src = tutWires([[L, B], [L, T]], { 0:{ type:'acsource', o:{ V:5, freq:1, r:0 }, len:90 } })[0];
  tutWires([[L, T], [(L + R) / 2, T], [R, T]],
    { 0:{ type:'resistor', o:{ R:10 }, len:70 }, 1:{ type:'inductor', o:{ L:1.6 }, len:70 } });
  tutWires([[R, T], [R, B]], { 0:{ type:'capacitor', o:{ C:0.016 }, len:70 } });
  tutWires([[R, B], [L, B]]);
  demoLabel((L * 3 + R) / 4 - 10, T - 50, 'R', '#ffd54f', 24);
  demoLabel((L + R * 3) / 4 - 10, T - 50, 'L', '#ffd54f', 24);
  demoLabel(R + 25, ym - 12, 'C', '#ffd54f', 24);
  tutText('62 交流とベクトル図', [
    '交流電源に R・L（コイル）・C をつないである',
    '1. R・L・C をそれぞれ右クリック →「グラフに追加」',
    '　 → 1つの窓に3段のグラフ（青が電圧、黄が電流）',
    '2. {btn-play} し、窓の「ベクトル図」にチェックして',
    '　 数秒待つ → 各段に回る矢印の図が出る',
    '3. 電源を選び、「振動数 f」を 3 にすると、',
    '　 グラフとベクトル図が変わる']);
}

// ── 63 ダイオードで整流する ─────────────────────────────
//   ★交流 2.5 V（豆電球の定格）・1 Hz。ダイオードなしだと豆電球は1周期に2回光り（+ と −）、
//     ダイオードを入れると1回だけになる＝点滅の数が半分になるのが目で数えられる。
//   ★実測（フィラメント温度 [K]・熱の時定数 0.05 秒）：ダイオードなし 1842〜2737 を 0.5 秒ごと
//     （暗くはならない＝「ゆらぐ」と書く）、ダイオードあり 818〜2152 を 1 秒ごと（あいだは暗い）。
//     既定の時定数 0.12 秒ではゆらぎがもっと小さく、なしの側がほぼ一定に見えるので 0.05 にしてある。
function demoTut2Diode() {
  const cy = tutTopBegin();
  const L = tutScreenX(600), R = tutScreenX(930), T = cy - 40, B = cy + 200;
  const ym = (T + B) / 2, mx = (L + R) / 2;
  tutWires([[L, B], [L, T]], { 0:{ type:'acsource', o:{ V:2.5, freq:1, r:0 }, len:90 } });
  tutWires([[L, T], [R, T]]);
  tutWires([[R, T], [R, B]], { 0:{ type:'bulb', o:{ tau:0.05 }, len:70 } });
  tutWires([[R, B], [L, B]]);
  tutSlot(mx - 45, T, mx + 45, T);
  tutBadge(mx - 30, T - 45, 1, 'ダイオード');
  tutText('63 ダイオードを入れる', [
    '交流電源に豆電球をつないである',
    '1. 左の {t-circuit} ボタンの窓で ダイオード を選び、',
    '　 1 の黄色い ○ を左 → 右の順にクリック',
    '　 （1つ目から2つ目の向きにだけ流れる）',
    '2. {t-pointer} ボタンに戻し、豆電球を右クリック →',
    '　 「グラフに追加」→ {btn-play} で電流を見る',
    '3. ダイオードを選び「⇄ 向きを反転」で逆向きになる']);
}

// ── 64 すべり抵抗で明るさを変える ──────────────────────────
//   ★すべり抵抗の a 端と接点の端子 c だけを使う（可変抵抗）。a–P の抵抗は R·pos
//     （circuit.js の slidewire の注）。b 端はどこにもつながない。
//     豆電球（定格 8.3Ω）に 0〜10Ω を足す：pos 0 で 0.30 A、pos 1 で 0.14 A ＝ 明るさがはっきり変わる。
function demoTut2Slide() {
  const cy = tutTopBegin();
  const L = tutScreenX(600), R = tutScreenX(930), T = cy - 60, B = cy + 140;
  const ym = (T + B) / 2;
  tutWires([[L, B], [L, T]], { 0:{ type:'dcsource', o:{ V:2.5, r:0 }, len:90 } });
  tutWires([[L, T], [R, T]], { 0:{ type:'bulb', len:70 } });
  const sw = tutC('slidewire', L, B, L + 220, B, { R:10, pos:0.5, cOff:60 });
  const c = slideWireC(sw);
  tutWires([[R, T], [R, c.y], [c.x, c.y]]);
  demoLabel(L + 80, B - 82, 'すべり抵抗', '#ffd54f', 22);
  tutText('64 すべり抵抗で明るさを変える', [
    '豆電球と すべり抵抗 をつないである',
    '1. {btn-play} → 豆電球が光る',
    '2. {t-pointer} ボタンで すべり抵抗 を選び、プロパティの',
    '　 「接点の位置 AP」を 0 にする → 明るくなる',
    '3. AP を大きくすると暗くなる',
    '',
    'すべり抵抗は、回路 の窓から入れられる']);
}

// ── 65 押しボタン（物体で回路を入れる）──────────────────────
//   ★横から見た図（重力あり）。押しボタンは「円（反応半径）に物体がかかっている間だけ閉じる」
//     （circuit.js の updatePushSwitches）。床すれすれに置き、坂を転がった球がその上で
//     壁に当たって止まる＝止まっているあいだ豆電球が光り続ける。
function demoTut2PushBtn() {
  const gy = tutBegin();
  const RX = tutScreenX(620), RW = 70, RH = 90;
  tutBody({ type:'polygon', isStatic:true, x:RX, y:gy, fillColor:'#78909c',
    verts:[{ x:-RW, y:-RH }, { x:RW, y:0 }, { x:-RW, y:0 }] });
  tutBody({ type:'circle', x:RX - RW + 20, y:gy - RH - 20, radius:18, mass:0.5, fillColor:'#ef5350' });
  const bx = tutScreenX(820), by = gy - 6;
  tutWall(bx + 45, gy - 40, 16, 80);                      // 球を止める壁
  const L = bx - 130, R = bx + 150, T = gy - 250;
  tutWires([[bx - 30, by], [L, by], [L, T]], { 1:{ type:'dcsource', o:{ V:2.5, r:0 }, len:80 } });
  tutWires([[L, T], [R, T]], { 0:{ type:'bulb', len:60 } });
  tutWires([[R, T], [R, by], [bx + 30, by]]);
  tutC('pushswitch', bx - 30, by, bx + 30, by);
  demoLabel(bx - 50, by + 48, '押しボタン', '#ffd54f', 20);
  tutText('65 押しボタン（物体で回路を入れる）', [
    '床の 押しボタン が、豆電球の回路につながっている',
    '1. {btn-play} → 球が押しボタンに乗ると豆電球が光る',
    '2. {t-pan} ボタンで球を持ち上げると消える',
    '3. {t-pointer} ボタンで押しボタンを選び、',
    '　 「ふだん閉じている（b接点）」にチェック',
    '　 → 今度は、乗っているあいだだけ消える',
    '',
    '「反応半径」は、物体がどこまで近づけば押されるか']);
}

// ── 66 電磁石 ────────────────────────────────────────
//   ★真上から見た図（重力 0）。電磁石は、流れた電流に比例する磁場を半径「磁場の半径」の円に
//     つくる（circuit.js の emagBz。鉄心つきで 2 T で頭打ち）。10V・巻線 5Ω で 2A → 飽和の 2 T。
//     電荷をもった球を円に通すと、スイッチを入れたときだけ曲がる。
function demoTut2Emag() {
  const cy = tutTopBegin();
  const L = tutScreenX(600), R = tutScreenX(800), T = cy - 120, B = cy + 120;
  const ym = (T + B) / 2;
  tutWires([[L, B], [L, T]], { 0:{ type:'dcsource', o:{ V:10, r:0 }, len:80 } });
  tutWires([[L, T], [R, T]], { 0:{ type:'switch', o:{ closed:false }, len:60 } });
  tutWires([[R, T], [R, B]], { 0:{ type:'electromagnet', len:70 } });
  tutWires([[R, B], [L, B]]);
  // ★球は磁場の円（電磁石の中点から半径 120px）の中を通す。中心から 70px 左を上から下へ 2 m/s。
  const ball = tutBody({ type:'circle', x:R - 70, y:ym - 260, radius:12, mass:1, charge:1, fillColor:'#ef5350' });
  ball.vx = 0; ball.vy = 200;
  demoLabel(R + 25, ym - 12, '電磁石', '#ffd54f', 22);
  demoLabel(ball.x + 20, ball.y - 12, '+', '#eceff1', 26);
  tutText('66 電磁石', [
    '電磁石の回路と、＋の電荷を持つ球が置いてある',
    '1. {t-pointer} ボタンでスイッチを選び「閉じる（ON）」',
    '2. {btn-play} → 電磁石のまわりに磁場（点線の円）が',
    '　 でき、球の道すじが曲がる',
    '3. 電源を選び「⇄ 向きを反転」→ 反対へ曲がる',
    '4. 電磁石の「巻数 N」で磁場の強さが変わる']);
}

// ── 67 リレー（回路で回路を入り切りする）─────────────────────
//   ★同じチャンネル番号（既定 1）のリレーコイルとリレー接点が連動する（circuit.js の★）。
//     コイル 50Ω に 2.5V で 0.05A ＞ 動作電流 0.02A ＝ 入れれば必ず動く。
//   ★左の回路（スイッチ＋コイル）と右の回路（接点＋豆電球）は導線でつながっていない。
function demoTut2Relay() {
  const cy = tutTopBegin();
  const L1 = tutScreenX(570), R1 = tutScreenX(730), L2 = tutScreenX(800), R2 = tutScreenX(960);
  const T = cy - 80, B = cy + 160;
  for (const [L, R, a, b] of [[L1, R1, { type:'switch', o:{ closed:false }, len:60 }, { type:'relay', len:70 }],
                              [L2, R2, { type:'relayswitch', len:60 }, { type:'bulb', len:60 }]]) {
    tutWires([[L, B], [L, T]], { 0:{ type:'dcsource', o:{ V:2.5, r:0 }, len:80 } });
    tutWires([[L, T], [R, T]], { 0:a });
    tutWires([[R, T], [R, B]], { 0:b });
    tutWires([[R, B], [L, B]]);
  }
  demoLabel((L1 + R1) / 2 - 40, T - 50, 'スイッチ', '#ffd54f', 20);
  demoLabel(R1 - 40, B + 20, 'コイル', '#ffd54f', 20);
  demoLabel((L2 + R2) / 2 - 20, T - 50, '接点', '#ffd54f', 20);
  tutText('67 リレー（回路で回路を入り切りする）', [
    '左の回路にリレーの コイル、右の回路にリレーの 接点',
    '1. {btn-play} → 右の豆電球は消えている',
    '2. {t-pointer} ボタンで左のスイッチを選び「閉じる（ON）」',
    '　 → 接点が閉じ、右の豆電球が光る',
    '3. 接点を選び「ふだん閉じている（b接点）」にチェック',
    '　 → スイッチを入れると消える',
    '',
    '「チャンネル番号」が同じコイルと接点が連動する']);
}

// ── 68 回路でモーターを回す ─────────────────────────────
//   ★モーター端子は、同じ番号の「回路で駆動 ch」を持つモーター軸へ電流を流す
//     （τ = kI、逆起電力 E = kω。circuit.js の motor の注）。軸は生徒に置かせ、番号を 1 にさせる。
//   ★真上から見た図（重力 0）。車輪は回るだけなので、どちら向きでも同じ。
function demoTut2CircMotor() {
  const cy = tutTopBegin();
  const L = tutScreenX(560), R = tutScreenX(690), T = cy - 80, B = cy + 160;
  tutWires([[L, B], [L, T]], { 0:{ type:'dcsource', o:{ V:6, r:0 }, len:80 } });
  tutWires([[L, T], [R, T]], { 0:{ type:'switch', o:{ closed:false }, len:60 } });
  tutWires([[R, T], [R, B]], { 0:{ type:'motor', len:70 } });
  tutWires([[R, B], [L, B]]);
  const wx = tutScreenX(890), wy = cy + 40;
  tutBody({ type:'box', x:wx, y:wy, w:180, h:24, mass:0.3, fillColor:'#42a5f5' });
  tutDot(wx, wy, TUT_BADGE_COLOR); tutBadge(wx - 60, wy - 130, 1, '羽根の中心');
  demoLabel(R - 60, B + 20, 'モーター端子', '#ffd54f', 20);
  tutText('68 回路でモーターを回す', [
    '1. 左の {t-axle} ボタンで、羽根の中心 1 をクリック',
    '2. {t-pointer} ボタンでモーターの印をクリックし、',
    '　 プロパティの「回路で駆動 ch」を 1 にする',
    '　 （回路のモーター端子と同じ番号）',
    '3. スイッチを選び「閉じる（ON）」にして {btn-play}',
    '　 → 羽根が回る',
    '4. 電源の「電圧 V」を 12 にすると、速く回る']);
}

// ════════════════════════════════════════
//  熱と気体の続き
// ════════════════════════════════════════

// ── 69 気体の4つの変化と P-V 図 ──────────────────────────────
//   ★器（背景に固定）と加熱器は置いておく。気体のパネルの4つのボタンは2つの独立な切り替え：
//     定積／定圧 ＝ 蓋を固定するか（setGasPistonLocked）、等温／断熱 ＝ 恒温槽か断熱か
//     （setGasThermal）。だから「等温で押し縮める」は 定圧（蓋を放す）→ 等温 の順に押させる。
function demoTut2GasProc() {
  const gy = tutBegin();
  const cx = tutScreenX(820), bore = 160, len = 320;
  const v = createPistonVessel({ x:cx, y:gy - VESSEL_WALL_PX - len / 2, bore, innerLen:len, fill:0.45,
    angle:0, cylinderColor:'#546e7a', pistonColor:'#ffb74d', label:'気体' });
  v.cylinder().setStatic(true);
  gasManualVolumeChange(v.chamber());
  heatFields.push(new HeatField({ x:cx, y:gy - 170, w:300, h:360, power:1500 }));
  tutText('69 気体の変化の切り替えと P-V 図', [
    '加熱器の中に、気体の入った器が置いてある',
    '1. {t-pointer} ボタンで気体（水色）をクリックし、',
    '　 プロパティの「P-V 図」を押す → グラフの窓が出る',
    '2. {btn-play} → 気体の変化が P-V 図に線で残る',
    '3. 気体のプロパティのボタンで変化のしかたを選ぶ',
    '　 定積／定圧 … 蓋を止める／動けるようにする',
    '　 等温／断熱 … 温度を保つ／熱を通さない',
    '　 （蓋は {t-pan} ボタンで押せる）',
    '4. 窓の「P–T」「V–T」で、図の軸を切り替える']);
}

// ── 70 2つの容器を管でつなぐ ─────────────────────────────
//   ★どちらも蓋を固定（定積）。左は 200℃ で圧力が高く、右は 20℃。管でつないでコックを開くと、
//     圧力が共通になり気体が行き来する（gas.js の linkId。つなぐのは右クリックの「管でつなぐ」）。
//   ★温度は ch.T を書いて P = nRT/V を作り直す（右パネルで温度を打ったのと同じ：uiGasProp）。
function demoTut2GasLink() {
  const gy = tutBegin();
  const mk = (sx, label, tC) => {
    const cx = tutScreenX(sx), len = 240;
    const v = createPistonVessel({ x:cx, y:gy - VESSEL_WALL_PX - len / 2, bore:140, innerLen:len, fill:0.6,
      angle:0, cylinderColor:'#546e7a', pistonColor:'#ffb74d', label });
    v.cylinder().setStatic(true);
    v.cylinder().label = label;       // ★右クリックの「管でつなぐ」の相手の名前は器の名札から出る（gasChamberLabel）
    const ch = v.chamber();
    setGasPistonLocked(ch, true);
    gasManualVolumeChange(ch);
    ch.T = tC + 273.15; ch.P = ch.n * R_GAS * ch.T / ch.V;
    demoLabel(cx - 45, gy - 330, label, '#eceff1', 22);
    return ch;
  };
  mk(660, '左の気体', 200);
  mk(890, '右の気体', 20);
  tutText('70 2つの容器を管でつなぐ', [
    'どちらも蓋は固定。左は 200 ℃、右は 20 ℃',
    '1. {t-pointer} ボタンで左の気体（水色）を右クリック →',
    '　 「管でつなぐ」→「右の気体」',
    '2. {btn-play} → 気体が行き来し、圧力がそろう',
    '3. 右クリックの「管のコックを開く」のチェックを外すと',
    '　 管が閉じる']);
}

// ── 71 熱の伝わりやすさと温度グラフ ─────────────────────────
//   ★熱い板（100℃・恒温＝温度が変わらない熱源）の上に、同じ形の金属と木の塊を載せる。
//     重さで板に押しつけられている＝接触していて熱が伝わる。熱伝導率は素材プリセットの値
//     （金属 50・木材 0.15。geometry.js の MATERIALS）。
//   ★2つの温度を1つの窓で比べる：1つ目は「温度」で窓を開き、2つ目は「温度：開いているグラフに
//     追加」で同じ窓に足す（tempgraph.js の ctxAddToTempGraph）。
function demoTut2Conduct() {
  const gy = tutBegin();
  world.thermalViz = true;
  const px = tutScreenX(780);
  //   ★板の熱伝導率は金属と同じ 50。既定の 1 のままだと接触の熱の通りが板の側で頭打ちになり、
  //     金属も木もほとんど同じ遅さで温まった（実測：6秒で 金属 34.7℃・木 28.7℃）。
  //   ★2つの塊は質量と比熱をそろえ、熱伝導率だけを変える。素材プリセットのままだと密度の差で
  //     熱容量が 金属 112 kJ/K・木 33 kJ/K と大きく違い、何を比べているのか分からなくなる。
  tutBody({ type:'box', isStatic:true, x:px, y:gy - 15, w:360, h:30, temp:373.15, tempFixed:true,
    conduct:50, fillColor:'#ff7043' }).label = '熱い板';
  //   ★質量 30 kg（この大きさで密度 940 kg/m³）。1 kg では木まで 1 秒で 82℃ になり、差が見えなかった。
  //     30 kg の実測：金属は 2.5 秒で 100℃、木は 2.5 秒ごとに 29→38→45→51→57→62→67→71℃。
  const m = MATERIALS, same = { mass:30, heatCap:500 };
  tutBody(Object.assign({ type:'box', x:px - 90, y:gy - 70, w:80, h:80 }, m['金属'], same)).label = '金属';
  tutBody(Object.assign({ type:'box', x:px + 90, y:gy - 70, w:80, h:80 }, m['木材'], same)).label = '木';
  demoLabel(px - 115, gy - 150, '金属', '#eceff1', 22);
  demoLabel(px + 75, gy - 150, '木', '#eceff1', 22);
  demoLabel(px - 60, gy + 20, '熱い板 100 ℃（恒温）', '#ffab91', 20);
  tutText('71 温度グラフと恒温', [
    '熱い板の上に、金属と木の塊が載せてある',
    '1. {t-pointer} ボタンで 金属 を選び、プロパティの',
    '　 グラフ の「温度」を押す → 温度のグラフの窓が出る',
    '2. 木 を選び「温度：開いているグラフに追加」',
    '　 → 同じ窓に木の温度も入る',
    '3. {btn-play} → 2つの温度がグラフに出る',
    '4. 温まり方は「熱伝導率 k」「比熱 c」で変えられる',
    '5. 板の「恒温にする」は、温度を一定に保つ設定'], false, { graphBottom:60 });
}

// ════════════════════════════════════════
//  仕掛けの続き
// ════════════════════════════════════════

// ── 72 キーで物を生み出す（生成口）──────────────────────────
//   ★すること「生成」を選ぶと、つないだ物体は生成口（物理に参加しない型。白い枠）に変わる
//     （panel-program.js の read の★）。キーのきっかけの既定は Enter（program.js）。
//     生成口の速度がそのまま出てくる物体の初速になる＝大砲になる。
function demoTut2Spawner() {
  const gy = tutBegin();
  const sx = tutScreenX(620), sy = gy - 330;
  tutBody({ type:'circle', x:sx, y:sy, radius:16, mass:0.5, fillColor:'#ef5350', isStatic:true });
  demoLabel(sx - 30, sy - 60, '型の球', '#eceff1', 22);
  const BX = tutScreenX(900), S = 36;
  for (let row = 0; row < 4; row++)
    tutBody({ type:'box', x:BX, y:gy - S / 2 - row * S, w:S, h:S, mass:0.2,
      fillColor:['#42a5f5', '#66bb6a', '#ffca28', '#ab47bc'][row] });
  tutText('72 キーで物を生み出す（生成口）', [
    '1. 左の {t-program} ボタンで 型の球 をクリック → 窓が出る',
    '2. 窓の「トリガー」を「キーを押した瞬間」にする',
    '　 （キーは Enter。欄を押してから別のキーも打てる）',
    '3. 「すること」を「生成」にする',
    '　 → 球は白い枠の 生成口 になる（ぶつからない型）',
    '4. {btn-play} して Enter を押すたびに、球が出てくる',
    '5. {t-pointer} ボタンで生成口を選び、プロパティの',
    '　 「速度X」を 4 にする → 球が右へ飛び出す',
    '',
    '窓の「最大個数」で、出せる数の上限を決められる']);
}

// ── 73 合図でつなぐ（プログラムどうし）──────────────────────
//   ★原因と結果を別の物体に置く：床のスイッチ台に「何かが当たったら → 合図を出す 1」、
//     離れた箱に「合図を受けたら 1 → 色を変える」（program.js の 'signal' の★）。
function demoTut2Signal() {
  const gy = tutBegin();
  const px = tutScreenX(640);
  tutBody({ type:'box', isStatic:true, x:px, y:gy - 10, w:100, h:20, fillColor:'#ffb74d' });
  tutBody({ type:'circle', x:px, y:gy - 300, radius:18, mass:0.5, fillColor:'#ef5350' });
  const bx = tutScreenX(900);
  tutBody({ type:'box', x:bx, y:gy - 50, w:100, h:100, mass:1, fillColor:'#90a4ae' });
  demoLabel(px - 45, gy - 60, 'スイッチ台', '#eceff1', 20);
  demoLabel(bx - 40, gy - 130, 'ランプ', '#eceff1', 22);
  tutText('73 合図でつなぐ（プログラムどうし）', [
    '1. {t-program} ボタンで スイッチ台 をクリック。窓で',
    '　 トリガー「何かが当たったら」・すること「合図を出す」',
    '　 （合図の番号は 1）',
    '2. {t-program} ボタンで ランプ をクリック。窓で',
    '　 トリガー「合図を受けたら」（番号 1）・',
    '　 すること「色を変える」',
    '3. {btn-play} → 球がスイッチ台に落ちた瞬間、',
    '　 離れたランプの色が変わる',
    '',
    '同じ番号を待つプログラムは何個でも置ける']);
}

// ── 74 光センサー（光が途切れたら止める）─────────────────────
//   ★きっかけ「光が当たる・途切れる」は、光を受ける側の物体に付ける（program.js の★）。
//     転がる球がレーザーを横切った瞬間に「実行を止める」＝その瞬間の位置で止まる（光電門）。
function demoTut2LightGate() {
  const gy = tutBegin();
  const RX = tutScreenX(600), RW = 60, RH = 80;
  tutBody({ type:'polygon', isStatic:true, x:RX, y:gy, fillColor:'#78909c',
    verts:[{ x:-RW, y:-RH }, { x:RW, y:0 }, { x:-RW, y:0 }] });
  tutBody({ type:'circle', x:RX - RW + 18, y:gy - RH - 18, radius:16, mass:0.5, fillColor:'#ef5350' });
  const gx = tutScreenX(820);
  // ★光は床から上へ、センサーは宙に固定。センサーを床に置くと、転がってきた球が
  //   センサーの箱にぶつかって手前で止まり、光を横切らなかった（実測）。
  lasers.push(new Laser({ body:null, localX:gx, localY:gy - 4, angle:-Math.PI / 2, wavelength:532 }));
  tutBody({ type:'box', isStatic:true, x:gx, y:gy - 300, w:40, h:14, fillColor:'#26a69a' });
  demoLabel(gx + 30, gy - 320, 'センサー', '#80cbc4', 20);
  tutText('74 光センサー（光が途切れたら止める）', [
    '床からレーザーが出て、上のセンサーに当たっている',
    '1. {t-program} ボタンで センサー をクリック。窓で',
    '　 トリガー「光が当たる・途切れる」・「光が」を 途切れた',
    '　 すること「実行を止める」',
    '2. {btn-play} → 球が光を横切った瞬間に止まる',
    '3. もう一度 {btn-play} で続きから',
    '',
    'トリガー「決めた場所に入ったら」は、枠を決めて',
    'その中に入った瞬間をきっかけにする']);
}

// ── 75 リモコンのいろいろ ───────────────────────────────
//   ★固定した物体にリモコンを付けると既定は〈手で動かす〉（remote.js の remotePickAt）。
//     押している間だけ決めた速さ・向きで動く＝ゲートを持ち上げる。
//   ★〈すり抜けにする〉は押すたびに切り替わる（押しっぱなしではない。remote.js の kind の★）。
function demoTut2Remote2() {
  const gy = tutBegin();
  const RX = tutScreenX(610), RW = 70, RH = 60;
  tutBody({ type:'polygon', isStatic:true, x:RX, y:gy, fillColor:'#78909c',
    verts:[{ x:-RW, y:-RH }, { x:RW, y:0 }, { x:-RW, y:0 }] });
  for (let i = 0; i < 3; i++)
    tutBody({ type:'circle', x:RX - RW + 16 + i * 30, y:gy - RH - 16 - i * 22, radius:13, mass:0.3,
      fillColor:['#ef5350', '#ffca28', '#66bb6a'][i] });
  const gx = tutScreenX(740);
  tutBody({ type:'box', isStatic:true, x:gx, y:gy - 60, w:20, h:120, fillColor:'#ffb74d' });
  const fx = tutScreenX(880);
  tutBody({ type:'box', isStatic:true, x:fx, y:gy - 150, w:160, h:16, fillColor:'#ab47bc' });
  tutBody({ type:'box', x:fx, y:gy - 180, w:40, h:40, mass:0.5, fillColor:'#42a5f5' });
  demoLabel(gx - 25, gy - 160, 'ゲート', '#eceff1', 20);
  demoLabel(fx - 20, gy - 130, '床板', '#eceff1', 20);
  tutText('75 リモコンのいろいろ', [
    '1. 左の {t-remote} ボタンで ゲート をクリック',
    '　 → 固定した物体なので「手で動かす」の窓になる',
    '2. 窓の速さを 1、向きを 90（上）にし、「キー」を押して ↑ キー',
    '3. {btn-play} して ↑ を押している間、ゲートが上がる',
    '4. {t-remote} ボタンで 床板 をクリックし、種類を',
    '　 「すり抜けにする」、キーを ↓ にする',
    '5. ↓ を押す → 床板をすり抜けて、上の箱が落ちる',
    '　 （もう一度押すと元に戻る）',
    '',
    '種類「物理量を変える」は、質量などをつまみで変える']);
}

// ════════════════════════════════════════
//  水・お絵描き・画面のくふう
// ════════════════════════════════════════

// ── 76 回路と合図をつなぐ ─────────────────────────────────
//   ★2026-09-30 追加。回路 → 合図（豆電球につないだプログラム〈電流が○〜○Aになったら〉）と、
//     合図 → 回路（スイッチにつないだリモコンの「合図 入」）の2つの橋を、生徒に1本ずつ架けさせる。
//     program.js の PROG_ELEM_TRIGGERS の★／remote.js 冒頭の★ 2026-09-30。
//   ★左の回路は 65 と同じ（坂を転がった球が押しボタンの上で壁に当たって止まる）。
//     右の回路はスイッチを開けてある＝ふだんは点かない。
//   ★論理（AND など）の話はしない（デモ「回路と合図をつなぐ」にある）。
function demoTut2CircuitSignal() {
  const gy = tutBegin();
  const RX = tutScreenX(575), RW = 60, RH = 80;
  tutBody({ type:'polygon', isStatic:true, x:RX, y:gy, fillColor:'#78909c',
    verts:[{ x:-RW, y:-RH }, { x:RW, y:0 }, { x:-RW, y:0 }] });
  tutBody({ type:'circle', x:RX - RW + 20, y:gy - RH - 20, radius:18, mass:0.5, fillColor:'#ef5350' });
  // 左の回路：押しボタン → ランプ1
  const bx = tutScreenX(720), by = gy - 6;
  tutWall(bx + 45, gy - 40, 16, 80);                      // 球を止める壁
  const L = bx - 110, R = bx + 120, T = gy - 230;
  tutWires([[bx - 30, by], [L, by], [L, T]], { 1:{ type:'dcsource', o:{ V:2.5, r:0 }, len:80 } });
  tutWires([[L, T], [R, T]], { 0:{ type:'bulb', len:60 } });
  tutWires([[R, T], [R, by], [bx + 30, by]]);
  tutC('pushswitch', bx - 30, by, bx + 30, by);
  // 右の回路：スイッチ（開） → ランプ2
  const L2 = tutScreenX(850), R2 = tutScreenX(960), T2 = gy - 330, B2 = gy - 170;
  tutWires([[L2, B2], [L2, T2]], { 0:{ type:'dcsource', o:{ V:2.5, r:0 }, len:70 } });
  tutWires([[L2, T2], [R2, T2]], { 0:{ type:'bulb', len:60 } });
  tutWires([[R2, T2], [R2, B2], [L2, B2]], { 1:{ type:'switch', o:{ closed:false }, len:60 } });
  // 箱（合図で色を変える）
  const kx = tutScreenX(905);
  tutBody({ type:'box', x:kx, y:gy - 40, w:80, h:80, mass:1, fillColor:'#90a4ae' });
  demoLabel(bx - 50, by + 48, '押しボタン', '#ffd54f', 20);
  demoLabel((L + R) / 2 - 30, T - 50, 'ランプ1', '#ffd54f', 20);
  demoLabel((L2 + R2) / 2 - 30, T2 - 50, 'ランプ2', '#ffd54f', 20);
  demoLabel((L2 + R2) / 2 - 35, B2 + 20, 'スイッチ', '#ffd54f', 20);
  demoLabel(kx - 15, gy - 112, '箱', '#eceff1', 22);
  tutText('76 回路と合図をつなぐ', [
    '左の回路は、球がボタンに乗るとランプ1が点く',
    '1. {t-program} ボタンで ランプ1 をクリック。窓で',
    '　 トリガー「電流が○〜○Aになったら」・',
    '　 すること「合図を出す」（1）',
    '2. {t-program} ボタンで 箱 をクリック。窓で',
    '　 トリガー「合図を受けたら」（1）・すること「色を変える」',
    '3. {t-remote} ボタンで 右の スイッチ をクリックし、',
    '　 窓の「合図 入」に 1 を入れる',
    '4. {btn-play} → ランプ1が点くと、箱の色が変わり、',
    '　 スイッチが入ってランプ2も点く'], false, { progX:0.22 });
}

// ── 77 水に浮かべる・水に色を付ける ─────────────────────────
//   ★水は SPH の粒子（particles.js）で、浮力は式ではなく粒子が押す力の合計（demoBuoyancy の★）。
//     水槽の形と粒子の並べ方は demoBuoyancy と同じ（間隔 11.2px ＝ 粒子の restArea の平方根）。
//   ★印の色は「これから置く粒子」の色（tool-menus.js の流体ツール設定）。すでにある水には付かない。
function demoTut2Water() {
  const gy = tutBegin();
  world.sleeping = false;
  const cx = tutScreenX(790), IW = 190, IH = 230, T = 20, W = 140, STEP = 11.2;
  tutBody({ type:'polygon', x:cx, y:gy - T, isStatic:true, friction:0.4, frictionStatic:0.5, restitution:0,
    verts:[{ x:-(IW + T), y:-IH }, { x:-IW, y:-IH }, { x:-IW, y:0 }, { x:IW, y:0 }, { x:IW, y:-IH },
           { x:IW + T, y:-IH }, { x:IW + T, y:T }, { x:-(IW + T), y:T }],
    fillColor:'#37474f', strokeColor:'#b0bec5', strokeWidth:2.5 });
  const floorY = gy - T;
  for (let y = floorY - STEP * 0.5; y > floorY - W; y -= STEP)
    for (let x = cx - IW + STEP * 0.6; x < cx + IW - STEP * 0.6; x += STEP)
      particles.push(new Particle(x, y, 'fluid'));
  tutBody(Object.assign({ type:'box', x:cx - 60, y:floorY - W - 60, w:70, h:40 }, MATERIALS['木材']));
  demoLabel(cx - 90, floorY - W - 130, '木の板', '#eceff1', 20);
  tutText('77 水の色と描き方', [
    '1. {btn-play} して、左の {t-particle} ボタンの窓で',
    '　 液体 を選び、「印の色」を赤にする',
    '2. 水面の上をドラッグ → 赤い水が入る',
    '　 （窓の「1度に置く数」を増やすと早くたまる）',
    '3. 上の 表示 →「水をなめらかに描く」',
    '　 → 粒ではなく、1つの水面に見える',
    '4. 窓の「粒子をすべて消去」で水がなくなる']);
}

// ── 78 お絵描きのいろいろ ───────────────────────────────
//   ★注釈は物理に一切参加しない（CLAUDE.md の不変条件）。上から球を落として、
//     描いた線をすり抜けるのを見せる＝「落書きは物理を変えない」を手で確かめさせる。
function demoTut2Draw() {
  const gy = tutBegin();
  tutBody({ type:'circle', x:tutScreenX(800), y:gy - 450, radius:20, mass:0.5, fillColor:'#ef5350' });
  tutGuideBox(tutScreenX(600), gy - 380, tutScreenX(980), gy - 60);
  tutText('78 お絵描きのいろいろ', [
    '1. 左の {t-draw} ボタンの窓の ／直線 を選び、',
    '　 点線の枠の中をドラッグ → まっすぐな線',
    '2. ▭四角・◯丸・◺三角・⬠多角 でも描ける',
    '　 （⬠多角は角を順にクリックして、最初の点で閉じる）',
    '3. 窓の「線の色」「線の太さ」で見た目を変える',
    '4. ⌫消しゴム で描いた線をなぞると消える',
    '5. ⬉選択 で描いた線をクリックすると、動かしたり',
    '　 右のプロパティで色を変えたりできる',
    '6. お絵描きと文字は、物体とはぶつからない']);
}

// ── 79 ストロボの設定 ────────────────────────────────────
//   ★ストロボのボタンの横の ▾ で、間隔・対象・横線／縦線を変える（toggleStrobeMenu）。
//   ★対象の既定は「選択中の物体だけ」（state.js の strobeTarget）＝最初に球を選ばせる。
//     放物運動の球：縦線を入れると、横には等間隔（等速）・縦には間隔が広がる（等加速度）が読める。
function demoTut2Strobe() {
  const gy = tutBegin();
  const b = tutBody({ type:'circle', x:tutScreenX(580), y:gy - 420, radius:14, mass:0.5, fillColor:'#ef5350' });
  b.vx = 250;                                            // [px/s] = 2.5 m/s（水平投射）
  demoArrow(tutScreenX(580) + 25, gy - 433, 60, 1, '#ffca28');
  tutText('79 ストロボの設定', [
    '1. {t-pointer} ボタンで球を選び、上の {btn-strobe|ストロボ} ボタンを',
    '　 入れて {btn-play} → 0.1 秒ごとの位置が残る',
    '2. ストロボのボタンの右の ▾ を押すと、設定の窓が出る',
    '　 露光の間隔 … 何秒ごとに残すか',
    '　 縦線・横線 … 残した位置に目印の線を引く',
    '3. 「対象」を「動いている物体すべて」にすると、',
    '　 選ばなくても残る（既定は「選択中の物体だけ」）']);
}

// ── 80 重力の向きを変える（見かけの水平）───────────────────────
//   ★重力X は一様な重力の横の成分。見かけの力ではなく、重力そのものの向きを変える設定
//     （回転系・加速系を見せるのはカメラの役目。CLAUDE.md の不変条件）。
//     「重力に垂直な線」は、その重力に対して水平な向きを破線で描くだけ（見る側の補助線）。
//   ★重力X 5・重力Y 9.8 で、つり合いの向きは atan(5/9.8) = 27°。振り子はまっすぐ下から放すので
//     そこで止まらず、27° を中心に 0〜54° を行き来する（実測：5秒後 36.7°）＝「中心に揺れる」と書く。
function demoTut2GravX() {
  const gy = tutBegin();
  const cx = tutScreenX(780), top = gy - 520;
  const ceil = tutWall(cx, top, 300, 20);
  const bob = tutBody({ type:'circle', x:cx, y:top + 250, radius:20, mass:1, fillColor:'#ef5350' });
  const j = new Joint({ type:'rod', bodyA:ceil, bodyB:bob, restLength:240, maxLength:240 });
  setJointEnd(j, 'A', ceil, cx, top + 10, false); setJointEnd(j, 'B', bob, bob.x, bob.y, false);
  joints.push(j);
  tutBody({ type:'circle', x:tutScreenX(640), y:gy - 20, radius:20, mass:1, fillColor:'#42a5f5' });
  tutText('80 重力の向きを変える（見かけの水平）', [
    '1. 上の シミュレーション →「重力」の「重力X」を 5 にする',
    '2. {btn-play} → 物体が斜めに引かれる',
    '3. 同じ窓の「重力に垂直な線（見かけの水平）」にチェック',
    '　 → 重力に直角な向きが破線で出る',
    '4. 「地面をこの向きに合わせる」→ 地面が破線と平行に',
    '5. 「重力X」を 0 に戻し、「傾きをリセット」で元どおり']);
}

// ── 81 計算の細かさ（サブステップと反復回数）───────────────────
//   ★積み上げた 14 個の箱。既定（サブステップ 4・反復回数 8）では立ったまま、下げると崩れる。
//     実測（固定シード・300tick 落ち着けてから 300tick の時間平均）：
//       4／8（既定） 一番上の箱の横ずれ 0.2px・沈み 4.6px
//       1／2         横ずれ 140px・沈み 361px（崩れる）
//       8／20        横ずれ 0.0px・沈み 5.9px
function demoTut2Solver() {
  const gy = tutBegin();
  world.sleeping = false;          // ★眠ると崩れかけの箱が止まって見え、差が出ない
  const S = 30;
  for (let i = 0; i < 14; i++)
    tutBody({ type:'box', x:tutScreenX(800), y:gy - S / 2 - i * S, w:S, h:S, mass:0.5,
      fillColor:['#42a5f5', '#66bb6a', '#ffca28', '#ef5350'][i % 4] });
  tutText('81 計算の細かさ（サブステップと反復回数）', [
    '1. {btn-play} → 積んだ箱は立っている',
    '2. 「実行前に戻す」で戻し、上の シミュレーション →',
    '　 「シミュレーション設定」で「サブステップ」を 1、',
    '　 「反復回数」を 2 にする',
    '3. {btn-play} → 計算が粗くなり、箱が崩れる',
    '4. 元の 4 と 8 に戻す',
    '',
    '数を上げるほど正確になるが、計算が重くなって',
    'FPS（1秒のコマ数。画面の右下）が下がる']);
}

// ════════════════════════════════════════
//  もっと調べる
// ════════════════════════════════════════

// ── 82 豆電球の電流−電圧グラフ ─────────────────────────────
//   ★ゆっくりした交流（0.2 Hz）で電圧を上げ下げし、回路グラフの「電流−電圧」で特性曲線を描く。
//     抵抗は直線（オームの法則）、豆電球は熱くなるほど抵抗が増えて曲がる（circuit.js の bulb の注）。
//   ★豆電球の熱の時定数は 0（温度がいつもその電圧でのつり合いの値）＝曲線が1本になる。
//     0.12（既定）だと、上げるときと下げるときで道がずれて輪になる。
function demoTut2IV() {
  const cy = tutTopBegin();
  const L = tutScreenX(600), R = tutScreenX(930), T = cy - 40, B = cy + 180;
  tutWires([[L, B], [L, T]], { 0:{ type:'acsource', o:{ V:5, freq:0.2, r:0 }, len:90 } });
  tutWires([[L, T], [(L + R) / 2, T], [R, T]],
    { 0:{ type:'resistor', o:{ R:8 }, len:70 }, 1:{ type:'bulb', o:{ tau:0 }, len:60 } });
  tutWires([[R, T], [R, B], [L, B]]);
  demoLabel((L * 3 + R) / 4 - 10, T - 50, 'R', '#ffd54f', 24);
  tutText('82 電流−電圧グラフ', [
    'ゆっくりした交流に、抵抗 R と豆電球をつないである',
    '1. R と 豆電球 をそれぞれ右クリック →「グラフに追加」',
    '2. {btn-play} し、窓の「電流−電圧」にチェック',
    '　 → 横が電圧・縦が電流のグラフになる',
    '3. 「縦横を入れ替える」で軸を入れ替えられる']);
}

// ── 83 大気圧を変える ──────────────────────────────────
//   ★蓋が自由な器の気体は、まわりの大気圧（＋蓋の重さ）とつり合う圧力になる。
//     「水深10m」（2気圧）で体積は等温なら半分、「真空」で膨張しきる（sim-popover.js のプリセット）。
//   ★器の壁は既定で熱を通さない＝そのまま変えると断熱変化になる。実測（体積 108 L から 2気圧へ）：
//       等温（気体のパネルの「等温」を押してから） 53.8 L・20.0℃ ＝ ちょうど半分（ボイルの法則）
//       そのまま（断熱）                           65.7 L・84.5℃ ＝ 0.608 倍（2^(−1/γ)、γ=1.4）
function demoTut2Atm() {
  const gy = tutBegin();
  const cx = tutScreenX(800), len = 360;
  const v = createPistonVessel({ x:cx, y:gy - VESSEL_WALL_PX - len / 2, bore:150, innerLen:len, fill:0.4,
    angle:0, cylinderColor:'#546e7a', pistonColor:'#ffb74d', label:'気体' });
  v.cylinder().setStatic(true);
  gasManualVolumeChange(v.chamber());
  tutText('83 大気圧を変える', [
    '1. {t-pointer} ボタンで器の中の気体（水色）を選ぶ',
    '　 → プロパティに 圧力 P と 体積 V が出る',
    '2. 上の シミュレーション →「大気圧」→「水深10m」',
    '3. {btn-play} → 外の圧力が上がり、蓋が下がる',
    '4. 「真空」「地上 1atm」も試す',
    '',
    '（大気圧は、別のデモを開くと 1atm に戻る）']);
}

// ── 84 熱放射（触れずに熱が伝わる）─────────────────────────
//   ★放射率の既定は 0（radiation.js の★）。離して置いた2つの塊は、放射率を入れるまで
//     熱をやりとりしない。実測（熱い板 300℃ 恒温・B 100kg・どちらも ε 0.9・間 1m）：
//     B は 4 秒で 20 → 80℃ に上がって止まる（周り 20℃ へも放射で逃げるため）。ε 0 のままなら 20℃。
function demoTut2Radiate() {
  const gy = tutBegin();
  world.thermalViz = true; world.thermalVizMax = 300;
  const x = tutScreenX(700);
  tutBody({ type:'box', isStatic:true, x, y:gy - 60, w:100, h:120, temp:573.15, tempFixed:true,
    fillColor:'#ff7043' }).label = 'A';
  tutBody({ type:'box', x:x + 200, y:gy - 50, w:100, h:100, mass:100, fillColor:'#90a4ae' }).label = 'B';
  demoLabel(x - 20, gy - 170, 'A 300 ℃', '#eceff1', 22);
  demoLabel(x + 185, gy - 150, 'B', '#eceff1', 22);
  tutText('84 放射率とまわりの温度', [
    'A は 300 ℃ に保ってある。B とは離れている',
    '1. {t-pointer} ボタンで A を選び、Ctrl を押しながら B も選ぶ',
    '2. プロパティの「放射率 ε」を 0.9 にする',
    '3. {btn-play} → 離れていても B が温まる',
    '　 （放射率が 0 のままなら、熱は伝わらない）',
    '',
    '右の「全体設定」の「まわりの温度」は、',
    '放射をやりとりする周囲の温度']);
}

// ── 85 力の矢印の大きさと凡例 ───────────────────────────
//   ★矢印の長さの倍率（world.forceVizScale [px/N]）と凡例（world.showForceLegend）は 表示 メニュー。
//     重い箱と軽い箱を並べると、既定の倍率では重いほうの矢印が画面をはみ出す＝倍率を下げる理由になる。
function demoTut2ForceViz() {
  const gy = tutBegin();
  const a = tutBody({ type:'box', x:tutScreenX(680), y:gy - 30, w:60, h:60, mass:1, fillColor:'#42a5f5' });
  const b = tutBody({ type:'box', x:tutScreenX(880), y:gy - 45, w:90, h:90, mass:20, fillColor:'#ef5350' });
  a.showForces = true; b.showForces = true;
  demoLabel(tutScreenX(680) - 25, gy - 110, '1 kg', '#eceff1', 22);
  demoLabel(tutScreenX(880) - 115, gy - 60, '20 kg', '#eceff1', 22);
  tutText('85 力の矢印の大きさと凡例', [
    '2つの箱は「力を表示」が入れてある',
    '1. {btn-play} → 20 kg の矢印は長くて画面をはみ出す',
    '2. {t-pointer} ボタンで箱を選び、上の 表示 →',
    '　 「力ベクトルを表示」の「力ベクトルの大きさ」を',
    '　 小さくする → 全部の矢印が同じ割合で短くなる',
    '3. 同じ所の「力の凡例を表示」→ 左下の色の表が',
    '　 出たり消えたりする',
    '4. 「速度ベクトルを表示」の「大きさ」も同じ']);
}

// ── 86 文字の設定 ─────────────────────────────────────
//   ★文字の注釈は既定で物体の下（背面）に描く（annotate.js）。箱の後ろに隠れた札を
//     「物体より手前に出す」で見えるようにする、を題材にする。
//   ★注釈は編集ツールでは選べない（CLAUDE.md：選択ツールの対象外）。お絵描きの窓の「⬉ 選択」で
//     クリックすると選べて右に文字のプロパティが出る。テキストツールでクリックすると、
//     選ぶのではなくその場で書き直しになる（実測）。
function demoTut2TextSet() {
  const gy = tutBegin();
  const x = tutScreenX(780);
  tutBody({ type:'box', isStatic:true, x, y:gy - 150, w:240, h:120, fillColor:'#546e7a' });
  annotations.push(new Annotation({ type:'text', x:x - 90, y:gy - 170, text:'かくれた文字', size:34, bold:true, color:'#ffca28' }));
  tutText('86 文字の設定', [
    '灰色の箱のうしろに、文字が1つかくれている',
    '1. 左の {t-draw} ボタンの窓で「⬉ 選択」を選び、',
    '　 箱のまん中あたりをクリック',
    '　 → 右に文字のプロパティが出る',
    '2. 「物体より手前に出す」にチェック → 箱の前に出る',
    '3. 「文字の大きさ」「文字の色」「フォント」「太字」',
    '　 「向き」も変えられる',
    '4. 左の {t-text} ボタンで文字をクリックすると、書き直せる',
    '',
    '新しく書く文字の色・フォントは {t-text} の窓で決める']);
}

// ── 87 計算を軽くする（スリープと遠方の凍結）──────────────────────
//   ★どちらも「計算を省く」しかけで、ときどき本当の動きまで止めてしまう、を見せる。
//   ★スリープ：4.8 cm/s より遅い状態が 0.6 秒続いた物体を眠らせる（sleep.js の SLEEP_LIN_TH・
//     SLEEP_TIME_TH）。摩擦 0 の箱を 0.3° だけ傾いた地面に置くと、加速度 g·sin0.3° = 0.05 m/s² で、
//     しきい値の速さに届く前に眠ってしまう。実測（10秒）：スリープあり 2px で止まる／
//     なし 2.57m 滑る。0.5° なら眠る前に速くなり、スリープありでも 4.3m 滑る＝ぎりぎりの題材。
//   ★遠方の凍結：画面の端からこの距離より外へ出た物体の計算を止める（ground.js の
//     updateFrozenBodies。描画のループで判定）。3m にすると、右へ転がって画面を出た球が
//     端から 3m で止まり、見に行くとまた転がる（実測）。
function demoTut2Sleep() {
  const gy = tutBegin();
  setGroundAngle(0.3);
  const A = tutBody({ type:'box', x:tutScreenX(700), y:gy - 25, w:60, h:40, mass:1, friction:0, frictionStatic:0,
    fillColor:'#42a5f5' });
  const B = tutBody({ type:'circle', x:tutScreenX(820), y:gy - 22, radius:20, mass:1, fillColor:'#ef5350' });
  B.vx = 300;                                          // [px/s] = 3 m/s
  demoLabel(A.x - 10, gy - 100, 'A', '#eceff1', 26);
  demoLabel(B.x - 10, gy - 100, 'B', '#eceff1', 26);
  tutText('87 計算を軽くする（スリープと遠方の凍結）', [
    '地面はわずかに傾けてある。A は摩擦 0 の箱',
    '1. 上の シミュレーション →「シミュレーション設定」の',
    '　 「スリープ有効」を外して {btn-play} → A が動き出す',
    '　 （スリープ … ほとんど止まっている物の計算を省く。',
    '　 　入れたままだと、とても遅い動きは止まる）',
    '2. 同じ窓の「遠方を凍結」を 3 にして {btn-play}',
    '　 → B は画面の外へ 3 m 出た所で計算が止まる',
    '　 （下の帯に「凍結」の数が出る）',
    '3. 右ドラッグで見に行くと、また動き出す',
    '',
    '（どちらの設定も、別のデモを開くと元に戻る）']);
}

// ════════════════════════════════════════
//  液体のくふう（88）と、力学の目録に置いた「水の流れに流される」
// ════════════════════════════════════════

// 水槽（静止した U 字）を置き、内側の床の y を返す。IW は内寸の半分
function tutTank(cx, gy, IW, IH, T) {
  tutBody({ type:'polygon', x:cx, y:gy - T, isStatic:true, friction:0.4, frictionStatic:0.5, restitution:0,
    verts:[{ x:-(IW + T), y:-IH }, { x:-IW, y:-IH }, { x:-IW, y:0 }, { x:IW, y:0 }, { x:IW, y:-IH },
           { x:IW + T, y:-IH }, { x:IW + T, y:T }, { x:-(IW + T), y:T }],
    fillColor:'#37474f', strokeColor:'#b0bec5', strokeWidth:2.5 });
  return gy - T;
}
// 床 y0 から上へ rows 段、x0〜x1 に液体 liq の粒を詰める。詰めた上端の y を返す
//   ★間隔は 11.2px（＝√restArea。これより詰めると始めた瞬間に水がはじける。demoBuoyancy の★）
//   skip(x, y) が真の点には置かない（はじめから液体の中に置く物体の場所を空ける）
function tutFillLiquid(x0, x1, y0, rows, liq, skip) {
  const STEP = 11.2;
  let y = y0 - STEP * 0.5;
  for (let r = 0; r < rows; r++, y -= STEP)
    for (let x = x0 + STEP * 0.6; x < x1 - STEP * 0.6; x += STEP)
      if (!skip || !skip(x, y)) particles.push(new Particle(x, y, 'fluid', liq));
  return y0 - rows * STEP;
}

// ── 88 液体の種類（水・油・食塩水）───────────────────────────
//   ★流体ツールの窓の「液体の種類」と、層になった液体の浮力（particles.js の _layerProfile・
//     _buoyancy）を見せる。下から食塩水 1200・水 1000・油 920 の3層に、密度の違う箱を4つ落とす。
//     箱は「自分より重い液体」の上で止まり、境目の箱は上と下の液体の両方から浮力を受ける。
//     理論の位置（境目より下にある割合）：950 は (950−920)/(1000−920)＝37.5%、
//     1100 は (1100−1000)/(1200−1000)＝50%。800 は油に (800/920)＝87% 沈んで浮き、1400 は底。
//   ★層の厚さ（6段＝67px）は箱の高さ（28px）より十分厚くする。薄いと、境目で止まるはずの箱が
//     次の境目にも掛かって、2つの境目の間で釣り合う。
//   ★1100 と 1400 ははじめから水の層の中に置く。油の層を通り抜けさせると、箱のうしろに
//     油が引き込まれて水や食塩水の中に残る（実測：上から落とすと油 210 粒のうち水の中に 21、
//     食塩水の中に 10 粒、60 秒たっても 13／7 粒。液面から静かに沈めても 23／4 粒）。
//     実物の油の滴はすぐ浮き上がるが、この SPH は密度差 8% では動きが遅い（下の☆と同じ理由）。
//   ★液体を注がせるのは「油を上に注ぐ」だけにする。重いほうを上から注ぐ（油の上に水）と、
//     この SPH では入れ替わりが遅い（60秒で分離度 0.19。particles.js 冒頭の油の☆）ので、
//     「沈んでいくはず」を見せる題材にはしない。
function demoTut2Liquids() {
  const gy = tutBegin();
  world.sleeping = false;
  const cx = tutScreenX(720), IW = 200, IH = 280, T = 20, BW = 50, BH = 28, SP = 11.2;
  const floorY = tutTank(cx, gy, IW, IH, T);
  // 箱の位置（x と、はじめの中心の y）。800・950 は油の液面に置き、1100・1400 は水の層の中
  const yWaterMid = floorY - 9 * SP;
  const boxes = [[800, '#8d6e63', cx - 150, null], [950, '#ab47bc', cx - 50, null],
                 [1100, '#26a69a', cx + 50, yWaterMid], [1400, '#78909c', cx + 150, yWaterMid]];
  const skip = (x, y) => boxes.some(([, , bx, by]) => by !== null &&
    Math.abs(x - bx) < BW / 2 && Math.abs(y - by) < BH / 2);   // ★箱の大きさちょうど（広く空けると、箱が沈んだあとのすき間へ油が流れ込む）
  const y1 = tutFillLiquid(cx - IW, cx + IW, floorY, 6, 'brine', skip);
  const y2 = tutFillLiquid(cx - IW, cx + IW, y1, 6, 'water', skip);
  const y3 = tutFillLiquid(cx - IW, cx + IW, y2, 6, 'oil', skip);
  // 層の名前（水槽の右の外）
  const lx = cx + IW + T + 14;
  demoLabel(lx, (floorY + y1) / 2 + 7, '食塩水 1200', '#eceff1', 20);
  demoLabel(lx, (y1 + y2) / 2 + 7, '水 1000', '#eceff1', 20);
  demoLabel(lx, (y2 + y3) / 2 + 7, '油 920', '#eceff1', 20);
  // 箱（数字は密度 [kg/m³]。名前は液面より上にまとめて出す）
  for (const [d, col, x, y0] of boxes) {
    const b = tutBody({ type:'box', x, y:y0 === null ? y3 - BH / 2 - 2 : y0, w:BW, h:BH, density:d,
      friction:0.3, frictionStatic:0.4, restitution:0, fillColor:col, label:String(d) });
    b.setMass(b.massFromDensity());
    demoLabel(x - 22, y3 - 66, String(d), '#eceff1', 20);
  }
  tutText('88 液体の種類（水・油・食塩水）', [
    '下から 食塩水・水・油 が入れてある（数字は密度）',
    '1. 左の {t-particle} ボタンの窓で 液体 →「油」を選び、',
    '　 水槽の上をドラッグ → 油が入る',
    '2. 窓の「密度」で、種類とは別に密度を打ち替えられる',
    '　 （「既定」で種類の値に戻る）',
    '3. {btn-play} → 液体も箱も、密度によって浮き沈みする',
    '',
    '終わったら、窓の液体を「水」に戻しておく']);
}

// ── 水の流れに流される ────────────────────────────────
//   ★もとはチュートリアル 89。機能の紹介ではなく現象を見せる回なので、2026-12-27 に
//     力学の「いろいろな力」へ移した（チュートリアルは機能の説明だけにする、ユーザーの指示）。
//   ★水中の抵抗は「まわりの水に対する速さ」に掛かる（particles.js の SPH.buoyRelFlow）。
//     せき止めた水を放すと、浮いた木の板は流れに運ばれる。
//   ☆底に石を置いて「重い物は残る」も見せようとしたが、やめた。押し寄せる水の先端が
//     押し出しの反作用（連成。重さの1倍まで）で石を叩き、40×30px の石（密度2700）が
//     右の壁まで運ばれた。抗力だけなら 25N に対し静止摩擦は 84N で動かないはずで、
//     「動かない」と書くと画面と食い違う。
//     流れの場（FlowField）は物体にしか効かず水の粒を動かさないので、水そのものを流すには
//     この「せきを外す」形にする。
//   ★せきは静止した板にして、生徒に消させる（4 と同じ右クリック →「削除」）。
function demoTut2Flow() {
  const gy = tutBegin();
  world.sleeping = false;
  //   ★せきの奥の水は 20 段（224px）。15 段・せきが中央寄りのときは、木の板が運ばれる距離が
  //     55px と小さく、流れに乗ったのが読み取りにくかった（いまは 196px。抗力を物体の速度のままに
  //     掛けると 52px＝押し寄せた水に押されるぶんだけ）。
  const cx = tutScreenX(720), IW = 260, T = 20, ROWS = 20, WH = ROWS * 11.2, GH = WH + 30, IH = GH + 30;
  const floorY = tutTank(cx, gy, IW, IH, T);
  const gateX = cx - 130;                          // せきの中心
  tutWall(gateX, floorY - GH / 2, 16, GH);
  tutFillLiquid(cx - IW, gateX - 8, floorY, ROWS, 'water');
  const woodX = (cx - IW + gateX) / 2;
  const wood = tutBody(Object.assign({ type:'box', x:woodX, y:floorY - WH - 30, w:60, h:30 }, MATERIALS['木材']));
  wood.setMass(wood.massFromDensity());
  demoLabel(woodX - 32, floorY - WH - 80, '木の板', '#eceff1', 18);
  demoLabel(gateX - 14, floorY - GH - 32, 'せき', '#eceff1', 18);
  tutBadge(gateX + 34, floorY - GH / 2, 2, '');
  tutText('水の流れに流される', [
    '1. {btn-play} → 木の板が、せきの左の水に浮かぶ',
    '2. {t-pointer} ボタンで灰色の「せき」を選び、',
    '　 右クリック →「削除」',
    '3. 水が右へ流れ出し、木の板は流れに運ばれる',
    '4. 水の中の物体は、まわりの水に対する速さに',
    '　 抵抗を受ける。止まった水の中では動きを止める',
    '　 向き、流れの中では流れと同じ向きに引かれる']);
}
