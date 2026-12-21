/* Every fact the page shows lives in these word files, one family per file.
   Each entry grows from its parent p. word: 1 marks an ending the page lists under its language; main: 1 is the one its pin shows.
   c = kind of meaning, rec = reconstructed (never written down), loan = borrowed from the parent rather than inherited,
   at = [longitude, latitude] of the pin, y = when the map draws it (a rough guess where the sources give no date; "when" is what readers see).
   To add a family: copy a file, change the words, and add a script tag for it in index.html. */
const FAMILIES = [];
const P = { root: [43, 48], rome: [12.5, 41.9], ger: [10, 56], london: [-0.1, 51.5], paris: [2.3, 48.9], athens: [23.7, 38], norway: [8.5, 60.3], german: [10.5, 50.3], copen: [12.6, 55.7], celt: [13, 47.8], ireland: [-7.8, 53.2], wales: [-3.8, 52.4], finland: [25, 61.8], armenia: [44.5, 40.1], sweden: [16, 59.4], neth: [5.6, 52.3], spain: [-3.8, 40.3], greek: [23.7, 38], italy: [11.3, 44], romania: [25.3, 45.6], albania: [20, 41.1], punjab: [73.5, 31], portugal: [-8.4, 39.6], iceland: [-18.8, 64.9], scotland: [-4.8, 57.3], poland: [20, 52.1], russia: [37.6, 55.7], hattusa: [34.6, 40], delhi: [77.2, 28.6], catalonia: [1.9, 41.7] };

FAMILIES.push({
  id: 'tight', name: 'Tight', tease: 'anger, anxious, hangnail', short: 'tight',
  intro: 'About 5,500 years ago there was a word for “tight”. Follow it into 24 languages, from Iceland to India, and watch what each one made of it.',
  title: 'Where the tightness ended up',
  text: 'Again and again, in languages that weren’t copying each other, “narrow” turned into a feeling. On this map, only English took it as far as rage. Choose any word to follow its road.',
  /* kind: [short label, heading, color] */
  kinds: { narrow: ['narrow, tight', 'Still narrow', 'blue'], body: ['pain in the body', 'A pain in the body', 'green'], sorrow: ['sorrow, distress', 'Sorrow and distress', 'purple'], fear: ['worry, fear', 'Worry and fear', 'orange'], rage: ['rage', 'Rage', 'red'] },
  doubts: [
    ['What the root looked like', 'A Hittite word for “to tie”, <i>ḫamank-</i>, suggests it had an m where most dictionaries write an n.'],
    ['Which nail is in “hangnail”', 'Merriam-Webster says it began as a corn on the foot, named after an iron nail. Wiktionary says it was a painful fingernail from the start.'],
    ['When “anger” arrived', 'Anatoly Liberman finds it in the late 1100s, the Middle English Dictionary quotes a text from about 1250, and Merriam-Webster says the 1300s. The turn from grief to rage can’t be pinned to a year.'],
    ['When “angst” became English', 'George Eliot used it in 1849, but as a German word. Merriam-Webster’s first use is 1872, and Etymonline says 1944. It may have come from German, from Danish, or from both.'],
    ['Whether Armenian borrowed it', 'Old Armenian <i>anjuk</i> may come straight from the root. The scholar W. B. Henning thought it was borrowed from a cousin in Iranian instead.']],
  wiki: ['Reconstruction:Proto-Indo-European/h₂enǵʰ-', 'Reconstruction:Proto-Germanic/anguz', 'Reconstruction:Proto-Germanic/angazaz', 'Reconstruction:Proto-Germanic/angustiz', 'Reconstruction:Proto-Celtic/angus', 'Reconstruction:Proto-Slavic/ǫzъkъ', 'Reconstruction:Proto-Finnic/ahtas', 'anguish', 'anger', 'anxious', 'angst', 'hangnail', 'quinsy', 'angina', 'angustus', 'angustia', 'angoisse', 'angoscia', 'angústia', 'angosto', 'congoja', 'îngust', 'eng', 'angr', 'ånger', 'ångest', 'angur', 'ἄγχω', 'κυνάγχη', 'άγχος', 'cumung', 'cúng', 'cumhang', 'cyfyng', 'ing', 'ankštas', 'узкий', 'wąski', 'ahdas', 'ahdistus', 'ankea', 'ahas', 'ang', 'անձուկ', 'अंहस्'],
  links: [['Anatoly Liberman, OUP blog, on fear and anger (2018)', 'https://blog.oup.com/2018/06/etymology-emotional-few-remarks-fear/'], ['Middle English Dictionary: anger', 'https://quod.lib.umich.edu/m/middle-english-dictionary/dictionary/MED1600'], ['Merriam-Webster: hangnail', 'https://www.merriam-webster.com/dictionary/hangnail'], ['Dictionary.com: agnail', 'https://www.dictionary.com/browse/agnail'], ['Etymonline: angst', 'https://www.etymonline.com/word/angst'], ['Etymonline: anxious', 'https://www.etymonline.com/word/anxious'], ['Etymonline: quinsy', 'https://www.etymonline.com/word/quinsy'], ['Wikipedia: The Concept of Anxiety', 'https://en.wikipedia.org/wiki/The_Concept_of_Anxiety'], ['Angina pectoris, a history (PMC)', 'https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8858126/']],
  tree: {
  root: { y: -3500, when: 'About 3500 BC', at: P.root, lang: 'Proto-Indo-European', form: '*h₂enǵʰ-', mean: 'tight; to squeeze', c: 'narrow', rec: 1, note: 'Nobody wrote this language down. The star means the form was worked out by comparing its descendants. The steppe is the most widely accepted home for it, but not the only one proposed.' },

  /* Latin and its children */
  angustus: { p: 'root', y: -60, when: 'Classical Latin', at: P.rome, lang: 'Latin', form: 'angustus', mean: 'narrow', c: 'narrow', note: 'Said of roads, rooms and straits.' },
  angustia: { p: 'angustus', y: -50, when: 'Classical Latin', at: P.rome, lang: 'Latin', form: 'angustia', mean: 'narrowness; distress', c: 'narrow', note: 'In the plural it could be a mountain pass. The same word already covered being in a tight spot in life.' },
  oangoisse: { p: 'angustia', y: 1130, when: '1100s', at: P.paris, lang: 'Old French', form: 'angoisse', mean: 'worry, terror', c: 'sorrow', note: 'The narrow place has gone. Only the feeling is left.' },
  angwissh: { p: 'oangoisse', loan: 1, y: 1200, when: 'About 1200', at: P.london, lang: 'Middle English', form: 'angwissh', mean: 'suffering of body or mind', c: 'sorrow', note: 'It reached English through the French spoken in England after the Norman Conquest.' },
  anguish: { p: 'angwissh', word: 1, y: 2026, when: 'Today', at: P.london, lang: 'English', form: 'anguish', mean: 'extreme distress', c: 'sorrow', note: '' },
  angoisse: { p: 'oangoisse', word: 1, y: 1600, when: 'Today', at: P.paris, lang: 'French', form: 'angoisse', mean: 'dread, anxiety', c: 'fear', note: 'English kept “anguish” for agony. In French the same word leans toward anxiety.' },
  angoscia: { p: 'angustia', word: 1, y: 1200, when: 'Today', at: [11.3, 44], lang: 'Italian', form: 'angoscia', mean: 'anguish', c: 'sorrow', note: 'Worn down by centuries of speech. Italian later borrowed the Latin original again, as angustia.' },
  angustiapt: { p: 'angustia', loan: 1, word: 1, y: 1500, when: 'Today', at: [-8.4, 39.6], lang: 'Portuguese', form: 'angústia', mean: 'anguish, torment', c: 'sorrow', note: 'It looks so much like Latin because scholars took it straight from Latin books.' },
  angosto: { p: 'angustus', word: 1, y: 1000, when: 'Today', at: P.spain, lang: 'Spanish', form: 'angosto', mean: 'narrow', c: 'narrow', note: 'A street can still be angosta. Two thousand years on, the meaning has hardly moved.' },
  congustia: { p: 'angustus', y: 500, when: 'Late Latin', at: P.rome, lang: 'Late Latin', form: 'congustia', mean: 'a narrow pass', c: 'narrow', note: 'The same word with con- added in front.' },
  congoxa: { p: 'congustia', y: 1250, when: 'Middle Ages', at: [1.9, 41.7], lang: 'Old Catalan', form: 'congoxa', mean: 'anguish', c: 'sorrow', note: 'The mountain pass becomes a feeling once more.' },
  congoja: { p: 'congoxa', loan: 1, word: 1, y: 1420, when: 'Today', at: P.spain, lang: 'Spanish', form: 'congoja', mean: 'anguish, worry', c: 'sorrow', note: 'Spanish has both ends of the story: angosto for the narrow street, congoja for the feeling.' },
  ingust: { p: 'angustus', word: 1, y: 900, when: 'Today', at: [25.3, 45.6], lang: 'Romanian', form: 'îngust', mean: 'narrow; thin', c: 'narrow', note: 'Romanian grew up far from the other Latin languages, and kept the plain old meaning.' },
  lanxius: { p: 'root', y: -55, when: 'Classical Latin', at: P.rome, lang: 'Latin', form: 'ānxius', mean: 'troubled, uneasy', c: 'fear', note: 'From the verb angō, “to choke, to cause pain”. A worried person is one being squeezed.' },
  oldanxious: { p: 'lanxius', loan: 1, y: 1623, when: '1620s', at: P.london, lang: 'English', form: 'anxious', mean: 'troubled by uncertainty', c: 'fear', note: 'Borrowed straight from written Latin. The -ous ending is a disguise: it was reshaped to match words like “famous”.' },
  anxious: { p: 'oldanxious', word: 1, y: 2026, when: 'Today', at: P.london, lang: 'English', form: 'anxious', mean: 'worried; also eager', c: 'fear', note: '“Anxious to meet you” is a further drift, and some people still object to it.' },
  langina: { p: 'ankho', loan: 1, y: -45, when: 'Classical Latin', at: P.rome, lang: 'Latin', form: 'angina', mean: 'choking; a bad throat', c: 'body', note: 'Borrowed from the Greek for “a strangling”. In Latin, angina was in the throat.' },
  pectoris: { p: 'langina', loan: 1, y: 1768, when: '1768', at: P.london, lang: 'Medical Latin, in London', form: 'angina pectoris', mean: '“strangling of the chest”', c: 'body', note: 'William Heberden described the condition to the Royal College of Physicians and gave it this name. The squeezing moved from the throat to the chest.' },
  angina: { p: 'pectoris', word: 1, y: 2026, when: 'Today', at: P.london, lang: 'English', form: 'angina', mean: 'squeezing chest pain', c: 'body', note: '' },

  /* Germanic */
  anguz: { p: 'root', y: -500, when: 'About 500 BC', at: P.ger, lang: 'Proto-Germanic', form: '*anguz', mean: 'narrow, tight', c: 'narrow', rec: 1, note: 'It still simply means “narrow”.' },
  angustiz: { p: 'anguz', y: -490, when: 'About 500 BC', at: P.ger, lang: 'Proto-Germanic', form: '*angustiz', mean: 'narrowness; fear', c: 'fear', rec: 1, note: 'Built from the word for “narrow”. Latin made angustia from the same root, separately.' },
  angazaz: { p: 'root', y: -480, when: 'About 500 BC', at: P.ger, lang: 'Proto-Germanic', form: '*angazaz', mean: 'grief', c: 'sorrow', rec: 1, note: 'A sister of the word for “narrow”, and here the tightness is already grief.' },
  engi: { p: 'anguz', y: 800, when: 'About 800', at: P.german, lang: 'Old High German', form: 'engi', mean: 'narrow', c: 'narrow', note: '' },
  engde: { p: 'engi', word: 1, y: 1500, when: 'Today', at: P.german, lang: 'German', form: 'eng', mean: 'narrow, tight; close', c: 'narrow', note: 'Tight trousers are eng, and so are close friends.' },
  engnl: { p: 'anguz', word: 1, main: 1, y: 1150, when: 'Today', at: P.neth, lang: 'Dutch', form: 'eng', mean: 'scary, creepy', c: 'fear', note: 'It can still mean “narrow”, but a creepy film is een enge film. It is the same word as German eng.' },
  angust: { p: 'angustiz', y: 790, when: 'About 800', at: P.german, lang: 'Old High German', form: 'angust', mean: 'fear', c: 'fear', note: '' },
  angstde: { p: 'angust', word: 1, y: 1510, when: 'Today', at: P.german, lang: 'German', form: 'Angst', mean: 'fear', c: 'fear', note: 'The everyday word for being afraid, of spiders or of anything else.' },
  angstnl: { p: 'angustiz', word: 1, y: 1160, when: 'Today', at: P.neth, lang: 'Dutch', form: 'angst', mean: 'fear, fright', c: 'fear', note: 'Dutch reached fear by two separate paths: angst long ago, and then eng.' },
  angstda: { p: 'angust', loan: 1, word: 1, main: 1, y: 1350, when: 'Today', at: P.copen, lang: 'Danish', form: 'angst', mean: 'fear, dread', c: 'fear', note: 'Danish took the word from medieval German.' },
  kierkegaard: { p: 'angstda', y: 1844, when: '1844', at: P.copen, lang: 'Danish', form: 'Angest', mean: 'dread', c: 'fear', note: 'In Copenhagen, Kierkegaard published Begrebet Angest, about the dizziness of being free to choose. Its first English translation was called The Concept of Dread.' },
  bigangst: { p: 'kierkegaard', loan: 1, y: 1872, when: '1800s to 1940s', at: P.london, lang: 'English', form: 'Angst', mean: 'philosophical dread', c: 'fear', note: 'It came in with translated philosophy and psychology, from German as well as Danish. It was treated as a foreign word, with a capital A, until the 1940s.' },
  angst: { p: 'bigangst', word: 1, y: 2026, when: 'Today', at: P.london, lang: 'English', form: 'angst', mean: 'vague, restless worry', c: 'fear', note: '' },
  angnaegl: { p: 'anguz', y: 940, when: 'Before 950', at: [-2.8, 51], lang: 'Old English', form: 'angnægl', mean: 'a corn on the foot', c: 'body', note: 'Literally a “tight, painful nail”. By one account the nail was an iron one, because a hard corn looks like a nail’s head.' },
  agnail: { p: 'angnaegl', y: 1550, when: '1500s', at: P.london, lang: 'English', form: 'agnail', mean: 'soreness around a nail', c: 'body', note: 'People took the nail to be a fingernail, and the pain moved from the foot to the hand.' },
  hangnail: { p: 'agnail', word: 1, y: 1678, when: '1678 to today', at: P.london, lang: 'English', form: 'hangnail', mean: 'torn skin by a nail', c: 'body', note: 'Nobody recognized ang- any more. The skin does hang, so the word was changed to one that made sense.' },
  angr: { p: 'angazaz', y: 900, when: 'Viking Age', at: P.norway, lang: 'Old Norse', form: 'angr', mean: 'sorrow, affliction', c: 'sorrow', note: 'To a Viking, angr was mostly something that weighed on you.' },
  meanger: { p: 'angr', loan: 1, y: 1180, when: 'Late 1100s', at: [-0.4, 52.9], lang: 'Middle English', form: 'anger', mean: 'trouble, affliction', c: 'sorrow', note: 'It turns up in the Ormulum, a book of verse sermons from the part of England where Norse speakers had settled.' },
  wrath: { p: 'meanger', y: 1300, when: 'By the 1300s', at: P.london, lang: 'Middle English', form: 'anger', mean: 'ill will, wrath', c: 'rage', note: 'The feeling turns outward, from what hurts you to how you hit back.' },
  anger: { p: 'wrath', word: 1, main: 1, y: 2026, when: 'Today', at: P.london, lang: 'English', form: 'anger', mean: 'strong displeasure', c: 'rage', note: '' },
  angerse: { p: 'angr', word: 1, y: 1250, when: 'Today', at: P.sweden, lang: 'Swedish', form: 'ånger', mean: 'regret, remorse', c: 'sorrow', note: 'The same Norse word as English “anger”. The English turned it on other people, and the Swedes on themselves.' },
  angur: { p: 'angr', word: 1, y: 980, when: 'Today', at: [-18.8, 64.9], lang: 'Icelandic', form: 'angur', mean: 'sadness, grief', c: 'sorrow', note: 'Settlers carried it from Norway, and it still means just about what it meant to them.' },
  angist: { p: 'angustiz', y: 890, when: 'Viking Age', at: P.norway, lang: 'Old Norse', form: 'angist', mean: 'fear, anguish', c: 'fear', note: '' },
  angest: { p: 'angist', word: 1, y: 1260, when: 'Today', at: P.sweden, lang: 'Swedish', form: 'ångest', mean: 'strong anxiety; deep regret', c: 'fear', note: 'Ångest and ånger sound close and mean different things. They were already separate words 2,500 years ago.' },

  /* Greek */
  ankho: { p: 'root', y: -424, when: '424 BC', at: P.athens, lang: 'Ancient Greek', form: 'ἄγχω', say: 'ánkhō', mean: 'I strangle, squeeze', c: 'body', note: 'Used on stage by Aristophanes, about hands around a throat.' },
  kynankhe: { p: 'ankho', y: -400, when: 'About 400 BC', at: P.athens, lang: 'Ancient Greek', form: 'κυνάγχη', say: 'kynánkhē', mean: '“dog-strangling”: a sore throat', c: 'body', note: 'From kýōn, “dog”, and ánkhō. The same word was used for a dog collar.' },
  quinancia: { p: 'kynankhe', loan: 1, y: 1000, when: 'Middle Ages', at: P.rome, lang: 'Medieval Latin', form: 'quinancia', mean: 'throat infection', c: 'body', note: 'Medical Latin was written all over Europe, so the pin at Rome only stands for the language.' },
  quinencie: { p: 'quinancia', y: 1220, when: 'Middle Ages', at: P.paris, lang: 'Old French', form: 'quinencie', mean: 'throat infection', c: 'body', note: '' },
  quinesye: { p: 'quinencie', loan: 1, y: 1350, when: '1300s', at: P.london, lang: 'Middle English', form: 'quinesye', mean: 'severe sore throat', c: 'body', note: 'The dog has worn down to a “qu”, and the strangling to “-insy”.' },
  quinsy: { p: 'quinesye', word: 1, y: 2026, when: 'Today', at: P.london, lang: 'English', form: 'quinsy', mean: 'an abscess by the tonsil', c: 'body', note: '' },
  anchos: { p: 'ankho', word: 1, y: 1800, when: 'Today', at: P.athens, lang: 'Greek', form: 'άγχος', say: 'ánchos', mean: 'stress, anxiety', c: 'fear', note: 'The hands around the throat have become a deadline.' },

  /* Celtic */
  cangus: { p: 'root', y: -900, when: 'About 900 BC', at: P.celt, lang: 'Proto-Celtic', form: '*angus', mean: 'narrow', c: 'narrow', rec: 1, note: '' },
  komangus: { p: 'cangus', y: -890, when: 'About 900 BC', at: P.celt, lang: 'Proto-Celtic', form: '*komangus', mean: 'narrow', c: 'narrow', rec: 1, note: 'The same word with *kom-, “with”, on the front. That is the c- in the words below.' },
  cumung: { p: 'komangus', y: 800, when: 'About 800', at: P.ireland, lang: 'Old Irish', form: 'cumung', mean: 'narrow, constrained', c: 'narrow', note: 'It survives in notes that Irish monks wrote between the lines of their Latin books.' },
  cung: { p: 'cumung', word: 1, y: 1500, when: 'Today', at: P.ireland, lang: 'Irish', form: 'cúng', mean: 'narrow', c: 'narrow', note: 'Three syllables of Celtic squeezed into one. It used to be spelled cumhang.' },
  cumhang: { p: 'cumung', word: 1, y: 1000, when: 'Today', at: [-4.8, 57.3], lang: 'Scottish Gaelic', form: 'cumhang', mean: 'narrow; narrow-minded', c: 'narrow', note: 'It also names a ravine, just as the Latin did.' },
  cyfyng: { p: 'komangus', word: 1, y: 900, when: 'Today', at: P.wales, lang: 'Welsh', form: 'cyfyng', mean: 'narrow, restricted', c: 'narrow', note: 'Cyfyngder, built from it, is “distress”.' },
  ing: { p: 'cangus', word: 1, y: 880, when: 'Today', at: P.wales, lang: 'Welsh', form: 'ing', mean: 'anguish; agony', c: 'sorrow', note: 'Without the prefix, the old word for “narrow” turned into pure feeling. A Welsh proverb says a true friend is seen in ing.' },

  /* Baltic, Slavic, and the loans into Finnic */
  anzus: { p: 'root', y: -1500, when: 'About 1500 BC', at: [29, 53.5], lang: 'Proto-Balto-Slavic', form: '*anźus', mean: 'narrow, tight', c: 'narrow', rec: 1, note: 'The shared ancestor of the Baltic and Slavic languages.' },
  anstas: { p: 'anzus', y: -600, when: 'About 600 BC', at: [22.5, 56.3], lang: 'Baltic', form: '*anštas', mean: 'narrow', c: 'narrow', rec: 1, note: '' },
  ankstas: { p: 'anstas', word: 1, y: 900, when: 'Today', at: [24, 54.9], lang: 'Lithuanian', form: 'ankštas', mean: 'tight, of clothes', c: 'narrow', note: 'About as close to the old meaning as a living word gets.' },
  ahtas: { p: 'anstas', loan: 1, y: -200, when: 'About 200 BC', at: [29, 59.6], lang: 'Proto-Finnic', form: '*ahtas', mean: 'narrow, cramped', c: 'narrow', rec: 1, note: 'Here the word leaves its family. Finnish and Estonian aren’t related to the other languages on this map. They picked it up from Baltic neighbors.' },
  ahdas: { p: 'ahtas', word: 1, y: 700, when: 'Today', at: P.finland, lang: 'Finnish', form: 'ahdas', mean: 'narrow, cramped', c: 'narrow', note: 'Used of tight shoes, crowded rooms and thin wallets.' },
  ahdistus: { p: 'ahdas', word: 1, main: 1, y: 1600, when: 'Today', at: P.finland, lang: 'Finnish', form: 'ahdistus', mean: 'anxiety', c: 'fear', note: 'Finnish borrowed only the narrowness, then made the same leap to anxiety for itself.' },
  ankea: { p: 'anguz', loan: 1, word: 1, y: 400, when: 'Today', at: P.finland, lang: 'Finnish', form: 'ankea', mean: 'dreary, gloomy', c: 'sorrow', note: 'Probably a second loan, this time from early Norse speakers. It may instead have been formed inside Finnish.' },
  ahas: { p: 'ahtas', word: 1, y: 710, when: 'Today', at: [25.6, 58.6], lang: 'Estonian', form: 'ahas', mean: 'narrow', c: 'narrow', note: '' },
  ozuku: { p: 'anzus', y: 500, when: 'About 500', at: [27.5, 50.3], lang: 'Proto-Slavic', form: '*ǫzъkъ', mean: 'narrow, tight', c: 'narrow', rec: 1, note: 'Not a trace of fear in it. From Poland to Russia, the word stayed narrow.' },
  uzkij: { p: 'ozuku', word: 1, y: 1000, when: 'Today', at: [37.6, 55.7], lang: 'Russian', form: 'узкий', say: 'úzkij', mean: 'narrow', c: 'narrow', note: 'It hardly looks related any more, but it has kept the oldest meaning.' },
  waski: { p: 'ozuku', word: 1, y: 960, when: 'Today', at: [20, 52.1], lang: 'Polish', form: 'wąski', mean: 'narrow, tight', c: 'narrow', note: 'The hook under the ą marks a nasal vowel, the last echo of the old n.' },

  /* South and east */
  ang: { p: 'root', word: 1, y: 1400, when: 'Today', at: [20, 41.1], lang: 'Albanian', form: 'ang', mean: 'nightmare', c: 'fear', note: 'A dialect word, also used for the shapeless ghost that comes in dreams. Many cultures picture a nightmare as something pressing on you while you sleep.' },
  oanjuk: { p: 'root', y: 450, when: 'From the 400s', at: P.armenia, lang: 'Old Armenian', form: 'անձուկ', say: 'anjuk', mean: 'narrow; anxiety; a wish', c: 'narrow', note: 'One word for a mountain pass, for affliction, and for longing. It may have been inherited, or borrowed from an Iranian cousin.' },
  anjuk: { p: 'oanjuk', word: 1, y: 1500, when: 'Today', at: P.armenia, lang: 'Armenian', form: 'անձուկ', say: 'anjuk', mean: 'narrow; longed-for', c: 'narrow', note: 'Tightness became desire: something you ache for. English “anxious to meet you” went the same way.' },
  hanjhas: { p: 'root', y: -2000, when: 'About 2000 BC', at: [59, 51], lang: 'Proto-Indo-Iranian', form: '*Hánȷ́ʰas', mean: 'anxiety, fear', c: 'fear', rec: 1, note: 'Far to the east, and very early, tightness has already become fear.' },
  amhas: { p: 'hanjhas', word: 1, y: -1200, when: '1500 to 1000 BC', at: [73.5, 31], lang: 'Sanskrit', form: 'अंहस्', say: 'áṃhas', mean: 'anxiety, distress; sin', c: 'fear', note: 'Found in the Rigveda. These hymns are the oldest evidence on this map. In a later Indian language, Prakrit, it wore down to aṃha, “dirt”.' },
  azah: { p: 'hanjhas', word: 1, y: -900, when: 'Ancient Iran', at: [61.5, 35], lang: 'Avestan', form: 'ązah', mean: 'strangulation; distress', c: 'sorrow', note: 'From the language of the Zoroastrian scriptures, which are hard to date.' }
}
});
