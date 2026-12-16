import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type GameProps = { mission: (id: string) => void }

export type Category = 'examples' | 'groups' | 'reward' | 'language'

export type Lesson = { goal: string; plan: string[]; questions: string[]; subjects: string }

export type Game = {
  id: string
  title: string
  tagline: string
  category: Category
  color: string
  age: string
  missions: { id: string; text: string }[]
  learn: string
  realWorld: string
  /** Position on the city map, in % of its width and height. */
  spot: { x: number; y: number }
  lesson: Lesson
  Component: LazyExoticComponent<ComponentType<GameProps>>
}

export const CATEGORIES: { id: Category; title: string; text: string }[] = [
  { id: 'examples', title: 'Mokosi iš pavyzdžių', text: 'Parodai daug pavyzdžių su teisingu atsakymu, ir DI pats suranda taisyklę.' },
  { id: 'groups', title: 'Mokosi be atsakymų', text: 'Niekas nepasako teisingo atsakymo. DI pats randa, kas į ką panašu.' },
  { id: 'reward', title: 'Mokosi iš bandymų', text: 'DI bando, klysta, gauna taškų arba jų netenka ir kitą kartą elgiasi protingiau.' },
  { id: 'language', title: 'Mokosi iš teksto ir įpročių', text: 'DI skaičiuoja, kas dažniausiai būna toliau, ir taip spėja.' },
]

export const GAMES: Game[] = [
  {
    id: 'vaisiai',
    title: 'Vaisių rūšiuoklė',
    tagline: 'Išmokyk neuroninį tinklą atskirti obuolius nuo mėlynių.',
    category: 'examples',
    color: '#ff4d3d',
    age: '8+',
    missions: [
      { id: 'sort10', text: 'Sudėk bent 10 vaisių ir leisk tinklui juos visus surūšiuoti teisingai.' },
      { id: 'ring', text: 'Išspręsk galvosūkį „Žiedas“.' },
      { id: 'check', text: 'Išspręsk sunkiausią galvosūkį „Šachmatų lenta“.' },
    ],
    learn: 'Neuroninis tinklas kiekvieną treniruotės ratą truputį pakeičia savo jungčių stiprumą, kol spalvos lentoje ima atitikti vaisius.',
    realWorld: 'Taip pat mokomi tinklai, kurie el. pašte atskiria šlamštą nuo tikrų laiškų arba gydytojams padeda pastebėti ligas nuotraukose.',
    spot: { x: 10, y: 16.5 },
    lesson: {
      goal: 'Suprasti, kad neuroninis tinklas mokosi iš pavyzdžių su teisingais atsakymais ir palaipsniui keičia jungtis.',
      plan: ['5 min. Pokalbis: kaip jūs atskirtumėte obuolį nuo mėlynės? O kaip išmokytumėte kompiuterį?', '20 min. Mokiniai poromis deda vaisius ir stebi, kaip keičiasi spalvos. Išbando visus tris galvosūkius.', '15 min. Aptarimas: kodėl „Šachmatų lenta“ sunkiausia? Kas nutinka, kai pridedi vaisių netikėtoje vietoje?', '5 min. Apibendrinimas: DI nesuprato, kas yra obuolys, jis rado dėsningumą vietose.'],
      questions: ['Ar tinklas „žino“, kas yra obuolys?', 'Kodėl prireikia daug treniruočių ratų?', 'Kas atsitiktų, jei vaisių būtų labai mažai?'],
      subjects: 'Informatika, matematika (koordinatės)',
    },
    Component: lazy(() => import('./FruitSorter')),
  },
  {
    id: 'neuronas',
    title: 'Neurono sprendimas',
    tagline: 'Vienas neuronas sprendžia: eiti į parką ar ne?',
    category: 'examples',
    color: '#ffcc1a',
    age: '7+',
    missions: [
      { id: 'yes', text: 'Priversk neuroną pasakyti „taip“.' },
      { id: 'rain', text: 'Pakeisk svorius taip, kad einame į parką net lyjant.' },
      { id: 'lazy', text: 'Nustatyk tingiausią nuotaiką (−6) ir vis tiek gauk „taip“.' },
    ],
    learn: 'Neuronas padaugina kiekvieną užuominą iš jos svorio, viską sudeda ir pažiūri, ar suma didesnė už nulį. Mokymasis yra svorių keitimas.',
    realWorld: 'Didžiuliai DI modeliai sudaryti iš milijardų tokių mažų skaičiuoklių, sujungtų sluoksniais.',
    spot: { x: 29, y: 16.5 },
    lesson: {
      goal: 'Suprasti vieno neurono veikimą: įėjimai, svoriai, sudėtis ir sprendimas.',
      plan: ['5 min. Kaip jūs sprendžiate, ar eiti į lauką? Kokios priežastys svarbiausios?', '15 min. Mokiniai keičia užuominas ir svorius, ieško, kada neuronas sako „taip“.', '20 min. Grupėse sugalvoja savo neuroną kitam sprendimui (pvz., „ar valgyti ledus“) ir surašo svorius ant lapo.', '5 min. Apibendrinimas: mokymasis yra svorių keitimas.'],
      questions: ['Ką reiškia neigiamas svoris?', 'Kodėl skirtingiems žmonėms tinka skirtingi svoriai?', 'Kaip neuronas galėtų pats išmokti gerus svorius?'],
      subjects: 'Informatika, matematika (sudėtis, neigiami skaičiai)',
    },
    Component: lazy(() => import('./NeuronGame')),
  },
  {
    id: 'piesiniai',
    title: 'Piešinių robotas',
    tagline: 'Nupiešk, parodyk ir išmokyk robotą atpažinti piešinius.',
    category: 'examples',
    color: '#b9a8ff',
    age: '7+',
    missions: [
      { id: 'teach3', text: 'Nupiešk ir pridėk 3 savo pavyzdžius.' },
      { id: 'sure', text: 'Gauk spėjimą, kuriuo robotas tikras bent 85 %.' },
      { id: 'rename', text: 'Pervadink abi figūras, išmokyk naujų ir gauk spėjimą.' },
    ],
    learn: 'Robotas mato piešinį kaip 196 kvadratėlius. Kiekvienas kvadratėlis turi savo svorį, kuris rodo, už kurią figūrą jis „balsuoja“.',
    realWorld: 'Telefonai panašiai atpažįsta ranka rašytas raides, o paštas – adresus ant vokų.',
    spot: { x: 48, y: 16.5 },
    lesson: {
      goal: 'Suprasti, kad kompiuteris paveikslėlį mato kaip skaičių tinklelį ir atpažįsta pagal pavyzdžius.',
      plan: ['5 min. Parodykite paveikslėlį iš arti: jis sudarytas iš taškelių.', '20 min. Mokiniai moko robotą savo figūrų (pvz., saulės ir mėnulio), stebi „kur žiūri robotas“ žemėlapį.', '15 min. Aptarimas: kada robotas klysta? Kas padeda jam pagerėti?', '5 min. Apibendrinimas: daugiau ir įvairesnių pavyzdžių = geresnis atpažinimas.'],
      questions: ['Kodėl robotas kartais suklysta, kai piešinys nupieštas kampe?', 'Kiek pavyzdžių reikia, kad robotas gerai atpažintų?', 'Kur kasdien naudojamas vaizdų atpažinimas?'],
      subjects: 'Informatika, dailė',
    },
    Component: lazy(() => import('./DrawingRobot')),
  },
  {
    id: 'akys',
    title: 'Kaip DI mato',
    tagline: 'Pažiūrėk į paveikslėlį DI akimis: per mažus filtrus, kurie ieško linijų.',
    category: 'examples',
    color: '#46b3ff',
    age: '10+',
    missions: [
      { id: 'filters3', text: 'Išbandyk bent 3 skirtingus filtrus.' },
      { id: 'draw', text: 'Nupiešk savo paveikslėlį ir pažiūrėk, ką jame randa filtrai.' },
      { id: 'own', text: 'Pakeisk filtro skaičius taip, kad jis rastų stačias linijas.' },
    ],
    learn: 'Kompiuteriui paveikslėlis yra tik skaičių lentelė. Mažas filtras slenka per ją, daugina ir sudeda skaičius ir taip randa linijas, kampus ir kraštus.',
    realWorld: 'Telefono kamera taip randa veidus, automobiliai mato kelio juostas, o gydytojų programos ieško ligų požymių rentgeno nuotraukose. Ten filtrų tūkstančiai ir jų skaičius DI išmoksta pats.',
    spot: { x: 67, y: 16.5 },
    lesson: {
      goal: 'Suprasti, kad paveikslėlis kompiuteriui yra skaičiai, o atpažinimas prasideda nuo mažų filtrų, ieškančių linijų.',
      plan: ['5 min. Parodykite paveikslėlį per didelį priartinimą: kvadratėliai. Kaip kompiuteris galėtų „matyti“?', '15 min. Mokiniai išbando paruoštus filtrus ir piešia savo paveikslėlius.', '15 min. Poromis bando sukurti filtrą stačioms linijoms. Ant lentos suskaičiuokite vieno taško sumą rankomis.', '10 min. Aptarimas: kaip iš linijų gaunami kampai, akys, veidai?'],
      questions: ['Kodėl suliejimo filtras visus skaičius turi vienodus?', 'Ką reiškia neigiamas skaičius filtre?', 'Kaip DI galėtų pats išmokti gerus filtrus?'],
      subjects: 'Informatika, matematika (daugyba, sudėtis, neigiami skaičiai), dailė',
    },
    Component: lazy(() => import('./VisionFilters')),
  },
  {
    id: 'saliskumas',
    title: 'Šališkas robotas',
    tagline: 'Kodėl robotas juodą katę palaikė šunimi?',
    category: 'examples',
    color: '#ff8a3d',
    age: '9+',
    missions: [
      { id: 'found', text: 'Laikyk egzaminą ir rask, kur robotas klysta.' },
      { id: 'why', text: 'Atsakyk, kodėl robotas suklydo.' },
      { id: 'fix', text: 'Papildyk albumą, kad robotas išlaikytų egzaminą be klaidų.' },
    ],
    learn: 'DI išmoksta tik tai, kas yra jo pavyzdžiuose. Jei visos katės albume oranžinės, robotas nusprendžia, kad katė yra oranžinė. Tai vadinama šališkumu.',
    realWorld: 'Šališki duomenys gali padaryti DI neteisingą žmonėms: pavyzdžiui, veidų atpažinimas blogiau veikė žmonėms, kurių mokymo nuotraukose buvo mažiau.',
    spot: { x: 86, y: 16.5 },
    lesson: {
      goal: 'Suprasti, kad šališki mokymo duomenys sukuria šališką DI, ir kaip tai ištaisyti.',
      plan: ['5 min. Parodykite albumą ekrane. Ar mokiniai pastebi, kas keista?', '15 min. Mokiniai laiko egzaminą, randa klaidą ir atsako, kodėl ji įvyko.', '15 min. Mokiniai papildo albumą ir pasiekia egzaminą be klaidų.', '10 min. Diskusija: kur tikrame gyvenime DI gali būti neteisingas dėl duomenų?'],
      questions: ['Ar robotas „blogas“, ar kalti duomenys?', 'Kas atsakingas už tai, kad DI būtų teisingas?', 'Kokių pavyzdžių reikėtų DI, kuris atpažįsta visų klasės mokinių balsus?'],
      subjects: 'Etika, informatika, pilietiškumas',
    },
    Component: lazy(() => import('./BiasedRobot')),
  },
  {
    id: 'medis',
    title: '20 klausimų',
    tagline: 'Robis atspėja tavo gyvūną, o tu sukuri savo sprendimų medį.',
    category: 'examples',
    color: '#8bd450',
    age: '8+',
    missions: [
      { id: 'play', text: 'Leisk Robiui atspėti tavo sugalvotą gyvūną.' },
      { id: 'build', text: 'Sukurk medį, kuris atskiria visus 12 gyvūnų.' },
      { id: 'beat', text: 'Sukurk medį, kuriam reikia ne daugiau klausimų nei Robio medžiui.' },
    ],
    learn: 'Sprendimų medis užduoda klausimus „taip“ arba „ne“. Geras klausimas likusius variantus padalija kuo lygiau per pusę, todėl atsakymą pavyksta rasti greičiau.',
    realWorld: 'Sprendimų medžiai padeda bankams, gydytojams ir augalų atpažinimo programėlėms priimti sprendimus, kuriuos žmogus gali patikrinti.',
    spot: { x: 86, y: 37 },
    lesson: {
      goal: 'Suprasti sprendimų medį ir kodėl vieni klausimai naudingesni už kitus.',
      plan: ['5 min. Sužaiskite „20 klausimų“ su visa klase be kompiuterio.', '10 min. Mokiniai leidžia Robiui atspėti jų gyvūną.', '20 min. Poromis kuria savo medį ir lygina su Robio medžiu.', '10 min. Aptarimas: kokie klausimai buvo geriausi ir kodėl?'],
      questions: ['Kodėl klausimas „Ar tai katė?“ pradžioje nėra geras?', 'Kas nutinka, jei atsakai neteisingai?', 'Kur dar naudojami klausimų medžiai?'],
      subjects: 'Informatika, gamta ir žmogus, matematika (logika)',
    },
    Component: lazy(() => import('./AnimalTree')),
  },
  {
    id: 'spalvos',
    title: 'Spalvų grupės',
    tagline: 'DI pats suskirsto paveikslėlio spalvas į grupes.',
    category: 'groups',
    color: '#5ce1e6',
    age: '9+',
    missions: [
      { id: 'done', text: 'Grupuok spalvas, kol grupės nustoja keistis.' },
      { id: 'k2', text: 'Nupiešk paveikslėlį tik iš 2 spalvų.' },
      { id: 'k8', text: 'Nupiešk paveikslėlį iš 8 spalvų ir palygink su originalu.' },
    ],
    learn: 'Niekas DI nepasakė, kokios spalvos yra paveikslėlyje. Jis pats sugrupavo panašius taškelius ir kiekvienai grupei parinko vidutinę spalvą. Tai vadinama grupavimu (klasterizavimu).',
    realWorld: 'Taip parduotuvės suskirsto pirkėjus į grupes, o mokslininkai – žvaigždes ar ląsteles, kai niekas iš anksto nežino teisingų grupių.',
    spot: { x: 62, y: 37 },
    lesson: {
      goal: 'Suprasti mokymąsi be teisingų atsakymų: DI pats randa panašumų grupes.',
      plan: ['5 min. Paprašykite mokinių suskirstyti klasės daiktus į grupes nepasakant kriterijaus.', '20 min. Mokiniai grupuoja paveikslėlius su skirtingu grupių skaičiumi ir stebi žingsnius.', '15 min. Aptarimas: kiek spalvų užtenka, kad paveikslėlis būtų atpažįstamas?', '5 min. Apibendrinimas: grupavimas be atsakymų.'],
      questions: ['Kuo šis žaidimas skiriasi nuo vaisių rūšiuoklės?', 'Kodėl rezultatas priklauso nuo pradinių spalvų?', 'Kur naudinga grupuoti be teisingų atsakymų?'],
      subjects: 'Informatika, dailė (spalvos)',
    },
    Component: lazy(() => import('./ColorGroups')),
  },
  {
    id: 'zemelapis',
    title: 'Žodžių žemėlapis',
    tagline: 'Pamatyk, kaip DI paverčia žodžius skaičiais, ir spręsk žodžių matematiką.',
    category: 'groups',
    color: '#e08cff',
    age: '10+',
    missions: [
      { id: 'near', text: 'Paspausk bent 3 žodžius ir pažiūrėk, kurie jiems artimiausi.' },
      { id: 'axes', text: 'Pakeisk žemėlapio ašis ir pažiūrėk, kaip persitvarko žodžiai.' },
      { id: 'analogy', text: 'Teisingai išspręsk 3 žodžių galvosūkius.' },
    ],
    learn: 'Kiekvienas žodis paverčiamas skaičių sąrašu. Panašios reikšmės žodžiai gauna panašius skaičius, todėl atsiduria arti vienas kito.',
    realWorld: 'Pokalbių robotai, vertimo programos ir paieškos sistemos naudoja tokius žodžių skaičius. Tikri modeliai kiekvienam žodžiui turi šimtus skaičių, kuriuos išmoksta iš tekstų patys.',
    spot: { x: 40, y: 37 },
    lesson: {
      goal: 'Suprasti, kad DI žodžius laiko skaičiais ir kad panašumą galima išmatuoti atstumu.',
      plan: ['5 min. Klasė surašo 10 žodžių ir sugrupuoja juos ant lentos pagal panašumą.', '15 min. Mokiniai tyrinėja žemėlapį, keičia ašis ir ieško artimiausių žodžių.', '15 min. Galvosūkiai poromis. Kiekviena pora sugalvoja savo galvosūkį ir patikrina, ar DI jį išsprendžia.', '10 min. Aptarimas: kas nutinka, jei žodžių skaičiai neteisingi ar šališki?'],
      questions: ['Kodėl kačiukas yra arčiau šuniuko nei arbūzo?', 'Kokių skaičių trūksta, kad DI atskirtų obuolį nuo arbūzo?', 'Ar DI supranta žodžius taip, kaip mes?'],
      subjects: 'Lietuvių kalba, informatika, matematika (koordinatės)',
    },
    Component: lazy(() => import('./WordMap')),
  },
  {
    id: 'labirintas',
    title: 'Pelė labirinte',
    tagline: 'Pelė bando, klysta ir pati išmoksta rasti sūrį.',
    category: 'reward',
    color: '#19c48a',
    age: '8+',
    missions: [
      { id: 'learn', text: 'Išmokyk pelę rasti sūrį.' },
      { id: 'move', text: 'Perkelk sūrį kitur ir išmokyk pelę iš naujo.' },
      { id: 'cats', text: 'Pastatyk bent 3 kates ir vis tiek išmokyk pelę saugiai pasiekti sūrį.' },
    ],
    learn: 'Už sūrį pelė gauna +10 taškų, už katę −10, už kiekvieną žingsnį truputį praranda. Po daugybės bandymų ji įsimena, kurie ėjimai veda prie taškų.',
    realWorld: 'Taip mokomi robotai vaikščioti, o kompiuteriai – žaisti šachmatais ir kitais žaidimais geriau už žmones.',
    spot: { x: 15, y: 37 },
    lesson: {
      goal: 'Suprasti mokymąsi iš atlygio: bandymai, klaidos, taškai ir patirtis.',
      plan: ['5 min. Kaip jūs mokėtės važiuoti dviračiu? Ar kas nors pasakė kiekvieną judesį?', '20 min. Mokiniai stato labirintus, moko pelę ir stebi bandymų istoriją.', '15 min. Aptarimas: kodėl pradžioje pelė klysta? Kas pasikeičia, kai perkeli sūrį?', '5 min. Apibendrinimas: atlygis ir bausmė formuoja elgesį.'],
      questions: ['Kodėl pelė kartais specialiai bando naujus kelius?', 'Kas nutiktų, jei už kiekvieną žingsnį nebūtų baudžiama?', 'Kur dar taip mokomi robotai?'],
      subjects: 'Informatika, gamta ir žmogus (gyvūnų elgsena)',
    },
    Component: lazy(() => import('./MouseMaze')),
  },
  {
    id: 'raketos',
    title: 'Raketų evoliucija',
    tagline: 'Raketos keičiasi iš kartos į kartą, kol išmoksta nuskristi iki planetos.',
    category: 'reward',
    color: '#9b7bff',
    age: '9+',
    missions: [
      { id: 'reach', text: 'Sulauk kartos, kurioje bent viena raketa pasiekia planetą.' },
      { id: 'half', text: 'Pasiek, kad per vieną kartą planetą pasiektų bent pusė raketų.' },
      { id: 'maze', text: 'Išmokyk raketas praskristi labirintą.' },
    ],
    learn: 'Raketos nežino, kur skristi. Geriausiai pasirodžiusių raketų „genai“ sumaišomi, šiek tiek pakeičiami ir perduodami kitai kartai. Taip veikia genetiniai algoritmai, įkvėpti gamtos evoliucijos.',
    realWorld: 'Genetiniai algoritmai padėjo suprojektuoti palydovų antenas, tvarkaraščius ir lengvesnes lėktuvų dalis.',
    spot: { x: 15, y: 62 },
    lesson: {
      goal: 'Suprasti evoliucinį mokymąsi: atranka, genų maišymas ir mutacijos.',
      plan: ['5 min. Priminkite gamtos evoliuciją: kodėl išgyvena tinkamiausi?', '15 min. Paleiskite raketas klasės ekrane ir stebėkite pirmas 20 kartų.', '15 min. Mokiniai keičia mutacijų dydį ir trasas, užsirašo, kiek kartų reikia iki tikslo.', '10 min. Aptarimas: kodėl per daug ir per mažai mutacijų trukdo?'],
      questions: ['Ar raketos „galvoja“?', 'Kodėl geriausia raketa visada patenka į kitą kartą?', 'Kur dar galima taip „išauginti“ sprendimą?'],
      subjects: 'Biologija, informatika, fizika',
    },
    Component: lazy(() => import('./RocketEvolution')),
  },
  {
    id: 'kalnas',
    title: 'Rūke ant kalno',
    tagline: 'Padėk Robiui rūke surasti žemiausią vietą – taip mokosi neuroniniai tinklai.',
    category: 'reward',
    color: '#d9b382',
    age: '10+',
    missions: [
      { id: 'reach', text: 'Kalne „Dubuo“ nusileisk į dugną per 20 žingsnių.' },
      { id: 'jump', text: 'Nustatyk per didelį žingsnį ir pamatyk, kaip Robis peršoka duobę.' },
      { id: 'deep', text: 'Kalne „Dvi duobės“ surask giliausią vietą, ne bet kurią duobę.' },
    ],
    learn: 'Tinklas nemato visos savo klaidos iš karto, kaip Robis rūke nemato kalno. Jis tik jaučia, į kurią pusę klaida mažėja, ir žengia ta kryptimi. Žingsnio dydis vadinamas mokymosi greičiu.',
    realWorld: 'Šitaip, vadinamuoju gradientiniu nusileidimu, mokomi beveik visi šiuolaikiniai neuroniniai tinklai: nuo vaizdų atpažinimo iki pokalbių robotų.',
    spot: { x: 38, y: 62 },
    lesson: {
      goal: 'Suprasti, kad tinklas mokosi po truputį mažindamas klaidą ir kad per maži ar per dideli žingsniai trukdo.',
      plan: ['5 min. Žaidimas „karšta–šalta“: vienas mokinys užrištomis akimis ieško daikto pagal užuominas.', '15 min. Mokiniai leidžia Robį visuose kalnuose ir užsirašo, per kiek žingsnių pasiekė dugną.', '15 min. Eksperimentas su žingsnio dydžiu: kas nutinka su labai mažu ir labai dideliu? Kodėl Robis įstringa?', '10 min. Aptarimas: ką tai sako apie tai, kaip mokosi DI ir kaip mokomės mes?'],
      questions: ['Kodėl Robis kartais įstringa ne žemiausioje vietoje?', 'Kas geriau: maži ar dideli žingsniai?', 'Ką neuroniniam tinklui reiškia „aukštis“?'],
      subjects: 'Matematika (funkcijos, grafikai), informatika, fizika',
    },
    Component: lazy(() => import('./FoggyHill')),
  },
  {
    id: 'akmuo',
    title: 'Akmuo, žirklės, popierius',
    tagline: 'Žaisk prieš DI, kuris mokosi tavo įpročių.',
    category: 'language',
    color: '#2b4cff',
    age: '7+',
    missions: [
      { id: 'play10', text: 'Sužaisk 10 raundų.' },
      { id: 'caught', text: 'Pažiūrėk, kaip DI tave perpranta: jis laimi bent 10 iš paskutinių 20 raundų.' },
      { id: 'random', text: 'Po 30 raundų turėk daugiau pergalių nei DI.' },
    ],
    learn: 'DI įsimena, ką dažniausiai renkiesi po tam tikrų ėjimų, ir parenka tai, kas tą ėjimą įveikia. Kuo labiau kartojiesi, tuo lengviau tave atspėti.',
    realWorld: 'Vaizdo įrašų ir muzikos programėlės panašiai iš tavo įpročių spėja, ką norėsi žiūrėti ar klausyti toliau.',
    spot: { x: 62, y: 62 },
    lesson: {
      goal: 'Suprasti, kad DI spėja ateitį iš praeities duomenų ir kad nuspėjamas elgesys lengvai atspėjamas.',
      plan: ['5 min. Ar įmanoma žaisti visiškai atsitiktinai?', '15 min. Kiekvienas sužaidžia bent 30 raundų ir užsirašo rezultatą.', '20 min. Klasė palygina rezultatus: kas laimėjo daugiau už DI ir kaip žaidė? Įjunkite „DI mintis“ ekrane.', '5 min. Apibendrinimas: programėlės taip pat spėja mūsų įpročius.'],
      questions: ['Kodėl DI laimi prieš tuos, kurie kartojasi?', 'Ar gerai, kad programėlės žino mūsų įpročius?', 'Kaip apsaugoti savo duomenis?'],
      subjects: 'Informatika, etika, matematika (tikimybės)',
    },
    Component: lazy(() => import('./RockPaperScissors')),
  },
  {
    id: 'zodziai',
    title: 'Kitas žodis',
    tagline: 'Sužinok, kaip pokalbių robotai spėja kitą žodį.',
    category: 'language',
    color: '#ff7ab6',
    age: '9+',
    missions: [
      { id: 'build6', text: 'Sudėk sakinį iš bent 6 žodžių, spausdamas tik pasiūlymus.' },
      { id: 'teach', text: 'Pridėk savo sakinių į mokymo tekstą.' },
      { id: 'gen3', text: 'Leisk modeliui sugalvoti 3 sakinius.' },
    ],
    learn: 'Modelis suskaičiuoja, kuris žodis kiek kartų ėjo po kiekvieno žodžio, ir siūlo dažniausius. Jis nežino, ką žodžiai reiškia.',
    realWorld: 'Pokalbių robotai ir telefono klaviatūra veikia panašiai, tik jie mokėsi iš milijardų sakinių ir žiūri į daug ilgesnį tekstą.',
    spot: { x: 86, y: 62 },
    lesson: {
      goal: 'Suprasti pagrindinę kalbos modelių idėją: kito žodžio spėjimas pagal dažnį.',
      plan: ['5 min. Pradėkite sakinį ir paprašykite klasės jį užbaigti. Kodėl dauguma sako tą patį?', '20 min. Mokiniai deda sakinius iš pasiūlymų ir prideda savo tekstą.', '15 min. Aptarimas: kodėl sugeneruoti sakiniai kartais juokingi? Ar modelis supranta, ką rašo?', '5 min. Apibendrinimas: pokalbių robotai veikia panašiai, tik daug didesniu mastu.'],
      questions: ['Ar modelis žino, kas yra katė?', 'Iš kur pokalbių robotai gauna tekstų?', 'Kodėl pokalbių robotams negalima aklai tikėti?'],
      subjects: 'Lietuvių kalba, informatika',
    },
    Component: lazy(() => import('./NextWord')),
  },
  {
    id: 'rekomendacijos',
    title: 'Rekomendacijų robotas',
    tagline: 'Įvertink filmukus ir sužinok, kaip programėlės spėja, ką norėsi žiūrėti.',
    category: 'language',
    color: '#ffa94d',
    age: '8+',
    missions: [
      { id: 'rate6', text: 'Įvertink bent 6 filmukus.' },
      { id: 'like', text: 'Paspausk „Patinka“ filmukui, kurį pasiūlė Robis.' },
      { id: 'bubble', text: 'Sukurk burbulą, kai siūloma tik vienos rūšies filmukai, ir įjunk įvairovės jungiklį.' },
    ],
    learn: 'Robis ieško klasiokų, kurių nuomonė sutampa su tavo, ir siūlo tai, kas patiko jiems. Jei mėgsti tik vieną dalyką, gauni vis daugiau to paties: tai vadinama burbulu.',
    realWorld: 'Vaizdo įrašų, muzikos ir parduotuvių programėlės taip parenka, ką tau parodyti. Todėl verta kartais pačiam paieškoti kažko naujo.',
    spot: { x: 82, y: 86 },
    lesson: {
      goal: 'Suprasti, kaip veikia rekomendacijų sistemos ir kodėl susidaro informacijos burbulai.',
      plan: ['5 min. Kas jums siūlo, ką žiūrėti? Kodėl programėlė žino, kas jums patinka?', '15 min. Mokiniai vertina filmukus ir stebi, kaip keičiasi pasiūlymai ir panašiausi klasiokai.', '15 min. Užduotis: sąmoningai sukurkite burbulą, tada jį „sulaužykite“ įvairovės jungikliu.', '10 min. Aptarimas: kuo pavojingi burbulai naujienose ir socialiniuose tinkluose?'],
      questions: ['Kodėl Robis siūlo tai, kas patiko kitiems?', 'Kas blogo, jei matai tik tai, ką jau mėgsti?', 'Kaip pačiam išeiti iš burbulo?'],
      subjects: 'Informatika, etika, medijų raštingumas',
    },
    Component: lazy(() => import('./Recommender')),
  },
]

export const gameById = (id: string | undefined) => GAMES.find((g) => g.id === id)
