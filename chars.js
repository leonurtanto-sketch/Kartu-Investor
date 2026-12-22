// Karakter kartu kuis — gaya C (vinyl toy). Desain original. Dipakai oleh preview (index.html) & nanti kartu 3D.
// Ekspor: buildChar(THREE, n) -> THREE.Group, berdiri di y=0, tinggi ±2.2.
export const NAVY = '#1E2A4A', YEL = '#F2C14E', CREAM = '#F4EEDC', GOLD = '#F0BE3C', LEAF = '#5FA84A', PINK = '#F08A7A', ORANGE = '#E8853A', RED = '#D9453A';
export const NAMES = ['Si Telur Emas', 'Tunas Cuan', 'Ksatria Market', 'Master Portofolio', 'Pemburu Gorengan', 'Legenda #MelekMarket'];
export function buildChar(THREE, n) {
  const M = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: .42, clearcoat: .6, clearcoatRoughness: .3, sheen: .25, ...o });
  const GOLDM = () => M(GOLD, { metalness: .55, roughness: .28, clearcoat: 1 });
  const S = r => new THREE.SphereGeometry(r, 48, 32);
  const root = new THREE.Group();
  const add = (p, geo, mat, x = 0, y = 0, z = 0, sc = [1, 1, 1], rot = [0, 0, 0]) => { const m = new THREE.Mesh(geo, typeof mat === 'string' ? M(mat) : mat); m.position.set(x, y, z); m.scale.set(...sc); m.rotation.set(...rot); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; };
  const eyes = (p, y, z, sp = .2, s = 1, sleepy = false) => { for (const k of [-1, 1]) { add(p, S(.085 * s), NAVY, k * sp, y, z, [1, sleepy ? .35 : 1.25, .6]); if (!sleepy) add(p, S(.03 * s), '#FFFFFF', k * sp + .025 * s, y + .05 * s, z + .05 * s); } };
  const cheeks = (p, y, z, sp = .36) => { for (const k of [-1, 1]) add(p, S(.075), PINK, k * sp, y, z, [1, .6, .4]); };
  const beak = (p, y, z, s = 1) => add(p, new THREE.ConeGeometry(.09 * s, .17 * s, 20), ORANGE, 0, y, z, [1, 1, 1], [Math.PI / 2, 0, 0]);
  const feet = (p, sp = .2, s = 1) => { for (const k of [-1, 1]) add(p, S(.1 * s), ORANGE, k * sp, .05, .1, [1, .45, 1.5]); };
  const sparkle = (p, x, y, z, s = 1) => add(p, new THREE.OctahedronGeometry(.07 * s, 0), M('#FFE27A', { emissive: '#FFC93A', emissiveIntensity: .8 }), x, y, z, [1, 1.6, 1]);
  const lathe = (pts, mat, p, y, back = false) => { const g = new THREE.LatheGeometry(pts.map(([a, b]) => new THREE.Vector2(a, b)), 64, back ? Math.PI / 2 : 0, back ? Math.PI : Math.PI * 2); const m = add(p, g, mat, 0, y); m.material.side = THREE.DoubleSide; return m; };
  if (n === 1) { // ---- Si Telur Emas: telur emas retak, ngintip, di sarang
    add(root, new THREE.TorusGeometry(.6, .17, 20, 48), '#9A7148', 0, .16, 0, [1, 1, .8], [Math.PI / 2, 0, 0]);
    for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; add(root, new THREE.CylinderGeometry(.025, .025, .5, 8), '#7E5A36', Math.sin(a) * .62, .22, Math.cos(a) * .62, [1, 1, 1], [Math.PI / 2, a + .6, .3]); }
    const eg = add(root, S(.62), GOLDM(), 0, .95, 0, [1, 1.3, 1]);
    const yc = 1.1, ry = .62 * 1.3; let prev = null;
    for (let i = 0; i <= 12; i++) { const a = -1.1 + i / 12 * 2.2, y = yc + (i % 2 ? .07 : -.05), rr = .62 * Math.sqrt(1 - ((y - .95) / ry) ** 2) + .005; const p = new THREE.Vector3(Math.sin(a) * rr, y, Math.cos(a) * rr);
      if (prev) { const d = p.clone().sub(prev), seg = add(root, new THREE.BoxGeometry(.03, .03, d.length()), '#5A3A12', (p.x + prev.x) / 2, (p.y + prev.y) / 2, (p.z + prev.z) / 2); seg.lookAt(p.x + 0, p.y, p.z); seg.lookAt(p); seg.position.set((p.x + prev.x) / 2, (p.y + prev.y) / 2, (p.z + prev.z) / 2); seg.lookAt(p); } prev = p; }
    add(root, S(.17), '#2A1A08', 0, 1.2, .56, [1.5, .5, .3]);                 // celah gelap
    for (const k of [-1, 1]) { add(root, S(.045), '#FFFFFF', k * .09, 1.21, .6, [1, 1, .6]); add(root, S(.026), NAVY, k * .09, 1.21, .63); }
    sparkle(root, -.75, 1.7, .2); sparkle(root, .8, 1.25, .3, .8); sparkle(root, .55, 2.05, 0, .6);
  }
  if (n === 2) { // ---- Tunas Cuan: anak ayam berdiri, topi cangkang, tunas
    const b = add(root, S(.5), YEL, 0, .72, 0, [1, .95, 1]); for (const k of [-1, 1]) add(root, new THREE.CylinderGeometry(.04, .04, .26, 12), ORANGE, k * .18, .17, .06);
    feet(root, .18); eyes(root, .82, .43, .17); cheeks(root, .7, .4, .32); beak(root, .72, .5);
    for (const k of [-1, 1]) add(root, S(.15), YEL, k * .5, .7, .02, [.45, 1, .8], [0, 0, k * .7]);
    add(root, new THREE.TorusGeometry(.38, .07, 16, 48), NAVY, 0, .45, 0, [1, 1, 1], [Math.PI / 2, 0, 0]);
    const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI * .5; pts.push([Math.max(.001, Math.sin(a) * .42), Math.cos(a) * .42]); } for (let i = 10; i >= 0; i--) { const a = i / 10 * Math.PI * .5; pts.push([Math.max(.001, Math.sin(a) * .37), Math.cos(a) * .37 - .01]); }
    const cap = lathe(pts, M('#FBF7EC'), root, 1.04); cap.rotation.z = .18;
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; add(cap, new THREE.ConeGeometry(.07, .13, 12), '#FBF7EC', Math.sin(a) * .41, -.03, Math.cos(a) * .41, [1, 1, .5], [Math.PI, a, 0]); }
    add(cap, new THREE.CylinderGeometry(.025, .03, .3, 12), LEAF, 0, .55, 0);
    for (const k of [-1, 1]) add(cap, S(.15), LEAF, k * .16, .72, 0, [1.3, .45, .7], [0, 0, k * -.5]);
    add(root, new THREE.CylinderGeometry(.13, .13, .03, 32), GOLDM(), .5, .55, .25, [1, 1, 1], [Math.PI / 2.2, 0, .4]);
  }
  if (n === 3) { // ---- Ksatria Market: ayam jago berbaju armor, tameng grafik naik
    feet(root, .22, 1.2);
    for (const k of [-1, 1]) add(root, new THREE.CylinderGeometry(.05, .05, .3, 12), ORANGE, k * .2, .2, .05);
    add(root, new THREE.CapsuleGeometry(.48, .45, 12, 32), '#F7E7C4', 0, 1.0, 0);
    add(root, S(.5), M(NAVY, { metalness: .4, roughness: .3 }), 0, .92, .08, [1.02, 1.0, .9]);            // armor dada
        add(root, S(.49), M(NAVY, { metalness: .4, roughness: .3 }), 0, 1.5, 0, [1, .9, 1]);                  // helm
    add(root, S(.36), '#F7E7C4', 0, 1.44, .26, [1, .78, .72]);                                               // bukaan wajah
    eyes(root, 1.5, .5, .13, .85); beak(root, 1.38, .55, .85);
    for (let i = 0; i < 3; i++) add(root, S(.13 - i * .015), RED, 0, 1.98 - i * .02, .15 - i * .18, [.6, 1.2, 1]);   // jengger/plume
    add(root, S(.18), RED, 0, 1.22, .45, [.5, .7, .4]);                                                    // pial
    const sh = new THREE.Group(); sh.position.set(-.52, .95, .32); sh.rotation.set(0, -.55, 0); root.add(sh);
    add(sh, new THREE.CylinderGeometry(.42, .42, .07, 48), GOLDM(), 0, 0, 0, [1, 1, 1], [Math.PI / 2, 0, 0]);
    add(sh, new THREE.CylinderGeometry(.36, .36, .08, 48), NAVY, 0, 0, .01, [1, 1, 1], [Math.PI / 2, 0, 0]);
    const ch = [[-.24, -.16], [-.1, -.04], [.0, -.1], [.14, .08], [.24, .18]];
    for (let i = 1; i < ch.length; i++) { const [x0, y0] = ch[i - 1], [x1, y1] = ch[i], L = Math.hypot(x1 - x0, y1 - y0); add(sh, new THREE.BoxGeometry(L + .03, .045, .03), M(YEL, { emissive: '#7A5A10', emissiveIntensity: .3 }), (x0 + x1) / 2, (y0 + y1) / 2, .06, [1, 1, 1], [0, 0, Math.atan2(y1 - y0, x1 - x0)]); }
    add(sh, new THREE.ConeGeometry(.06, .12, 16), YEL, .27, .22, .06, [1, 1, 1], [0, 0, -.8]);
    add(root, new THREE.CylinderGeometry(.03, .03, 1.3, 12), GOLDM(), .58, 1.05, .1, [1, 1, 1], [0, 0, -.12]);   // tombak
    add(root, new THREE.ConeGeometry(.07, .22, 16), GOLDM(), .66, 1.78, .1, [1, 1, 1], [0, 0, -.12]);
    add(root, new THREE.BoxGeometry(.26, .16, .01), M(YEL, { side: THREE.DoubleSide }), .76, 1.55, .1);       // panji
    for (const k of [-1, 1]) add(root, S(.16), '#F7E7C4', k * .55, .95, 0, [.45, 1, .8], [0, 0, k * .5]);
  }
  if (n === 4) { // ---- Master Portofolio: burung hantu bijak, mahkota, kacamata, jubah, bola alokasi aset
    const cape = lathe([[.001, 1.55], [.5, 1.45], [.75, .9], [.85, .1], [.001, .1]], M('#2B3A63'), root, 0, true); cape.position.z = -.12;
    add(root, S(.62), '#8A6A4A', 0, .95, 0, [1, 1.15, .9]);
    add(root, S(.42), CREAM, 0, .82, .3, [1, 1.1, .6]);                                                    // perut
    for (let i = 0; i < 3; i++) for (let j = -1; j <= 1; j++) add(root, S(.05), '#D9C8A8', j * .14 + (i % 2) * .07, .62 + i * .14, .5, [1, .6, .4]);
    for (const k of [-1, 1]) { add(root, S(.2), CREAM, k * .22, 1.42, .47, [1, 1, .35]); add(root, S(.09), NAVY, k * .22, 1.42, .53, [1, 1, .5]); add(root, S(.03), '#FFFFFF', k * .22 + .03, 1.46, .575);
      add(root, new THREE.TorusGeometry(.2, .025, 12, 40), GOLDM(), k * .22, 1.42, .58); { const p0 = new THREE.Vector3(k * .41, 1.45, .56), p1 = new THREE.Vector3(k * .56, 1.47, .05), arm = add(root, new THREE.CylinderGeometry(.018, .018, p0.distanceTo(p1), 8), GOLDM(), (p0.x + p1.x) / 2, (p0.y + p1.y) / 2, (p0.z + p1.z) / 2); arm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize()); }
      add(root, new THREE.ConeGeometry(.1, .3, 16), '#8A6A4A', k * .38, 1.78, 0, [1, 1, .6], [0, 0, k * -.45]); }
    add(root, new THREE.BoxGeometry(.1, .025, .025), GOLDM(), 0, 1.44, .6);
    beak(root, 1.24, .45, .8);
    const cr = new THREE.Group(); cr.position.set(0, 1.7, 0); root.add(cr);
    add(cr, new THREE.CylinderGeometry(.24, .22, .14, 40, 1, true), M(GOLD, { metalness: .55, roughness: .28, side: THREE.DoubleSide }));
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; add(cr, new THREE.ConeGeometry(.05, .14, 12), GOLDM(), Math.sin(a) * .23, .13, Math.cos(a) * .23); add(cr, S(.03), RED, Math.sin(a) * .23, .22, Math.cos(a) * .23); }
    const orb = new THREE.Group(); orb.position.set(.72, 1.0, .45); root.add(orb);
    const cols = [NAVY, YEL, LEAF, '#5AB0FF']; const fr = [.4, .3, .2, .1]; let s0 = 0;
    fr.forEach((f, i) => { add(orb, new THREE.SphereGeometry(.24, 48, 24, s0 * Math.PI * 2, f * Math.PI * 2 - .04), M(cols[i], { emissive: cols[i], emissiveIntensity: .15, side: THREE.DoubleSide })); s0 += f; });
    add(orb, new THREE.TorusGeometry(.32, .015, 8, 60), GOLDM(), 0, 0, 0, [1, 1, 1], [Math.PI / 2.4, 0, 0]);
    add(root, S(.17), '#8A6A4A', .55, .85, .3, [.5, 1.1, .7], [0, 0, -.9]);                              // sayap pegang bola
    add(root, S(.17), '#8A6A4A', -.6, .9, .1, [.45, 1.1, .7], [0, 0, .4]);
    feet(root, .2); for (const k of [-1, 1]) add(root, new THREE.CylinderGeometry(.04, .04, .22, 12), ORANGE, k * .2, .15, .06);
  }
  if (n === 5) { // ---- Pemburu Gorengan: burung api lincah, ikat kepala, wajan isi lilin merah-hijau
    const g = new THREE.Group(); g.rotation.x = .12; root.add(g);
    feet(root, .2); for (const k of [-1, 1]) add(root, new THREE.CylinderGeometry(.04, .04, .3, 12), ORANGE, k * .2, .18, .06);
    add(g, S(.55), '#E5533A', 0, .9, 0, [1, 1.12, .95]);
    add(g, S(.38), '#FFC9A8', 0, .8, .22, [1, 1.1, .65]);
    for (let i = 0; i < 5; i++) { const a = (i - 2) * .32; add(g, new THREE.ConeGeometry(.12 - Math.abs(i - 2) * .015, .5 - Math.abs(i - 2) * .08, 16), M(i % 2 ? '#FFB23A' : '#FF6A2A', { emissive: '#FF5A1A', emissiveIntensity: .25 }), Math.sin(a) * .25, 1.55 + Math.cos(a) * .05, -.05 - Math.abs(i - 2) * .03, [1, 1, 1], [-.35, 0, -a * .9]); }
    add(g, new THREE.TorusGeometry(.52, .06, 12, 48), '#FFFFFF', 0, 1.3, 0, [1, 1, .9], [Math.PI / 2 - .1, 0, 0]);
    for (const k of [-1, 1]) add(g, new THREE.BoxGeometry(.08, .32, .03), '#FFFFFF', -.38 + k * .06, 1.12, -.42, [1, 1, 1], [.4, 0, k * .3]);
    eyes(g, 1.08, .48, .16); beak(g, .96, .56);
    for (const k of [-1, 1]) add(g, new THREE.BoxGeometry(.16, .035, .03), NAVY, k * .16, 1.22, .5, [1, 1, 1], [0, 0, k * .35]);   // alis semangat
    add(g, S(.17), '#E5533A', -.55, .95, .1, [.45, 1, .8], [0, 0, .9]);
    const wok = new THREE.Group(); wok.position.set(.78, .82, .3); wok.rotation.set(.45, -.3, -.1); root.add(wok);
    add(wok, new THREE.SphereGeometry(.38, 48, 16, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2.6), M('#2E2E36', { metalness: .6, roughness: .35, side: THREE.DoubleSide }));
    add(wok, new THREE.CylinderGeometry(.03, .03, .5, 12), '#6A4A2E', .55, 0, 0, [1, 1, 1], [0, 0, Math.PI / 2]);
    add(wok, new THREE.CylinderGeometry(.33, .33, .02, 40), '#E8B04A', 0, -.12, 0);                          // minyak
    [[-.15, RED, .26], [-.02, '#3FAE5A', .18], [.11, RED, .3], [.22, RED, .14]].forEach(([x, c, h]) => { add(wok, new THREE.BoxGeometry(.08, h, .08), M(c, { emissive: c, emissiveIntensity: .2 }), x, -.1 + h / 2, 0); add(wok, new THREE.BoxGeometry(.015, h + .14, .015), '#2A2A2A', x, -.1 + h / 2, 0); });
    for (let i = 0; i < 6; i++) add(root, S(.03), M('#FFD36A', { emissive: '#FFB020', emissiveIntensity: .6 }), .78 + Math.sin(i * 2.1) * .3, 1.2 + (i % 3) * .1, .35 + Math.cos(i * 1.7) * .15);
    add(g, S(.17), '#E5533A', .5, .82, .32, [.45, 1, .8], [0, 0, -1.1]);
  }
  if (n === 6) { // ---- Legenda #MelekMarket: phoenix emas, halo, jubah berbintang
    const stars = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); g.fillStyle = '#1E2A4A'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#FFD86A'; for (let i = 0; i < 40; i++) { const x = (i * 97) % 256, y = (i * 61 + 30) % 256, r = 2 + (i % 3) * 2; g.beginPath(); for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, rr = k % 2 ? r * .45 : r; g.lineTo(x + Math.sin(a) * rr, y - Math.cos(a) * rr); } g.fill(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 2); return t; })();
    const cape = lathe([[.001, 1.6], [.45, 1.5], [.8, .9], [.95, .1], [.001, .1]], M('#FFFFFF', { map: stars, roughness: .6 }), root, 0, true); cape.position.z = -.15;
    add(root, new THREE.CylinderGeometry(.7, .8, .14, 48), GOLDM(), 0, .07, 0);                              // alas
    add(root, new THREE.CapsuleGeometry(.4, .55, 12, 32), GOLDM(), 0, .82, 0);
    add(root, S(.3), M('#FFF1C2', { metalness: .2, roughness: .35 }), 0, .78, .25, [1, 1.4, .55]);
    add(root, S(.34), GOLDM(), 0, 1.45, .05);
    eyes(root, 1.49, .35, .13, .85); beak(root, 1.37, .42, .9);
    for (let i = 0; i < 3; i++) add(root, new THREE.ConeGeometry(.06, .4 - i * .05, 16), M(i === 1 ? '#FF8A3A' : GOLD, { metalness: .5, roughness: .3 }), (i - 1) * .1, 1.87, -.05 - i * .05, [1, 1, 1], [-.3 - i * .15, 0, (i - 1) * -.4]);
    add(root, new THREE.TorusGeometry(.36, .035, 16, 60), M('#FFE27A', { emissive: '#FFC93A', emissiveIntensity: 1.4 }), 0, 2.15, -.05, [1, 1, 1], [Math.PI / 2.3, 0, 0]);
    for (const k of [-1, 1]) { const w = new THREE.Group(); w.position.set(k * .42, 1.02, -.05); w.rotation.set(0, k * -.35, k * .55); root.add(w);
      for (let i = 0; i < 5; i++) add(w, S(.2), M(i % 2 ? '#FF9A3A' : GOLD, { metalness: .45, roughness: .3 }), k * (.15 + i * .14), .15 + i * .1, -i * .03, [1.2, .32, .7], [0, 0, k * (.3 + i * .12)]); }
    for (let i = 0; i < 3; i++) add(root, S(.15), M(i === 1 ? '#FF6A2A' : GOLD, { metalness: .45, roughness: .3 }), (i - 1) * .22, .45, -.45, [.5, .5, 1.8], [.5, (i - 1) * .4, 0]);
    sparkle(root, -.9, 1.9, .3); sparkle(root, .95, 1.6, .3, .8); sparkle(root, .7, 2.3, 0, .6); sparkle(root, -.6, .6, .5, .7);
  }
  return root;
}

// Gaya D (dipilih Leo 22 Des): toon 3 tingkat + outline gelap (inverted hull, tebal tetap di view space).
export function toonify(THREE, root, width = 0.022) {
  const gt = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255]), 3, 1); gt.minFilter = gt.magFilter = THREE.NearestFilter; gt.needsUpdate = true;
  const outline = new THREE.MeshBasicMaterial({ color: '#141B30', side: THREE.BackSide });
  outline.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', `vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0); mvPosition.xyz += normalize(normalMatrix * normal) * ${width.toFixed(4)}; gl_Position = projectionMatrix * mvPosition;`); };
  const meshes = []; root.traverse(o => { if (o.isMesh) meshes.push(o); });
  for (const m of meshes) { const o = m.material;
    m.material = new THREE.MeshToonMaterial({ color: o.color, map: o.map, emissive: o.emissive, emissiveIntensity: o.emissiveIntensity, gradientMap: gt, side: o.side });
    m.receiveShadow = false; const h = new THREE.Mesh(m.geometry, outline); h.castShadow = false; m.add(h); }
  return root;
}
