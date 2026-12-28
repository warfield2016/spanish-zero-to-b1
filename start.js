// "Start from zero": reading rules, then the first grammar, for someone who has never seen Spanish.
// Same shape as grammar.js, plus:
//   gr: group (read, base or mem)
//   tb: rows of [what you see, a word to hear, note]
// Kept apart from GRAMMAR so the insight counts and rewards of earlier learners don't move.
// Progress is stored under the id, like an insight, so ids must never change.
window.START = [
{id:"z-abc", gr:"read", t:"The alphabet", k:"27 letters, one sound each, almost",
 x:"You know all of them but one: ñ. The good news is that Spanish is read the way it's written, so after five short lessons you can read any word out loud. Tap each word and repeat it. Don't learn the letter names yet, only the sounds.",
 tb:[["A a","la casa","a in father"],["B b","el banco","b in boy"],["C c","la cena","k, or s before e and i"],["D d","el dedo","d, softer between vowels"],["E e","el elefante","e in met"],["F f","la familia","f in fun"],["G g","el gato","g in go, or a strong h before e and i"],["H h","el hombre","always silent"],["I i","la isla","ee in see"],["J j","el jamón","a strong h, from the throat"],["K k","el karate","k, only in borrowed words"],["L l","la luna","l in let"],["M m","la mano","m in man"],["N n","la noche","n in no"],["Ñ ñ","el niño","ny in canyon"],["O o","el ojo","o in for, short"],["P p","el pan","p, without a puff of air"],["Q q","el queso","k, always written qu"],["R r","caro","a quick tap, like tt in butter"],["S s","el sol","s in sun"],["T t","la taza","t, tongue on the teeth"],["U u","la uña","oo in moon"],["V v","el vino","the same as b"],["W w","el whisky","w, only in borrowed words"],["X x","el examen","ks"],["Y y","yo","y in yes"],["Z z","el zapato","s, or th in most of Spain"]],
 ex:[["*ñ* · el ni*ñ*o","The only letter English doesn't have"],["*h* · el *h*otel","Written, never said"]],
 d:[{c:"Which letter is never pronounced?",o:["h","j","ñ"],why:"hotel is read o-TEL."},{c:"Which letter sounds like ny in canyon?",o:["ñ","n","ll"],why:"niño: NEE-nyo."},{c:"Which two letters sound the same?",o:["b and v","g and j","m and n"],why:"vaca and boca start with the same sound."}]},

{id:"z-vow", gr:"read", t:"Five vowels that never change", k:"a, e, i, o, u: always short and clear",
 x:"English vowels slide: the o in go ends in a w sound. Spanish vowels don't move. Say them short, with the same sound in every word, stressed or not: a (father), e (met), i (see), o (for), u (moon). This one habit does more for your accent than anything else.",
 tb:[["a","la mañana","ma-NYA-na, three equal a's"],["e","el elefante","e-le-FAN-te, say the last e"],["i","la isla","EES-la"],["o","el ojo","O-ho, no w at the end"],["u","la luna","LOO-na"]],
 ex:[["la m*a*ñ*a*n*a*","the morning: every a is the same"],["n*o*che","night: NO-che, not no-chee"]],
 d:[{c:"How do you say leche?",s:"la leche",o:["LE-che","LEECH","LE-chee"],why:"Every vowel is said, and e is always e."},{c:"How do you say todo?",s:"todo",o:["TO-do","TO-dow","TOO-do"],why:"Both o's are the same, short and clean."},{c:"How do you say uno?",s:"uno",o:["OO-no","YOO-no","UN-o"],why:"u is always oo, never yoo."}]},

{id:"z-cg", gr:"read", t:"C, G, Z and Q", k:"e and i make c and g soft",
 x:"Before a, o, u the letters c and g are hard: casa, gato. Before e and i they go soft: cena starts with s, gente with a strong h. To keep the hard sound before e and i, Spanish slips in a silent u: queso (KE-so), guitarra (gee-TA-rra). Z always sounds like s in Latin America. In most of Spain, z and soft c sound like th in think.",
 tb:[["ca, co, cu","la casa","k"],["ce, ci","cinco","s, or th in Spain"],["que, qui","el queso","ke, ki: the u is silent"],["ga, go, gu","el gato","g in go"],["ge, gi","la gente","a strong h"],["gue, gui","la guitarra","ge, gi: the u is silent"],["güe, güi","la vergüenza","two dots: say the u"],["za, zo, zu","la plaza","s, or th in Spain"]],
 ex:[["la *c*asa · la *c*ena","k, then s"],["el *g*ato · la *g*ente","g, then a strong h"],["el *qu*eso · la *gu*itarra","silent u"]],
 d:[{c:"How do you read queso?",s:"el queso",o:["KE-so","KWE-so"],why:"In que and qui the u is silent."},{c:"How does gente start?",s:"la gente",o:["With a strong h","With g as in go","With j as in jeans"],why:"g before e or i is a strong h."},{c:"Which word starts with a k sound?",o:["casa","cena","cinco"],why:"c is hard before a, o and u."},{c:"How do you read guerra?",s:"la guerra",o:["GE-rra","GWE-rra","HE-rra"],why:"In gue and gui the u is silent and g stays hard."}]},

{id:"z-tricky", gr:"read", t:"H, J, LL, Ñ, V and R", k:"Six letters that fool beginners",
 x:"H is silent. J is a strong h from the throat. LL sounds like y in yes. Ñ is ny. B and V are the same sound. And R has two versions: a quick tap between vowels (pero) and a long roll when it's double or starts a word (perro, rojo). The roll changes the meaning: pero is but, perro is dog.",
 tb:[["h","el huevo","silent: WE-vo"],["j","el jamón","ha-MON, strong h"],["ll","la calle","KA-ye"],["ñ","el niño","NEE-nyo"],["v = b","la vaca","BA-ka"],["r","pero","one quick tap"],["rr, r-","el perro","a long roll"],["r-","rojo","a roll at the start too"]],
 ex:[["pe*r*o · pe*rr*o","but · dog"],["*h*ola","OH-la, no h"],["ca*ll*e","KA-ye"]],
 d:[{c:"How do you read calle?",s:"la calle",o:["KA-ye","KAL-le","KAL"],why:"ll sounds like y in yes."},{c:"Which word has the long rolled r?",s:"el perro",o:["perro","pero","caro"],why:"Double r is always rolled."},{c:"How do you read hola?",s:"hola",o:["OH-la","HO-la"],why:"h is always silent."},{c:"Which word starts with the same sound as banco?",o:["vino","pan","dedo"],why:"b and v sound the same."}]},

{id:"z-accent", gr:"read", t:"Where the stress falls", k:"Two rules, and a mark for the rest",
 x:"Does the word end in a vowel, n or s? Stress the second-to-last syllable: CA-sa, LU-nes. Any other ending? Stress the last one: ho-TEL, ciu-DAD. If you see a mark, forget the rules and stress that vowel: ca-FÉ, LÁ-piz. The mark can also tell twins apart: tú is you, tu is your; sí is yes, si is if.",
 tb:[["ends in a vowel","la mesa","ME-sa"],["ends in n or s","el lunes","LU-nes"],["other ending","el hotel","ho-TEL"],["other ending","la ciudad","ciu-DAD"],["has a mark","el café","ca-FÉ"],["has a mark","el árbol","ÁR-bol"],["has a mark","la música","MÚ-si-ca"]],
 ex:[["la *me*sa · el *lu*nes","vowel, n or s: second-to-last"],["el ho*tel* · la ciu*dad*","anything else: last"],["el ca*fé* · la *mú*sica","the mark wins"]],
 d:[{c:"Where is the stress in familia?",s:"la familia",o:["fa-MI-lia","fa-mi-LIA","FA-mi-lia"],why:"It ends in a vowel: second-to-last. ia counts as one syllable."},{c:"Where is the stress in papel?",s:"el papel",o:["pa-PEL","PA-pel"],why:"It ends in l: last syllable."},{c:"Where is the stress in música?",s:"la música",o:["MÚ-si-ca","mu-SI-ca","mu-si-CA"],why:"There is a mark, so it decides."},{c:"What does tú (with a mark) mean?",o:["you","your"],why:"tú = you, tu = your: tú y tu gato."}]},

{id:"z-gen", gr:"base", t:"El or la: gender", k:"Every thing is masculine or feminine",
 x:"Tables, books and cars all have a gender. It isn't about meaning, it's about the word. Most words in -o are masculine and take el. Most in -a are feminine and take la. A and an change too: un libro, una casa. Always learn a word together with its el or la, as if it were one word.",
 tb:[["-o → el","el libro","the book"],["-a → la","la casa","the house"],["-ción, -dad → la","la ciudad","the city"],["exception","la mano","the hand"],["exception","el día","the day"],["exception","el problema","the problem"]],
 ex:[["*el* gato · *un* gato","the cat · a cat"],["*la* casa · *una* casa","the house · a house"],["*la* mano · *el* día","the hand · the day: two to remember"]],
 d:[{c:"___ libro",o:["el","la"],why:"libro ends in -o: el libro."},{c:"___ mesa",o:["la","el"],why:"mesa ends in -a: la mesa."},{c:"Quiero ___ casa. (a house)",o:["una","un"],why:"casa is feminine: una casa."},{c:"___ día",o:["el","la"],why:"An exception: el día, as in ¡Buenos días!"}]},

{id:"z-plu", gr:"base", t:"One or many", k:"Vowel + s, consonant + es",
 x:"Add -s after a vowel: gato, gatos. Add -es after a consonant: hotel, hoteles. The little word in front changes too: el becomes los, la becomes las. And unlike in English, the describing word also gets its s: gatos negros, casas blancas.",
 ex:[["el gato → *los* gato*s*","the cat → the cats"],["la flor → *las* flor*es*","the flower → the flowers"],["los gato*s* negro*s*","the black cats"]],
 d:[{c:"el libro → los ___",s:"los libros",o:["libros","libroes","libro"],why:"It ends in a vowel: add -s."},{c:"el hotel → los ___",s:"los hoteles",o:["hoteles","hotels"],why:"It ends in a consonant: add -es."},{c:"___ casas",o:["las","los","la"],why:"casa is feminine, and there are many: las."},{b:"Los gatos negros.",en:"The black cats.",x:["negro"]}]},

{id:"z-who", gr:"base", t:"I, you, he, she", k:"yo, tú, él, ella, nosotros, ellos",
 x:"Yo is I, él is he, ella is she, nosotros is we. For you, Spanish has two levels: tú for friends, family and children, usted for strangers and older people. Several people are ustedes, and in Spain friends are vosotros. Ellos is they, ellas if all of them are women. You'll often hear none of these, because the verb already says who.",
 tb:[["I","yo","yo"],["you (friend)","tú","tú"],["he","él","él, with a mark"],["she","ella","E-ya"],["you (polite)","usted","takes the same verb form as he and she"],["we","nosotros","nosotras if all are women"],["you (several)","ustedes","vosotros among friends in Spain"],["they","ellos","ellas if all are women"]],
 ex:[["*Yo* soy Ana.","I'm Ana."],["*Tú* eres mi amigo.","You're my friend."],["*Ella* es mi hermana.","She's my sister."]],
 d:[{c:"Which one means we?",s:"nosotros",o:["nosotros","ellos","ustedes"],why:"nosotros = we."},{c:"You speak to an older stranger. Which you?",o:["usted","tú"],why:"usted is polite, tú is for friends."},{c:"How do you say she?",s:"ella",o:["ella","él","ellos"],why:"él = he, ella = she."}]},

{id:"z-ser", gr:"base", t:"I am: soy or estoy", k:"ser: who and what. estar: how and where",
 x:"Your first two verbs, and both mean to be. Ser says who or what someone is: soy Ana, soy médico, es una casa. Estar says how or where: estoy bien, estoy en casa. They're irregular because they're used all the time. Say each row out loud a few times.",
 tb:[["I am","soy","estoy"],["you are","eres","estás"],["he, she is","es","está"],["we are","somos","estamos"],["they are","son","están"]],
 ex:[["*Soy* Ana. *Soy* de Madrid.","I'm Ana. I'm from Madrid."],["*Estoy* bien, gracias.","I'm well, thank you."],["¿Dónde *está* el hotel?","Where is the hotel?"]],
 d:[{c:"___ médico. (I am)",o:["Soy","Estoy"],why:"What you are: ser."},{c:"___ en casa. (I am)",o:["Estoy","Soy"],why:"Where you are: estar."},{c:"Tú ___ mi amigo.",o:["eres","es","soy"],why:"With tú: eres."},{b:"Estoy bien, gracias.",en:"I'm well, thank you.",x:["soy"]}]},

{id:"z-verb", gr:"base", t:"Your first regular verbs", k:"hablar, comer, vivir",
 x:"The dictionary form ends in -ar, -er or -ir. Cut that ending and add a new one that says who. I: always -o: hablo, como, vivo. You: -as or -es: hablas, comes, vives. He, she: -a or -e: habla, come, vive. We: hablamos, comemos, vivimos. They: hablan, comen, viven. Learn the I and you forms first. They cover half of any conversation.",
 tb:[["I speak, eat, live","hablo","hablo, como, vivo"],["you","hablas","hablas, comes, vives"],["he, she","habla","habla, come, vive"],["we","hablamos","hablamos, comemos, vivimos"],["they","hablan","hablan, comen, viven"]],
 ex:[["*Hablo* un poco de español.","I speak a little Spanish."],["¿Dónde *vives*?","Where do you live?"],["*Comemos* en casa.","We eat at home."]],
 d:[{c:"Yo ___ español. (speak)",o:["hablo","hablas","habla"],why:"I: -o."},{c:"Tú ___ en Madrid. (live)",o:["vives","vivo","vive"],why:"You: -es for -er and -ir verbs."},{c:"Ella ___ pan. (eats)",o:["come","comes","como"],why:"He, she: -e for -er verbs."},{b:"Hablo un poco de español.",en:"I speak a little Spanish.",x:["hablas"]}]},

{id:"z-noq", gr:"base", t:"Say no and ask", k:"No + verb. ¿Question?",
 x:"To say no, put no in front of the verb: no hablo inglés. To ask, keep the same words and raise your voice: ¿Hablas inglés? A question opens with ¿ and closes with ?. Five words open most conversations: qué (what), quién (who), dónde (where), cuándo (when), cómo (how).",
 tb:[["what","qué","¿Qué es esto?"],["who","quién","¿Quién es?"],["where","dónde","¿Dónde está?"],["when","cuándo","¿Cuándo vienes?"],["how","cómo","¿Cómo estás?"],["how much","cuánto","¿Cuánto cuesta?"]],
 ex:[["*No* hablo inglés.","I don't speak English."],["¿Hablas español?","Do you speak Spanish?"],["¿*Cómo* estás?","How are you?"]],
 d:[{b:"No hablo inglés.",en:"I don't speak English."},{c:"¿___ está el hotel? (where)",o:["Dónde","Cuándo","Quién"],why:"dónde = where."},{c:"¿___ estás? (how)",o:["Cómo","Qué","Cuánto"],why:"¿Cómo estás? = How are you?"}]},

{id:"z-mem", gr:"mem", t:"How to remember words", k:"Endings turn English into Spanish",
 x:"You already own thousands of Spanish words. Learn the ending once and it works for hundreds: -tion becomes -ción, -ty becomes -dad, -ous becomes -oso. For the rest, three habits help. Learn each noun with its el or la. Say it out loud. And come back to it tomorrow, not ten times today: the app brings each word back just before you'd forget it.",
 tb:[["-tion → -ción","la situación","situation"],["-ty → -dad","la realidad","reality"],["-ous → -oso","famoso","famous"],["-ly → -mente","normalmente","normally"],["st- → est-","estudiar","to study"]],
 ex:[["informa*ción*","information"],["la reali*dad*","reality"],["fam*oso*","famous"]],
 d:[{c:"Guess: education in Spanish",s:"la educación",o:["la educación","el educado","la educadad"],why:"-tion becomes -ción, and it's always la."},{c:"Guess: university in Spanish",s:"la universidad",o:["la universidad","la universición","el universo"],why:"-ty becomes -dad."},{c:"What helps most?",o:["A few words every day, with reviews","A hundred words once a week"],why:"Memory likes short visits, spread over days."}]}
];
