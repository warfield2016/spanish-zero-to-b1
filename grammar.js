// Language insights: how Spanish works, explained from English.
// ex: [spanish, english]; *word* is highlighted.
// Drills: {b: sentence, en, alt?, x?} builds the sentence from tiles (x = extra wrong tiles).
//         {c: sentence with ___, o: options (first is right), why}
window.GRAMMAR = [
{id:"drop", lv:"A1", t:"Drop the I", k:"The verb ending already says who",
 x:"English needs the I: I speak. Spanish puts the person in the ending, so hablo can only mean I speak. People leave yo out. Saying it adds stress: YO hablo, I'm the one who speaks.",
 tm:[["Verb ending","The last letters of a verb, which change to show who acts: habl-o, habl-as."]],
 ex:[["*Hablo* español.","I speak Spanish."],["*Vivimos* en Madrid.","We live in Madrid."],["¿*Tienes* hambre?","Are you hungry?"]],
 d:[{b:"Vivo en Madrid.",en:"I live in Madrid."},{b:"Hablamos inglés.",en:"We speak English."},{c:"___ en Lima. (I work)",o:["Trabajo","Trabaja","Trabajas"],why:"The -o ending means I: trabajo = I work."}]},

{id:"verbs6", lv:"A1", t:"One verb, six endings", k:"-o, -as, -a, -amos, -áis, -an",
 x:"Every regular verb is a stem plus an ending that says who. Take hablar, drop the -ar, add: hablo, hablas, habla, hablamos, habláis, hablan. For -er and -ir verbs the a becomes e: como, comes, come. -ir verbs keep their i for we: vivimos. Learn this one table and every regular verb in the app works. (Habláis is only used in Spain.)",
 tm:[["Conjugate","Change a verb's ending to match who is doing it."],["Stem","The verb minus -ar, -er or -ir: habl- in hablar."]],
 ex:[["*Hablo* poco.","I speak a little."],["¿*Hablas* inglés?","Do you speak English?"],["*Comemos* a las dos.","We eat at two."]],
 d:[{c:"Ella ___ español. (speaks)",o:["habla","hablo","hablas"],why:"The he/she ending is -a."},{c:"Nosotros ___ en Madrid. (live)",o:["vivimos","vivemos","viven"],why:"-ir verbs take -imos for we."},{c:"Ellos ___ mucho. (work)",o:["trabajan","trabajamos","trabaja"],why:"The they ending is -an."}]},

{id:"adj", lv:"A1", t:"The thing first, then the color", k:"la casa blanca: the house white",
 x:"English describes first: a white house. Spanish names the thing, then describes it: una casa blanca. A few short ones go in front, like bueno and grande, and grande shrinks to gran: un gran día.",
 ex:[["la casa *blanca*","the white house"],["un coche *rojo*","a red car"],["una *gran* ciudad","a great city"]],
 d:[{b:"Tengo un coche rojo.",en:"I have a red car."},{b:"Vivo en una casa blanca.",en:"I live in a white house."},{c:"Quiero ___. (a black coffee)",o:["un café negro","un negro café"],why:"The thing first, then the color."}]},

{id:"gender", lv:"A1", t:"Every word is he or she", k:"-o is usually el, -a is usually la",
 x:"Every noun is masculine or feminine, even a table. Words in -o are usually el, words in -a usually la, and the adjectives match: el gato negro, la casa negra. Exceptions you've met: el día, la mano, la foto.",
 ex:[["*el* libro *rojo*","the red book"],["*la* mesa *roja*","the red table"],["*los* gatos *negros*","the black cats"]],
 d:[{c:"___ casa es grande.",o:["La","El"],why:"casa ends in -a: la casa."},{c:"Las camisas son ___.",o:["blancas","blancos","blanca"],why:"Feminine and plural: -as."},{c:"___ día es largo.",o:["El","La"],why:"día is an exception: el día."}]},

{id:"neg", lv:"A1", t:"No goes in front", k:"No sé: I don't know",
 x:"English needs a helper: I don't know. Spanish just puts no in front of the verb: no sé. And the double negative is correct, even required: no veo nada, literally I don't see nothing.",
 ex:[["*No* sé.","I don't know."],["*No* tengo *nada*.","I don't have anything."],["*No* viene *nadie*.","Nobody is coming."]],
 d:[{b:"No tengo tiempo.",en:"I don't have time."},{b:"No veo nada.",en:"I don't see anything.",x:["algo"]},{c:"No quiero ___. (I don't want anything)",o:["nada","algo"],why:"After no, Spanish says nada, not algo."}]},

{id:"q", lv:"A1", t:"Questions don't flip", k:"Same order, new tone",
 x:"English questions need do or a swap: do you speak? Spanish can keep the order and raise the voice: ¿Hablas español? The upside-down ¿ tells you from the first word that a question is coming.",
 ex:[["¿*Hablas* español?","Do you speak Spanish?"],["¿Dónde *está* el baño?","Where's the bathroom?"],["¿Qué *quieres*?","What do you want?"]],
 d:[{b:"¿Dónde está el baño?",en:"Where's the bathroom?",alt:["¿El baño dónde está?"]},{b:"¿Tienes hambre?",en:"Are you hungry?"},{c:"¿___ vives? (Where do you live?)",o:["Dónde","Donde"],why:"Question words carry an accent: dónde, qué, cómo."}]},

{id:"stress", lv:"A1", t:"Read any word out loud", k:"An accent mark just flags an exception",
 x:"Spanish is spelled the way it sounds, and stress follows two rules. If a word ends in a vowel, n or s, stress the second-to-last syllable: CA-sa, HA-blan. Otherwise stress the last one: ha-BLAR, ciu-DAD. A word that breaks the rule wears an accent mark on the stressed vowel: ca-FÉ, MÚ-si-ca. That's all the mark means.",
 ex:[["*ca*sa · *ha*blan","Ends in a vowel, n or s: second-to-last"],["ha*blar* · ciu*dad*","Any other ending: last syllable"],["ca*fé* · *mú*sica","The accent marks the exception"]],
 d:[{c:"Where does hablamos take the stress?",s:"hablamos",o:["ha-BLA-mos","HA-bla-mos","ha-bla-MOS"],why:"It ends in s and has no accent: second-to-last."},{c:"Where does papel take the stress?",s:"papel",o:["pa-PEL","PA-pel"],why:"It ends in l, no accent: last syllable."},{c:"Why does árbol need an accent?",s:"árbol",o:["It ends in l but the stress is on ÁR","Because it's masculine","Because it's a noun"],why:"Ending in l means last-syllable stress. ÁR-bol breaks that, so it gets the mark."}]},

{id:"serestar", lv:"A1", t:"Two ways to be", k:"ser is what it is, estar is how or where it is",
 x:"English has one be. Spanish splits it. Ser is identity and lasting traits: soy profesor. Estar is states and places: estoy cansado, estoy en casa. A rough test: if it could change by tomorrow, it's probably estar. Where a person or thing is: always estar. (Events are the exception: la fiesta es en mi casa.)",
 ex:[["*Soy* de México.","I'm from Mexico."],["*Estoy* cansado.","I'm tired."],["Madrid *está* en España.","Madrid is in Spain."]],
 d:[{c:"___ de Colombia. (I'm from)",o:["Soy","Estoy"],why:"Where you're from is identity: ser."},{c:"El café ___ frío.",o:["está","es"],why:"Cold right now is a state: estar."},{c:"¿Dónde ___ el hotel?",o:["está","es"],why:"Location takes estar."},{b:"Estoy muy cansado.",en:"I'm very tired.",x:["soy"]}]},

{id:"hay", lv:"A1", t:"Hay: there is, there are", k:"One word for one or many",
 x:"English switches between there is and there are. Spanish says hay for both. It works in questions too: ¿Hay un banco cerca?",
 ex:[["*Hay* un problema.","There's a problem."],["*Hay* muchas personas.","There are a lot of people."],["¿*Hay* wifi?","Is there wifi?"]],
 d:[{b:"Hay un banco cerca.",en:"There's a bank nearby.",x:["está"]},{c:"___ tres hoteles en el pueblo.",o:["Hay","Son","Están"],why:"There are = hay, singular or plural."}]},

{id:"tener", lv:"A1", t:"You have hunger", k:"tener + noun for how you are",
 x:"English is hungry, thirsty, thirty years old. Spanish has them: tengo hambre (I have hunger), tengo sed, tengo treinta años. Soy treinta años is the classic mistake.",
 ex:[["*Tengo* hambre.","I'm hungry."],["*Tiene* veinte años.","She's twenty."],["*Tenemos* frío.","We're cold."]],
 d:[{b:"Tengo treinta años.",en:"I'm thirty years old.",x:["soy"]},{c:"___ sed. (I'm thirsty)",o:["Tengo","Estoy","Soy"],why:"Thirst is something you have: tengo sed."}]},

{id:"gustar", lv:"A2", t:"Gustar works backwards", k:"Me gusta el café: coffee pleases me",
 x:"In English you like the coffee. In Spanish the coffee does the pleasing: me gusta el café, coffee is pleasing to me. So the verb matches the thing you like: me gustan los libros, books please me.",
 ex:[["*Me gusta* el café.","I like coffee."],["*Me gustan* los perros.","I like dogs."],["¿*Te gusta* bailar?","Do you like dancing?"]],
 d:[{c:"Me ___ las películas de terror.",o:["gustan","gusta"],why:"películas is plural, so gustan."},{c:"___ gusta la música. (She likes)",o:["Le","Me","Te"],why:"le = to her. me = to me, te = to you."},{b:"Me gusta el café.",en:"I like coffee.",alt:["El café me gusta."]}]},

{id:"objpro", lv:"A2", t:"Small words jump ahead", k:"Lo veo: it I see",
 x:"English puts it after the verb: I see it. Spanish puts the small pronoun before the conjugated verb: lo veo, te quiero. With an infinitive you can also glue it on the end: voy a verlo.",
 tm:[["Pronoun","A small word standing in for a noun: lo (it), la (her), te (you)."],["Conjugated verb","A verb with a person ending: veo, vas."],["Infinitive","The dictionary form ending in -ar, -er or -ir: ver, to see."]],
 ex:[["*Lo* veo.","I see it."],["*Te* quiero.","I love you."],["Voy a llamar*la*.","I'm going to call her."]],
 d:[{b:"Te quiero mucho.",en:"I love you a lot."},{b:"No lo sé.",en:"I don't know."},{c:"¿El libro? ___ compré ayer.",o:["Lo","La","Le"],why:"libro is masculine: lo."}]},

{id:"a", lv:"A2", t:"The personal a", k:"Veo a María",
 x:"When a person receives the action, Spanish puts a in front of them: veo a María, I see María. Things don't get it: veo la casa. It has no English translation. It just marks a person.",
 ex:[["Visito *a* mi abuela.","I visit my grandmother."],["Llamo *a* Pedro.","I'm calling Pedro."],["Busco mi llave.","I'm looking for my key."]],
 d:[{c:"Conozco ___ tu hermano.",o:["a","(nothing)"],why:"Your brother is a person, so add a."},{c:"Veo ___ película.",o:["la","a la"],why:"A movie isn't a person: no a."},{b:"Visito a mi abuela.",en:"I visit my grandmother."}]},

{id:"stem", lv:"A2", t:"Why quiero, not quero", k:"e becomes ie, o becomes ue, only under stress",
 x:"Remember the stretched vowels in the A1 words (tierra, puerta)? The same thing happens inside verbs. When the stress lands on the stem's e or o, it stretches: querer → quiero, poder → puedo. With nosotros the stress moves to the ending, so nothing stretches: queremos, podemos. It's also why siete gives setenta.",
 tm:[["Stem","The verb minus -ar, -er or -ir: quer- in querer."]],
 ex:[["*quiero* · queremos","e → ie when stressed"],["*puedo* · podemos","o → ue when stressed"],["*duermo* · dormimos","dormir does it too"]],
 d:[{c:"Yo ___ un café. (want)",o:["quiero","quero"],why:"The stress is on the stem: e stretches to ie."},{c:"Nosotros ___ ir. (can)",o:["podemos","puedemos"],why:"With nosotros the stress sits on the ending, so no stretch."},{c:"¿___ bien? (Do you sleep)",o:["Duermes","Dormes"],why:"DUER-mes: stressed stem, o becomes ue."}]},

{id:"go", lv:"A2", t:"The -go club", k:"tengo, hago, pongo, salgo, digo, vengo",
 x:"Some of the most common verbs add a g in the I form: tener → tengo, hacer → hago, poner → pongo, salir → salgo, decir → digo, venir → vengo. The other forms go their own way (tienes, dices), but the I form always ends in -go. Learn the club as one group and you'll never say tieno.",
 ex:[["*Tengo* tiempo.","I have time."],["*Hago* la cena.","I'm making dinner."],["*Salgo* a las ocho.","I leave at eight."]],
 d:[{c:"Yo ___ la mesa. (set, from poner)",o:["pongo","pono"],why:"poner is in the -go club: pongo."},{c:"Yo no ___ nada. (say, from decir)",o:["digo","dico","dezo"],why:"decir → digo."},{b:"Vengo mañana.",en:"I'm coming tomorrow.",alt:["Mañana vengo."]}]},

{id:"ira", lv:"A2", t:"Going to = ir a", k:"Voy a comer: I'm going to eat",
 x:"Exactly like English going to: ir + a + infinitive. It's the easiest way to talk about the future, and the one people use most in conversation.",
 tm:[["Infinitive","The dictionary form ending in -ar, -er or -ir: comer, to eat."]],
 ex:[["*Voy a* comer.","I'm going to eat."],["*Vamos a* ver.","We'll see."],["¿Qué *vas a* hacer?","What are you going to do?"]],
 d:[{b:"Voy a llamar mañana.",en:"I'm going to call tomorrow.",alt:["Mañana voy a llamar."]},{b:"¿Qué vas a hacer?",en:"What are you going to do?"},{c:"Mañana ___ a viajar. (we're going)",o:["vamos","van","voy"],why:"We = vamos."}]},

{id:"ando", lv:"A2", t:"-ing means right now", k:"estar + -ando / -iendo",
 x:"Estoy comiendo = I'm eating, right now. English also uses -ing for plans: I'm leaving tomorrow. Spanish doesn't. For plans it uses the plain present: salgo mañana.",
 tm:[["Gerund","The -ando or -iendo form, like English -ing: hablando, comiendo."]],
 ex:[["*Estoy comiendo*.","I'm eating."],["¿Qué *estás haciendo*?","What are you doing?"],["*Salgo* mañana.","I'm leaving tomorrow."]],
 d:[{c:"Ahora ___. (I'm working)",o:["estoy trabajando","trabajando","soy trabajando"],why:"estar + -ando."},{c:"Mañana ___ a Lima. (I'm flying)",o:["vuelo","estoy volando"],why:"A plan for tomorrow: the plain present."},{b:"Estoy leyendo un libro.",en:"I'm reading a book."}]},

{id:"past2", lv:"A2", t:"Two past tenses", k:"Snapshot or background",
 x:"Spanish has two simple pasts. The preterite is a finished event, a snapshot: comí, I ate. The imperfect is background or habit, like English used to or was -ing: comía, I used to eat, I was eating. Stories mix them.",
 tm:[["Preterite","The past for finished events: hablé, comí."],["Imperfect","The past for background and habits: hablaba, comía."]],
 ex:[["Ayer *comí* paella.","Yesterday I ate paella."],["De niño *comía* mucho.","As a kid I used to eat a lot."],["*Leía* cuando *sonó* el teléfono.","I was reading when the phone rang."]],
 d:[{c:"Ayer ___ al cine. (I went)",o:["fui","iba"],why:"One finished event, yesterday: preterite."},{c:"De niño ___ al parque todos los días.",o:["iba","fui"],why:"A habit, used to: imperfect."},{c:"Llovía cuando ___ a casa. (I got)",o:["llegué","llegaba"],why:"The rain is the background. Arriving is the event."}]},

{id:"se", lv:"A2", t:"Verbs with a mirror", k:"Me llamo: I call myself",
 x:"Some verbs come with a mirror: you do them to yourself. Me llamo is I call myself. Me levanto, I raise myself, means I get up. The mirror word matches the person: me, te, se, nos.",
 tm:[["Reflexive verb","A verb you do to yourself. In the dictionary it ends in -se: levantarse."]],
 ex:[["*Me llamo* Ana.","My name is Ana."],["*Me levanto* a las siete.","I get up at seven."],["¿Cómo *te llamas*?","What's your name?"]],
 d:[{b:"Me levanto a las siete.",en:"I get up at seven.",alt:["A las siete me levanto."]},{c:"¿A qué hora ___ acuestas?",o:["te","me","se"],why:"The you form: te acuestas."},{c:"Nosotros ___ divertimos mucho.",o:["nos","se","os"],why:"nosotros pairs with nos."}]},

{id:"comp", lv:"A2", t:"More than, as ... as", k:"más ... que, tan ... como",
 x:"Spanish doesn't add -er. Bigger is más grande, more big. Less is menos. Equal is tan ... como: tan alto como yo. Four have their own word: mejor (better), peor (worse), mayor (older), menor (younger).",
 ex:[["Es *más* alto *que* yo.","He's taller than me."],["Es *menos* caro.","It's less expensive."],["Es *tan* alto *como* tú.","He's as tall as you."]],
 d:[{b:"Mi hermano es más alto que yo.",en:"My brother is taller than me."},{c:"Este café es ___ que el otro. (better)",o:["mejor","más bueno"],why:"Better is one word: mejor."},{c:"Ana es tan alta ___ Luis.",o:["como","que"],why:"tan pairs with como."}]},

{id:"su", lv:"A2", t:"Su does four jobs", k:"su = his, her, their, your",
 x:"English has his, her, their. Spanish says su for all of them, plus formal your, and context does the rest. If it's unclear, say it the long way: el coche de ella, her car. Mi, tu and su add -s for plural things: mis libros.",
 ex:[["*su* casa","his, her or their house"],["*mis* amigos","my friends"],["el coche *de ella*","her car"]],
 d:[{c:"___ hermanos viven en Quito. (My)",o:["Mis","Mi"],why:"Plural brothers, plural my: mis."},{c:"Ana y ___ novio. (her)",o:["su","sus","tu"],why:"One novio, so su."}]},

{id:"perf", lv:"B1", t:"Have done = haber + -ado", k:"He comido: I have eaten",
 x:"Just like English have + past participle. haber is the have, and -ado or -ido is the -ed: he trabajado, I have worked. Nothing goes between the two parts: lo he visto, never he lo visto.",
 tm:[["Past participle","The -ado or -ido form, English -ed: hablado, comido."]],
 ex:[["*He comido*.","I've eaten."],["¿*Has estado* en México?","Have you been to Mexico?"],["Lo *hemos visto*.","We've seen it."]],
 d:[{b:"Nunca he estado en México.",en:"I've never been to Mexico.",x:["tengo"]},{c:"¿___ comido? (Have you eaten?)",o:["Has","Tienes","Eres"],why:"The have of have done is haber, not tener."},{b:"Lo he visto.",en:"I've seen it."}]},

{id:"pluperf", lv:"B1", t:"Had done = había + -ado", k:"Ya había salido: he had already left",
 x:"Built just like English had + -ed. Take había, the past of haber, and add the -ado or -ido form: había comido, I had eaten. Use it for something that happened before another past moment: cuando llegué, ya se había ido, when I arrived, he had already gone.",
 tm:[["Past perfect","The had done form: an action finished before another past action."]],
 ex:[["Ya *había comido*.","I had already eaten."],["Cuando llegué, *se había ido*.","When I arrived, he had gone."],["Nunca *había visto* el mar.","I had never seen the sea."]],
 d:[{b:"Ya había comido.",en:"I had already eaten.",x:["tenía"]},{c:"Cuando llegamos, la película ya ___ empezado.",o:["había","ha","hay"],why:"Before another past moment: había + -ado."},{c:"Nunca ___ visto algo así. (I had)",o:["había","habían","tenía"],why:"I had: había. The have of had done is haber, never tener."}]},

{id:"fut", lv:"B1", t:"Will and would", k:"Add endings to the whole verb",
 x:"English adds will and would. Spanish glues an ending onto the full infinitive: hablar → hablaré (I will speak), hablaría (I would speak). Same endings for -ar, -er and -ir. A few common verbs shorten first: tener → tendré, hacer → haré, poder → podré.",
 tm:[["Conditional","The would form: hablaría, I would speak."]],
 ex:[["*Hablaré* con él.","I'll talk to him."],["*Comería* algo.","I'd eat something."],["¿*Vendrás* mañana?","Will you come tomorrow?"]],
 d:[{c:"Mañana ___ a mi madre. (I will call)",o:["llamaré","llamaría"],why:"Will is -é. Would is -ía."},{c:"Yo que tú, no lo ___. (wouldn't do)",o:["haría","haré"],why:"If I were you: would, so -ía."},{c:"¿Me ___ ayudar? (could you)",o:["podrías","podrás"],why:"Polite could: -ías."}]},

{id:"cmd", lv:"B1", t:"Telling people what to do", k:"The tú command is the he/she form",
 x:"To tell a friend to do something, use the he/she form of the present: él habla → ¡habla! (speak!), él come → ¡come! (eat!). Eight short ones are irregular: ven, di, sal, haz, ten, ve, pon, sé. To say don't, switch to the subjunctive: ¡no hables!",
 tm:[["Imperative","The command form: ¡habla!, ¡ven!"]],
 ex:[["¡*Habla* más despacio!","Speak more slowly!"],["*Ven* aquí.","Come here."],["¡No *hables*!","Don't talk!"]],
 d:[{c:"¡___ la puerta, por favor! (Open)",o:["Abre","Abres","Abrir"],why:"The tú command is the he/she form: abre."},{c:"___ aquí. (Come)",o:["Ven","Viene","Vienes"],why:"venir is one of the eight short ones: ven."},{c:"¡No ___! (Don't shout)",o:["grites","grita"],why:"Negative commands use the subjunctive: no grites."}]},

{id:"verbadv", lv:"B1", t:"Just, again, usually", k:"Verbs that do an adverb's job",
 x:"English adds a little word: I just ate, call again, I usually walk. Spanish uses a verb plus an infinitive: acabo de comer (I just ate), vuelve a llamar (call again), suelo caminar (I usually walk), dejé de fumar (I stopped smoking). And llevar counts time: llevo dos años aquí, I've been here for two years.",
 ex:[["*Acabo de* llegar.","I've just arrived."],["*Vuelve a* intentarlo.","Try again."],["*Suelo* cenar tarde.","I usually have dinner late."],["*Llevo* un año en Madrid.","I've been in Madrid for a year."]],
 d:[{c:"___ de comer. (I've just eaten)",o:["Acabo","Termino","Dejo"],why:"acabar de + infinitive = to have just done."},{c:"___ leer antes de dormir. (I usually)",o:["Suelo","Vuelvo","Acabo"],why:"soler + infinitive = usually."},{b:"Vuelve a llamar.",en:"Call again.",x:["otra"]},{c:"___ tres años estudiando español. (I've been)",o:["Llevo","Tengo","Hago"],why:"llevar + a length of time = I've been ... for."}]},

{id:"subj", lv:"B1", t:"The subjunctive", k:"Want + que + someone else",
 x:"English still has a trace of it: I insist that he be on time, not he is. Spanish uses it daily. When you want, hope, doubt or feel something about someone else's action, the next verb switches: quiero que vengas, I want you to come. The vowel flips: -ar verbs take e, -er and -ir verbs take a.",
 tm:[["Mood","How the speaker frames an action. The indicative states facts. The subjunctive covers wishes, doubts and things not yet real."]],
 ex:[["Quiero que *vengas*.","I want you to come."],["Espero que *estés* bien.","I hope you're well."],["Es importante que *hables* con ella.","It's important that you talk to her."]],
 d:[{c:"Quiero que tú ___ conmigo. (come)",o:["vengas","vienes"],why:"Wanting someone else to act: subjunctive."},{c:"Sé que ___ razón. (you're right)",o:["tienes","tengas"],why:"Knowing is certainty: the normal form."},{c:"Ojalá ___ sol mañana.",o:["haga","hace"],why:"Ojalá is a wish: always subjunctive."}]},

{id:"subj2", lv:"B1", t:"Words that always trigger it", k:"para que, antes de que, cuando + future",
 x:"Some connectors always pull the subjunctive, because the action hasn't happened yet: para que (so that), antes de que (before), sin que (without), a menos que (unless). Cuando does it only for the future: cuando llegues, llámame.",
 ex:[["Te lo digo *para que* lo *sepas*.","I'm telling you so you know."],["*Cuando llegues*, llámame.","When you arrive, call me."],["Vete *antes de que llueva*.","Go before it rains."]],
 d:[{c:"Cuando ___ a casa, te llamo. (I get)",o:["llegue","llego"],why:"Cuando about the future: subjunctive."},{c:"Cuando ___ a casa, siempre como. (I get)",o:["llego","llegue"],why:"A habit, not the future: the normal present."},{c:"Habla despacio para que te ___.",o:["entiendan","entienden"],why:"para que always takes the subjunctive."}]},

{id:"porpara", lv:"B1", t:"Por or para?", k:"para points ahead, por points back",
 x:"Both can mean for. Para points ahead, to a goal or deadline: para ti, para mañana. Por points back, to a cause or a route: gracias por todo, por la calle (along the street). Swaps take por: 10 euros por la camisa.",
 ex:[["Es *para* ti.","It's for you."],["Gracias *por* todo.","Thanks for everything."],["Caminamos *por* el parque.","We walked through the park."]],
 d:[{c:"Este regalo es ___ mi madre.",o:["para","por"],why:"The goal of the gift: para."},{c:"Gracias ___ tu ayuda.",o:["por","para"],why:"The cause of the thanks: por."},{c:"Estudio ___ ser médico.",o:["para","por"],why:"Purpose, in order to: para."},{c:"Pagué veinte euros ___ el libro.",o:["por","para"],why:"An exchange: por."}]},

{id:"impse", lv:"B1", t:"Se: nobody in particular", k:"Se habla español: Spanish is spoken",
 x:"English uses a passive or a vague you: Spanish is spoken here, how do you say...? Spanish uses se: se habla español, ¿cómo se dice...? The verb matches the thing: se venden casas, houses for sale.",
 tm:[["Impersonal","A sentence where no particular person does the action."]],
 ex:[["Aquí *se habla* español.","Spanish is spoken here."],["¿Cómo *se dice* 'bridge'?","How do you say 'bridge'?"],["*Se venden* pisos.","Apartments for sale."]],
 d:[{b:"¿Cómo se dice esto?",en:"How do you say this?",alt:["¿Esto cómo se dice?"]},{c:"Se ___ casas. (for sale)",o:["venden","vende"],why:"casas is plural, so venden."}]},

{id:"double", lv:"B1", t:"Two pronouns: se lo", k:"le + lo becomes se lo",
 x:"Give it to him: the to-whom comes first, then the it, both before the verb. But le lo sounds wrong to Spanish ears, so le turns into se: se lo doy, I give it to him.",
 tm:[["Direct object","What the action lands on: I give it."],["Indirect object","Who receives it: I give it to him."]],
 ex:[["*Te lo* doy.","I'll give it to you."],["*Se lo* dije.","I told him."],["¿*Me lo* explicas?","Can you explain it to me?"]],
 d:[{b:"Te lo doy.",en:"I'll give it to you.",x:["le"]},{c:"¿El libro? ___ di a Juan.",o:["Se lo","Le lo","Lo le"],why:"le + lo becomes se lo."},{b:"Se lo dije ayer.",en:"I told him yesterday.",alt:["Ayer se lo dije."]}]},

{id:"que", lv:"B1", t:"You can't drop que", k:"El libro que leo: the book (that) I read",
 x:"English drops that all the time: the book I'm reading, I think it's good. Spanish never drops que: el libro que leo, creo que es bueno.",
 tm:[["Relative clause","A mini-sentence that describes a noun: the book that I'm reading."]],
 ex:[["Creo *que* tienes razón.","I think you're right."],["La chica *que* conocí.","The girl I met."],["Dice *que* viene.","He says he's coming."]],
 d:[{b:"Creo que tienes razón.",en:"I think you're right."},{b:"El libro que leo es bueno.",en:"The book I'm reading is good."}]},

{id:"loque", lv:"B1", t:"Lo que: what", k:"Lo que quiero: what I want",
 x:"English what often means the thing that: what I need is sleep. Spanish spells it out: lo que, the thing that. Lo que necesito es dormir. Qué asks a question; lo que points to a thing.",
 tm:[["Relative pronoun","A word that points back to something: that, which, who."]],
 ex:[["No entiendo *lo que* dices.","I don't understand what you're saying."],["*Lo que* necesito es dormir.","What I need is sleep."],["Me gusta *lo que* haces.","I like what you do."]],
 d:[{c:"___ necesito es dormir.",o:["Lo que","Qué","Que"],why:"What = the thing that: lo que."},{b:"Me gusta lo que haces.",en:"I like what you do.",x:["qué"]},{c:"¿___ quieres? (a question)",o:["Qué","Lo que"],why:"A question asks with qué."}]},

{id:"report", lv:"B1", t:"He said that...", k:"Dijo que venía: the verb steps back",
 x:"English shifts the tense when you report what someone said: I'm coming → he said he was coming. Spanish does the same: vengo → dijo que venía. The present becomes the imperfect, and the future becomes the would form: iré → dijo que iría. And que can't be dropped.",
 tm:[["Reported speech","Telling what someone said without quoting them word for word."]],
 ex:[["Dijo que *venía*.","He said he was coming."],["Me dijo que *estaba* cansada.","She told me she was tired."],["Dijeron que *llamarían*.","They said they would call."]],
 d:[{c:"Dijo que ___ cansado. (He said: estoy cansado)",o:["estaba","está","estuvo"],why:"The present steps back to the imperfect: está → estaba."},{c:"Dijo que me ___. (He said: te llamaré)",o:["llamaría","llamará","llamaba"],why:"The future steps back to would: llamaré → llamaría."},{b:"Dijo que venía.",en:"He said he was coming.",x:["dice"]}]},

{id:"si", lv:"B1", t:"If sentences", k:"si + present, then the result",
 x:"Real conditions work like English: si tengo tiempo, te llamo (if I have time, I'll call you). Never put the future right after si. For unreal ones: si tuviera dinero, viajaría, if I had money I'd travel.",
 ex:[["*Si* llueve, no salgo.","If it rains, I'm not going out."],["*Si* tengo tiempo, te llamo.","If I have time, I'll call you."],["*Si* tuviera dinero, viajaría.","If I had money, I'd travel."]],
 d:[{c:"Si ___ tiempo, voy. (I have)",o:["tengo","tendré"],why:"Never the future right after si."},{c:"Si tuviera dinero, ___ un coche.",o:["compraría","compro"],why:"An unreal if: would, so -ía."}]},

{id:"impsubj", lv:"B1", t:"Past wishes", k:"Quería que vinieras: I wanted you to come",
 x:"When the wanting is in the past, the subjunctive moves to the past too: quiero que vengas → quería que vinieras. To build it, take the they form of the preterite, drop -ron and add -ra: tuvieron → tuviera, hablaron → hablara. It's also the form for unreal ifs: si tuviera tiempo, if I had time.",
 tm:[["Imperfect subjunctive","The past subjunctive: hablara, tuviera, fuera."]],
 ex:[["Quería que *vinieras*.","I wanted you to come."],["Me pidió que lo *ayudara*.","He asked me to help him."],["Ojalá *tuviera* más tiempo.","I wish I had more time."]],
 d:[{c:"Te pedí que me ___. (call)",o:["llamaras","llames","llamabas"],why:"The asking is in the past, so the subjunctive is too: llamaras."},{c:"Si ___ dinero, viajaría. (I had)",o:["tuviera","tengo","tenía"],why:"An unreal if takes the past subjunctive."},{b:"Quería que vinieras.",en:"I wanted you to come.",x:["vengas"]}]}
];
