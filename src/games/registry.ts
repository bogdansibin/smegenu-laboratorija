import { lazy, type ComponentType, type LazyExoticComponent } from 'react'

export type GameProps = { mission: (id: string) => void }

export type Category = 'examples' | 'reward' | 'language'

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
  Component: LazyExoticComponent<ComponentType<GameProps>>
}

export const CATEGORIES: { id: Category; title: string; text: string }[] = [
  { id: 'examples', title: 'Mokosi iš pavyzdžių', text: 'Parodai daug pavyzdžių su teisingu atsakymu, ir DI pats suranda taisyklę.' },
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
    Component: lazy(() => import('./DrawingRobot')),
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
    Component: lazy(() => import('./MouseMaze')),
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
    Component: lazy(() => import('./NextWord')),
  },
]

export const gameById = (id: string | undefined) => GAMES.find((g) => g.id === id)
