setcps(0.7);
const sbank = "tr909";

p1: n("0 2 4 6 7 6 4 2")
  .scale("<c3:major>/2")
  .s("supersaw")
  .distort(0.7)
  .superimpose((x) => x.detune("<0.5>"))
  .lpenv(perlin.slow(3).range(1, 4))
  .lpf(perlin.slow(2).range(100, 2000))
  .gain(0.3)._pianoroll();
p2: "<a1 e2>/8".clip(0.8).struct("x*8").s("supersaw").note()._pianoroll();
p3: s("sbd ~ ~ sbd")._pianoroll()
// $: s(" ~ bd ~ sd ~ ~ bd sd")
p4: s("cp!2").gain(.5)._pianoroll()
// p5: s("sd bd").color("purple").bank(sbank)._pianoroll()
// $: s(" ~ sbd ~ sd sd ~ sbd sd")

p6: s("white!8").color("red").decay(sine.fast(2).mul(.3)).gain(.5).sometimesBy(.1, x =>  x.ply("2 | 4"))._pianoroll()
p7: s("sin").note("<c3 c3 [eb2 f2] c3>").lpf(sine.range(400, 1200).slow(4)).lpq(3).gain(3)