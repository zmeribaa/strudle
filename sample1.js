const dbank = "tr909"
const sbank = "tr909"

setCps(140/60/4)

$: s("white!8").decay(sine.fast(2).mul(.3)).gain(.9).sometimesBy(.1, x =>  x.ply("2 | 4"))

$: s("bd").beat("0, 7.2, 10.2", 16).bank(dbank).n(irand(5).ribbon(200, 2))._punchcard()
$: s("sawtooth").note("<c2 c2 [eb2 f2] c2>").lpf(sine.range(400, 1200).slow(4)).lpq(3).gain(.6)
$: s("sawtooth").note("c1!16").gain(4).lpf(300).room(.2).decay(.8).lpf(400).room(.2)

// $: s("bd").beat("0, 5", 6).gain(2)

// $: s("sd").beat("3, 6",6).gain(2)

// $: s("hh!4").gain(5)

$: s("sd").beat("4, 12", 16).bank(dbank)._punchcard()
$: s("cp!16?".degradeBy(slider(0.423,0,1)).ribbon(19, 2)).gain(.2)._punchcard()