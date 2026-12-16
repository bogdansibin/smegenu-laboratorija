import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export type Question = { q: string; options: string[]; correct: number; why: string }

export type ArticleBody = { body: ReactNode; quiz: Question[] }

function Try({ game, children }: { game: string; children: ReactNode }) {
  return (
    <aside className="try">
      <b>Išbandyk pats</b>
      <span>{children}</span>
      <Link className="btn btn-small" to={`/zaidimas/${game}`}>
        Atidaryti žaidimą
      </Link>
    </aside>
  )
}

function Think({ children }: { children: ReactNode }) {
  return (
    <aside className="think">
      <b>Pagalvok</b>
      <span>{children}</span>
    </aside>
  )
}

const INK = '#1a1640'

function RulesVsLearning() {
  return (
    <figure className="fig">
      <svg viewBox="0 0 640 210" role="img" aria-label="Paprasta programa gauna taisykles iš žmogaus, o mokanti programa taisykles randa iš pavyzdžių">
        <g fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="15" fill={INK}>
          <rect x="10" y="20" width="140" height="60" rx="12" fill="#fff" stroke={INK} strokeWidth="3" />
          <text x="80" y="47" textAnchor="middle">Taisyklės</text>
          <text x="80" y="66" textAnchor="middle" fontWeight="600" fontSize="13">parašo žmogus</text>
          <path d="M150 50h60" stroke={INK} strokeWidth="3" markerEnd="url(#ar)" />
          <rect x="215" y="20" width="140" height="60" rx="12" fill="#ffcc1a" stroke={INK} strokeWidth="3" />
          <text x="285" y="55" textAnchor="middle">Programa</text>
          <path d="M355 50h60" stroke={INK} strokeWidth="3" markerEnd="url(#ar)" />
          <text x="430" y="55">Atsakymai</text>

          <rect x="10" y="125" width="140" height="60" rx="12" fill="#fff" stroke={INK} strokeWidth="3" />
          <text x="80" y="152" textAnchor="middle">Pavyzdžiai</text>
          <text x="80" y="171" textAnchor="middle" fontWeight="600" fontSize="13">su atsakymais</text>
          <path d="M150 155h60" stroke={INK} strokeWidth="3" markerEnd="url(#ar)" />
          <rect x="215" y="125" width="140" height="60" rx="12" fill="#5fe0b2" stroke={INK} strokeWidth="3" />
          <text x="285" y="152" textAnchor="middle">Mokymasis</text>
          <text x="285" y="171" textAnchor="middle" fontWeight="600" fontSize="13">(DI)</text>
          <path d="M355 155h60" stroke={INK} strokeWidth="3" markerEnd="url(#ar)" />
          <text x="430" y="152">Taisyklės, kurias</text>
          <text x="430" y="171">DI rado pats</text>
        </g>
        <defs>
          <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill={INK} />
          </marker>
        </defs>
      </svg>
      <figcaption>Viršuje – įprasta programa. Apačioje – mašininis mokymasis.</figcaption>
    </figure>
  )
}

function Network() {
  const layers = [3, 4, 4, 2]
  const x = (l: number) => 70 + l * 160
  const y = (l: number, i: number) => 105 + (i - (layers[l] - 1) / 2) * 52
  return (
    <figure className="fig">
      <svg viewBox="0 0 640 230" role="img" aria-label="Neuroninis tinklas: įėjimai, du paslėpti sluoksniai ir atsakymai">
        {layers.slice(1).map((n, l) =>
          Array.from({ length: layers[l] }, (_, a) =>
            Array.from({ length: n }, (_, b) => (
              <line key={`${l}${a}${b}`} x1={x(l)} y1={y(l, a)} x2={x(l + 1)} y2={y(l + 1, b)} stroke={INK} strokeWidth={1 + ((a * 3 + b * 5 + l) % 4)} opacity=".55" />
            )),
          ),
        )}
        {layers.map((n, l) =>
          Array.from({ length: n }, (_, i) => <circle key={`${l}${i}`} cx={x(l)} cy={y(l, i)} r="16" fill={l === 0 ? '#ffcc1a' : l === 3 ? '#5fe0b2' : '#fff'} stroke={INK} strokeWidth="3" />),
        )}
        <g fontFamily="Nunito, sans-serif" fontWeight="800" fontSize="14" fill={INK} textAnchor="middle">
          <text x={x(0)} y="222">Įėjimai</text>
          <text x={(x(1) + x(2)) / 2} y="222">Paslėpti sluoksniai</text>
          <text x={x(3)} y="222">Atsakymas</text>
        </g>
      </svg>
      <figcaption>Storesnė linija – didesnis svoris. Mokantis linijų storiai keičiasi.</figcaption>
    </figure>
  )
}

function Tokens() {
  const parts = ['Mano', ' katė', ' mėg', 'sta', ' ž', 'uvį', '.']
  const colors = ['#ffe0d6', '#d8f5e6', '#d6f3f8', '#e5e0ff', '#fff3c4', '#ffd6ea', '#eee']
  return (
    <figure className="fig">
      <p className="tokens">
        {parts.map((p, i) => (
          <span key={i} style={{ background: colors[i] }}>
            {p.replace(' ', ' ')}
          </span>
        ))}
      </p>
      <figcaption>Pokalbių robotas tekstą skaido į žetonus. Retesni žodžiai suskyla į kelis gabalėlius.</figcaption>
    </figure>
  )
}

export const ARTICLES: Record<string, ArticleBody> = {
  'kas-yra-di': {
    body: (
      <>
        <p className="lead-p">Telefonas atrakinamas tavo veidu. Žemėlapis žino, kur susidarė kamštis. Vaizdo įrašų programėlė siūlo filmuką, kurio kaip tik norėjai. Visur čia dirba dirbtinis intelektas, trumpai DI.</p>
        <h2>Ką reiškia „dirbtinis intelektas“?</h2>
        <p>
          Taip vadinamos kompiuterių programos, kurios atlieka darbus, anksčiau reikalavusius žmogaus proto: atpažįsta vaizdus ir balsą, verčia tekstus, žaidžia žaidimus, atsako į klausimus. Žodis
          „dirbtinis“ reiškia, kad šį „protą“ sukūrė žmonės.
        </p>
        <h2>Kuo DI skiriasi nuo paprastos programos?</h2>
        <p>
          Paprastai programuotojas surašo visas taisykles: „jei paspaustas mygtukas, atidaryk langą“. Bet pabandyk surašyti taisykles, kaip atskirti katę nuo šuns nuotraukoje! Ausys? Būna ir smailiaausių
          šunų. Dydis? Būna mažų šunyčių. Taisyklių būtų begalė.
        </p>
        <p>
          Todėl dažniausiai DI taisyklių negauna. Jam parodoma tūkstančiai nuotraukų su užrašais „katė“ ir „šuo“, ir jis pats suranda, kuo jos skiriasi. Toks būdas vadinamas <b>mašininiu mokymusi</b>.
        </p>
        <RulesVsLearning />
        <Try game="vaisiai">Vaisių rūšiuoklėje tu duodi pavyzdžius, o neuroninis tinklas pats randa taisyklę, kur obuoliai, o kur mėlynės.</Try>
        <h2>Ar DI galvoja kaip žmogus?</h2>
        <p>
          Ne. DI labai gerai randa dėsningumus skaičiuose, bet nejaučia, nesupranta pasaulio taip, kaip mes, ir neturi savo norų. Programa, kuri puikiai atpažįsta kates, nežino, kad katės mėgsta murkti. Ji
          net nežino, kas yra katė, tik kokie taškeliai nuotraukoje dažniausiai reiškia žodį „katė“.
        </p>
        <Think>Kurias programėles tavo telefone ar kompiuteryje galėtų valdyti DI? Kaip tai atpažintum?</Think>
        <h2>DI aplink mus</h2>
        <ul>
          <li>El. pašte jis atskiria šlamštą nuo tikrų laiškų.</li>
          <li>Telefone verčia užrašus iš kitos kalbos ir pagerina nuotraukas.</li>
          <li>Ligoninėse padeda gydytojams pastebėti ligos požymius rentgeno nuotraukose.</li>
          <li>Ūkiuose skaičiuoja, kada geriausia laistyti augalus.</li>
          <li>Pokalbių robotai atsako į klausimus ir padeda rašyti tekstus.</li>
        </ul>
      </>
    ),
    quiz: [
      {
        q: 'Kuo mašininis mokymasis skiriasi nuo įprastos programos?',
        options: ['DI veikia greičiau', 'DI pats suranda taisykles iš pavyzdžių', 'DI nereikia elektros', 'DI visada teisus'],
        correct: 1,
        why: 'Įprastai taisykles parašo žmogus, o mokantis DI jas suranda pats iš daugybės pavyzdžių.',
      },
      {
        q: 'Ar katės atpažinimo programa žino, kas yra katė?',
        options: ['Taip, ji žino viską apie kates', 'Ne, ji tik atpažįsta dėsningumus nuotraukose', 'Taip, jei jai paaiškini', 'Ji pati turi katę'],
        correct: 1,
        why: 'DI randa, kokie taškeliai dažniausiai reiškia „katė“, bet pasaulio nesupranta.',
      },
      {
        q: 'Kuris pavyzdys NĖRA DI?',
        options: ['Šlamšto filtras el. pašte', 'Veido atpažinimas telefone', 'Šviesos jungiklis sienoje', 'Pokalbių robotas'],
        correct: 2,
        why: 'Jungiklis tiesiog įjungia ir išjungia šviesą. Jis nieko nesimoko ir nesprendžia.',
      },
    ],
  },

  'kaip-mokosi': {
    body: (
      <>
        <p className="lead-p">Neuroninis tinklas pavadintas pagal smegenis, bet iš tikrųjų tai daugybė mažų skaičiuoklių. Pažiūrėkime, kaip jos išmoksta ką nors naudingo.</p>
        <h2>Vienas neuronas</h2>
        <p>
          Neuronas gauna kelis skaičius, pavyzdžiui: ar šviečia saulė (1 – taip, 0 – ne), ar lyja, ar turiu laiko. Kiekvieną skaičių jis padaugina iš <b>svorio</b>. Svoris parodo, kiek ta užuomina svarbi.
          Tada neuronas viską sudeda: jei suma didelė, jis „užsidega“ ir sako „taip“.
        </p>
        <Try game="neuronas">Neurono sprendime gali pats keisti svorius ir pamatyti, kada neuronas nusprendžia eiti į parką.</Try>
        <h2>Tinklas iš daugybės neuronų</h2>
        <p>
          Vienas neuronas gali išspręsti tik paprastą užduotį. Todėl neuronai jungiami sluoksniais: pirmojo sluoksnio atsakymai tampa antrojo įėjimais ir t. t. Atpažįstant paveikslėlį pirmieji sluoksniai
          randa linijas, vėlesni – kampus ir apskritimus, dar vėlesni – akis, ausis, o paskutinis pasako: „Tai katė“.
        </p>
        <Network />
        <h2>Kaip tinklas mokosi?</h2>
        <p>Iš pradžių visi svoriai atsitiktiniai, todėl tinklas spėlioja kaip papuola. Tada prasideda mokymasis:</p>
        <ol>
          <li>Tinklui parodomas pavyzdys, pavyzdžiui, katės nuotrauka.</li>
          <li>Tinklas pasako savo spėjimą: „šuo, 70 %“.</li>
          <li>Paskaičiuojama, kiek jis suklydo. Tai vadinama <b>klaida</b>.</li>
          <li>Visi svoriai truputį pakeičiami ta kryptimi, kuria klaida mažėja.</li>
          <li>Kartojama su kitu pavyzdžiu. Tūkstančius ar milijonus kartų.</li>
        </ol>
        <p>
          Ketvirtas žingsnis primena ėjimą nuo kalno rūke: nematai, kur slėnis, bet jauti, į kurią pusę žemė leidžiasi. Tokie žingsneliai vadinami <b>gradientiniu nusileidimu</b>.
        </p>
        <Try game="kalnas">„Rūke ant kalno“ pats valdai žingsnio dydį ir pamatai, kodėl per dideli žingsniai trukdo mokytis.</Try>
        <Think>Kuo tinklo mokymasis panašus į tai, kaip tu mokaisi važiuoti dviračiu? Kuo skiriasi?</Think>
        <h2>Kiek tai trunka?</h2>
        <p>
          Mūsų žaidimų tinklai išmoksta per kelias sekundes, nes jie maži. Dideli tinklai, pavyzdžiui, pokalbių robotai, turi milijardus svorių. Jų mokymas trunka savaites, vyksta tūkstančiuose galingų
          kompiuterių ir sunaudoja labai daug elektros.
        </p>
      </>
    ),
    quiz: [
      {
        q: 'Ką rodo neurono svoris?',
        options: ['Kiek neuronas sveria gramais', 'Kiek svarbi viena užuomina', 'Kiek neuronų yra tinkle', 'Kiek laiko trunka mokymasis'],
        correct: 1,
        why: 'Svoris parodo, kiek viena užuomina prisideda prie sprendimo.',
      },
      {
        q: 'Kas vyksta, kai tinklas mokosi?',
        options: ['Programuotojas perrašo kodą', 'Tinklas po truputį keičia svorius, kad klaida mažėtų', 'Tinklas ištrina blogus pavyzdžius', 'Tinklas skaito vadovėlį'],
        correct: 1,
        why: 'Mokymasis yra daugybė mažų svorių pakeitimų, kurie kiekvieną kartą truputį sumažina klaidą.',
      },
      {
        q: 'Ką dažniausiai randa pirmieji vaizdų atpažinimo tinklo sluoksniai?',
        options: ['Žmonių vardus', 'Linijas ir kraštus', 'Visą katę iš karto', 'Spalvų pavadinimus'],
        correct: 1,
        why: 'Pirmieji sluoksniai randa paprastus dalykus – linijas ir kraštus, o vėlesni iš jų sudeda sudėtingesnius.',
      },
    ],
  },

  'trys-budai': {
    body: (
      <>
        <p className="lead-p">Žmonės mokosi skirtingai: kartais mokytojas pasako atsakymą, kartais patys atrandame, o kartais mokomės iš klaidų. DI mokosi lygiai tais pačiais trimis būdais.</p>
        <h2>1. Su mokytoju</h2>
        <p>
          DI gauna pavyzdžių su teisingais atsakymais: šita nuotrauka – „katė“, šita – „šuo“. Jis mokosi tol, kol pradeda teisingai atsakyti ir apie naujas nuotraukas. Tai vadinama <b>prižiūrimuoju
          mokymusi</b>. Svarbu: jei pavyzdžiai prasti ar vienpusiški, ir DI išmoks prastai.
        </p>
        <Try game="saliskumas">„Šališkame robote“ pamatysi, kas nutinka, kai visos katės mokymo nuotraukose yra rudos.</Try>
        <h2>2. Be mokytojo</h2>
        <p>
          Kartais teisingų atsakymų niekas neturi. Tada DI ieško, kas į ką panašu, ir pats suskirsto duomenis į grupes. Parduotuvės taip randa pirkėjų grupes, o mokslininkai – panašias žvaigždes. Tai
          <b> neprižiūrimasis mokymasis</b>.
        </p>
        <Try game="spalvos">„Spalvų grupėse“ DI pats suranda pagrindines paveikslėlio spalvas, nors niekas jam nepasakė, kokios jos.</Try>
        <h2>3. Iš bandymų ir klaidų</h2>
        <p>
          DI bando veiksmą ir gauna taškų, jei pavyko, arba jų netenka, jei ne. Po daugybės bandymų jis išmoksta elgtis taip, kad taškų būtų kuo daugiau. Taip DI išmoko žaisti šachmatais, go ir kompiuterinius
          žaidimus, o robotai – vaikščioti. Tai <b>skatinamasis mokymasis</b>.
        </p>
        <Try game="labirintas">„Pelės labirinte“ pelė iš pradžių klaidžioja, bet greitai išmoksta trumpiausią kelią iki sūrio.</Try>
        <Think>Prisimink, kaip išmokai ką nors naujo. Kurį iš trijų būdų naudojai? Gal kelis iš karto?</Think>
        <h2>Kuris būdas geriausias?</h2>
        <p>
          Nė vienas – kiekvienas tinka skirtingoms užduotims. Šiuolaikiniai pokalbių robotai naudoja visus tris: iš pradžių patys skaito milžinišką kiekį teksto, tada mokosi iš pavyzdinių atsakymų, o galiausiai žmonės
          įvertina jų atsakymus ir robotas mokosi duoti geresnius.
        </p>
      </>
    ),
    quiz: [
      {
        q: 'DI gauna tūkstančius nuotraukų su užrašais „katė“ ir „šuo“. Koks tai mokymasis?',
        options: ['Su mokytoju', 'Be mokytojo', 'Iš bandymų ir klaidų', 'Joks'],
        correct: 0,
        why: 'Kiekvienas pavyzdys turi teisingą atsakymą, todėl tai mokymasis su mokytoju.',
      },
      {
        q: 'Robotas mokosi vaikščioti: nugriuvęs netenka taškų, nuėjęs toliau – gauna. Koks tai mokymasis?',
        options: ['Su mokytoju', 'Be mokytojo', 'Iš bandymų ir klaidų', 'Kopijavimas'],
        correct: 2,
        why: 'Taškai už gerus veiksmus ir baudos už blogus – tai skatinamasis mokymasis.',
      },
      {
        q: 'Kada naudojamas mokymasis be mokytojo?',
        options: ['Kai yra daug teisingų atsakymų', 'Kai teisingų atsakymų niekas neturi, bet reikia rasti panašius dalykus', 'Kai kompiuteris išjungtas', 'Kai mokytojas serga'],
        correct: 1,
        why: 'Be mokytojo DI pats suranda grupes pagal panašumą.',
      },
    ],
  },

  'pokalbiu-robotai': {
    body: (
      <>
        <p className="lead-p">Pokalbių robotai rašo eilėraščius, paaiškina matematiką ir atsako į beveik bet kokį klausimą. Atrodo, lyg jie mąstytų. Iš tikrųjų jie daro vieną dalyką: labai gerai spėja kitą žodį.</p>
        <h2>Kito žodžio spėjimas</h2>
        <p>
          Užbaik sakinį: „Vakare aš valau…“ Daugelis pasakytų „dantis“. Kodėl? Nes dažnai girdėjome šiuos žodžius kartu. Pokalbių robotas veikia panašiai: jis perskaitė milžinišką kiekį tekstų iš knygų ir
          interneto ir išmoko, kokie žodžiai paprastai eina po kitų.
        </p>
        <p>Atsakydamas jis spėja vieną žodį, prideda jį prie teksto, tada spėja kitą, ir taip toliau, kol atsakymas baigtas.</p>
        <Try game="zodziai">„Kitame žodyje“ sukursi mažytį kalbos modelį ir pamatysi, kaip jis spėja žodžius pagal dažnį.</Try>
        <h2>Žetonai ir skaičiai</h2>
        <p>Iš tikrųjų robotas mato ne žodžius, o <b>žetonus</b> – žodžių gabalėlius. Kiekvienas žetonas paverčiamas skaičių sąrašu, ir panašios reikšmės žodžiai gauna panašius skaičius.</p>
        <Tokens />
        <Try game="zemelapis">„Žodžių žemėlapyje“ pamatysi, kaip žodžiai virsta skaičiais ir kaip iš jų gaunama „kačiukas − katė + šuo = šuniukas“.</Try>
        <h2>Kodėl robotas kartais meluoja?</h2>
        <p>
          Robotas neieško tiesos – jis ieško tikėtiniausių žodžių. Todėl kartais labai užtikrintai pasako tai, kas netiesa: sugalvoja knygą, kurios nėra, ar neteisingą datą. Tai vadinama
          <b> haliucinacija</b>. Robotas nemeluoja tyčia – jis tiesiog nežino, kad klysta.
        </p>
        <Think>Paklausei roboto, kada gimė tavo mėgstamas rašytojas. Kaip patikrintum, ar atsakymas teisingas?</Think>
        <h2>Kaip protingai naudotis</h2>
        <ul>
          <li>Svarbius faktus patikrink keliuose patikimuose šaltiniuose.</li>
          <li>Nerašyk robotui savo pavardės, adreso, telefono ar slaptažodžių.</li>
          <li>Naudok jį kaip pagalbininką, ne kaip atsakymų mašiną: paprašyk paaiškinti, o ne padaryti namų darbus už tave.</li>
        </ul>
      </>
    ),
    quiz: [
      {
        q: 'Ką iš esmės daro pokalbių robotas?',
        options: ['Ieško atsakymų enciklopedijoje', 'Spėja tikėtiniausią kitą žodį', 'Skambina žmonėms ir klausia', 'Kopijuoja vieną svetainę'],
        correct: 1,
        why: 'Robotas po vieną spėja kitą žodį pagal tai, ką išmoko iš tekstų.',
      },
      {
        q: 'Kas yra haliucinacija?',
        options: ['Kai robotas užtikrintai pasako netiesą', 'Kai robotas sapnuoja', 'Kai kompiuteris persikaista', 'Kai robotas atsisako atsakyti'],
        correct: 0,
        why: 'Robotas spėja tikėtinus žodžius ir nežino, kad sugalvotas faktas netikras.',
      },
      {
        q: 'Ko geriau nerašyti pokalbių robotui?',
        options: ['Klausimo apie dinozaurus', 'Savo adreso ir slaptažodžių', 'Prašymo paaiškinti trupmenas', 'Eilėraščio temos'],
        correct: 1,
        why: 'Asmeninę informaciją saugok: nežinai, kur ji gali atsidurti.',
      },
    ],
  },

  istorija: {
    body: (
      <>
        <p className="lead-p">DI atrodo kaip visai naujas išradimas, bet žmonės apie mąstančias mašinas svajoja jau seniai. Štai svarbiausi kelio žingsniai.</p>
        <ol className="timeline">
          <li>
            <b>1950</b>
            <span>Anglų matematikas Alanas Tiuringas paklausia: „Ar mašinos gali mąstyti?“ Jis pasiūlo testą: jei pokalbyje negali atskirti, ar kalbi su žmogumi, ar su mašina, mašiną galima laikyti protinga.</span>
          </li>
          <li>
            <b>1956</b>
            <span>Mokslininkų susitikime Dartmuto koledže (JAV) pirmą kartą pavartojamas pavadinimas „dirbtinis intelektas“.</span>
          </li>
          <li>
            <b>1958</b>
            <span>Frankas Rosenblattas sukuria perceptroną – vieno neurono mašiną, kuri išmoksta atpažinti paprastas figūras.</span>
          </li>
          <li>
            <b>1966</b>
            <span>Programa ELIZA kalbasi su žmonėmis kaip psichologė. Ji tik perfrazuoja žmogaus žodžius, bet daugelis tiki, kad ji supranta.</span>
          </li>
          <li>
            <b>1970–1990</b>
            <span>„DI žiemos“: kompiuteriai per silpni, rezultatai nuvilia, ir pinigų tyrimams beveik neskiriama.</span>
          </li>
          <li>
            <b>1997</b>
            <span>IBM kompiuteris Deep Blue nugali pasaulio šachmatų čempioną Garį Kasparovą.</span>
          </li>
          <li>
            <b>2012</b>
            <span>Neuroninis tinklas AlexNet daug geriau už kitas programas atpažįsta daiktus nuotraukose. Prasideda giluminio mokymosi era.</span>
          </li>
          <li>
            <b>2016</b>
            <span>Programa AlphaGo nugali vieną geriausių pasaulio go žaidėjų Lee Sedolį. Go laikytas per sudėtingu kompiuteriams.</span>
          </li>
          <li>
            <b>2022</b>
            <span>Pokalbių robotas ChatGPT tampa prieinamas visiems. Per kelis mėnesius juo pradeda naudotis šimtai milijonų žmonių.</span>
          </li>
        </ol>
        <h2>Kodėl DI sustiprėjo būtent dabar?</h2>
        <p>Neuroninių tinklų idėjos sena, bet joms trūko trijų dalykų, kurie atsirado tik pastaraisiais dešimtmečiais:</p>
        <ul>
          <li>
            <b>Duomenų.</b> Internete atsirado milijardai nuotraukų ir tekstų, iš kurių galima mokytis.
          </li>
          <li>
            <b>Galingų kompiuterių.</b> Vaizdo plokštės, sukurtos žaidimams, puikiai tinka ir tinklams mokyti.
          </li>
          <li>
            <b>Geresnių idėjų.</b> Mokslininkai sugalvojo, kaip mokyti tinklus su daugybe sluoksnių.
          </li>
        </ul>
        <Think>Kaip manai, ką DI mokės po 10 metų? Užsirašyk ir patikrink, kai būsi suaugęs!</Think>
      </>
    ),
    quiz: [
      {
        q: 'Kas 1950 m. paklausė, ar mašinos gali mąstyti?',
        options: ['Alanas Tiuringas', 'Garis Kasparovas', 'Robotas ELIZA', 'Deep Blue'],
        correct: 0,
        why: 'Alanas Tiuringas pasiūlė garsųjį testą mašinų protui patikrinti.',
      },
      {
        q: 'Ką 1997 m. nugalėjo kompiuteris Deep Blue?',
        options: ['Go čempioną', 'Pasaulio šachmatų čempioną', 'Futbolo komandą', 'Matematikos olimpiadą'],
        correct: 1,
        why: 'Deep Blue nugalėjo šachmatų čempioną Garį Kasparovą.',
      },
      {
        q: 'Kuris dalykas NEPADĖJO DI sustiprėti pastaraisiais metais?',
        options: ['Daug duomenų internete', 'Galingi kompiuteriai', 'Geresnės mokymo idėjos', 'Rašomosios mašinėlės'],
        correct: 3,
        why: 'Duomenys, galingi kompiuteriai ir naujos idėjos – štai trys DI proveržio priežastys.',
      },
    ],
  },

  saugiai: {
    body: (
      <>
        <p className="lead-p">DI – galingas įrankis, kaip peilis ar automobilis. Jis labai naudingas, jei žinai, kaip juo naudotis ir kur slypi pavojai.</p>
        <h2>DI gali būti šališkas</h2>
        <p>
          DI mokosi iš duomenų, o duomenis renka žmonės. Jei mokymo pavyzdžiuose kai kurių žmonių ar daiktų mažai, DI su jais klysta dažniau. Pavyzdžiui, veido atpažinimo sistemos ilgai blogiau atpažindavo
          žmones, kurių nuotraukų mokymo duomenyse buvo mažiau. Todėl DI kūrėjai turi atidžiai tikrinti, ar jų sistemos sąžiningos visiems.
        </p>
        <Try game="saliskumas">„Šališkame robote“ pats rasi ir ištaisysi DI šališkumą.</Try>
        <h2>Saugok savo duomenis</h2>
        <p>Daug programėlių renka informaciją apie tave: ką žiūri, kur esi, ką perki. DI iš to sužino stebėtinai daug. Keli patarimai:</p>
        <ul>
          <li>Nerašyk pokalbių robotams savo pavardės, adreso, mokyklos ir slaptažodžių.</li>
          <li>Prieš įkeldamas nuotrauką pagalvok, ar norėtum, kad ją pamatytų nepažįstami.</li>
          <li>Paklausk tėvų ar mokytojo, jei programėlė prašo daug leidimų.</li>
        </ul>
        <h2>Ne viskas, ką matai, yra tikra</h2>
        <p>
          DI gali sukurti nuotraukas, vaizdo įrašus ir balsus, kurie atrodo visiškai tikri, nors tokių įvykių niekada nebuvo. Tokios klastotės vadinamos <b>„deepfake“</b>. Prieš patikėdamas stebinančia
          nuotrauka ar video, paklausk savęs: kas tai paskelbė? Ar apie tai rašo kiti patikimi šaltiniai? Ar nėra keistų detalių – papildomų pirštų, susiliejusių raidžių?
        </p>
        <Think>Draugas atsiuntė vaizdo įrašą, kuriame garsus žmogus sako kažką labai keisto. Ką darytum prieš persiųsdamas jį kitiems?</Think>
        <h2>Sąžiningai mokykloje</h2>
        <p>
          DI gali būti puikus mokytojo padėjėjas: paaiškinti sunkią temą kitais žodžiais, sugalvoti pavyzdžių, patikrinti tavo supratimą klausimais. Bet jei jis parašo darbą už tave, tu nieko neišmoksti. Visada
          sakyk tiesą, kur naudojai DI, ir laikykis savo mokyklos taisyklių.
        </p>
        <h2>Paskutinį žodį tari tu</h2>
        <p>DI gali patarti, bet sprendimus priima žmonės. Jei DI pasiūlymas atrodo keistas, neteisingas ar nesąžiningas – pasitikėk savo nuovoka ir paklausk suaugusiųjų.</p>
      </>
    ),
    quiz: [
      {
        q: 'Kodėl DI gali būti šališkas?',
        options: ['Nes jis piktas', 'Nes mokymo duomenyse kai kurių atvejų buvo mažai', 'Nes jam nepatinka žmonės', 'Nes jis per greitas'],
        correct: 1,
        why: 'DI išmoksta tai, ką mato duomenyse. Jei kai kurių atvejų trūksta, su jais jis klysta dažniau.',
      },
      {
        q: 'Ką verta padaryti pamačius stebinantį vaizdo įrašą?',
        options: ['Iškart persiųsti visiems', 'Patikrinti, kas jį paskelbė ir ar apie tai rašo kiti patikimi šaltiniai', 'Ištrinti telefoną', 'Nieko, video visada tikri'],
        correct: 1,
        why: 'DI gali sukurti tikroviškas klastotes, todėl verta patikrinti šaltinį.',
      },
      {
        q: 'Kaip sąžiningai naudoti DI mokantis?',
        options: ['Leisti jam parašyti visą rašinį', 'Paprašyti paaiškinti temą ir pasakyti mokytojui, kad naudojai DI', 'Slėpti, kad naudojai', 'Niekada neskaityti, ką jis parašė'],
        correct: 1,
        why: 'DI gali padėti suprasti, bet mokytis turi pats ir būti sąžiningas.',
      },
    ],
  },
}
