// Puente word list. One line per word: spanish|english|how to remember|example|example in English
// An empty "how to remember" falls back to the session's trick.
window.SESSIONS = [
{t:"You already know these", k:"-tion becomes -ción", x:"English and Spanish both took these from Latin. Swap the ending and you're done. Bonus: every -ción word is feminine, so it's always la.", w:`
la nación|nation|nation → nación|Es una nación pequeña.|It's a small nation.
la información|information|information → información|Necesito más información.|I need more information.
la educación|education||
la situación|situation||La situación es difícil.|The situation is difficult.
la estación|station; season|station → estación. It also means season: four estaciones a year.|La estación está cerca.|The station is close.
la conversación|conversation||Una conversación en español.|A conversation in Spanish.
la decisión|decision|-sion works too: decision → decisión.|Es tu decisión.|It's your decision.
la televisión|television|-sion → -sión|
la atención|attention|¡Atención! is what signs shout.|Gracias por tu atención.|Thanks for your attention.
la opción|option||No hay otra opción.|There's no other option.
la acción|action||
la relación|relationship; relation||
la solución|solution||Hay una solución.|There's a solution.
la tradición|tradition||
la organización|organization||
la invitación|invitation||Gracias por la invitación.|Thanks for the invitation.
la habitación|room|habitation: the place you live in. In a hotel, ask for una habitación.|Una habitación para dos, por favor.|A room for two, please.
la lección|lesson|lesson and lección are the same Latin word. English just wore it down.|
la dirección|address; direction|direction → dirección. It also means your street address.|¿Cuál es tu dirección?|What's your address?
la profesión|profession||
`},
{t:"Hello", k:"Twenty phrases for your first day", x:"No ending trick here, just the words you'll say most. Most of them still hide an English cousin.", w:`
hola|hello|The h is silent: OH-la.|Hola, ¿qué tal?|Hi, how's it going?
adiós|goodbye|a Dios, "to God". English did the same: goodbye was "God be with ye".|Adiós, hasta mañana.|Bye, see you tomorrow.
gracias|thank you|gracias → grace, gratitude. Saying grace is giving thanks.|Muchas gracias.|Thanks a lot.
por favor|please|"For favor." Do me the favor.|Un café, por favor.|A coffee, please.
sí|yes|The accent matters. Without it, si means if.|Sí, claro.|Yes, of course.
no|no; not|Same word. It also means not: no sé = I don't know.|No, gracias.|No, thanks.
buenos días|good morning|bueno (bonus) + día. Literally "good days".|Buenos días, señora.|Good morning, ma'am.
buenas tardes|good afternoon|tarde → tardy. The late part of the day.|
buenas noches|good night; good evening|noche → nocturnal.|
perdón|sorry; excuse me|perdón → pardon. Pardon me.|Perdón, ¿dónde está el baño?|Excuse me, where's the bathroom?
lo siento|I'm sorry|Literally "I feel it". siento → sentiment.|Lo siento mucho.|I'm really sorry.
de nada|you're welcome|"Of nothing." English already borrowed nada.|—Gracias. —De nada.|"Thanks." "You're welcome."
¿qué tal?|how's it going?|Quick and casual. Answer: bien.|
bien|well; good|bien → benefit, benevolent.|Estoy bien.|I'm good.
mal|badly; bad|mal → malfunction, malware.|Hoy estoy mal.|I'm not doing well today.
mucho gusto|nice to meet you|"Much pleasure." English kept gusto for enthusiasm.|
me llamo|my name is|Literally "I call myself". llamar → clamor.|Me llamo Ana.|My name is Ana.
¿cómo estás?|how are you?|estar → state, status. How's your state?|
hasta luego|see you later|hasta = until, luego = later.|
bienvenido|welcome|bien + venido: "well come". Same build as English.|Bienvenido a Madrid.|Welcome to Madrid.
`},
{t:"Cities and qualities", k:"-ty becomes -dad", x:"city → ciudad, quality → calidad. Every -dad word is feminine too: la.", w:`
la ciudad|city|city → ciudad. Both come from Latin civitas. civic is a close cousin.|Vivo en una ciudad grande.|I live in a big city.
la universidad|university||
la realidad|reality||En realidad, no sé.|Actually, I don't know.
la verdad|truth|verity → verdad. A verdict is a "true saying".|Es verdad.|It's true.
la libertad|liberty; freedom||
la electricidad|electricity||
la oportunidad|opportunity||Es una buena oportunidad.|It's a good opportunity.
la comunidad|community||
la actividad|activity||
la sociedad|society||
la identidad|identity||
la calidad|quality|quality → calidad. Don't mix it up with cantidad.|
la cantidad|quantity; amount|quantity → cantidad. The qu softened to a c.|
la variedad|variety||
la curiosidad|curiosity||
la seguridad|security; safety|security → seguridad. The c softened to a g.|
la necesidad|need; necessity|necessity → necesidad.|
la velocidad|speed|velocity → velocidad.|
la Navidad|Christmas|nativity → Navidad. The birth.|¡Feliz Navidad!|Merry Christmas!
`},
{t:"People", k:"Family words with Latin roots", x:"Half of these hide inside English words you already use: paternal, spouse, germane.", w:`
el hombre|man|hombre comes from hominem → homicide. human is a close cousin.|Es un hombre alto.|He's a tall man.
la mujer|woman|No English cousin. Say moo-HAIR: the j is a throaty h.|La mujer es doctora.|The woman is a doctor.
el niño|child; boy|El Niño, the weather pattern, means "the boy". It shows up around Christmas. la niña = girl.|
el chico|boy; guy|la chica = girl. Both are casual.|
el amigo|friend|amigo → amicable. A female friend is la amiga.|Es mi amigo.|He's my friend.
la familia|family||Mi familia es grande.|My family is big.
el padre|father|padre → paternal, patriot.|
la madre|mother|madre → maternal.|
los padres|parents|Trick: padres means parents, not just fathers. The masculine plural covers mixed groups.|Mis padres viven en México.|My parents live in Mexico.
el hermano|brother|hermano comes from germanus, "same parents". English kept it as germane. la hermana = sister.|Tengo dos hermanos.|I have two siblings.
el abuelo|grandfather|la abuela = grandmother. Say ah-BWEH-lo.|
el esposo|husband|esposo → spouse. la esposa = wife.|
la gente|people|gente → gentry, gentle. It's singular in Spanish: la gente es...|La gente es simpática.|People are nice.
la persona|person||
el novio|boyfriend; groom|novio means "newly married". Same root as novel and novice. la novia = girlfriend or bride.|
el tío|uncle|la tía = aunt. In Spain, tío also means "dude".|
el primo|cousin|From primo hermano, "first sibling". Think primary.|
el bebé|baby|Stress the end: beh-BEH.|
`},
{t:"Numbers", k:"Numbers hiding in the calendar", x:"September was the 7th month of the old Roman year. siete = 7, ocho = 8 (October), nueve = 9 (November), diez = 10 (December).", w:`
cero|zero|Same word as zero. In Spain the c sounds like th: THEH-ro.|
uno|one|uno → unit, unique, union.|
dos|two|dos → duo, dual.|
tres|three|tres → trio, triple.|
cuatro|four|cuatro → quarter, quartet.|
cinco|five|Cinco de Mayo: the 5th of May.|
seis|six|seis → sextet. Say SAYSS.|
siete|seven|siete → September, the old 7th month.|
ocho|eight|ocho → October, and octopus: 8 arms.|
nueve|nine|nueve → November. Careful: nuevo means new.|
diez|ten|diez → December, decimal.|
once|eleven|Not "once". It's 11. Say OHN-seh.|
doce|twelve|doce → dozen.|
quince|fifteen|A quinceañera is a girl's 15th birthday party.|
veinte|twenty|veinte comes from Latin viginti, like vigesimal: counting in twenties.|Tengo veinte años.|I'm twenty.
treinta|thirty|tres + -inta. The tens end in -nta: treinta, cuarenta, cincuenta.|
cincuenta|fifty|Think cinco + -enta.|
cien|one hundred|cien → century, percent: per hundred.|
mil|one thousand|mil → millennium. A mile was 1,000 Roman paces.|
`},
{t:"How and what kind", k:"-ly becomes -mente, -ous becomes -oso", x:"Two endings, dozens of words. -oso describes things: famoso. -mente describes actions: rápidamente. With a feminine noun, -oso becomes -osa.", w:`
rápidamente|quickly|rapid + -mente = rapidly.|
finalmente|finally||
generalmente|generally; usually||Generalmente desayuno en casa.|I usually have breakfast at home.
exactamente|exactly||
totalmente|totally||
normalmente|normally||
realmente|really||
probablemente|probably||
famoso|famous||Es un actor famoso.|He's a famous actor.
delicioso|delicious||¡Qué delicioso!|So delicious!
nervioso|nervous||
curioso|curious||
generoso|generous||
furioso|furious||
misterioso|mysterious|mystery → misterio → misterioso. Spanish writes the y as i.|
precioso|precious; gorgeous|It also just means beautiful.|
maravilloso|marvelous; wonderful||
peligroso|dangerous|peril → peligro → peligroso: perilous.|Es peligroso.|It's dangerous.
`},
{t:"Verbs in disguise", k:"Strip -ar, -er, -ir and look inside", x:"Every Spanish verb ends in -ar, -er or -ir. That ending means \"to\". Take it off and English often appears: vivir → vivid.", w:`
ser|to be (what something is)|ser → essence. Use it for what something is: Soy Ana.|Soy de Canadá.|I'm from Canada.
estar|to be (how or where)|estar → state, status. Use it for states and places: Estoy cansado.|Estoy en el hotel.|I'm at the hotel.
tener|to have|tener → tenant: someone who holds a place.|Tengo un perro.|I have a dog.
ir|to go|ir → exit: "it goes out".|Voy al mercado.|I'm going to the market.
decir|to say|decir → dictate, diction, verdict.|¿Qué dices?|What are you saying?
poder|can; to be able|poder → power, potent.|¿Puedo pasar?|Can I come in?
querer|to want; to love|querer → query, quest: to seek.|Quiero un café.|I want a coffee.
saber|to know (facts)|saber → savvy.|No sé.|I don't know.
conocer|to know (people, places)|conocer → recognize, cognition.|¿Conoces a María?|Do you know María?
ver|to see|ver → vision, video.|Veo el mar.|I see the sea.
dar|to give|dar → data: "things given".|Dame agua, por favor.|Give me water, please.
venir|to come|venir → convene, event, venue.|¿Vienes a la fiesta?|Are you coming to the party?
comer|to eat|comer → comestible: edible.|Comemos a las dos.|We eat at two.
beber|to drink|beber → beverage.|Bebo agua.|I drink water.
vivir|to live|vivir → vivid, survive, revive.|Vivo en Madrid.|I live in Madrid.
dormir|to sleep|dormir → dormitory, dormant.|Duermo ocho horas.|I sleep eight hours.
leer|to read|leer → legible, lecture.|Leo un libro.|I'm reading a book.
pensar|to think|pensar → pensive.|Lo voy a pensar.|I'll think about it.
`},
{t:"The lost f", k:"Spanish h was once an f", x:"Old Spanish dropped the f at the start of many words and left a silent h. Put the f back and English appears.", w:`
hacer|to do; to make|hacer comes from facere → factory, fact.|¿Qué haces?|What are you doing?
hablar|to speak|hablar comes from fabulare → fable.|¿Hablas inglés?|Do you speak English?
el hijo|son|hijo comes from filius → filial. la hija = daughter.|Mi hijo tiene cinco años.|My son is five.
el hierro|iron|hierro comes from ferrum → ferrous, Fe on the periodic table.|
la harina|flour|harina comes from farina, like the cereal.|
el humo|smoke|humo comes from fumus → fumes.|
la hoja|leaf; sheet of paper|hoja comes from folium → foliage, folio.|Una hoja de papel.|A sheet of paper.
el horno|oven|horno comes from fornus → furnace.|
la hormiga|ant|hormiga comes from formica → formic acid, the ant's sting.|
el hambre|hunger|hambre comes from fames → famine. Tengo hambre = I'm hungry.|Tengo mucha hambre.|I'm very hungry.
el hilo|thread|hilo comes from filum → filament.|
el hongo|mushroom; fungus|hongo comes from fungus.|
hermoso|beautiful|hermoso comes from formosus, "shapely". Portuguese sailors named Taiwan Formosa.|
`},
{t:"Time", k:"The week is a solar system", x:"lunes = Moon day, like Monday. martes = Mars, miércoles = Mercury, jueves = Jupiter, viernes = Venus. Days are lowercase in Spanish.", w:`
el día|day|día → diary, dial. Masculine despite the -a: el día.|Buen día.|Good day.
la noche|night|noche → nocturnal.|Trabajo de noche.|I work at night.
la mañana|morning; tomorrow|mañana alone means tomorrow. la mañana is the morning. Mañana por la mañana = tomorrow morning.|
la tarde|afternoon; late|tarde → tardy. Llegas tarde = you're late.|Llegas tarde.|You're late.
hoy|today|Say OY. It rhymes with boy.|Hoy es lunes.|Today is Monday.
ayer|yesterday|Say ah-YEHR.|Ayer llovió.|It rained yesterday.
la semana|week|semana comes from septimana: a set of seven days.|La semana que viene.|Next week.
el mes|month|mes → semester: six months.|
la hora|hour; time|hora → hour. ¿Qué hora es? = what time is it?|¿Qué hora es?|What time is it?
el minuto|minute||
el lunes|Monday|lunes comes from luna, the Moon. Monday is Moon day too.|
el martes|Tuesday|martes comes from Mars, god of war → martial.|
el miércoles|Wednesday|miércoles comes from Mercury.|
el jueves|Thursday|jueves comes from Jove, another name for Jupiter → jovial.|
el viernes|Friday|viernes comes from Venus.|
el sábado|Saturday|sábado → Sabbath.|
el domingo|Sunday|domingo comes from dominus, "lord" → dominate. The Lord's day.|
siempre|always|siempre → semper. Semper Fi = always faithful.|
nunca|never|nunca comes from Latin numquam, "not ever".|
ahora|now|a + hora: "at this hour".|
antes|before|antes → ante-: antique, anterior.|
después|after; later|Say des-PWES. Después de comer = after eating.|
`},
{t:"Food", k:"Breakfast means un-fasting", x:"desayuno = des + ayuno: un-fast. English says break + fast. Same idea, two languages.", w:`
el desayuno|breakfast|des + ayuno: "un-fast". English break-fast is the same idea.|
el almuerzo|lunch|In Spain lunch is the big meal, often around 2 p.m.|
la cena|dinner|In Spain, dinner often starts after 9 p.m.|
la comida|food; meal|From comer, to eat.|
el agua|water|agua → aquarium, aqua. It's feminine but takes el: el agua fría.|Agua sin gas, por favor.|Still water, please.
el pan|bread|pan → pantry, and companion: "someone you share bread with".|
la leche|milk|leche comes from the Latin for milk → lactose.|Café con leche.|Coffee with milk.
el queso|cheese|queso comes from caseus → casein, the protein in cheese.|
la carne|meat|carne → carnivore, chili con carne.|
el pollo|chicken|pollo → poultry.|
el pescado|fish (to eat)|pescado → Pisces. A live fish is el pez.|
el arroz|rice|From Arabic ar-ruzz. Arroz con pollo = chicken and rice.|
la fruta|fruit||
la naranja|orange|Same Persian root, nārang. The n fell off on the way into Italian and French, so English got orange.|
la manzana|apple|It also means a city block.|
el tomate|tomato|From Nahuatl tomatl, through Spanish.|
la papa|potato|la patata in Spain.|
el azúcar|sugar|Arabic sukkar gave both azúcar and sugar.|
la sal|salt|sal → salary, which comes from the Latin for salt.|
el café|coffee; café|The drink and the place you drink it.|
el vino|wine|vino → wine, vineyard.|
la cerveza|beer|Brewer's yeast is Saccharomyces cerevisiae: "sugar fungus of beer".|Una cerveza, por favor.|A beer, please.
`},
{t:"Stretched vowels", k:"Spanish ie is often English e", x:"Latin e stretched to ie in Spanish. Shrink it back: tierra → terra → terrain. tiempo → tempo.", w:`
la tierra|land; earth|tierra → terrain, territory, terrestrial.|
el tiempo|time; weather|tiempo → tempo, temporary. ¿Qué tiempo hace? = what's the weather like?|No tengo tiempo.|I don't have time.
la piedra|stone|piedra comes from petra → petrify.|
la fiesta|party|fiesta → festival, feast.|
el diente|tooth|diente → dental, dentist.|
el viento|wind|viento → vent, ventilate.|
el cielo|sky; heaven|cielo → celestial.|
el hielo|ice|hielo comes from gelu → gelato, gelid.|
la sierra|mountain range; saw|sierra → serrated: a saw-tooth ridge.|
el pie|foot|pie → pedal, pedestrian.|
la siesta|nap|siesta comes from sexta hora, the sixth hour: noon.|
la tienda|shop; tent|tienda → tent. The word first meant a tent or awning.|
el invierno|winter|invierno → hibernate.|
`},
{t:"Home", k:"ll sounds like y", x:"llave = YAH-veh, calle = KAH-yeh. Learn the sound once and half the house opens up.", w:`
la casa|house; home|casa → casino: "little house".|Mi casa es tu casa.|My house is your house.
la ventana|window|ventana comes from viento: a hole for the wind. → vent.|Abre la ventana.|Open the window.
la mesa|table|A mesa in Arizona is a flat-topped mountain: a table.|
la silla|chair|Say SEE-ya.|
la cama|bed|No English cousin. Say KAH-ma.|
la cocina|kitchen; cooking|cocina → cuisine. Latin coquina also gave English kitchen.|
el baño|bathroom|¿Dónde está el baño? Learn this sentence first.|
la llave|key|llave comes from clavis → clavicle, the key-shaped bone. cl became ll.|
la calle|street|Say KAH-yeh.|Vivo en esta calle.|I live on this street.
la luz|light|luz → lucid.|
la pared|wall|pared → parietal, the bones that form the walls of your skull.|
el jardín|garden|jardín and garden share a Germanic root, through French jardin.|
el libro|book|libro → library: a room of libros.|
el espejo|mirror|espejo comes from speculum → speculate, "to look".|
el piso|floor; apartment (Spain)|In Spain, un piso is a flat. Primer piso = first floor.|
la foto|photo|Feminine: short for la fotografía.|
`},
{t:"More stretched vowels", k:"Spanish ue is often English o", x:"Same trick as ie. Latin o stretched to ue. Shrink it back: puerta → porta → portal.", w:`
la puerta|door|puerta → portal, porch.|Cierra la puerta.|Close the door.
el puerto|port|puerto → port. ue = o.|
nuevo|new|nuevo → novel, novice, innovate.|
la muerte|death|muerte → mortal. A mortgage is a "death pledge".|
fuerte|strong|fuerte → fort, fortress.|
el cuerpo|body|cuerpo → corporal, corpse.|
el fuego|fire|fuego comes from focus, Latin for hearth.|
el huevo|egg|huevo comes from ovum → oval.|
bueno|good|bueno → bonus, bona fide.|
el sueño|sleep; dream|sueño comes from somnus → insomnia.|
la cuenta|bill; account|cuenta → count, account.|La cuenta, por favor.|The check, please.
el cuello|neck|cuello comes from collum → collar.|
el juego|game|juego comes from jocus → joke, jocular.|
`},
{t:"Action verbs", k:"More verbs, same game", x:"Strip the -ar, -er or -ir. One new shift to watch: Latin cl became ll, so llamar → clamor and llave → clavicle.", w:`
abrir|to open|abrir → aperture.|La tienda abre a las nueve.|The shop opens at nine.
cerrar|to close|Roll the rr like a door slamming.|
aprender|to learn|aprender → apprentice, apprehend.|Quiero aprender español.|I want to learn Spanish.
enseñar|to teach; to show|en + seña, "put a sign in" → insignia.|
esperar|to wait; to hope|esperar → desperate: without hope.|Espera un momento.|Wait a moment.
ayudar|to help|ayudar comes from adjutare → aid.|¿Me ayudas?|Can you help me?
encontrar|to find; to meet|encontrar → encounter.|
viajar|to travel|viajar → voyage.|
salir|to go out; to leave|salir → sally forth. Exit signs say salida.|Salgo a las ocho.|I leave at eight.
llegar|to arrive|From Latin plicare. pl became ll, as in lleno (plenus, full) and llano (planus, flat).|
jugar|to play (a game)|jugar comes from jocari → joke, juggle.|
correr|to run|correr → courier, current.|
caminar|to walk|camino = road. El Camino de Santiago is a famous walk.|
cantar|to sing|cantar → chant, cantata.|
bailar|to dance|bailar → ball, the dance party.|
trabajar|to work|trabajar → travail, the old word for hard work.|
llamar|to call|llamar comes from clamare → clamor. cl became ll, like llave.|
gustar|to like|gustar → gusto, disgust. Me gusta = it pleases me.|Me gusta el café.|I like coffee.
comprar|to buy|comprar comes from comparare, the same word that gave compare.|Quiero comprar pan.|I want to buy bread.
pagar|to pay|pagar → pay.|
`},
{t:"Around town", k:"coche and coach are the same word", x:"Both come from Kocs, a Hungarian town that built carriages. Towns, banks and markets have stories like that.", w:`
el coche|car|coche → coach. Both come from Kocs, a Hungarian town known for carriages. Latin America says el carro.|
el tren|train||
el autobús|bus|auto + bus. People often just say el bus.|
el avión|plane|avión → aviation, avian.|
el aeropuerto|airport|aero + puerto. ue = o again.|
el hotel|hotel||
el banco|bank; bench|Banks began as money-changers' benches. Same word.|
el mercado|market|mercado → market, merchant, commerce.|
la iglesia|church|iglesia comes from ecclesia → ecclesiastical.|
el hospital|hospital|Stress the end: os-pee-TAL.|
la plaza|town square|plaza → place, piazza.|
el museo|museum||
el parque|park||
el restaurante|restaurant||
la playa|beach|Playa del Carmen = Carmen's beach. Say PLAH-ya.|
la derecha|right (side)|derecha → direct. derecho = straight ahead.|
la izquierda|left (side)|Probably from Basque, not Latin. No English cousin. Say eess-KYER-da.|
cerca|near|cerca → circa, circle: around.|
lejos|far|The opposite of cerca.|Está lejos.|It's far.
aquí|here|aquí = here, allí = there. The í takes the stress.|
allí|there|allí = there, aquí = here. The í takes the stress.|
`},
{t:"The squiggle", k:"ñ was once nn or gn", x:"Medieval scribes wrote nn as one n with a small mark on top to save space. The mark stayed. Put the n back: año → annual.", w:`
el año|year|año comes from annus → annual, anniversary. Keep the squiggle: ano means anus.|¿Cuántos años tienes?|How old are you?
el señor|Mr.; sir; gentleman|señor → senior.|
la señora|Mrs.; ma'am; lady|señora → senior, too.|
España|Spain|España comes from Hispania.|
el español|Spanish||Hablo un poco de español.|I speak a little Spanish.
la montaña|mountain||
la compañía|company||
la campaña|campaign||
el otoño|autumn|otoño comes from autumnus. mn became ñ.|
el daño|damage; harm|daño comes from damnum → damage, damn.|
pequeño|small|Say peh-KEH-nyo. ñ sounds like the ny in canyon, which comes from cañón.|
la piña|pineapple|piña colada. It looks like a pine cone, which is also piña.|
el cumpleaños|birthday|cumple + años: "completes years".|¡Feliz cumpleaños!|Happy birthday!
`},
{t:"Body", k:"Your body speaks Latin", x:"Doctors use the Latin, and Spanish kept it: ocular, nasal, manual.", w:`
la cabeza|head|cabeza → capital, decapitate.|Me duele la cabeza.|My head hurts.
el ojo|eye|ojo comes from oculus → ocular. ¡Ojo! also means "watch out".|
la nariz|nose|nariz → nasal.|
la boca|mouth|Boca Raton in Florida is named after an inlet: boca = mouth.|
la oreja|ear|oreja comes from auricula → auricle, the outer ear.|
la mano|hand|mano → manual, manicure. Feminine despite the -o: la mano.|
el brazo|arm|brazo → bracelet, and embrace: to put your arms around.|
el corazón|heart|corazón comes from cor → cordial, courage.|
la sangre|blood|sangre → sanguine.|
el pelo|hair|pelo comes from pilus → depilatory.|
el dedo|finger; toe|dedo comes from digitus → digit.|
la espalda|back|espalda comes from spatula, the shoulder blade.|
la pierna|leg|ie again. Latin perna meant a leg of ham.|
la rodilla|knee|rodilla comes from rotella, "little wheel": your kneecap. → rotate.|
el estómago|stomach|An e before s again: stomach → estómago.|
la piel|skin|piel comes from pellis → pellicle, a thin skin.|
la cara|face|Say KAH-ra. Not caro, which means expensive.|
`},
{t:"Describe it", k:"Adjectives come after the noun", x:"And they match it: el coche rojo, la casa roja. Most of these have English cousins.", w:`
grande|big|grande → grand.|Una casa grande.|A big house.
joven|young|joven → juvenile.|
viejo|old|viejo comes from vetulus. veteran is a cousin.|
alto|tall; high|alto → altitude, and alto, the high voice.|
bajo|short; low|bajo → bass, the low voice.|
corto|short (length)|corto → curt.|
caro|expensive|caro = dear. English dear also means both loved and costly.|Es muy caro.|It's very expensive.
barato|cheap|The opposite of caro.|
fácil|easy|fácil → facile.|
difícil|difficult||
feliz|happy|feliz → felicity.|
triste|sad|la tristeza = sadness.|
cansado|tired|descansar = to rest: to un-tire.|Estoy muy cansado.|I'm very tired.
rico|rich; delicious|Both meanings. La comida está rica = the food is delicious.|
pobre|poor|pobre → poverty.|
limpio|clean|limpio → limpid: clear.|
sucio|dirty|The opposite of limpio.|
caliente|hot|caliente → calorie.|
frío|cold|frío → frigid, fridge.|
lleno|full|lleno comes from plenus → plenty. pl became ll.|
vacío|empty|vacío → vacuum, vacant.|
abierto|open|From abrir, to open. Signs say abierto and cerrado.|
lento|slow|lento in sheet music means slowly.|
rápido|fast|rápido → rapid.|
`},
{t:"The extra e", k:"Spanish can't start with s + consonant", x:"So it adds an e in front: school → escuela, Spain → España, state → estado.", w:`
la escuela|school||Mis hijos van a la escuela.|My kids go to school.
el estudiante|student||
estudiar|to study||Estudio español.|I study Spanish.
el estado|state||
especial|special||
el espacio|space||
la estrella|star|estrella comes from stella → stellar.|
el estrés|stress||
la escena|scene||
el estilo|style||
escribir|to write|escribir → scribe, describe, script.|
el esquí|ski||
espectacular|spectacular||
el escándalo|scandal||
`},
{t:"Colors and clothes", k:"blanco gave English blank", x:"blank once meant white, like a blank page. Colors and clothes are full of borrowed words.", w:`
el color|color||
rojo|red|rojo comes from russeus → russet.|
azul|blue|azul → azure.|
verde|green|verde → verdant.|
amarillo|yellow|Say ah-mah-REE-yo.|
blanco|white|blanco → blank: once meant white, like a blank page.|
negro|black|Montenegro means black mountain.|
gris|gray|gris → grizzled: gray-haired.|
rosa|pink|rosa: the color of a rose.|
marrón|brown|marrón means chestnut, like marron glacé.|
la camisa|shirt|camisa → chemise.|
los pantalones|pants||
los zapatos|shoes|Say sah-PAH-tos.|
el vestido|dress|vestido → vest, vestment.|
la chaqueta|jacket|chaqueta → jacket, both through French jaquette.|
el sombrero|hat|sombrero comes from sombra, shade: the thing that makes shade. → somber.|
`},
{t:"Small words", k:"por qué or porque?", x:"por qué (two words, accent) = why: \"for what\". porque (one word) = because. These small words hold every sentence together.", w:`
qué|what||¿Qué es esto?|What's this?
quién|who||
dónde|where||¿Dónde vives?|Where do you live?
cuándo|when||
cómo|how||
por qué|why|"For what." Two words, with an accent.|
porque|because|One word, no accent.|
cuánto|how much|cuánto → quantity.|¿Cuánto cuesta?|How much is it?
cuál|which||
y|and|Pronounced like ee.|
o|or||
pero|but||
con|with|con carne: with meat.|
sin|without|sin → sans, sine qua non.|
para|for; in order to||
muy|very||
también|also; too|tan + bien: "as well". Same build as English.|Yo también.|Me too.
más|more|The opposite is menos.|
menos|less|menos → minus.|
todo|all; everything|todo → total.|
`},
{t:"Instant verbs", k:"-ate becomes -ar", x:"Drop the -ate, add -ar: celebrate → celebrar. Now it's a Spanish verb, and it works like hablar.", w:`
celebrar|to celebrate||
participar|to participate||
preparar|to prepare|-are works too: prepare → preparar.|
crear|to create||
comunicar|to communicate||
educar|to educate||
separar|to separate||
eliminar|to eliminate||
terminar|to finish|terminate → terminar. Used for everyday finishing.|¿Terminaste?|Are you done?
imaginar|to imagine||
necesitar|to need|necessitate → necesitar.|Necesito ayuda.|I need help.
usar|to use||
visitar|to visit||
cocinar|to cook|la cocina = kitchen.|
practicar|to practice||
reservar|to book; to reserve||
invitar|to invite||
importar|to matter; to import|No importa = it doesn't matter.|
`},
{t:"Nature", k:"The vaccine came from a cow", x:"vaca = cow. The first vaccine used cowpox, so the Latin for cow named it. Nature words are full of these.", w:`
el sol|sun|sol → solar.|Hace sol.|It's sunny.
la luna|moon|luna → lunar.|
el mar|sea|mar → marine.|
el río|river|Rio Grande = big river.|
el árbol|tree|árbol → arbor, arboretum.|
la flor|flower|flor → floral, florist.|
la lluvia|rain|lluvia comes from pluvia → pluvial. pl became ll.|
la nieve|snow|nieve → Nevada: "snowy". ie = e again.|
el aire|air||
la vaca|cow|vaca → vaccine. The first vaccine used cowpox.|
el caballo|horse|caballo → cavalry, cavalier.|
el perro|dog|No cousin. Roll the rr: PEH-rro.|
el gato|cat|gato and cat share a late Latin root, cattus.|
el pájaro|bird|Say PAH-ha-ro: the j is a throaty h.|
el pez|fish (alive)|pez → Pisces. On a plate it becomes pescado.|
el animal|animal||
la isla|island|isla → isle.|
el bosque|forest|bosque → bouquet, which first meant a little wood.|
`},
{t:"Money and work", k:"Money is named after a Roman temple", x:"moneda (coin) and money both come from Juno Moneta, whose temple in Rome housed the mint. dinero comes from the denarius, a Roman silver coin.", w:`
el dinero|money|dinero comes from denarius, a Roman coin.|No tengo dinero.|I don't have money.
la moneda|coin; currency|moneda and money: both from Juno Moneta, whose temple housed Rome's mint.|
el precio|price|precio → price, precious.|
la empresa|company|empresa → enterprise.|
el jefe|boss|jefe → chief, chef: "head".|
la oficina|office|office → oficina.|
el trabajo|job; work|From trabajar, to work.|
vender|to sell|vender → vendor, vending machine.|
gratis|free (no cost)|English borrowed it: gratis.|
el correo|mail; email|correo → courier, from correr: to run.|
la tarjeta|card|tarjeta de crédito = credit card.|
el teléfono|phone|telephone → teléfono.|
el móvil|cell phone (Spain)|el celular in Latin America.|
la computadora|computer|el ordenador in Spain.|
la contraseña|password|contra + seña: countersign.|
el mensaje|message||
la red|network; net|la red also means the internet.|
la pantalla|screen|It first meant a lampshade. Now it's any screen.|
`},
{t:"No change needed", k:"Some words don't change at all", x:"-al and -ble words are often spelled the same. Just say them the Spanish way: na-too-RAL, po-SEE-bleh. -ist becomes -ista.", w:`
normal|normal||
natural|natural||
ideal|ideal||
final|final; end|el final = the end.|
personal|personal||
social|social||
local|local||
central|central||
posible|possible||
imposible|impossible||
terrible|terrible||
horrible|horrible||
increíble|incredible||
el artista|artist|-ist → -ista. It's the same word for men and women: el or la artista.|
el turista|tourist|tourist → turista. -ist becomes -ista.|
el dentista|dentist||
el taxista|taxi driver||
el periodista|journalist|el periódico = newspaper.|
`},
{t:"Small but everywhere", k:"mucho is much, poco is a little", x:"Tiny words you'll hear in every conversation. Learn them once and they turn up all day.", w:`
hay|there is; there are|Say it like eye. One word for both: hay un gato, hay dos gatos.|Hay un problema.|There's a problem.
tener que|to have to|tener = to have, so tener que is have to.|Tengo que irme.|I have to go.
hay que|you have to; one must|No person: it's a general must.|Hay que esperar.|We have to wait.
mucho|a lot; much|much → mucho.|Te quiero mucho.|I love you a lot.
poco|not much; a little|Think poco a poco: little by little.|Hablo un poco de español.|I speak a little Spanish.
así|like this; like that|Así, así: so-so.|Hazlo así.|Do it like this.
ni|nor; not even|ni... ni... = neither... nor...|No tengo ni idea.|I have no idea.
aún|still; yet|With the accent it means still. Without it, aun means even.|Aún no ha llegado.|He still hasn't arrived.
jamás|never (ever)|Stronger than nunca: nunca jamás = never ever.|
anoche|last night|noche = night.|Anoche dormí mal.|I slept badly last night.
despacio|slowly|Más despacio, por favor: slower, please.|Habla más despacio, por favor.|Speak more slowly, please.
afuera|outside|fuera = out.|
adentro|inside|dentro = in.|
atrás|back; behind|hacia atrás = backwards.|
la suerte|luck|¡Buena suerte! = good luck.|¡Buena suerte!|Good luck!
la prisa|hurry; rush|tener prisa = to be in a hurry.|Tengo prisa.|I'm in a hurry.
el rato|a while|un rato = a little while.|Espera un rato.|Wait a little while.
la risa|laughter|reír = to laugh.|
la sonrisa|smile|risa (laughter) is inside: a quiet laugh.|
el abrazo|hug|brazo = arm: a hug is arms around someone.|Un abrazo.|A hug. (Also: love, at the end of a message.)
el apellido|last name; surname|appellation: what you're called.|¿Cuál es tu apellido?|What's your last name?
la llamada|call; phone call|llamar = to call.|
alegre|cheerful; happy|allegro in music: lively.|
loco|crazy|English borrowed it: loco.|¿Estás loco?|Are you crazy?
cenar|to have dinner|la cena = dinner.|Cenamos a las nueve.|We have dinner at nine.
`},
{t:"Words that lie", k:"False friends", x:"They look English. They're not. These are the ones that get people in trouble.", w:`
embarazada|pregnant|Not embarrassed. Embarrassed is avergonzado.|Mi hermana está embarazada.|My sister is pregnant.
el éxito|success|Not exit. Exit is la salida.|¡Mucho éxito!|Good luck!
la librería|bookstore|Not library. A library is la biblioteca.|
la biblioteca|library|biblio-, as in bibliography and Bible.|
la carpeta|folder|Not carpet. Carpet is la alfombra.|
la ropa|clothes|Not rope. Rope is la cuerda.|
largo|long|Not large. Large is grande.|
actual|current; present-day|Not actual. Actually is en realidad.|
sensible|sensitive|Not sensible. Sensible is sensato.|
molestar|to bother|Not molest. It just means to bother. ¿Te molesta? = does it bother you?|
la fábrica|factory|Not fabric. Fabric is la tela.|
asistir|to attend|asistir a clase = to attend class. To help is ayudar.|
recordar|to remember|Not record. To record is grabar.|
realizar|to carry out|Not realize. To realize is darse cuenta.|
el preservativo|condom|Not preservative. Food preservatives are conservantes.|
la decepción|disappointment|Not deception. Deception is el engaño.|
contestar|to answer|Not contest. ¿Puedes contestar? = can you answer?|
`}
];
