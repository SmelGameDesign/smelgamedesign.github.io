// Wortfilter für das Feedback-Feld (src/components/Feedback.astro). Sperrt nur Beleidigungen und derbe Wörter, harte Kritik soll durchkommen.
// Neues Wort: einfach in die Liste schreiben, klein, ä/ö/ü als a/o/u, ß als ss. Es zählen nur ganze Wörter, Endungen also extra eintragen.
// Kraftwörter (swears) sind erlaubt, wenn der Satz nett gemeint ist: "holy shit, this is great". Beleidigungen (words) nie.
// Absichtlich nicht drin: "dick" (deutsch), "bastard" (Bastardschwert), "damn", "crap", "idiot".
const words = `
fucks fucker fuckers motherfucker motherfuckers shitty shithead bullshit
bitch bitches asshole assholes arsehole arseholes dickhead dickheads cocksucker cunt cunts whore whores slut sluts wanker wankers twat twats
pussy retard retards retarded faggot faggots nigger niggers nigga niggas tranny kys
scheissspiel scheissdreck beschissen beschissene beschissener beschissenes arsch arschloch arschlocher arschgeige
hurensohn hurensohne hure huren nutte nutten schlampe schlampen fotze fotzen wichser wichsers wixer wixxer wichse missgeburt missgeburten
fick ficks ficken fickt ficker gefickt verpiss pisser drecksau dreckssau miststuck
spast spasti spasten schwuchtel schwuchteln kanake kanaken neger
`.trim().split(/\s+/);
const swears = 'fuck fucked fucking fuckin motherfucking shit shits scheisse scheiss verfickt verfickte verfickter verficktes'.split(' ');
const phrases = ['piece of shit', 'stuck scheisse', 'kill yourself', 'bring dich um', 'sieg heil', 'heil hitler'];

const like = { a: 'a4@', b: 'b8', e: 'e3', i: 'i1!|', l: 'l1|', o: 'o0', s: 's5$', t: 't7', u: 'uv' };
// sh1t, f*ck, fuuuck: ähnliche Zeichen, Sternchen und wiederholte Buchstaben zählen mit
const pattern = (word) => word.replace(/(.)\1*/g, (run, c) => `[${like[c] ?? c}*]{${run.length},}`);
const list = (all) => new RegExp(`^(?:${all.map(pattern).join('|')})$`);
const bad = list(words);
const swear = list(swears);

// Nett gemeint = ein Lob, ohne Verneinung davor, ohne schlechtes Wort und nicht gegen jemanden gerichtet
const praise = '(?:great|good|awesome|amazing|cool|love|loved|loving|nice|fun|funny|best|beautiful|gorgeous|fantastic|brilliant|perfect|impressive|incredible|addictive|holy|is the shit|geil\\S*|toll\\S*|klasse|gut\\S*|schön\\S*|schoen\\S*|liebe|genial\\S*|beste\\S*|hammer|spitze|spaß|spass|(?:super|mega)(?! schei))';
const praised = new RegExp(` ${praise} `);
const negated = new RegExp(` (?:not|never|no|(?:isn|wasn|aren|don|doesn|didn) t|isnt|wasnt|dont|nicht|kein\\S*|nie)(?: \\S+){0,2} ${praise} `);
const negative = / (?:bad|boring|worst|ugly|hate|stupid|trash|garbage|awful|terrible|sucks?|schlecht\S*|langweilig\S*|mies\S*|hässlich\S*|hasse|dumm\S*|müll) /;
const aimed = / (?:fuck|fuk) (?:off|dich|(?:you|u)(?! (?:are|re|r|did|made|really|nailed) )) /;
function isKind(text) {
  const t = ` ${text.toLowerCase().normalize('NFC').replace(/[^a-zäöüß]+/g, ' ')} `.replace(/ (?:not|nicht) (?:bad|schlecht) /g, ' good ');
  return praised.test(t) && !negated.test(t) && !negative.test(t) && !aimed.test(t);
}

export function isRude(text) {
  const clean = text.toLowerCase().replace(/ß/g, 'ss').normalize('NFKD').replace(/[\u0300-\u036f\u200b-\u200d]/g, '').replace(/\*{6,}/g, '*****');
  const plain = ` ${clean.replace(/[^a-z]+/g, ' ')} `;
  if (phrases.some((p) => plain.includes(` ${p} `))) return true;
  const tokens = clean.split(/[\s,;:?()"'„“”‘’/\\<>[\]{}]+/)
    .map((t) => t.replace(/^[^a-z0-9@$*]+|[!.\-_|]+$/g, '').replace(/^(\*+)(.*?)\*+$/, '$2'));
  const spaced = tokens.map((t) => (t.length === 1 ? t : ' ')).join('').split(' '); // "f u c k"
  const parts = [...tokens, ...spaced].filter((t) => /[a-z]/.test(t))
    .flatMap((t) => [t.replace(/[._-]/g, ''), ...t.split(/[._-]/)]).filter((p) => p.length <= 40 && /[a-z]/.test(p));
  return parts.some((p) => bad.test(p)) || (parts.some((p) => swear.test(p)) && !isKind(text));
}
