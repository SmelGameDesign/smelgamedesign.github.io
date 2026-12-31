// Wortfilter für das Feedback-Feld (src/components/Feedback.astro). Sperrt nur Beleidigungen und derbe Wörter, harte Kritik soll durchkommen.
// Neues Wort: einfach in die Liste schreiben, klein, ä/ö/ü als a/o/u, ß als ss. Es zählen nur ganze Wörter, Endungen also extra eintragen.
// Absichtlich nicht drin: "dick" (deutsch), "bastard" (Bastardschwert), "damn", "crap", "idiot".
const words = `
fuck fucks fucked fucker fuckers fucking fuckin motherfucker motherfuckers motherfucking shit shits shitty shithead bullshit
bitch bitches asshole assholes arsehole arseholes dickhead dickheads cocksucker cunt cunts whore whores slut sluts wanker wankers twat twats
pussy retard retards retarded faggot faggots nigger niggers nigga niggas tranny kys
scheisse scheiss scheissspiel scheissdreck beschissen beschissene beschissener beschissenes arsch arschloch arschlocher arschgeige
hurensohn hurensohne hure huren nutte nutten schlampe schlampen fotze fotzen wichser wichsers wixer wixxer wichse missgeburt missgeburten
fick ficks ficken fickt ficker gefickt verfickt verfickte verfickter verficktes verpiss pisser drecksau dreckssau miststuck
spast spasti spasten schwuchtel schwuchteln kanake kanaken neger
`.trim().split(/\s+/);
const phrases = ['kill yourself', 'bring dich um', 'sieg heil', 'heil hitler'];

const like = { a: 'a4@', b: 'b8', e: 'e3', i: 'i1!|', l: 'l1|', o: 'o0', s: 's5$', t: 't7', u: 'uv' };
// sh1t, f*ck, fuuuck: ähnliche Zeichen, Sternchen und wiederholte Buchstaben zählen mit
const pattern = (word) => word.replace(/(.)\1*/g, (run, c) => `[${like[c] ?? c}*]{${run.length},}`);
const bad = new RegExp(`^(?:${words.map(pattern).join('|')})$`);

export function isRude(text) {
  const clean = text.toLowerCase().replace(/ß/g, 'ss').normalize('NFKD').replace(/[\u0300-\u036f\u200b-\u200d]/g, '').replace(/\*{6,}/g, '*****');
  const plain = ` ${clean.replace(/[^a-z]+/g, ' ')} `;
  if (phrases.some((p) => plain.includes(` ${p} `))) return true;
  const tokens = clean.split(/[\s,;:?()"'„“”‘’/\\<>[\]{}]+/)
    .map((t) => t.replace(/^[^a-z0-9@$*]+|[!.\-_|]+$/g, '').replace(/^(\*+)(.*?)\*+$/, '$2'));
  const spaced = tokens.map((t) => (t.length === 1 ? t : ' ')).join('').split(' '); // "f u c k"
  return [...tokens, ...spaced].some((t) =>
    /[a-z]/.test(t) && [t.replace(/[._-]/g, ''), ...t.split(/[._-]/)].some((p) => p.length <= 40 && /[a-z]/.test(p) && bad.test(p)));
}
