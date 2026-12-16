/**
 * Knowledge test questions. In a choice question the first answer in `a` is the right one;
 * the test page shuffles them. A true/false question has `tf` instead.
 */
export type TestQuestion = { q: string; why: string } & ({ a: string[]; tf?: undefined } | { tf: boolean; a?: undefined })

export const QUESTIONS: Record<string, TestQuestion[]> = {
  pradzia: [
    {
      q: 'Ką reiškia raidės DI?',
      a: ['Dirbtinis intelektas', 'Didelis internetas', 'Duomenų išmanymas', 'Dar vienas interneto žaidimas'],
      why: 'DI – dirbtinis intelektas: programos, kurios mokosi ir sprendžia užduotis, kurioms anksčiau reikėjo žmogaus proto.',
    },
    {
      q: 'Skaičiuotuvas, kuris sudeda du skaičius, yra besimokantis DI.',
      tf: false,
      why: 'Skaičiuotuvas tiksliai vykdo taisykles, kurias surašė žmogus, ir nieko naujo neišmoksta. DI mokosi iš pavyzdžių.',
    },
    {
      q: 'Kuris iš šių daiktų dažniausiai naudoja DI?',
      a: ['Telefono kamera, kuri atpažįsta veidus', 'Paprastas žibintuvėlis', 'Mechaninis laikrodis', 'Liniuotė'],
      why: 'Kamera išmoko atpažinti veidus iš labai daug nuotraukų. Kiti daiktai veikia be jokio mokymosi.',
    },
    {
      q: 'Iš ko mokosi DI?',
      a: ['Iš pavyzdžių – duomenų', 'Iš sapnų', 'Jis viską žino nuo pradžių', 'Iš elektros lizdo'],
      why: 'DI parodoma daug pavyzdžių: nuotraukų, tekstų ar skaičių. Iš jų jis pats randa dėsningumus.',
    },
    {
      q: 'DI jaučia džiaugsmą ir liūdesį taip pat kaip žmonės.',
      tf: false,
      why: 'DI gali atpažinti ar parašyti žodžius apie jausmus, bet pats nieko nejaučia.',
    },
    {
      q: 'Kuo DI skiriasi nuo įprastos programos?',
      a: [
        'Įprastai programai žmogus surašo visas taisykles, o DI taisykles randa pats iš pavyzdžių',
        'DI veikia tik naktį',
        'Įprasta programa visada protingesnė',
        'Niekuo nesiskiria',
      ],
      why: 'Tai svarbiausias skirtumas: taisyklės „ranka“ prieš mokymąsi iš pavyzdžių. Tai matei Vaisių rūšiuoklėje.',
    },
    {
      q: 'Kuris teiginys apie robotus teisingas?',
      a: ['Ne kiekvienas robotas turi DI, ir ne kiekvienas DI yra robotas', 'Visi robotai turi DI', 'Robotas yra tik žmogaus formos žaislas', 'Robotas ir DI – tas pats'],
      why: 'Robotas – mašina, kuri juda ir veikia pasaulyje. Pokalbių robotas neturi kūno, o gamyklos rankai DI dažnai nereikia.',
    },
    {
      q: 'DI kartais klysta.',
      tf: true,
      why: 'DI išmoksta tik iš to, ką matė. Jei pavyzdžių trūko arba jie buvo klaidingi, jis suklys.',
    },
    {
      q: 'Kuri užduotis DI paprastai sekasi gerai?',
      a: ['Atpažinti, kas nupiešta paveikslėlyje', 'Žinoti ateitį', 'Jausti maisto skonį', 'Suprasti draugą geriau nei tu'],
      why: 'Atpažinti vaizdus DI moka puikiai, jei matė daug pavyzdžių. Ateities jis nežino, o skonio nejaučia.',
    },
    {
      q: 'Kas kuria DI programas?',
      a: ['Žmonės – mokslininkai ir programuotojai', 'DI atsiranda pats', 'Ateiviai', 'Senoviniai robotai'],
      why: 'DI kuria žmonės: jie surenka duomenis, parašo programą ir ją išmoko.',
    },
  ],
  aplink: [
    {
      q: 'Kaip vaizdo programėlė dažniausiai parenka, ką tau parodyti toliau?',
      a: ['Pagal tai, ką žiūrėjai ir kas patiko panašiems žmonėms', 'Visiškai atsitiktinai', 'Pagal oro prognozę', 'Paklausia tavo mokytojo'],
      why: 'Rekomendacijų sistemos ieško žmonių, kurių skonis panašus į tavo, ir siūlo tai, kas patiko jiems.',
    },
    {
      q: 'Kas yra „burbulas“ rekomendacijose?',
      a: [
        'Kai rodoma tik tai, kas panašu į tai, ką jau mėgsti, ir nebematai kitokių dalykų',
        'Muilo burbulas ekrane',
        'Kompiuterio virusas',
        'Žaidimo lygis',
      ],
      why: 'Jei programėlė siūlo tik tą patį, pasaulis atrodo siauresnis. Todėl verta kartais ieškoti ko nors naujo pačiam.',
    },
    {
      q: 'Kaip pokalbių robotas kuria atsakymą?',
      a: ['Spėja tinkamiausią kitą žodį ir taip žodis po žodžio', 'Randa atsakymą vienoje knygoje', 'Už jį rašo žmogus', 'Burtų keliu'],
      why: 'Pokalbių robotas išmoko iš labai daug tekstų, kokie žodžiai dažnai eina vienas po kito. Tą matei žaidime „Kitas žodis“.',
    },
    {
      q: 'Telefono klaviatūra, kuri siūlo kitą žodį, naudoja DI.',
      tf: true,
      why: 'Ji išmoko, kokius žodžius žmonės dažniausiai rašo po ankstesnių žodžių.',
    },
    {
      q: 'Kaip DI „mato“ nuotrauką?',
      a: ['Kaip daugybę skaičių – kiekvieno taško spalvą', 'Taip pat kaip žmogus akimis', 'Visai jos nemato', 'Tik nespalvotai'],
      why: 'Nuotrauka kompiuteriui yra skaičių lentelė. Filtrai ieško, kur skaičiai staiga keičiasi – taip randami kraštai.',
    },
    {
      q: 'Kaip DI gali padėti gydytojams?',
      a: ['Ieškoti ligos požymių rentgeno ir kitose nuotraukose', 'Pakeisti visus gydytojus', 'Gaminti vaistus virtuvėje', 'Niekaip'],
      why: 'DI gali greitai peržiūrėti daug nuotraukų ir parodyti įtartinas vietas, bet sprendimą priima gydytojas.',
    },
    {
      q: 'Navigacijos programėlė, kuri pagal eismą siūlo greičiausią kelią, naudoja duomenis ir DI.',
      tf: true,
      why: 'Ji renka duomenis apie eismą ir iš jų prognozuoja, kiek laiko užtruks kiekvienas kelias.',
    },
    {
      q: 'Kam DI paverčia žodžius skaičiais?',
      a: ['Kad panašios reikšmės žodžiai būtų arti vienas kito', 'Kad surikiuotų juos pagal abėcėlę', 'Kad suskaičiuotų raides', 'Kad nuspalvintų žodžius'],
      why: 'Žodžių žemėlapyje „katė“ ir „šuo“ yra arti, o „katė“ ir „autobusas“ – toli. Taip DI „supranta“ reikšmes.',
    },
    {
      q: 'Kaip el. pašto programa atpažįsta šlamštą?',
      a: ['Išmoko iš daugybės laiškų, kuriuos žmonės pažymėjo kaip šlamštą', 'Perskaito laišką garsiai', 'Ištrina visus laiškus', 'Paklausia siuntėjo'],
      why: 'Tai mokymasis su mokytoju: kiekvienas laiškas turi atsakymą „šlamštas“ arba „ne šlamštas“.',
    },
    {
      q: 'Ką pirmiausia padaro balso asistentas, kai jam kažką pasakai?',
      a: ['Paverčia tavo kalbą tekstu', 'Nusiunčia įrašą draugui', 'Paleidžia muziką', 'Išsijungia'],
      why: 'Pirmiausia DI atpažįsta žodžius, tada bando suprasti prašymą ir parinkti atsakymą.',
    },
  ],
  mokymasis: [
    {
      q: 'Kas yra duomenys DI mokymuisi?',
      a: ['Pavyzdžiai: nuotraukos, tekstai, skaičiai', 'Kompiuterio laidai', 'Ekrano ryškumas', 'Slaptažodžiai'],
      why: 'Duomenys – tai pavyzdžiai, iš kurių DI mokosi. Kuo jie geresni, tuo geriau DI išmoksta.',
    },
    {
      q: 'Nori išmokyti DI atskirti obuolius nuo kriaušių. Ko reikia labiausiai?',
      a: ['Daug obuolių ir kriaušių nuotraukų su teisingais pavadinimais', 'Vienos nuotraukos', 'Garsesnių kolonėlių', 'Greitesnės pelės'],
      why: 'DI reikia daug įvairių pavyzdžių su teisingais atsakymais, kad rastų skirtumus.',
    },
    {
      q: 'Kuo įvairesni pavyzdžiai, tuo geriau DI atpažins naujus daiktus.',
      tf: true,
      why: 'Jei DI matė daiktus iš įvairių pusių, įvairių spalvų ir dydžių, jis lengviau atpažins ir naujus.',
    },
    {
      q: 'Kas yra mokymasis su mokytoju?',
      a: ['DI gauna pavyzdžius kartu su teisingais atsakymais', 'Mokytojas visą laiką sėdi prie kompiuterio', 'DI mokosi be duomenų', 'DI mokosi tik mokykloje'],
      why: 'Kiekvienas pavyzdys turi etiketę, pvz., „katė“ ar „šuo“. DI mokosi spėti tą etiketę.',
    },
    {
      q: 'DI gavo 1000 gyvūnų nuotraukų be pavadinimų ir pats suskirstė jas į grupes. Kaip tai vadinasi?',
      a: ['Mokymasis be mokytojo (grupavimas)', 'Mokymasis su mokytoju', 'Kopijavimas', 'Spausdinimas'],
      why: 'Be atsakymų DI ieško, kurie pavyzdžiai panašūs. Taip veikė žaidimas „Spalvų grupės“.',
    },
    {
      q: 'Robotas mokosi žaisti: už gerą ėjimą gauna taškų, už blogą – praranda. Kas tai?',
      a: ['Mokymasis iš atlygio', 'Grupavimas', 'Vertimas', 'Mokymasis iš paveikslėlių pavadinimų'],
      why: 'Taip mokėsi pelė žaidime „Pelė labirinte“: ji bandė, gaudavo sūrio ar katę ir po truputį rado kelią.',
    },
    {
      q: 'Kodėl DI tikrinamas su pavyzdžiais, kurių jis nematė mokydamasis?',
      a: ['Kad pamatytume, ar jis tikrai išmoko, o ne tik įsiminė', 'Kad jam būtų smagiau', 'Kad jis greičiau veiktų', 'Taip daryti nereikia'],
      why: 'Kaip kontrolinis mokykloje: jei klausimai tie patys kaip pratybose, nesužinosi, ar tikrai supratai.',
    },
    {
      q: 'Jei visos katės mokymo nuotraukose juodos, DI gali neatpažinti baltos katės.',
      tf: true,
      why: 'DI gali išmokti netinkamą taisyklę „katė = juoda“. Todėl pavyzdžiai turi būti įvairūs.',
    },
    {
      q: 'Kas vyksta DI viduje, kai jis mokosi?',
      a: ['Jis po truputį keičia savo vidinius skaičius, kad mažiau klystų', 'Jis auga kaip augalas', 'Jis skaito žmonių mintis', 'Nieko'],
      why: 'Po kiekvienos klaidos DI šiek tiek pakoreguoja savo skaičius (svorius). Po daugybės kartų jis klysta vis rečiau.',
    },
    {
      q: 'Ką DI pasaulyje reiškia žodis „modelis“?',
      a: ['Išmokytą programą, kuri daro spėjimus', 'Mados modelį', 'Plastikinį lėktuvo modelį', 'Kompiuterio dėžę'],
      why: 'Kai DI baigia mokytis, gaunamas modelis. Jam parodai naują pavyzdį, ir jis atsako.',
    },
  ],
  tinklai: [
    {
      q: 'Iš kur kilo neuroninių tinklų idėja?',
      a: ['Iš to, kaip veikia smegenų nervinės ląstelės – neuronai', 'Iš voratinklio', 'Iš žvejų tinklų', 'Iš interneto kabelių'],
      why: 'Mokslininkai įkvėpimo sėmėsi iš smegenų, nors dirbtiniai neuronai daug paprastesni už tikrus.',
    },
    {
      q: 'Ką daro vienas dirbtinis neuronas?',
      a: [
        'Sudeda signalus, padaugintus iš svorių, ir nusprendžia, ką siųsti toliau',
        'Piešia paveikslėlius',
        'Saugo nuotraukas',
        'Jungia internetą',
      ],
      why: 'Neuronas sveria argumentus „už“ ir „prieš“. Jei „už“ nusveria – jis užsidega.',
    },
    {
      q: 'Kas yra svoris neurone?',
      a: ['Skaičius, rodantis, kiek svarbus kiekvienas signalas', 'Kiek kilogramų sveria kompiuteris', 'Failo dydis', 'Ekrano dydis'],
      why: 'Didelis svoris reiškia, kad signalas labai svarbus. Neigiamas svoris – kad jis kalba „prieš“.',
    },
    {
      q: 'Mokydamasis neuroninis tinklas keičia savo svorius.',
      tf: true,
      why: 'Būtent tai ir yra mokymasis: svoriai keičiami taip, kad tinklas mažiau klystų.',
    },
    {
      q: 'Kaip vadinamos tinklo neuronų eilės?',
      a: ['Sluoksniai', 'Aukštai', 'Lentynos', 'Posmai'],
      why: 'Signalas eina per sluoksnius: įvesties, paslėptuosius ir išvesties.',
    },
    {
      q: 'Kas patenka į tinklo įvesties sluoksnį?',
      a: ['Duomenys, pvz., paveikslėlio taškai ar daikto savybės', 'Tinklo atsakymas', 'Elektra iš lizdo', 'Klaidų sąrašas'],
      why: 'Įvestis – tai, ką tinklas „mato“. Atsakymas atsiranda išvesties sluoksnyje.',
    },
    {
      q: 'Pradžios puslapio tinkle įjungi „Murkia“ ir „Ūsai“. Ką greičiausiai atsakys tinklas?',
      a: ['Katė', 'Šuo', 'Paukštis', 'Žuvis'],
      why: 'Šie požymiai turi didelius svorius link „Katės“. Išbandyk patys pradžios puslapyje!',
    },
    {
      q: 'Neuroninis tinklas supranta pasaulį lygiai taip pat kaip žmogus.',
      tf: false,
      why: 'Tinklas tik skaičiuoja su skaičiais. Jis neturi patirties, jausmų ir dažnai klysta ten, kur žmogui viskas aišku.',
    },
    {
      q: 'Ką reiškia „gilusis mokymasis“?',
      a: ['Mokymąsi su tinklais, turinčiais daug sluoksnių', 'Mokymąsi po vandeniu', 'Labai ilgą pamoką', 'Mokymąsi tik naktį'],
      why: '„Gilus“ reiškia, kad tarp įvesties ir išvesties yra daug paslėptųjų sluoksnių.',
    },
    {
      q: 'Kodėl mokant tinklą žingsniai turi būti nei per dideli, nei per maži?',
      a: [
        'Per dideli peršoka geriausią vietą, per maži – mokymasis labai lėtas',
        'Nes taip gražiau',
        'Nes kompiuteris pavargsta',
        'Žingsnių dydis nesvarbus',
      ],
      why: 'Tą matei žaidime „Rūke ant kalno“: su dideliu žingsniu robotas šokinėja, su mažu – vos juda.',
    },
  ],
  saugiai: [
    {
      q: 'Pokalbių robotas tau papasakojo faktą apie istoriją. Ką verta padaryti?',
      a: ['Patikrinti patikimame šaltinyje', 'Iškart patikėti', 'Niekam nesakyti', 'Ištrinti programėlę'],
      why: 'DI gali klysti. Svarbius faktus visada verta patikrinti enciklopedijoje, vadovėlyje ar paklausti mokytojo.',
    },
    {
      q: 'DI gali labai užtikrintai pasakyti netiesą.',
      tf: true,
      why: 'DI spėja tikėtiniausius žodžius, todėl kartais „sugalvoja“ faktus. Tai vadinama haliucinacija.',
    },
    {
      q: 'Kurios informacijos nereikėtų rašyti pokalbių robotui?',
      a: ['Savo adreso, slaptažodžių ir telefono numerio', 'Klausimo apie dinozaurus', 'Prašymo paaiškinti trupmenas', 'Mėgstamos spalvos'],
      why: 'Tai, ką parašai, gali būti išsaugota. Asmeninė informacija turi likti tavo.',
    },
    {
      q: 'Kas yra DI šališkumas?',
      a: [
        'Kai DI dažniau klysta tam tikroms grupėms, nes mokymo pavyzdžiai buvo nesubalansuoti',
        'Kai DI mėgsta saldainius',
        'Kai DI veikia per lėtai',
        'Kai ekranas pakreiptas',
      ],
      why: 'Tą matei žaidime „Šališkas robotas“: kai pavyzdžiai buvo nesubalansuoti, robotas klydo.',
    },
    {
      q: 'Kaip galima sumažinti DI šališkumą?',
      a: ['Mokyti su įvairiais, subalansuotais pavyzdžiais ir tikrinti rezultatus', 'Rodyti tik vienos rūšies pavyzdžius', 'Nieko nedaryti – DI visada teisus', 'Išjungti ekraną'],
      why: 'Įvairūs pavyzdžiai ir nuolatinis tikrinimas – geriausi vaistai nuo šališkumo.',
    },
    {
      q: 'DI gali sukurti nuotrauką ar vaizdo įrašą, kuris atrodo kaip tikras.',
      tf: true,
      why: 'Tokios klastotės kartais vadinamos „deepfake“. Todėl ne viskuo, ką matai internete, galima tikėti.',
    },
    {
      q: 'Internete matai vaizdo įrašą, kuriame garsus žmogus sako neįtikėtinų dalykų. Ką darai?',
      a: [
        'Pagalvoju, ar jis gali būti suklastotas, ir patikrinu, ar apie tai rašo patikimi šaltiniai',
        'Iškart persiunčiu visiems',
        'Patikiu, nes tai vaizdo įrašas',
        'Parašau piktą komentarą',
      ],
      why: 'Sustok, pagalvok ir patikrink. Klastotės plinta greitai, kai žmonės persiunčia jas negalvodami.',
    },
    {
      q: 'Ar sąžininga atiduoti DI parašytą rašinį kaip savo darbą?',
      a: [
        'Ne. DI galima naudoti idėjoms ir paaiškinimams, bet reikia laikytis mokytojo taisyklių ir būti atviram',
        'Taip, visada',
        'Taip, jei niekas nepastebės',
        'DI rašinių nerašo',
      ],
      why: 'DI gali būti puikus pagalbininkas mokantis, bet išmokti turi tu pats.',
    },
    {
      q: 'Jei DI ką nors pasakė, tai tiesa, nes kompiuteriai neklysta.',
      tf: false,
      why: 'Skaičiuotuvas neklysta sudėdamas, bet DI spėja pagal pavyzdžius – ir spėjimai kartais būna neteisingi.',
    },
    {
      q: 'Kas atsakingas už sprendimą, priimtą pagal DI patarimą?',
      a: ['Žmogus, kuris priėmė sprendimą', 'Tik DI', 'Niekas', 'Kompiuterio parduotuvė'],
      why: 'DI tik pataria. Galutinį sprendimą priima ir už jį atsako žmogus.',
    },
  ],
}

/** Every question in one pile, for the mixed challenge. */
export const ALL_QUESTIONS = Object.values(QUESTIONS).flat()
