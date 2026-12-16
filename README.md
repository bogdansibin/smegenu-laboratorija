# Smegenų laboratorija

Žaidimų platforma vaikams ir mokykloms apie dirbtinį intelektą. Kiekvienas žaidimas – tikras mažas DI modelis, kuris mokosi naršyklėje, vaiko akyse.

Puslapis: https://bogdansibin.github.io/smegenu-laboratorija/

## Žaidimai

| Žaidimas | Ką parodo |
|---|---|
| Vaisių rūšiuoklė | Neuroninis tinklas (2-6-6-1) mokosi atskirti dvi klases |
| Neurono sprendimas | Vienas neuronas: svoriai, poslinkis, slenkstis |
| Piešinių robotas | Vienas neuronas su 196 svoriais atpažįsta piešinius |
| Kaip DI mato | Konvoliucijos filtrai: kaip randami kraštai ir linijos |
| Pelė labirinte | Mokymasis iš atlygio (Q-learning) |
| Šališkas robotas | Šališki mokymo duomenys ir kaip juos ištaisyti |
| 20 klausimų | Sprendimų medis: Robis spėja, vaikas kuria savo medį |
| Spalvų grupės | Mokymasis be atsakymų (k-means grupavimas) |
| Žodžių žemėlapis | Žodžių vektoriai, artumas ir analogijos |
| Raketų evoliucija | Genetinis algoritmas: atranka, genų maišymas, mutacijos |
| Rūke ant kalno | Gradientinis nusileidimas ir mokymosi greitis |
| Akmuo, žirklės, popierius | Įpročių spėjimas iš istorijos |
| Kitas žodis | Kalbos modelio idėja: kito žodžio spėjimas (bigramos) |
| Rekomendacijų robotas | Bendradarbiavimo filtravimas ir informacijos burbulas |

Kiekviename žaidime yra 3 užduotys (žvaigždutės), už kiekvieną perskaitytą straipsnį su viktorina – dar viena, o už kiekvieną žinių testą, išspręstą bent 8 iš 10 – dar viena (iš viso 53). Už žvaigždutes atrakinamos roboto detalės.

Kiti puslapiai:

- **DI miestas** – pradinis puslapis su gyvu neuroniniu tinklu, žaidimai kaip pastatai žemėlapyje
- **Žinių testai** (`#/testai`) – 5 testai po 10 klausimų su paaiškinimais, medaliais ir „Didžiuoju iššūkiu“ (15 atsitiktinių klausimų)
- **Skaitykla** (`#/skaitykla`) – 6 straipsniai su viktorinomis
- **Žodynėlis** (`#/zodynas`) – DI sąvokos su paieška
- **Mano robotas** (`#/robotas`) – roboto kūrimas iš atrakintų detalių
- **Mokytojams** (`#/mokytojams`) – 45 min. pamokų planai ir klausimai diskusijai
- **Pažymėjimas** (`#/pazymejimas`) – spausdinamas pažymėjimas
- **Klasės ekranas** – mygtukas viršuje, padidina puslapį interaktyviai lentai

Pažanga ir robotas saugomi tik naršyklėje (`localStorage`), serverio ir paskyrų nėra.

## Kūrimas

Reikia Node.js 18+.

```bash
npm install
npm run dev      # vietinis serveris
npm test         # DI logikos testai
npm run build    # gamybinė versija į dist/
```

Struktūra:

- `src/lib/ml/` – DI logika be React (tinklas, neuronas, Q-learning, žodžių modelis, AŽP spėjimas) ir jos testai
- `src/games/` – žaidimai; naujas žaidimas registruojamas `registry.ts`
- `src/lib/progress.ts` – žvaigždučių saugojimas
- `src/lib/sound.ts` – garsai (sukuriami naršyklėje, be garso failų; išjungiami viršuje)
- `src/quiz/` – žinių testų klausimai ir logika

## Naujas žaidimas

1. Sukurk `src/games/ManoZaidimas.tsx`, kuris priima `{ mission }` ir kviečia `mission('id')`, kai užduotis įvykdyta.
2. Pridėk įrašą į `GAMES` faile `src/games/registry.ts` (pavadinimas, spalva, 3 užduotys, tekstai).
3. Nurodyk pastato vietą žemėlapyje (`spot`) ir pamokos planą (`lesson`).

## Diegimas

Kiekvienas `push` į `main` paleidžia GitHub Actions: testai, build ir paskelbimas GitHub Pages.
