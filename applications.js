// Aplicații originale; toate datele și prețurile sunt ipotetice.
window.MATH_APPLICATIONS = {
  "M06.01": {
    "title": "Pachete identice pentru atelier",
    "context": "Un atelier are 42 de creioane și 56 de fișe. Vrea să le împartă în pachete identice, fără rest.",
    "question": "Care este numărul maxim de pachete?",
    "model": "CMMDC(42, 56)",
    "steps": [
      "Descompunem: 42 = 2·3·7; 56 = 2³·7.",
      "Luăm factorii comuni cu exponentul minim: 2·7 = 14.",
      "În fiecare pachet: 42:14 = 3 creioane și 56:14 = 4 fișe."
    ],
    "answer": "14 pachete, fiecare cu 3 creioane și 4 fișe.",
    "reflection": "Maximul cere un divizor comun, nu un multiplu.",
    "tryIt": {
      "question": "Pentru 30 creioane și 45 fișe, câte pachete identice se pot face cel mult?",
      "answer": "15",
      "explanation": "CMMDC(30,45)=15; fiecare are 2 creioane și 3 fișe."
    }
  },
  "M06.02": {
    "title": "Temperatura la stația meteo",
    "context": "Dimineața, termometrul indică −4 °C. În cursul zilei temperatura urcă cu 7 °C, apoi coboară cu 5 °C.",
    "question": "Ce temperatură se înregistrează seara?",
    "model": "T = −4 + 7 − 5 °C",
    "steps": [
      "Pornim la −4 pe axa numerelor.",
      "Urcăm 7: −4 + 7 = 3.",
      "Coborâm 5: 3 − 5 = −2."
    ],
    "answer": "−2 °C.",
    "reflection": "O diferență de temperatură are sens orientat: încălzirea este pozitivă.",
    "tryIt": {
      "question": "La −6 °C, temperatura crește cu 11 °C, apoi scade cu 3 °C. Cât indică termometrul?",
      "answer": "2 °C",
      "explanation": "−6 + 11 − 3 = 2."
    }
  },
  "M06.03": {
    "title": "Apa rămasă pentru drumeție",
    "context": "O echipă pleacă cu 3 L de apă. Consumă 3/4 L în prima parte și 2/3 L în a doua.",
    "question": "Câtă apă rămâne?",
    "model": "3 − (3/4 + 2/3)",
    "steps": [
      "Aducem fracțiile la numitorul 12: 3/4=9/12 și 2/3=8/12.",
      "Consumul este 17/12 L.",
      "3 L = 36/12 L; rămân 36/12−17/12=19/12 L."
    ],
    "answer": "19/12 L = 1 și 7/12 L.",
    "reflection": "Adunăm numai mărimi exprimate în aceeași unitate.",
    "tryIt": {
      "question": "Din 2 L se consumă 1/2 L și 1/3 L. Cât rămâne?",
      "answer": "7/6 L",
      "explanation": "2−1/2−1/3=12/6−3/6−2/6=7/6 L."
    }
  },
  "M06.04": {
    "title": "Reducerea la rechizite",
    "context": "Un set de geometrie are un preț ipotetic de 160 lei. Magazinul anunță o reducere de 15%.",
    "question": "Ce sumă se plătește după reducere?",
    "model": "P = 160·(1−15/100)",
    "steps": [
      "15% înseamnă 15 din 100.",
      "Reducerea este 160·15/100=24 lei.",
      "Scădem: 160−24=136 lei."
    ],
    "answer": "136 lei.",
    "reflection": "Procentul se calculează din prețul inițial, nu din cel redus.",
    "tryIt": {
      "question": "Un ghiozdan de 240 lei are reducere de 25%. Care este prețul nou?",
      "answer": "180 lei",
      "explanation": "240·25/100=60; 240−60=180 lei."
    }
  },
  "M06.05": {
    "title": "Pavajul unei alei",
    "context": "O curte dreptunghiulară are lungimea de 9 m și lățimea de 3,5 m.",
    "question": "Care este aria de pavat și lungimea bordurii din jur?",
    "model": "A = L·l; P = 2(L+l)",
    "steps": [
      "Aria: 9·3,5=31,5 m².",
      "Perimetrul: 2·(9+3,5)=25 m.",
      "Aria și perimetrul au unități diferite."
    ],
    "answer": "31,5 m² de pavaj și 25 m de bordură.",
    "reflection": "Nu confunda metri cu metri pătrați. Nu am inclus pierderile de material.",
    "tryIt": {
      "question": "O terasă de 6 m pe 4,5 m: cât are aria și perimetrul?",
      "answer": "27 m²; 21 m",
      "explanation": "6·4,5=27; 2(6+4,5)=21."
    }
  },
  "M07.01": {
    "title": "Verificarea diagonalei unei rame",
    "context": "O ramă pătrată are latura de 70 cm. Proiectantul trebuie să estimeze diagonala.",
    "question": "Între ce centimetri întregi este diagonala?",
    "model": "d² = 70²+70²; d = 70√2",
    "steps": [
      "Calculăm: d²=9 800.",
      "98²=9 604 < 9 800 și 99²=9 801 > 9 800.",
      "Prin urmare 98<d<99; exact d=70√2."
    ],
    "answer": "Diagonala se află între 98 și 99 cm.",
    "reflection": "Radicalul exprimă lungimea exactă; estimarea este utilă la tăiere.",
    "tryIt": {
      "question": "Un pătrat are latura 20 cm. Între ce centimetri întregi este diagonala?",
      "answer": "28 și 29 cm",
      "explanation": "d²=800; 28²=784<800<841=29²."
    }
  },
  "M07.02": {
    "title": "O grădină cu bordură adăugată",
    "context": "Un strat pătrat de flori are latura x metri. Se adaugă o bordură de 1 m pe toate laturile, deci noua latură este x+2 m.",
    "question": "Care este aria suplimentară, în funcție de x? Dar pentru x=4?",
    "model": "(x+2)²−x²",
    "steps": [
      "Dezvoltăm pătratul: x²+4x+4.",
      "Scădem aria inițială: 4x+4.",
      "Pentru x=4: 4·4+4=20."
    ],
    "answer": "4x+4 m²; pentru x=4 m, 20 m².",
    "reflection": "Formula include și cele patru unități pătrate din colțuri. x>0.",
    "tryIt": {
      "question": "Dacă dimensiunea crește cu 3 m, cât este aria suplimentară la x=5 m?",
      "answer": "39 m²",
      "explanation": "(5+3)²−5²=64−25=39 m²; echivalent 6x+9."
    }
  },
  "M07.03": {
    "title": "Costul unei plimbări cu bicicleta",
    "context": "Un serviciu ipotetic închiriază bicicleta cu 15 lei la pornire și 8 lei pentru fiecare oră întreagă.",
    "question": "Ce cost are închirierea pentru 3 ore? Scrie modelul funcției.",
    "model": "C(h)=15+8h, h∈ℕ",
    "steps": [
      "Pornirea este valoarea C(0)=15.",
      "Fiecare oră adaugă 8 lei.",
      "C(3)=15+8·3=39."
    ],
    "answer": "C(h)=15+8h; 39 lei pentru 3 ore.",
    "reflection": "Graficul punctelor are o creștere constantă de 8 lei/oră.",
    "tryIt": {
      "question": "Cu pornire 12 lei și 6 lei/oră, cât costă 5 ore?",
      "answer": "42 lei",
      "explanation": "C(5)=12+6·5=42."
    }
  },
  "M07.04": {
    "title": "Buget pentru materiale",
    "context": "Un club are 190 lei pentru materiale; transportul costă 30 lei, iar fiecare kit costă 20 lei.",
    "question": "Câte kituri poate cumpăra cel mult?",
    "model": "30+20x≤190, x întreg nenegativ",
    "steps": [
      "Scădem 30: 20x≤160.",
      "Împărțim la 20, pozitiv: x≤8.",
      "Verificăm: 8 kituri costă 190 lei, 9 costă 210 lei."
    ],
    "answer": "Cel mult 8 kituri.",
    "reflection": "La împărțirea unei inecuații cu număr pozitiv sensul rămâne.",
    "tryIt": {
      "question": "Buget 125 lei, transport 17 lei, kit 12 lei. Câte kituri cel mult?",
      "answer": "9",
      "explanation": "17+12x≤125 ⇒ 12x≤108 ⇒ x≤9."
    }
  },
  "M07.05": {
    "title": "Emblema simetrică",
    "context": "O emblemă în coordonate (cm) are punctul A(3,2). Punctul pereche trebuie să fie simetric față de axa Oy.",
    "question": "Care sunt coordonatele lui A′ și distanța AA′?",
    "model": "Simetrie față de Oy: (x,y)→(−x,y)",
    "steps": [
      "Axa Oy este dreapta x=0.",
      "Schimbăm semnul abscisei: A′(−3,2).",
      "AA′=3−(−3)=6 cm, iar mijlocul (0,2) se află pe axă."
    ],
    "answer": "A′(−3,2); AA′=6 cm.",
    "reflection": "Simetria față de o axă păstrează distanța la acea axă.",
    "tryIt": {
      "question": "B(−5,4) se reflectă față de Ox. Unde este B′?",
      "answer": "B′(−5,−4)",
      "explanation": "Pentru Ox schimbăm doar semnul ordonatei."
    }
  },
  "M07.06": {
    "title": "Două cadre pentru o copertină",
    "context": "Un meșter construiește două cadre triunghiulare plane. Primul are laturile de 3, 4 și 5 m, iar al doilea de 5, 3 și 4 m.",
    "question": "Sunt cele două cadre congruente?",
    "model": "Criteriul LLL (trei laturi corespunzătoare egale)",
    "steps": [
      "Ordonăm laturile fiecărui cadru: 3, 4, 5.",
      "Verificăm existența: 3+4>5, iar celelalte inegalități sunt îndeplinite.",
      "Aplicăm LLL: triunghiurile sunt congruente, indiferent de orientare."
    ],
    "answer": "Da, au aceeași formă și mărime.",
    "reflection": "Egalitatea a două laturi singure nu ar ajunge la concluzie.",
    "tryIt": {
      "question": "Cadre cu 5, 5, 8 m și 8, 5, 5 m: sunt congruente?",
      "answer": "Da",
      "explanation": "5+5>8, iar toate cele trei laturi coincid: LLL."
    }
  },
  "M08.01": {
    "title": "Date de la un senzor",
    "context": "Un senzor transmite 4·10³ valori în fiecare zi timp de 2·10² zile.",
    "question": "Câte valori transmite în total, în notație științifică?",
    "model": "N=(4·10³)(2·10²)",
    "steps": [
      "Înmulțim coeficienții: 4·2=8.",
      "Pentru aceeași bază, adunăm exponenții: 10³·10²=10⁵.",
      "Coeficientul 8 este între 1 și 10."
    ],
    "answer": "8·10⁵ valori, adică 800 000.",
    "reflection": "Notația științifică face ordinele de mărime ușor de comparat.",
    "tryIt": {
      "question": "3·10⁴ valori pe zi, 2·10² zile: total?",
      "answer": "6·10⁶",
      "explanation": "(3·2)·10^(4+2)=6·10⁶."
    }
  },
  "M08.02": {
    "title": "Materialul recuperat dintr-un panou",
    "context": "Dintr-un panou pătrat de latură x dm se decupează un pătrat interior de latură 4 dm, cu x>4.",
    "question": "Cum se factorizează aria rămasă și cât este pentru x=9?",
    "model": "A=x²−16=(x−4)(x+4)",
    "steps": [
      "Observăm diferența de pătrate: 16=4².",
      "Folosim a²−b²=(a−b)(a+b).",
      "La x=9: (9−4)(9+4)=5·13=65."
    ],
    "answer": "A=(x−4)(x+4) dm²; la x=9, 65 dm².",
    "reflection": "Factorizarea verifică rezultatul: 81−16=65.",
    "tryIt": {
      "question": "Panou cu latura x dm și decupaj pătrat cu latura 5 dm; pentru x=8, aria rămasă?",
      "answer": "39 dm²",
      "explanation": "(8−5)(8+5)=3·13=39."
    }
  },
  "M08.03": {
    "title": "Rafturi pentru cărți",
    "context": "La amenajarea unei biblioteci, primul raft primește 12 cărți; fiecare raft următor are exact 3 cărți în plus.",
    "question": "Câte cărți are raftul 6?",
    "model": "aₙ=12+3(n−1), n≥1",
    "steps": [
      "Primul termen a₁=12.",
      "Până la raftul 6 facem 5 creșteri cu 3.",
      "a₆=12+3·5=27."
    ],
    "answer": "27 cărți.",
    "reflection": "n−1 numără trecerile dintre rafturi, nu numărul total de rafturi.",
    "tryIt": {
      "question": "Primul raft are 8 cărți, apoi se adaugă 4 la fiecare raft. Câte are raftul 7?",
      "answer": "32",
      "explanation": "8+4·(7−1)=32."
    }
  },
  "M08.04": {
    "title": "Bilete pentru un spectacol",
    "context": "La un spectacol școlar s-au vândut 20 bilete, adulte la 45 lei și elevi la 25 lei. Încasarea ipotetică este 660 lei.",
    "question": "Câte bilete de fiecare tip s-au vândut?",
    "model": "a+e=20; 45a+25e=660",
    "steps": [
      "Din prima ecuație e=20−a.",
      "Înlocuim: 45a+25(20−a)=660 ⇒ 20a=160.",
      "a=8, e=12; control 360+300=660."
    ],
    "answer": "8 adulți și 12 elevi.",
    "reflection": "Ambele ecuații trebuie satisfăcute, iar numerele sunt întregi nenegative.",
    "tryIt": {
      "question": "15 bilete de 30 lei sau 10 lei, total 270 lei. Câte din fiecare?",
      "answer": "6 bilete de 30 lei, 9 de 10 lei",
      "explanation": "x+y=15; 30x+10y=270 ⇒ 20x=120 ⇒ x=6, y=9."
    }
  },
  "M08.05": {
    "title": "Dimensiunile unei sere",
    "context": "O seră dreptunghiulară are aria de 54 m² și lungimea cu 3 m mai mare decât lățimea.",
    "question": "Care sunt dimensiunile?",
    "model": "x(x+3)=54; x>0",
    "steps": [
      "Dezvoltăm: x²+3x−54=0.",
      "Factorizăm: (x−6)(x+9)=0 ⇒ x=6 sau x=−9.",
      "Lățimea pozitivă este 6; lungimea 6+3=9."
    ],
    "answer": "6 m și 9 m.",
    "reflection": "Rădăcina negativă nu reprezintă o lungime admisibilă.",
    "tryIt": {
      "question": "O parcelă are aria 70 m², lungimea cu 3 m mai mare decât lățimea. Dimensiunile?",
      "answer": "7 m și 10 m",
      "explanation": "x²+3x−70=(x−7)(x+10)=0; x=7."
    }
  },
  "M08.06": {
    "title": "Sectorul unui indicator circular",
    "context": "Pe cadranul unui instrument, două raze formează un unghi la centru de 124°. Un observator privește același arc dintr-un punct de pe arcul opus.",
    "question": "Ce măsură are unghiul înscris?",
    "model": "Unghi înscris = 1/2·unghiul la centru",
    "steps": [
      "Arcul interceptat măsoară 124°.",
      "Vârful unghiului înscris nu se află pe arcul interceptat.",
      "Împărțim la 2: 124°:2=62°."
    ],
    "answer": "62°.",
    "reflection": "Alegerea arcului care nu conține vârful este esențială.",
    "tryIt": {
      "question": "Arcul interceptat măsoară 86°. Cât are unghiul înscris?",
      "answer": "43°",
      "explanation": "86°/2=43°."
    }
  },
  "M08.07": {
    "title": "Înălțimea copacului din umbre",
    "context": "Pe teren orizontal, un stâlp de 1,8 m face o umbră de 1,2 m. În același moment, copacul face o umbră de 6 m.",
    "question": "Ce înălțime are copacul, aproximând razele solare ca paralele?",
    "model": "h/6=1,8/1,2",
    "steps": [
      "Triunghiurile sunt dreptunghice și au același unghi solar.",
      "Raportul înălțime/umbră este 1,8:1,2=1,5.",
      "h=1,5·6=9 m."
    ],
    "answer": "9 m.",
    "reflection": "Umbrele trebuie măsurate simultan, pe teren orizontal, cu obiecte verticale.",
    "tryIt": {
      "question": "Un reper de 1,5 m are umbră de 2 m; umbra unui copac este 8 m. Înălțimea?",
      "answer": "6 m",
      "explanation": "h/8=1,5/2 ⇒ h=6 m."
    }
  },
  "M08.08": {
    "title": "Lungimea cablului într-o clădire",
    "context": "Un cablu drept unește două puncte ale unui proiect de clădire, separate cu 7 m orizontal și 24 m vertical.",
    "question": "Care este lungimea minimă a cablului întins?",
    "model": "c=√(7²+24²)",
    "steps": [
      "Diferențele orizontală și verticală sunt perpendiculare.",
      "Pitagora: c²=49+576=625.",
      "Lungimea pozitivă este √625=25."
    ],
    "answer": "25 m, fără rezervă.",
    "reflection": "O conexiune care urmează ocoluri poate necesita mai mult cablu.",
    "tryIt": {
      "question": "Diferențele sunt 8 m și 15 m. Cât măsoară conexiunea dreaptă?",
      "answer": "17 m",
      "explanation": "√(8²+15²)=√289=17."
    }
  },
  "M08.09": {
    "title": "Linia mijlocie a unui teren trapezoidal",
    "context": "Un teren trapezoidal are două laturi paralele de 28 m și 16 m. Se trasează segmentul dintre mijloacele celorlalte două laturi.",
    "question": "Cât măsoară segmentul?",
    "model": "m=(B+b)/2",
    "steps": [
      "Identificăm laturile paralele ca baze.",
      "Adunăm bazele: 28+16=44.",
      "Împărțim la 2: m=22."
    ],
    "answer": "22 m.",
    "reflection": "Segmentul este paralel cu ambele baze, indiferent de înălțime.",
    "tryIt": {
      "question": "Baze 35 m și 19 m. Cât este linia mijlocie?",
      "answer": "27 m",
      "explanation": "(35+19)/2=27."
    }
  },
  "M08.10": {
    "title": "Traseul unui curier pe hartă",
    "context": "Un curier merge 4 km spre est, apoi 3 km spre nord. Considerăm segmentele rectilinii și axele orientate est și nord.",
    "question": "Care este vectorul deplasării totale și modulul lui?",
    "model": "u=(4,0), v=(0,3); u+v",
    "steps": [
      "Adunăm componentele: (4+0,0+3)=(4,3).",
      "Modulul: √(4²+3²)=5 km.",
      "Drumul parcurs efectiv a fost 7 km."
    ],
    "answer": "Vectorul (4,3) km; modulul 5 km.",
    "reflection": "Deplasarea este orientată; distanța parcursă nu este mereu modulul deplasării.",
    "tryIt": {
      "question": "Mers 6 km est și 8 km nord: deplasarea și modulul?",
      "answer": "(6,8) km; 10 km",
      "explanation": "Adunăm vectorii și calculăm √(36+64)=10."
    }
  },
  "M09.01": {
    "title": "Scara unui plan geometric",
    "context": "Într-un proiect, lungimea reală a unui segment este 20 m. O unitate de pe plan reprezintă √5 m.",
    "question": "Exprimă lungimea de pe plan exact, cu numitor rațional.",
    "model": "d=20/√5",
    "steps": [
      "Radicalul √5 este pozitiv și nenul.",
      "Înmulțim cu √5/√5: 20√5/5.",
      "Simplificăm: d=4√5 unități."
    ],
    "answer": "4√5 unități.",
    "reflection": "Raportul poate fi scris exact în ambele forme; raționalizarea facilitează unele calcule.",
    "tryIt": {
      "question": "Pe un plan, unitatea reprezintă √3 m. Un segment real de 12 m are ce lungime exactă?",
      "answer": "4√3 unități",
      "explanation": "12/√3=12√3/3=4√3."
    }
  },
  "M09.02": {
    "title": "Costul mediu al producției",
    "context": "Într-un atelier, pregătirea costă 120 lei, iar confecționarea fiecărei agende costă 8 lei.",
    "question": "Care este costul mediu pe agendă la x agende? Calculează pentru x=30.",
    "model": "C(x)=(120+8x)/x; x∈ℕ*",
    "steps": [
      "Împărțim costul total la numărul de agende.",
      "Separăm termenii: C(x)=120/x+8.",
      "Pentru 30 de agende: 120/30+8=12."
    ],
    "answer": "12 lei pe agendă, la 30 agende.",
    "reflection": "x=0 nu este admis; costul fix pe exemplar scade când x crește.",
    "tryIt": {
      "question": "Pregătirea costă 90 lei, producția 5 lei/exemplar; costul mediu la 18 exemplare?",
      "answer": "10 lei/exemplar",
      "explanation": "90/18+5=5+5=10."
    }
  },
  "M09.03": {
    "title": "Grădina cu gard pe trei laturi",
    "context": "Lângă un zid drept, o grădină dreptunghiulară are la dispoziție 24 m de gard pentru celelalte trei laturi.",
    "question": "Ce dimensiuni maximizează aria?",
    "model": "A(x)=x(24−2x), 0<x<12",
    "steps": [
      "Cele două laturi perpendiculare pe zid au lungimea x; cea paralelă are 24−2x.",
      "A(x)=−2x²+24x; vârful parabolei este la x=−24/(2·(−2))=6.",
      "Latura paralelă cu zidul este 12 m; aria=6·12=72 m²."
    ],
    "answer": "6 m × 12 m; 72 m².",
    "reflection": "Coeficientul lui x² este negativ, deci vârful dă maximul, în domeniu.",
    "tryIt": {
      "question": "Cu 40 m de gard pe trei laturi, ce dimensiuni și ce arie maximă obții?",
      "answer": "10 m × 20 m; 200 m²",
      "explanation": "A=−2x²+40x, vârful este x=10. Cealaltă latură este 20 m."
    }
  },
  "M09.04": {
    "title": "Debitul mediu al unei echipe",
    "context": "O echipă trebuie să sorteze 120 de dosare; dacă lucrează x ore la debit constant, ritmul mediu este 120/x dosare/oră.",
    "question": "În câte ore termină dacă ritmul este 15 dosare/oră?",
    "model": "120/x=15, x>0",
    "steps": [
      "Condiția x>0 exclude numitorul zero.",
      "Înmulțim ambele membre cu x: 120=15x.",
      "x=8. Verificăm: 120/8=15."
    ],
    "answer": "8 ore.",
    "reflection": "Modelul presupune debit mediu constant; pauzele pot fi incluse în timpul total.",
    "tryIt": {
      "question": "90 dosare la 18 dosare/oră: câte ore?",
      "answer": "5 ore",
      "explanation": "90/x=18 ⇒ x=5; valoarea este pozitivă."
    }
  },
  "M09.05": {
    "title": "Timpul de drum către școală",
    "context": "Timpurile unei săptămâni, în minute, sunt 20, 25, 20, 30 și 35.",
    "question": "Calculează media și mediana.",
    "model": "Media=Σt/5; mediana=termenul central ordonat",
    "steps": [
      "Suma: 20+25+20+30+35=130.",
      "Media: 130/5=26 minute.",
      "Ordonăm 20,20,25,30,35; valoarea centrală este 25."
    ],
    "answer": "Media 26 min; mediana 25 min.",
    "reflection": "Media folosește toate valorile; mediana este mai puțin influențată de observații extreme.",
    "tryIt": {
      "question": "Timpurile sunt 12, 14, 15, 19, 40 minute. Media și mediana?",
      "answer": "20 min, 15 min",
      "explanation": "Suma 100; împărțim la 5. Termenul central este 15."
    }
  },
  "M09.06": {
    "title": "Coarda unei ferestre circulare",
    "context": "O fereastră circulară are rază de 13 dm; traversa orizontală este la 5 dm de centrul ei.",
    "question": "Cât măsoară traversa (coarda)?",
    "model": "(c/2)²+5²=13²",
    "steps": [
      "Perpendiculara din centru pe coardă o înjumătățește.",
      "Jumătatea corzii este √(169−25)=√144=12 dm.",
      "Coarda întreagă: 2·12=24 dm."
    ],
    "answer": "24 dm.",
    "reflection": "Modelul presupune că distanța de 5 dm este cea perpendiculară pe coardă.",
    "tryIt": {
      "question": "Cerc cu raza 10 cm și coardă la distanța 6 cm de centru. Cât are coarda?",
      "answer": "16 cm",
      "explanation": "2√(100−36)=2·8=16."
    }
  },
  "M09.07": {
    "title": "Vopsirea unui perete cu fereastră",
    "context": "Un perete are forma unui dreptunghi de 6 m pe 3 m; o fereastră dreptunghiulară de 2 m pe 1,5 m nu se vopsește.",
    "question": "Ce arie urmează să fie vopsită?",
    "model": "A=6·3−2·1,5",
    "steps": [
      "Aria brută: 18 m².",
      "Aria ferestrei: 3 m².",
      "Scădem: 18−3=15 m²."
    ],
    "answer": "15 m².",
    "reflection": "Aria utilă exclude golurile; pentru cantitatea de vopsea se mai ia în calcul consumul pe m².",
    "tryIt": {
      "question": "Perete 5 m×4 m cu ușă 2 m×1 m. Ce arie se vopsește?",
      "answer": "18 m²",
      "explanation": "20−2=18 m²."
    }
  },
  "M09.08": {
    "title": "Cutii pentru depozitare",
    "context": "O cutie dreptunghiulară închisă are dimensiuni interioare de 40 cm, 30 cm și 20 cm. Neglijăm grosimea materialului.",
    "question": "Ce volum are și cât carton este necesar pentru suprafața totală?",
    "model": "V=abc; Aₜ=2(ab+ac+bc)",
    "steps": [
      "V=40·30·20=24 000 cm³=24 L.",
      "Fețele au arii 1 200, 800 și 600 cm², fiecare de două ori.",
      "Aₜ=2(1 200+800+600)=5 200 cm²."
    ],
    "answer": "24 L și 5 200 cm².",
    "reflection": "Cartonul real include clapete de asamblare și pierderi.",
    "tryIt": {
      "question": "Cutie închisă de 20×10×10 cm. Volum și arie totală?",
      "answer": "2 L; 1 000 cm²",
      "explanation": "20·10·10=2 000 cm³; 2(200+200+100)=1 000 cm²."
    }
  },
  "M09.09": {
    "title": "Rezervor cilindric pentru ploaie",
    "context": "Un rezervor cilindric drept, cu diametrul interior 6 dm, are înălțimea utilă 10 dm.",
    "question": "Ce capacitate are, la litru cel mai apropiat?",
    "model": "V=πr²h, r=3 dm",
    "steps": [
      "Diametrul se împarte la 2: r=3 dm.",
      "V=π·9·10=90π dm³.",
      "1 dm³=1 L; 90π≈282,74 L."
    ],
    "answer": "90π L ≈ 283 L.",
    "reflection": "Capacitatea ideală neglijează grosimea pereților, rezerva și elementele interioare.",
    "tryIt": {
      "question": "Rezervor cilindric cu r=2 dm, h=5 dm. Capacitatea aproximativă?",
      "answer": "20π L ≈ 63 L",
      "explanation": "V=π·2²·5=20π dm³."
    }
  },
  "M10.01": {
    "title": "Participare la cluburi",
    "context": "Din 32 elevi, 18 sunt la clubul de informatică, 14 la clubul de matematică, iar 6 la ambele.",
    "question": "Câți elevi participă la cel puțin unul și câți la niciunul?",
    "model": "|A∪B|=|A|+|B|−|A∩B|",
    "steps": [
      "Adunăm membrii: 18+14=32.",
      "Scădem intersecția, numărată dublu: 32−6=26.",
      "Din totalul de 32, rămân 32−26=6 elevi."
    ],
    "answer": "26 la cel puțin un club; 6 la niciunul.",
    "reflection": "Intersecția împiedică numărarea dublă.",
    "tryIt": {
      "question": "Din 40 elevi: 21 la A, 16 la B, 7 la ambele. Câți la niciunul?",
      "answer": "10",
      "explanation": "|A∪B|=21+16−7=30; 40−30=10."
    }
  },
  "M10.02": {
    "title": "Creșterea unui fișier duplicat",
    "context": "Într-un model informatic, pornim cu 4 MB și duplicăm toate copiile existente la fiecare pas, astfel încât volumul total se dublează.",
    "question": "După câte dublări atinge 128 MB?",
    "model": "4·2ⁿ=128, n∈ℕ",
    "steps": [
      "Împărțim prin 4: 2ⁿ=32.",
      "32=2⁵; deci n=log₂32=5.",
      "Verificăm: 4·32=128 MB."
    ],
    "answer": "5 dublări.",
    "reflection": "Logaritmul răspunde concret la întrebarea „ce exponent produce valoarea?”.",
    "tryIt": {
      "question": "Pornind cu 3 MB, după câte dublări totalul devine 384 MB?",
      "answer": "7",
      "explanation": "384/3=128=2⁷."
    }
  },
  "M10.03": {
    "title": "Decuparea unei cutii",
    "context": "Dintr-un carton de 30×20 cm se decupează la fiecare colț câte un pătrat de latură x cm. Marginile se ridică, formând o cutie fără capac.",
    "question": "Scrie volumul ca polinom și calculează pentru x=3 cm.",
    "model": "V(x)=x(30−2x)(20−2x), 0<x<10",
    "steps": [
      "Baza are dimensiunile 30−2x și 20−2x.",
      "Înmulțim: V(x)=600x−100x²+4x³.",
      "Pentru x=3: 3·24·14=1 008 cm³."
    ],
    "answer": "V=4x³−100x²+600x; V(3)=1 008 cm³.",
    "reflection": "Domeniul provine din geometrie; la x≥10 baza nu mai este pozitivă.",
    "tryIt": {
      "question": "Carton 24×16 cm, pătrate de 2 cm: ce volum are cutia?",
      "answer": "480 cm³",
      "explanation": "2(24−4)(16−4)=2·20·12=480."
    }
  },
  "M10.04": {
    "title": "Conversia și calibrarea senzorului",
    "context": "Un senzor oferă o valoare brută x. Calibrarea ipotetică g(x)=0,5x+2 dă temperatura în °C; afișajul o transformă în °F prin f(t)=1,8t+32.",
    "question": "Ce valoare afișează pentru x=20 și care este funcția compusă?",
    "model": "(f∘g)(x)=1,8(0,5x+2)+32",
    "steps": [
      "Calibrăm mai întâi: g(20)=12 °C.",
      "Convertim: f(12)=1,8·12+32=53,6 °F.",
      "Dezvoltăm compunerea: (f∘g)(x)=0,9x+35,6."
    ],
    "answer": "53,6 °F; funcția compusă este 0,9x+35,6.",
    "reflection": "Ordinea operațiilor contează; compunerea reprezintă o succesiune.",
    "tryIt": {
      "question": "g(x)=2x−1 și f(t)=3t+4. Cât este (f∘g)(2)?",
      "answer": "13",
      "explanation": "g(2)=3; f(3)=13."
    }
  },
  "M10.05": {
    "title": "Compararea a două modele de cost",
    "context": "Pentru un lot de x unități, două modele ipotetice în lei sunt A(x)=40+5x și B(x)=x²+8.",
    "question": "La ce lot nenegativ au același cost?",
    "model": "40+5x=x²+8, x≥0",
    "steps": [
      "Aducem la zero: x²−5x−32=0.",
      "Δ=25+128=153=9·17.",
      "Soluțiile: (5±3√17)/2; doar semnul + dă x≥0."
    ],
    "answer": "x=(5+3√17)/2≈8,68 unități; pentru loturi întregi, schimbarea avantajului se află între 8 și 9 unități.",
    "reflection": "Egalitatea modelelor poate avea soluții reale neîntregi; nu presupune un lot întreg egal.",
    "tryIt": {
      "question": "Model A=24+2x, B=x²+9. La ce x≥0 coincid?",
      "answer": "5",
      "explanation": "x²−2x−15=(x−5)(x+3)=0; alegem x=5."
    }
  },
  "M10.06": {
    "title": "Înălțimea unei clădiri fără măsurare directă",
    "context": "Un observator se află pe teren orizontal la 20 m de clădire, cu instrumentul la 1,5 m de sol. Unghiul de înălțare spre partea superioară este 45°.",
    "question": "Ce înălțime are clădirea, în modelul ideal?",
    "model": "tg 45°=(H−1,5)/20",
    "steps": [
      "În triunghi, cateta orizontală este 20 m, iar cea verticală H−1,5.",
      "tg 45°=1, deci H−1,5=20.",
      "Adăugăm înălțimea instrumentului: H=21,5."
    ],
    "answer": "21,5 m.",
    "reflection": "Când măsurarea pornește deasupra solului, trebuie adăugată înălțimea instrumentului.",
    "tryIt": {
      "question": "La 12 m de o clădire, unghiul este 45°, iar instrumentul este la 1,8 m. Înălțimea?",
      "answer": "13,8 m",
      "explanation": "12·tg 45°+1,8=12+1,8=13,8 m."
    }
  },
  "M10.07": {
    "title": "Suprafața unui pavilion triunghiular",
    "context": "Un pavilion are planul triunghiular cu laturile de 7, 8 și 9 m.",
    "question": "Ce suprafață poate fi acoperită?",
    "model": "Heron: s=(a+b+c)/2; A=√(s(s−a)(s−b)(s−c))",
    "steps": [
      "Laturile respectă inegalitățile triunghiului.",
      "Semiperimetru: s=(7+8+9)/2=12 m.",
      "A=√(12·5·4·3)=√720=12√5 m²."
    ],
    "answer": "12√5 m² ≈26,83 m².",
    "reflection": "Heron folosește cele trei laturi fără a cere o măsurare directă a înălțimii.",
    "tryIt": {
      "question": "Pavilion cu laturile 5, 5, 6 m. Ce arie are?",
      "answer": "12 m²",
      "explanation": "s=8; A=√(8·3·3·2)=√144=12."
    }
  },
  "M11.01": {
    "title": "Economii lunare progresive",
    "context": "Un elev începe să economisească 100 lei în prima lună, apoi depune cu 20 lei mai mult în fiecare lună. Ignorăm dobânda.",
    "question": "Cât economisește în total în 6 luni?",
    "model": "aₙ=100+20(n−1); Sₙ=n(a₁+aₙ)/2",
    "steps": [
      "a₆=100+20·5=200 lei.",
      "S₆=6(100+200)/2.",
      "Calculăm: 3·300=900 lei."
    ],
    "answer": "900 lei.",
    "reflection": "Suma progresiei este numărul depunerilor ori media primei și ultimei depuneri.",
    "tryIt": {
      "question": "Prima lună 80 lei, creștere 10 lei/lună. Cât strânge în 8 luni?",
      "answer": "920 lei",
      "explanation": "a₈=150; S₈=8(80+150)/2=920."
    }
  },
  "M11.02": {
    "title": "Costul mediu la producție mare",
    "context": "Pregătirea producției costă 600 lei, iar costul marginal este constant, 12 lei/exemplar. Pentru x exemplare considerăm modelul continuu C(x)=12+600/x.",
    "question": "Ce limită are costul mediu pentru loturi tot mai mari?",
    "model": "lim(x→+∞)(12+600/x)",
    "steps": [
      "Modelul este definit pentru x>0.",
      "Când x crește fără limită, 600/x→0.",
      "Prin regula sumei, limita este 12 lei/exemplar."
    ],
    "answer": "12 lei/exemplar, asimptotă orizontală.",
    "reflection": "Costul mediu este peste 12 pentru orice lot finit; limita nu înseamnă că producția infinită este realizabilă.",
    "tryIt": {
      "question": "Cost fix 450 lei, cost variabil 9 lei/unitate. Către ce limită tinde costul mediu?",
      "answer": "9 lei/unitate",
      "explanation": "9+450/x→9 dacă x→+∞."
    }
  },
  "M11.03": {
    "title": "Optimizarea volumului unei cutii",
    "context": "Dintr-un carton pătrat de 24 cm se taie pătrate de latură x la fiecare colț, apoi se ridică marginile.",
    "question": "Ce x maximizează volumul ideal al cutiei?",
    "model": "V(x)=x(24−2x)², 0<x<12",
    "steps": [
      "Derivăm: V′=(24−2x)(24−6x).",
      "V′=0 la x=4 sau x=12; 12 este marginea domeniului și dă baza nulă.",
      "Pentru 0<x<4, V′>0; pentru 4<x<12, V′<0. Maximul este la x=4; V=4·16²=1 024 cm³."
    ],
    "answer": "x=4 cm și volum maxim 1 024 cm³.",
    "reflection": "Testul semnului derivatei distinge maximul de un minim sau o margine.",
    "tryIt": {
      "question": "Carton pătrat de 30 cm, același model. Ce tăietură optimizează volumul și cât este maximul?",
      "answer": "5 cm; 2 000 cm³",
      "explanation": "V′=(30−2x)(30−6x), semnul se schimbă + la − la x=5; V(5)=5·20²=2 000."
    }
  },
  "M11.04": {
    "title": "Rotația unui punct într-o animație",
    "context": "Într-o animație 2D, punctul (3,2) este codificat prin z=3+2i. Înmulțirea prin i reprezintă rotația antiorară cu 90° în jurul originii.",
    "question": "Unde ajunge punctul? Cât măsoară distanța la origine?",
    "model": "z′=iz; |z′|=|z|",
    "steps": [
      "iz=3i+2i²=−2+3i.",
      "Coordonatele sunt (−2,3).",
      "|z′|=√((-2)²+3²)=√13."
    ],
    "answer": "P′(−2,3); distanța √13 unități.",
    "reflection": "Modulul rămâne neschimbat deoarece |i|=1: rotația păstrează distanța.",
    "tryIt": {
      "question": "Punctul (4,−1) se rotește antiorar cu 90°. Coordonate?",
      "answer": "(1,4)",
      "explanation": "i(4−i)=1+4i."
    }
  },
  "M11.05": {
    "title": "Planificarea materialelor într-un atelier",
    "context": "Două produse folosesc materiale diferite: A cere 2 m de material I și 1 m de material II; B cere 1 m din I și 3 m din II. Se produc 4 A și 5 B.",
    "question": "Ce cantitate totală din fiecare material este necesară?",
    "model": "[[2,1],[1,3]] · [4,5]ᵀ",
    "steps": [
      "Rândurile matricei corespund materialelor, coloanele produselor.",
      "Material I: 2·4+1·5=13 m.",
      "Material II: 1·4+3·5=19 m."
    ],
    "answer": "13 m de material I și 19 m de material II.",
    "reflection": "Dimensiunile matricei trebuie să corespundă; unitățile se păstrează în fiecare rând.",
    "tryIt": {
      "question": "Aceeași matrice, dar 3 A și 2 B. Necesarul?",
      "answer": "8 m I; 9 m II",
      "explanation": "2·3+2=8; 3+3·2=9."
    }
  },
  "M11.06": {
    "title": "Orientarea șinelor într-un depozit",
    "context": "Un depozit folosește coordonate (x,y,z) în metri. O șină este pe direcția x, de la A(0,0,2) la B(5,0,2); pardoseala este planul z=0.",
    "question": "Șina este paralelă cu pardoseala sau o intersectează?",
    "model": "Dreapta AB: z=2, y=0; planul pardoselii: z=0.",
    "steps": [
      "Vectorul director AB=(5,0,0).",
      "Direcția este orizontală, deci paralelă cu o dreaptă din planul z=0.",
      "Dreapta are z=2 peste tot, deci nu are puncte comune cu planul."
    ],
    "answer": "AB este paralelă cu planul pardoselii.",
    "reflection": "O dreaptă cu direcție paralelă planului poate fi și inclusă în el; aici z=2 exclude cazul.",
    "tryIt": {
      "question": "Șina trece prin (0,1,0) și (4,1,0). Față de z=0, unde se află?",
      "answer": "Este inclusă în planul z=0.",
      "explanation": "Toate punctele dreptei au z=0."
    }
  },
  "M11.07": {
    "title": "Montarea unui stâlp perpendicular",
    "context": "Un stâlp vertical are baza O(0,0,0) și vârful P(0,0,5) m; o ancoră la sol este A(12,0,0) m.",
    "question": "Cât are cablul drept PA și unghiul său cu solul?",
    "model": "PA=√(5²+12²); tg α=5/12",
    "steps": [
      "Proiecția lui P pe planul solului este O.",
      "În triunghiul dreptunghic POA: PA=√169=13 m.",
      "Unghiul dintre cablu și proiecția OA are tg α=5/12; α≈22,62°."
    ],
    "answer": "13 m; α≈22,62°.",
    "reflection": "Unghiul cu planul se măsoară față de proiecția pe plan.",
    "tryIt": {
      "question": "Stâlp 6 m și ancoră la 8 m orizontal. Lungimea cablului și tg α?",
      "answer": "10 m; 3/4",
      "explanation": "√(36+64)=10; tg α=6/8=3/4."
    }
  },
  "M11.08": {
    "title": "Macheta unei clădiri",
    "context": "O machetă tridimensională are volum de 250 cm³. Toate dimensiunile liniare sunt mărite cu factorul 2.",
    "question": "Ce volum și ce factor de creștere a ariei suprafeței are noua machetă?",
    "model": "V′=k³V; A′=k²A",
    "steps": [
      "k=2 pentru toate lungimile.",
      "Aria se mărește de 2²=4 ori.",
      "Volumul se mărește de 2³=8 ori: 250·8=2 000 cm³."
    ],
    "answer": "2 000 cm³; aria devine de 4 ori mai mare.",
    "reflection": "Factorul liniar nu este același cu factorul volumic.",
    "tryIt": {
      "question": "O machetă de 100 cm³ este mărită de 4 ori liniar. Volum nou și factor de arie?",
      "answer": "6 400 cm³; factor 16",
      "explanation": "100·4³=6 400; 4²=16."
    }
  },
  "M11.09": {
    "title": "Distanța minimă de la un punct la o alee",
    "context": "Pe planul unei curți, marginea unei alei drepte și suficient de lungi are ecuația 3x+4y−20=0, iar punctul P este (4,3), în metri.",
    "question": "Care este distanța minimă de la P la această dreaptă?",
    "model": "d=|ax₀+by₀+c|/√(a²+b²)",
    "steps": [
      "Identificăm a=3, b=4, c=−20.",
      "Numărătorul: |3·4+4·3−20|=4.",
      "Numitorul: √(9+16)=5."
    ],
    "answer": "4/5 m = 0,8 m.",
    "reflection": "Formula dă distanța la dreapta infinită. Pentru un segment scurt trebuie verificat unde cade piciorul perpendicularei.",
    "tryIt": {
      "question": "P(2,1), dreapta 3x+4y−5=0. Distanță?",
      "answer": "1 m",
      "explanation": "|6+4−5|/5=1."
    }
  },
  "M12.01": {
    "title": "Deplasarea pornind de la viteza variabilă",
    "context": "Un cărucior se deplasează în linie dreaptă cu viteza v(t)=2t+3 m/s, pentru t≥0 secunde. Poziția inițială este s(0)=5 m.",
    "question": "Determină s(t) și poziția la 4 s.",
    "model": "s′(t)=v(t); s(t)=∫(2t+3)dt",
    "steps": [
      "Integrăm termen cu termen: s(t)=t²+3t+C.",
      "Condiția s(0)=5 dă C=5.",
      "s(4)=16+12+5=33 m."
    ],
    "answer": "s(t)=t²+3t+5; s(4)=33 m.",
    "reflection": "Constanta primitivei este determinată de poziția inițială; unitățile sunt secunde și metri.",
    "tryIt": {
      "question": "v(t)=4t+2 m/s și s(0)=3 m. Poziția la t=2 s?",
      "answer": "15 m",
      "explanation": "s(t)=2t²+2t+3; s(2)=8+4+3=15."
    }
  },
  "M12.02": {
    "title": "Volumul de apă intrat într-un rezervor",
    "context": "Debitul de umplere al rezervorului este q(t)=6+2t L/min, pe durata a 5 minute.",
    "question": "Câți litri intră în acest interval?",
    "model": "V=∫₀⁵(6+2t)dt",
    "steps": [
      "Debitul este nenegativ și t se măsoară în minute.",
      "O primitivă este Q(t)=6t+t².",
      "Q(5)−Q(0)=30+25=55 L."
    ],
    "answer": "55 L.",
    "reflection": "Integrala debitului în timp produce volum, deoarece L/min × min = L.",
    "tryIt": {
      "question": "q(t)=4+t L/min timp de 6 min. Ce volum intră?",
      "answer": "42 L",
      "explanation": "∫₀⁶(4+t)dt=24+36/2=42."
    }
  },
  "M12.03": {
    "title": "Selectarea unei echipe de proiect",
    "context": "Din 8 elevi disponibili se aleg 3 pentru echipă, fără roluri diferite.",
    "question": "Câte echipe distincte se pot forma?",
    "model": "C(8,3)=8!/(3!·5!)",
    "steps": [
      "Alegerea este fără repetare și ordinea nu contează.",
      "Numărul de selecții ordonate: 8·7·6=336.",
      "Fiecare echipă a fost numărată de 3!=6 ori; 336/6=56."
    ],
    "answer": "56 echipe.",
    "reflection": "Dacă elevii ar avea roluri distincte, ordinea ar conta și ar trebui folosite aranjamente.",
    "tryIt": {
      "question": "Alegem 2 membri din 7, fără roluri. Câte perechi?",
      "answer": "21",
      "explanation": "C(7,2)=7·6/2=21."
    }
  },
  "M12.04": {
    "title": "Inspecția unor produse dintr-un lot",
    "context": "Un lot de 12 produse conține 3 cu defect și 9 fără defect. Se aleg la întâmplare 2 fără înlocuire.",
    "question": "Care este probabilitatea ca ambele să fie fără defect?",
    "model": "P=(9/12)(8/11)",
    "steps": [
      "Prima alegere bună are probabilitate 9/12.",
      "După ea mai rămân 8 produse bune din 11.",
      "P=(9·8)/(12·11)=72/132=6/11."
    ],
    "answer": "6/11 ≈ 54,5%.",
    "reflection": "Fără înlocuire, probabilitățile se modifică; nu tratăm cele două alegeri ca independente.",
    "tryIt": {
      "question": "Lot de 10 produse, 2 defecte; alegem 2 fără înlocuire. Probabilitatea ca ambele să fie bune?",
      "answer": "28/45 ≈ 62,2%",
      "explanation": "(8/10)(7/9)=56/90=28/45."
    }
  },
  "M12.05": {
    "title": "Volumul unui vas cu baze pătrate",
    "context": "Un vas are forma unui trunchi de piramidă dreaptă cu baze pătrate: latura mare 6 dm, mică 3 dm, înălțimea 4 dm.",
    "question": "Ce volum interior are vasul, în litri?",
    "model": "V=h(B+b+√(Bb))/3",
    "steps": [
      "Ariile bazelor: B=6²=36 dm², b=3²=9 dm².",
      "√(Bb)=√324=18 dm².",
      "V=4(36+9+18)/3=4·63/3=84 dm³."
    ],
    "answer": "84 L.",
    "reflection": "Formula presupune un trunchi de piramidă cu baze asemenea și paralele.",
    "tryIt": {
      "question": "Baze pătrate de laturi 4 și 2 dm, înălțimea 3 dm. Volum?",
      "answer": "28 L",
      "explanation": "B=16, b=4, √Bb=8; V=3(16+4+8)/3=28 dm³."
    }
  },
  "M12.06": {
    "title": "Paharul de formă tronconică",
    "context": "Un recipient în formă de trunchi de con drept are raze interioare R=4 cm și r=2 cm, iar înălțimea 9 cm.",
    "question": "Care este capacitatea ideală, în mL?",
    "model": "V=πh(R²+Rr+r²)/3",
    "steps": [
      "Calculăm suma: 16+8+4=28.",
      "V=π·9·28/3=84π cm³.",
      "1 cm³=1 mL; 84π≈263,9."
    ],
    "answer": "84π mL ≈264 mL.",
    "reflection": "Dimensiunile interioare determină capacitatea; nu folosim razele exterioare.",
    "tryIt": {
      "question": "R=3 cm, r=1 cm, h=6 cm. Capacitatea?",
      "answer": "26π mL ≈82 mL",
      "explanation": "V=π·6(9+3+1)/3=26π cm³."
    }
  },
  "M12.07": {
    "title": "Volumul unei capsule geometrice",
    "context": "O machetă are un cilindru de rază 2 cm și înălțime 6 cm, terminat cu două emisfere de aceeași rază. Nu există suprapuneri de volum.",
    "question": "Ce volum are forma combinată?",
    "model": "V=πr²h+4πr³/3",
    "steps": [
      "Cele două emisfere împreună formează o sferă.",
      "Cilindrul are 24π cm³, sfera are 32π/3 cm³.",
      "Adunăm: (72π+32π)/3=104π/3 cm³."
    ],
    "answer": "104π/3 cm³ ≈108,91 cm³.",
    "reflection": "Fețele de îmbinare nu sunt exterioare dacă s-ar calcula aria; aici adunăm volume disjuncte.",
    "tryIt": {
      "question": "Cilindru r=3 cm, h=4 cm, plus două emisfere identice. Volum?",
      "answer": "72π cm³",
      "explanation": "Cilindrul 36π; sfera 4π·27/3=36π; total 72π."
    }
  }
};
