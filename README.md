# Smegenų laboratorija

Žaidimų platforma vaikams apie dirbtinį intelektą. Kiekvienas žaidimas – tikras mažas DI modelis, kuris mokosi naršyklėje, vaiko akyse.

Puslapis: https://bogdansibin.github.io/smegenu-laboratorija/

## Žaidimai

| Žaidimas | Ką parodo |
|---|---|
| Vaisių rūšiuoklė | Neuroninis tinklas (2-6-6-1) mokosi atskirti dvi klases |
| Neurono sprendimas | Vienas neuronas: svoriai, poslinkis, slenkstis |
| Piešinių robotas | Vienas neuronas su 196 svoriais atpažįsta piešinius |
| Pelė labirinte | Mokymasis iš atlygio (Q-learning) |
| Akmuo, žirklės, popierius | Įpročių spėjimas iš istorijos |
| Kitas žodis | Kalbos modelio idėja: kito žodžio spėjimas (bigramos) |

Kiekviename žaidime yra 3 užduotys (žvaigždutės). Pažanga saugoma tik naršyklėje (`localStorage`), serverio ir paskyrų nėra.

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

## Naujas žaidimas

1. Sukurk `src/games/ManoZaidimas.tsx`, kuris priima `{ mission }` ir kviečia `mission('id')`, kai užduotis įvykdyta.
2. Pridėk įrašą į `GAMES` faile `src/games/registry.ts` (pavadinimas, spalva, 3 užduotys, tekstai).
3. Pridėk viršelio piešinį į `Cover` faile `src/components/Art.tsx`.

## Diegimas

Kiekvienas `push` į `main` paleidžia GitHub Actions: testai, build ir paskelbimas GitHub Pages.
