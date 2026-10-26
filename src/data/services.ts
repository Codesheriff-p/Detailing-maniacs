// Service catalogue — content, prices and packages taken from the client's live service pages
// (https://www.detailingmaniacs.ro/servicii/ and each linked page, October 2026).
// Prices are in RON. `vat: true` means the client publishes the price as "+TVA".

export type ImageKey =
  | 'atelier-polish-porsche'
  | 'detailing-interior-usa'
  | 'curatare-jante'
  | 'polish-aripa'
  | 'decontaminare-clay'
  | 'aplicare-folie-oglinda'
  | 'volan-porsche'
  | 'curatare-praguri'
  | 'polish-far'
  | 'polish-capota'
  | 'pregatire-ppf'
  | 'audi-rs6-atelier'
  | 'volan-interior';

export type CategoryKey = 'detailing' | 'protectie' | 'retapitari' | 'confort' | 'cursuri';

export const categories: Record<CategoryKey, { label: string; blurb: string }> = {
  detailing: {
    label: 'Detailing auto',
    blurb: 'Corecția lacului, protecție ceramică, interior, faruri și compartiment motor.',
  },
  protectie: {
    label: 'Protecție & colantări',
    blurb: 'Folie PPF transparentă și colantare integrală cu folii premium.',
  },
  retapitari: {
    label: 'Retapițări',
    blurb: 'Scaune, volan și plafon — piele, textil sau Alcantara, cu aspect OEM.',
  },
  confort: {
    label: 'Insonorizare',
    blurb: 'Mai puțin zgomot de rulare și vibrații, un habitaclu mai liniștit.',
  },
  cursuri: {
    label: 'Cursuri',
    blurb: 'Școala de detailing: 7 zile, 90% practică pe mașini reale.',
  },
};

type Section =
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'steps'; title: string; items: { t: string; d: string }[] }
  | { kind: 'text'; title: string; body: string[] };

export interface Packages {
  title: string;
  levels: string[];
  sizes: { label: string; prices: number[] }[];
  rows?: [string, ...boolean[]][];
  promo?: { percent: number; levels: number[]; label: string };
  note?: string;
}

export interface Service {
  slug: string;
  name: string;
  navLabel: string;
  category: CategoryKey;
  summary: string;
  intro: string[];
  seo: { title: string; description: string };
  image: ImageKey;
  imageAlt: string;
  gallery?: { image: ImageKey; alt: string }[];
  video?: { src: string; poster: ImageKey; label: string };
  price?: { from: number; vat: boolean; label?: string };
  duration?: string;
  sections: Section[];
  packages?: Packages;
  extras?: { label: string; price: number; note?: string }[];
  priceList?: { label: string; price: number; vat: boolean; note?: string }[];
  priceNote?: string;
  faq: { q: string; a: string }[];
  related: string[];
}

export const services: Service[] = [
  {
    slug: 'polish-auto-profesional-bucuresti',
    name: 'Polish exterior & protecție ceramică',
    navLabel: 'Polish exterior',
    category: 'detailing',
    summary:
      'Decontaminare, corecția lacului în 1–4 pași și protecție ceramică de la 3 luni la peste 5 ani.',
    intro: [
      'Detailingul exterior — cunoscut și ca polish auto sau corecție lac — este procesul prin care curățăm, decontaminăm și corectăm defectele vizuale ale vopselei: swirl-uri, holograme, oxidare, zgârieturi fine, pete de calcar. Apoi sigilăm finisajul pentru strălucire și protecție de durată.',
      'Nu vorbim despre „o spălare cu ceară”, ci despre un flux tehnic în etape, lucrat măsurat, care redă claritatea, profunzimea și luciul vopselei în condiții de siguranță pentru stratul de lac.',
    ],
    seo: {
      title: 'Polish Auto Profesional București — Corecție Lac & Ceramică',
      description:
        'Polish auto profesional în București, Sector 6: decontaminare, corecție lac în 1–4 pași și protecție ceramică până la 5+ ani. Pachete de la 1.650 RON + TVA.',
    },
    image: 'polish-capota',
    imageAlt: 'Detailer lustruind capota unui Porsche argintiu cu mașina de polish',
    gallery: [
      { image: 'decontaminare-clay', alt: 'Decontaminare mecanică cu clay pe capota unui Porsche 911' },
      { image: 'polish-aripa', alt: 'Polish cu pad galben pe aripa din spate a unei mașini argintii' },
    ],
    price: { from: 1650, vat: true },
    duration: '6–12 ore de lucru efectiv; cu protecție ceramică, predarea este a doua zi.',
    sections: [
      {
        kind: 'steps',
        title: 'Cum lucrăm',
        items: [
          {
            t: 'Decontaminare chimică și mecanică',
            d: 'Eliminăm depunerile pe care spălarea nu le scoate — particule de fier, gudron, rășini, overspray, calcar — ca suprafața să fie netedă și sigură pentru corecție.',
          },
          {
            t: 'Măsurare și test spot',
            d: 'Măsurăm grosimea lacului și alegem combinația minim-invazivă de pad și pastă pentru rezultatul dorit.',
          },
          {
            t: 'Corecție în 1–4 pași',
            d: 'Corectăm holograme, oxidare și micro-zgârieturi. Zgârieturile care au trecut de lac pot necesita retuș.',
          },
          {
            t: 'Protecție ceramică',
            d: 'Un strat ultrafin, dur, care sigilează lacul: hidrofobie, luciu profund și rezistență la UV, insecte, sare și contaminanți.',
          },
          {
            t: 'Finisaj',
            d: 'Dressing water-based pentru anvelope — negru profund, aspect satinat, fără luciu gras.',
          },
        ],
      },
    ],
    packages: {
      title: 'Pachete polish exterior',
      levels: ['Level 1', 'Level 2', 'Level 3', 'Level 4'],
      sizes: [
        { label: 'Clasa mică', prices: [1650, 2600, 2800, 3550] },
        { label: 'Clasa medie', prices: [1850, 2800, 3000, 3750] },
        { label: 'Clasa mare', prices: [2350, 3350, 3550, 4250] },
      ],
      rows: [
        ['Spălare profesională', true, true, true, true],
        ['Decontaminare chimică și mecanică', true, true, true, true],
        ['Dressing anvelope', true, true, true, true],
        ['Polish 1 pas — redare luciu / lustruire', true, true, true, true],
        ['Polish 2 pași — corecție zgârieturi medii și lustruire', false, true, true, true],
        ['Polish 3 pași — corecție zgârieturi adânci, medii și lustruire', false, false, true, true],
        ['Polish 4 pași — corecție zgârieturi adânci, medii și lustruire', false, false, false, true],
        ['Polish trimuri lucioase', false, false, true, true],
        ['Dressing plastice exterioare', false, false, true, true],
        ['Polish tipsuri evacuare', false, false, false, true],
        ['Tratament hidrofob parbriz, lunetă, geamuri și oglinzi', false, false, false, true],
        ['Sealant ceramic (3 luni)', true, false, false, false],
        ['Protecție ceramică 2 ani (în 2 straturi)', false, true, false, false],
        ['Protecție ceramică 4 ani (în 2 straturi)', false, false, true, false],
        ['Protecție ceramică 5+ ani (în 2 straturi)', false, false, false, true],
        ['Protecție ceramică trimuri, crom și piano black', false, false, true, true],
        ['Prosop microfibră pentru uscare', false, false, false, true],
      ],
      promo: { percent: 15, levels: [1, 2, 3], label: '−15% la Level 2, 3 și 4' },
    },
    extras: [
      { label: 'Tratament hidrofob suprafețe vitrate', price: 450, note: 'Parbriz, geamuri laterale, lunetă și oglinzi' },
      { label: 'Top coat Gyeon Infinite', price: 1350 },
      { label: 'Protecție ceramică jante', price: 1250, note: 'Demontare, curățare și polish jante' },
    ],
    faq: [
      {
        q: 'Ce include un polish pentru mașină?',
        a: 'Spălare corectă, decontaminare chimică și mecanică, mascarea zonelor sensibile, măsurarea grosimii lacului, test spot, corecție în 1–3 pași, degresare și protecție (ceară, sealant sau ceramică).',
      },
      {
        q: 'Cât durează și când pot ridica mașina?',
        a: 'În funcție de starea lacului și de pachet: 6–12 ore de lucru efectiv. Dacă aplicăm tratament ceramic, recomandăm predarea a doua zi.',
      },
      {
        q: 'Polish-ul îmi scoate zgârieturile?',
        a: 'Corectăm holograme, oxidare și micro-zgârieturi. Zgârieturile care au trecut de lac sau culoare pot necesita retuș sau revopsire; după reparație, recomandăm PPF pe zonele expuse.',
      },
      {
        q: 'Cât lac „se ia” la polish? Este sigur?',
        a: 'Lucrăm măsurat, în microni, și alegem combinația minim-invazivă. În 1–2 pași tipici, îndepărtarea e foarte mică și sigură pentru lacul OEM, validată cu instrument de măsură.',
      },
      {
        q: 'Cât ține protecția ceramică?',
        a: 'De regulă 2–5 ani, cu întreținere corectă. Oferă hidrofobie, luciu profund, rezistență UV și chimică, spălări mai rapide și risc redus de zgârieturi.',
      },
      {
        q: 'Cum se stabilește prețul?',
        a: 'După inspecție: mărimea mașinii, starea lacului, numărul de pași la corecție și tipul de protecție ales. Primești deviz transparent înainte de lucru.',
      },
    ],
    related: ['infoliere-ppf-bucuresti', 'polish-faruri-bucuresti', 'detailing-interior-auto-bucuresti'],
  },
  {
    slug: 'polish-faruri-bucuresti',
    name: 'Polish faruri + folie',
    navLabel: 'Polish + folie faruri',
    category: 'detailing',
    summary: 'Recondiționăm farurile mătuite sau îngălbenite și refacem protecția UV cu folie.',
    intro: [
      'Readucem claritatea farurilor mătuite sau îngălbenite printr-un proces profesional, sigur pentru policarbonat, care îmbunătățește vizibilitatea pe timp de noapte și oferă un aspect îngrijit întregii mașini.',
      'După șlefuire și polish, folia aplicată pe faruri reconstruiește protecția UV pierdută a policarbonatului și menține claritatea mult timp.',
    ],
    seo: {
      title: 'Polish Faruri București — Recondiționare + Folie',
      description:
        'Polish faruri profesional în București, Sector 6: recondiționare policarbonat și folie de protecție UV. Preț 750 RON + TVA.',
    },
    image: 'polish-far',
    imageAlt: 'Detailer lustruind farul unui Porsche argintiu cu o mașină de polish mică',
    price: { from: 750, vat: true },
    duration: 'De regulă 60–120 de minute perechea. Mașina se poate folosi în aceeași zi.',
    sections: [
      {
        kind: 'list',
        title: 'Cât ține rezultatul',
        items: [
          'Fără protecție UV: câteva luni — farul se re-oxidează rapid.',
          'Cu rezină sau lac UV (1K): aproximativ 12–24 de luni.',
          'Cu lac 2K: aproximativ 2–4 ani.',
          'Cu folie transparentă după recondiționare: chiar 3–5 ani, în funcție de expunere și întreținere.',
        ],
      },
    ],
    priceList: [{ label: 'Polish faruri + folie', price: 750, vat: true }],
    faq: [
      {
        q: 'Ce înseamnă „polish faruri”?',
        a: 'Recondiționarea exterioară a policarbonatului prin șlefuire pe trepte și lustruire, pentru a elimina îngălbenirea, mătuirea și micro-zgârieturile.',
      },
      {
        q: 'Scoateți zgârieturile adânci sau crăpăturile?',
        a: 'Corectăm micro-zgârieturi și mătuirea. Crăpăturile, fisurile sau zgârieturile intrate adânc în material nu se pot „șterge”; acolo recomandăm înlocuirea.',
      },
      {
        q: 'Ajută la ITP?',
        a: 'Da. Farurile clare au flux luminos mai bun și focalizează corect; un far mat poate fi motiv de respingere la ITP.',
      },
      {
        q: 'Este sigur pe faruri cu LED, Xenon sau DRL?',
        a: 'Da — lucrăm doar pe exterior, mascăm marginile și nu folosim soluții care pătrund în carcasă. Electronica internă rămâne neatinsă.',
      },
      {
        q: 'Ce fac după lucrare?',
        a: 'Evită spălările chimice și expunerea puternică la apă 24–48 de ore, cât timp stratul protector se stabilizează complet.',
      },
    ],
    related: ['polish-auto-profesional-bucuresti', 'infoliere-ppf-bucuresti', 'detailing-motor-bucuresti'],
  },
  {
    slug: 'detailing-motor-bucuresti',
    name: 'Detailing motor',
    navLabel: 'Detailing motor',
    category: 'detailing',
    summary: 'Curățare, degresare și protecție a compartimentului motor, sigur pentru electronice.',
    intro: [
      'Detailing-ul compartimentului motor este procesul profesionist de curățare, degresare și protecție a zonei motorului, realizat în condiții de siguranță pentru electronice, senzori și instalații.',
      'Rezultatul: un compartiment curat și protejat, în care poți identifica rapid eventuale scurgeri, iar la vânzare sau inspecție mașina arată îngrijită.',
    ],
    seo: {
      title: 'Detailing Motor București — Curățare Sigură',
      description:
        'Detailing motor în București, Sector 6: degresare controlată, fără jet de presiune pe electronice, protecție UV și anticorozivă. 400 RON + TVA.',
    },
    image: 'audi-rs6-atelier',
    imageAlt: 'Audi RS6 Avant gri parcat în atelierul Detailing Maniacs, sub lumini liniare',
    price: { from: 400, vat: true },
    duration: 'În medie 120–180 de minute.',
    sections: [
      {
        kind: 'steps',
        title: 'Pașii corecți, în siguranță',
        items: [
          { t: 'Evaluare & mascări', d: 'Acoperim conectorii, alternatorul, prizele deschise, admisia și filtrele expuse.' },
          { t: 'Curățare uscată', d: 'Aer comprimat și pensule pentru frunze și praf, apoi aspirare.' },
          { t: 'Degresare pH-corectă', d: 'Pulverizare controlată și agitare cu pensule în zonele murdare, fără a satura.' },
          { t: 'Clătire controlată', d: 'Debit redus sau abur pe zonele permisive — fără jet de presiune pe electronice.' },
          { t: 'Uscare completă', d: 'Aer comprimat și verificarea umidității la conectori.' },
          { t: 'Protecție & verificări', d: 'Dressing satinat pentru plastice, protecție anticorozivă, test de pornire și verificare erori.' },
        ],
      },
    ],
    priceList: [{ label: 'Detailing motor', price: 400, vat: true }],
    faq: [
      { q: 'Este sigur pentru electronice?', a: 'Da. Mascăm conectorii, evităm jetul de presiune, folosim umiditate controlată și uscăm complet înainte de pornire.' },
      { q: 'Poate apărea o eroare în bord după curățare?', a: 'Foarte rar. Verificăm înainte și după, uscăm conectorii și facem test de pornire. Dacă exista deja o problemă latentă, o semnalăm.' },
      { q: 'Lăsați suprafețele lucioase?', a: 'Nu. Folosim dressing satinat, antistatic, fără aspect gras sau umed, pentru un look OEM.' },
      { q: 'În ce situații refuzați lucrarea?', a: 'Dacă există instalații electrice improvizate, fisuri majore pe admisie sau infiltrații serioase, recomandăm întâi reparația.' },
      { q: 'Cât de des este recomandat?', a: 'La 6–12 luni sau după iarnă, off-road ori lucrări mecanice.' },
    ],
    related: ['polish-auto-profesional-bucuresti', 'detailing-interior-auto-bucuresti', 'polish-faruri-bucuresti'],
  },
  {
    slug: 'detailing-interior-auto-bucuresti',
    name: 'Detailing interior',
    navLabel: 'Detailing interior',
    category: 'detailing',
    summary: 'Curățare profundă, igienizare și protecție pentru toate suprafețele din habitaclu.',
    intro: [
      'Detailingul interior este procesul profesionist de curățare profundă, igienizare, recondiționare și protecție a tuturor suprafețelor din habitaclu — de la scaune și mochetă până la plafon, chedere și portbagaj.',
      'Protejăm electronica pe tot parcursul lucrării: mascăm conectorii și ecranele, lucrăm cu umiditate controlată și verificăm funcționalitatea la final.',
    ],
    seo: {
      title: 'Detailing Interior Auto București — Curățare Tapițerie',
      description:
        'Detailing interior auto în București, Sector 6: injecție-extracție, curățare tapițerie, igienizare cu ozon, protecție ceramică. Pachete de la 900 RON + TVA.',
    },
    image: 'detailing-interior-usa',
    imageAlt: 'Detailer curățând cu pensula fața interioară a ușii unui Porsche',
    gallery: [{ image: 'curatare-praguri', alt: 'Curățarea pragului de ușă cu o lavetă din microfibră' }],
    price: { from: 900, vat: true },
    sections: [
      {
        kind: 'text',
        title: 'Recondiționare și protecție piele',
        body: [
          'Pentru zonele de piele lucioase, zgâriate sau decolorate — șezut, laterale, volan, cotieră — oferim recondiționare completă: curățare pH-corectă, corectarea micro-fisurilor și refinisare pigmentată în nuanță OEM.',
          'Opțional, protecția ceramică pentru piele creează o barieră invizibilă împotriva transferului de culoare, uleiurilor și abraziunii ușoare, cu durabilitate tipică de până la 9–12 luni.',
        ],
      },
    ],
    packages: {
      title: 'Pachete detailing interior',
      levels: ['Level 1', 'Level 2', 'Level 3'],
      sizes: [
        { label: 'Clasa mică', prices: [900, 1200, 1600] },
        { label: 'Clasa medie', prices: [1000, 1300, 1700] },
        { label: 'Clasa mare', prices: [1100, 1400, 1800] },
      ],
      rows: [
        ['Spălare profesională exterioară', true, true, true],
        ['Aspirare profesională', true, true, true],
        ['Injecție-extracție scaune și mochetă', true, true, true],
        ['Eliminare mirosuri', true, true, true],
        ['Curățare scaune și banchetă', true, true, true],
        ['Curățare bord', true, true, true],
        ['Curățare plafon și stâlpi', true, true, true],
        ['Curățare piele și volan', true, true, true],
        ['Curățare chedere', true, true, true],
        ['Curățare fețe de uși', true, true, true],
        ['Curățare covorașe (1 set)', true, true, true],
        ['Curățare portbagaj, mochetă și capitonaje', true, true, true],
        ['Curățare compartiment roată de rezervă', true, true, true],
        ['Curățare geamuri și suprafețe vitrate', true, true, true],
        ['Curățare tetiere', true, true, true],
        ['Igienizare cu ozon (habitaclu și climatizare)', false, true, true],
        ['Dressing pentru plastice', false, true, true],
        ['Hidratare elemente de piele', false, true, true],
        ['Tratament hidrofob', false, false, true],
        ['Protecție ceramică scaune față, banchetă și cotieră', false, false, true],
        ['Protecție ceramică plastice interioare', false, false, true],
      ],
      promo: { percent: 10, levels: [0, 1, 2], label: '−10% la toate pachetele' },
    },
    priceNote:
      'Doar curățarea tapițeriei (scaune față + banchetă) pornește de la 650 RON; prețul final depinde de material, gradul de murdărie și tratamentele opționale.',
    faq: [
      {
        q: 'Scoateți toate petele?',
        a: 'Eliminăm majoritatea petelor. Unele — vopsele, pigmenți migrați, lichide vechi — pot necesita tratamente repetate sau rămân ușor estompate. Estimăm realist încă de la inspecție.',
      },
      {
        q: 'Este sigur pentru electronice?',
        a: 'Da. Mascăm conectorii, prizele și ecranele, lucrăm cu umiditate controlată și pensule antistatice și evităm aburul pe module sensibile. La final verificăm funcționalitatea.',
      },
      {
        q: 'Cât de des e recomandat un detailing interior?',
        a: 'Pentru uz zilnic: la 4–6 luni. Mașini cu copii, animale sau ride-sharing: la 2–3 luni. Între timp, aspirare săptămânală.',
      },
    ],
    related: ['ozonificare-auto-bucuresti', 'retapitare-scaune-auto-bucuresti', 'polish-auto-profesional-bucuresti'],
  },
  {
    slug: 'ozonificare-auto-bucuresti',
    name: 'Ozonificare',
    navLabel: 'Ozonificare',
    category: 'detailing',
    summary: 'Neutralizăm mirosurile persistente și igienizăm habitaclul și sistemul A/C.',
    intro: [
      'Ozonificarea auto este tratamentul profesional prin care folosim ozon (O₃) pentru a neutraliza mirosurile persistente — fum, umezeală, animale, mâncare — și pentru a reduce încărcarea microbiologică din habitaclu și din sistemul de ventilație.',
      'Procedura este calibrată, sigură pentru materiale și se face după o curățare temeinică a interiorului, pentru efect maxim.',
    ],
    seo: {
      title: 'Ozonificare Auto București — Igienizare Habitaclu și A/C',
      description:
        'Ozonificare auto în București, Sector 6: elimină mirosurile de fum, umezeală sau animale și igienizează sistemul A/C. De la 350 RON + TVA.',
    },
    image: 'curatare-praguri',
    imageAlt: 'Curățarea pragului de ușă și a habitaclului cu o lavetă din microfibră',
    price: { from: 350, vat: true },
    duration: '35–70 de minute în total (ciclu + aerisire).',
    sections: [
      {
        kind: 'steps',
        title: 'Etapele ozonificării',
        items: [
          { t: 'Inspecție & pregătire', d: 'Evaluăm sursa mirosului și recomandăm, unde e cazul, curățarea profundă a materialelor și schimbul filtrului de habitaclu.' },
          { t: 'Setare vehicul', d: 'Închidem geamurile, activăm recircularea pe A/C, poziționăm generatorul și senzorul.' },
          { t: 'Ciclu controlat cu O₃', d: '20–40 de minute, în funcție de volum și miros, monitorizând concentrația.' },
          { t: 'Neutralizare & aerisire', d: '15–30 de minute, până când ozonul revine la O₂; verificăm calitatea aerului.' },
        ],
      },
      {
        kind: 'list',
        title: 'Reguli clare pentru rezultate bune',
        items: [
          'Tratamentul se face fără persoane sau animale în mașină.',
          'Ozonul nu scoate pete și nu repară mucegaiul activ; acolo este nevoie de curățare, extracție și uscare corectă.',
          'Pentru mirosuri cauzate de scurgeri vechi pot fi necesare intervenții suplimentare.',
        ],
      },
    ],
    priceList: [{ label: 'Ozonificare habitaclu + A/C', price: 350, vat: true }],
    faq: [
      { q: 'Ozonul este sigur pentru piele, textile și electronice?', a: 'Da, la concentrații și timp controlate. Nu lăsăm reziduuri, nu folosim apă și protejăm electronica.' },
      { q: 'Înlătură complet mirosul de țigară?', a: 'De cele mai multe ori îl reduce masiv sau îl elimină, dacă interiorul a fost curățat corect și filtrul de habitaclu este schimbat. În cazuri extreme pot fi necesare sesiuni suplimentare.' },
      { q: 'Se poate face doar ozon, fără curățare?', a: 'Se poate, dar efectul e limitat. Rezultatul optim este curățare profundă + ozon.' },
      { q: 'Cât de des este recomandat?', a: 'La 3–6 luni sau la nevoie — după achiziția unei mașini second-hand, incidente cu lichide sau fum intens.' },
    ],
    related: ['detailing-interior-auto-bucuresti', 'retapitare-plafon-auto-bucuresti', 'insonorizare-auto-bucuresti'],
  },
  {
    slug: 'infoliere-ppf-bucuresti',
    name: 'Infoliere PPF',
    navLabel: 'Infoliere PPF',
    category: 'protectie',
    summary: 'Folie transparentă self-healing care protejează vopseaua de pietre, ciobituri și zgârieturi.',
    intro: [
      'PPF (Paint Protection Film) este o folie de protecție transparentă din TPU, cu proprietăți de auto-reparare la zgârieturi fine, care se aplică pe vopsea pentru a o proteja de pietricele, ciobituri, zgârieturi ușoare, insecte, rășini, sare și UV.',
      'Spre deosebire de protecțiile ceramice, PPF oferă protecție mecanică reală: absoarbe impactul ușor și previne deteriorarea lacului.',
    ],
    seo: {
      title: 'Infoliere PPF București — Folie Transparentă Auto',
      description:
        'Infoliere PPF în București, Sector 6: folie transparentă self-healing pentru faruri, praguri, pachet frontal sau integral. De la 500 RON + TVA.',
    },
    image: 'pregatire-ppf',
    imageAlt: 'Detailer marcând un panou de caroserie înainte de aplicarea foliei',
    gallery: [{ image: 'aplicare-folie-oglinda', alt: 'Aplicarea foliei pe oglinda unei mașini gri cu racleta' }],
    price: { from: 500, vat: true },
    sections: [],
    packages: {
      title: 'Pachete infoliere PPF',
      levels: ['Level 1', 'Level 2', 'Level 3', 'Level 4'],
      sizes: [
        { label: 'Clasa mică', prices: [500, 1100, 6500, 14500] },
        { label: 'Clasa medie', prices: [500, 1100, 7000, 15000] },
        { label: 'Clasa mare', prices: [500, 1100, 7500, 17000] },
      ],
      rows: [
        ['PPF faruri', true, true, true, true],
        ['PPF zona de încărcare portbagaj', false, true, true, true],
        ['PPF praguri uși', false, true, true, true],
        ['PPF pachet frontal — bară față, capotă, aripi față și oglinzi', false, false, true, true],
        ['Infoliere completă PPF', false, false, false, true],
      ],
    },
    faq: [
      {
        q: 'Care e diferența dintre PPF și protecția ceramică?',
        a: 'Protecția ceramică oferă hidrofobie, luciu și rezistență chimică. PPF oferă protecție mecanică reală — absoarbe impactul ușor de la pietricele și previne ciobirea lacului.',
      },
      {
        q: 'Ce înseamnă „self-healing”?',
        a: 'Folia din TPU are proprietăți de auto-reparare la zgârieturi fine, astfel încât suprafața își recapătă aspectul uniform.',
      },
      {
        q: 'Ce pachet mi se potrivește?',
        a: 'Pentru zonele cele mai expuse, pachetul frontal acoperă bara față, capota, aripile față și oglinzile. Te ajutăm să alegi după modul în care folosești mașina.',
      },
    ],
    related: ['polish-auto-profesional-bucuresti', 'colantari-auto-bucuresti', 'polish-faruri-bucuresti'],
  },
  {
    slug: 'colantari-auto-bucuresti',
    name: 'Colantare auto',
    navLabel: 'Colantare',
    category: 'protectie',
    summary: 'Schimbare de culoare sau finisaj cu folii Avery Dennison, 3M, KPMF și Oracal 970.',
    intro: [
      'Colantarea auto este procedura prin care aplicăm o folie vinil profesională pe caroserie pentru a schimba culoarea sau finisajul — lucios, mat, satinat, perlat, flip, texturi — sau pentru accente precum chrome delete, plafon negru, oglinzi, praguri.',
      'Este o soluție reversibilă, care protejează vopseaua de zgârieturi fine, raze UV și murdărie, oferind un look personalizat și uniform — fără vopsire.',
    ],
    seo: {
      title: 'Colantări Auto București — Schimbare Culoare cu Folie',
      description:
        'Colantare auto profesională în București, Sector 6, cu folii Avery Dennison, 3M, KPMF, Oracal 970. Colantare integrală de la 7.000 RON + TVA.',
    },
    image: 'aplicare-folie-oglinda',
    imageAlt: 'Aplicarea foliei pe oglinda unei mașini gri cu o racletă roz',
    video: { src: '/video/video-colantari-auto-min.mp4', poster: 'aplicare-folie-oglinda', label: 'Colantări auto — video' },
    price: { from: 7000, vat: true, label: 'Colantare integrală de la' },
    duration: 'Integral: în medie 5–7 zile lucrătoare. Accentele parțiale se fac de regulă în aceeași zi.',
    sections: [
      {
        kind: 'steps',
        title: 'Cum aplicăm colantul',
        items: [
          { t: 'Consultanță & design', d: 'Alegem culoarea și finisajul, stabilim acoperirea (integral, parțial, chrome delete) și planul tehnic.' },
          { t: 'Spălare & decontaminare', d: 'Pre-foam, spălare în doi pași, decontaminare chimică și clay pentru o suprafață netedă.' },
          { t: 'Degresare & corecții minore', d: 'Panel wipe și corecții punctuale pentru aderență perfectă.' },
          { t: 'Demontări selective', d: 'Mânere, oglinzi, embleme — acolo unde ajută la înfășurarea marginilor pentru un aspect OEM.' },
          { t: 'Aplicare & post-heating', d: 'Întindere controlată, înfoliere muchii, post-heat la temperaturi verificate pentru memorarea formei.' },
          { t: 'Asamblare, QC & predare', d: 'Verificare la lumină direcțională, finisarea marginilor și instrucțiuni de îngrijire.' },
        ],
      },
      {
        kind: 'text',
        title: 'Inscripționări auto',
        body: [
          'Realizăm și inscripționări — logo, text, elemente vizuale — pentru branding sau personalizare, din folie tăiată la plotter sau printată și laminată pentru protecție UV, fără a afecta vopseaua OEM.',
        ],
      },
    ],
    packages: {
      title: 'Prețuri colantare integrală',
      levels: ['Level 1', 'Level 2', 'Level 3', 'Level 4'],
      sizes: [
        { label: 'Clasa mică', prices: [7000, 7500, 8000, 8500] },
        { label: 'Clasa medie', prices: [8000, 8500, 9000, 9500] },
        { label: 'Clasa mare', prices: [9000, 9500, 10000, 10500] },
      ],
      note: 'Prețul final se stabilește după evaluarea mașinii: starea lacului, complexitatea elementelor, demontări necesare, tipul și finisajul foliei.',
    },
    faq: [
      { q: 'Afectează vopseaua originală?', a: 'Nu, dacă vopseaua este OEM și în stare bună. La demontare corectă, vopseaua rămâne ca înainte. Pe revopsiri slabe există risc de „lift” — verificăm înainte.' },
      { q: 'Se vede folia?', a: 'Corect montată, are aspect uniform, tip OEM. Doar muchiile pot fi observate de aproape; unde permite designul, le înfășurăm.' },
      { q: 'Rezistă iarna și la spălătorii?', a: 'Da, dacă e îngrijită corect: șampon pH-neutru, fără perii dure și fără lance lipită de muchii.' },
      { q: 'E legal să schimb culoarea prin colantare?', a: 'Pentru schimbarea integrală a culorii trebuie actualizate documentele vehiculului; pentru accente parțiale nu este necesar. Verifică mereu cerințele actuale la RAR/DRPCIV.' },
      { q: 'Ce garanție oferiți?', a: 'Garanție pentru material (conform producătorului) și montaj, în condiții de utilizare și întreținere corectă. Detaliem termenii pe ofertă.' },
    ],
    related: ['infoliere-ppf-bucuresti', 'polish-auto-profesional-bucuresti', 'retapitare-scaune-auto-bucuresti'],
  },
  {
    slug: 'retapitare-scaune-auto-bucuresti',
    name: 'Retapițare scaune',
    navLabel: 'Retapițare scaune',
    category: 'retapitari',
    summary: 'Piele, textil sau Alcantara, cu bureți refăcuți și cusături precise.',
    intro: [
      'Retapițarea scaunelor auto înseamnă înlocuirea sau refacerea tapițeriei — piele, textil, Alcantara — și, la nevoie, corectarea bureților și a cusăturilor pentru a readuce confortul, aspectul OEM și durabilitatea.',
      'Serviciul este ideal pentru scaune uzate, lucioase, crăpate, decolorate sau cu cusături desfăcute.',
    ],
    seo: {
      title: 'Retapițare Scaune Auto București — Piele, Textil, Alcantara',
      description:
        'Retapițare scaune auto în București, Sector 6: piele, textil sau Alcantara, bureți refăcuți, cusături la comandă, aspect OEM. Deviz după evaluare.',
    },
    image: 'volan-porsche',
    imageAlt: 'Habitaclu Porsche cu volan din piele, în atelier',
    video: { src: '/video/video-retapitari-auto-min.mp4', poster: 'volan-porsche', label: 'Retapițări auto — video' },
    duration: 'De la 1 zi (reparații locale) până la 2–4 zile pentru perechea față + banchetă.',
    sections: [
      {
        kind: 'list',
        title: 'Opțiuni de material',
        items: [
          'Piele naturală premium — netedă, texturată sau perforată, finisaj mat sau satinat; opțional inserții Alcantara.',
          'Textil auto dedicat — rezistent la uzură și UV, cu pattern apropiat de OEM.',
          'Alcantara / microfibră — look sport, grip bun, cu ghid de întreținere inclus.',
        ],
      },
      {
        kind: 'steps',
        title: 'Pașii de lucru',
        items: [
          { t: 'Evaluare & consultanță', d: 'Verificăm tapițeria și bureții, alegem materialele, culorile și tipul de cusături.' },
          { t: 'Demontare & documentare', d: 'Protejăm airbag-urile laterale, mufele și senzorii.' },
          { t: 'Șabloane & croit', d: 'Extragem husele, refacem șabloanele și tăiem materialele la dimensiuni exacte.' },
          { t: 'Reparații bureți', d: 'Înlocuim bureții tasați și întărim punctele cu uzură.' },
          { t: 'Coasere & montaj', d: 'Cusături la pas constant (OEM, baseball, duble, romb), tensionare uniformă.' },
          { t: 'QC & predare', d: 'Verificăm airbag-ul, încălzirea și ventilația scaunelor, reglajele.' },
        ],
      },
    ],
    priceNote:
      'Prețul depinde de material, suprafața acoperită, starea bureților, complexitatea cusăturilor și demontări. Primești deviz detaliat pe poziții înainte de începere — fără costuri ascunse.',
    faq: [
      { q: 'Când e nevoie de retapițare și când de recondiționare?', a: 'Dacă ai rupturi sau zone lipsă, recomandăm retapițare. Dacă pielea este doar lucioasă sau decolorată, putem face recondiționare.' },
      { q: 'E sigur pentru airbag-urile laterale?', a: 'Da. Folosim materiale și cusături compatibile cu airbag-urile laterale și respectăm căile de desfășurare.' },
      { q: 'Păstrați designul original?', a: 'Da — putem replica cusăturile, perforațiile și panourile OEM sau personaliza la cerere (fir contrastant, romb, linii sport).' },
      { q: 'Scaunele încălzite sau ventilate rămân funcționale?', a: 'Da, dacă au funcționat corect înainte. Respectăm traseele și perforațiile.' },
    ],
    related: ['retapitare-reconditionare-volan-bucuresti', 'retapitare-plafon-auto-bucuresti', 'detailing-interior-auto-bucuresti'],
  },
  {
    slug: 'retapitare-reconditionare-volan-bucuresti',
    name: 'Retapițare & recondiționare volan',
    navLabel: 'Retapițare volan',
    category: 'retapitari',
    summary: 'Piele nouă sau refinisarea celei existente, cu cusături la alegere.',
    intro: [
      'Retapițarea și recondiționarea volanului înseamnă refacerea suprafeței de contact pentru a recăpăta grip-ul, confortul și aspectul OEM sau premium.',
      'Fie că alegi retapițare în piele (înlocuirea învelișului) sau recondiționare (corecții și refinisarea pielii existente), scopul este același: volan ca nou, plăcut la atingere și rezistent în timp.',
    ],
    seo: {
      title: 'Retapițare Volan București — Piele & Recondiționare',
      description:
        'Retapițare și recondiționare volan în București, Sector 6: piele premium sau Alcantara, cusături la comandă, finisaj mat. Deviz după evaluare.',
    },
    image: 'volan-interior',
    imageAlt: 'Volan Porsche din piele neagră, fotografiat din habitaclu',
    video: { src: '/video/video-retapitari-auto-min.mp4', poster: 'volan-interior', label: 'Retapițări auto — video' },
    duration: 'Recondiționare: 4–8 ore. Retapițare: 1–2 zile lucrătoare.',
    sections: [
      {
        kind: 'list',
        title: 'Retapițare volan piele',
        items: [
          'Piele premium netedă sau texturată, ori Alcantara / microfibră.',
          'Cusături baseball, romb sau dublu-șir, fir contrastant, marcaj „12 o’clock”.',
          'Aspect OEM sau personalizat — culori și combinații.',
        ],
      },
      {
        kind: 'list',
        title: 'Recondiționare volan piele',
        items: [
          'Curățare pH-corectă, șlefuire fină, umplerea micro-fisurilor.',
          'Refinisare în nuanță OEM + top-coat mat sau satinat, rezistent la transpirație și UV.',
          'Ideală când pielea nu este ruptă, doar lucioasă sau decolorată.',
        ],
      },
    ],
    priceNote: 'Prețul se stabilește după evaluare, în funcție de model, material și opțiuni. Termenii de garanție sunt trecuți în ofertă.',
    faq: [
      { q: 'Aleg retapițare sau recondiționare?', a: 'Dacă pielea este crăpată sau ruptă, mergem pe retapițare. Dacă e doar lucioasă, zgâriată sau decolorată, recomandăm recondiționare.' },
      { q: 'Se afectează airbagul sau butoanele?', a: 'Nu. Lucrăm fără a interveni pe sistemul airbag, mascăm electronica și verificăm funcțiile la final.' },
      { q: 'Cât rezistă recondiționarea?', a: 'Cu top-coat corect și întreținere adecvată, aspectul rămâne uniform 12–24 de luni. Retapițarea cu piele nouă oferă durabilitate și mai mare.' },
      { q: 'Volanul încălzit rămâne funcțional?', a: 'Da, nu modificăm nucleul sau rezistențele. Dacă încălzirea avea probleme anterior, recomandăm diagnoză înainte.' },
    ],
    related: ['retapitare-scaune-auto-bucuresti', 'retapitare-plafon-auto-bucuresti', 'detailing-interior-auto-bucuresti'],
  },
  {
    slug: 'retapitare-plafon-auto-bucuresti',
    name: 'Retapițare plafon',
    navLabel: 'Retapițare plafon',
    category: 'retapitari',
    summary: 'Plafon căzut sau pătat, refăcut în textil OEM-like sau Alcantara.',
    intro: [
      'Retapițarea plafonului înseamnă înlocuirea materialului textil îmbătrânit — care s-a lăsat sau s-a desprins — cu material auto dedicat, lipit pe un substrat corect pregătit. Scopul: aspect OEM sau premium, rezistență la temperaturi ridicate și fără cute.',
      'Lucrăm atât recondiționare (curățare, remediere locală), cât și înlocuire completă, inclusiv îmbrăcarea plafonului în Alcantara.',
    ],
    seo: {
      title: 'Retapițare Plafon Auto București — Textil sau Alcantara',
      description:
        'Retapițare plafon auto în București, Sector 6: textil OEM-like sau Alcantara, adezivi termorezistenți, fără cute. De la 1.450 RON.',
    },
    image: 'volan-porsche',
    imageAlt: 'Habitaclu Porsche în atelier, cu volanul și bordul în prim-plan',
    video: { src: '/video/video-retapitari-auto-min.mp4', poster: 'volan-porsche', label: 'Retapițări auto — video' },
    price: { from: 1450, vat: false },
    duration: 'De regulă 1 zi lucrătoare; cu Alcantara sau elemente complexe, 1–2 zile.',
    sections: [
      {
        kind: 'list',
        title: 'Opțiuni de material',
        items: [
          'Textil auto OEM-like — gri, negru, bej; rezistent la UV și căldură.',
          'Alcantara / microfibră — look premium, asortabil cu montanții și parasolarele.',
          'Detalii personalizate — combinații de culori, cusături decorative.',
        ],
      },
      {
        kind: 'steps',
        title: 'Pașii de montaj',
        items: [
          { t: 'Evaluare & consultanță', d: 'Verificăm plafoniera, montanții, parasolarele și alegem materialul și nuanța.' },
          { t: 'Demontare controlată', d: 'Parasolare, mânere, plafoniere, garnituri — cu interiorul protejat.' },
          { t: 'Pregătire substrat', d: 'Îndepărtăm spuma veche și uniformizăm suportul.' },
          { t: 'Laminare material nou', d: 'Adeziv termorezistent aplicat uniform, întindere fără cute.' },
          { t: 'Decupaje, asamblare & QC', d: 'Contururi curate pentru plafoniere și senzori, remontaj, verificări de vibrații.' },
        ],
      },
    ],
    priceNote:
      'Prețurile pornesc de la 1.450 RON și variază în funcție de material și complexitate (decupaje pentru trape sau senzori, montanți, parasolare). Ofertă detaliată pe operațiuni înainte de începere.',
    faq: [
      { q: 'De ce se lasă plafonul?', a: 'Spuma și adezivul din materialul vechi îmbătrânesc din cauza căldurii și UV-ului. Soluția reală este înlocuirea completă cu adeziv nou, nu doar „lipire la margine”.' },
      { q: 'Se pot păstra plafonierele și senzorii originali?', a: 'Da, decupăm la milimetru pentru componentele OEM și refacem fixările corect.' },
      { q: 'Cât ține o retapițare făcută corect?', a: '5–10 ani, cu adezivi termorezistenți, materiale auto de calitate și întreținere corectă.' },
      { q: 'Refaceți și montanții sau parasolarele?', a: 'Da, la cerere le îmbrăcăm în același material pentru un aspect unitar.' },
    ],
    related: ['retapitare-scaune-auto-bucuresti', 'retapitare-reconditionare-volan-bucuresti', 'ozonificare-auto-bucuresti'],
  },
  {
    slug: 'insonorizare-auto-bucuresti',
    name: 'Insonorizare auto',
    navLabel: 'Insonorizare auto',
    category: 'confort',
    summary: 'Damping, decuplare și barieră fonică pentru un habitaclu mai liniștit.',
    intro: [
      'Insonorizarea auto reduce zgomotul de rulare, vibrațiile și rezonanțele caroseriei, pentru un habitaclu mai liniștit și mai confortabil.',
      'Folosim materiale profesionale — butyl + aluminiu pentru damping, spumă closed-cell pentru decuplare, MLV pentru barieră fonică — montate corect pe zonele-cheie.',
    ],
    seo: {
      title: 'Insonorizare Auto București — Mai Puțin Zgomot de Rulare',
      description:
        'Insonorizare auto în București, Sector 6: uși, podea, portbagaj, pasaje roți și plafon, cu butyl, CCF și MLV. Deviz după evaluare.',
    },
    image: 'audi-rs6-atelier',
    imageAlt: 'Audi RS6 Avant în atelierul Detailing Maniacs',
    duration: 'De la 4–6 ore (uși) la 1–2 zile pentru pachete extinse.',
    sections: [
      {
        kind: 'list',
        title: 'Ce câștigi',
        items: [
          'Mai puțin zgomot de rulare și mai puține vibrații ale panourilor.',
          'Vuiet aerodinamic diminuat.',
          'Sunet mai bun din sistemul audio — mai puține rezonanțe, bass controlat.',
          'Confort termic crescut.',
        ],
      },
      {
        kind: 'list',
        title: 'Zone recomandate',
        items: [
          'Uși — fețe interioare și panoul exterior.',
          'Podea și tunel central, portbagaj, pasajele roților spate.',
          'Aripi față, firewall, plafon — la cerere.',
        ],
      },
    ],
    priceNote: 'Stabilim pachetul (uși, podea, portbagaj, plafon) după evaluarea surselor de zgomot și îți prezentăm devizul înainte de lucru.',
    faq: [
      { q: 'Cât de mult se reduce zgomotul?', a: 'Depinde de mașină și pachet. Tipic, uși + podea + portbagaj aduc 3–6 dB reducere percepută; cu plafon și aripi se pot atinge 7–8 dB.' },
      { q: 'Greutatea adăugată afectează consumul?', a: 'Pachetul standard adaugă 5–15 kg. Impactul la consum este minim, cu beneficiu mare la confort.' },
      { q: 'Apar mirosuri?', a: 'Nu. Folosim butyl fără miros (fără bitum) și adezivi stabili termic.' },
      { q: 'Blocați drenajele din uși?', a: 'Nu. Lăsăm orificiile de drenaj libere și folosim spumă hidrofobă unde e necesar.' },
    ],
    related: ['retapitare-plafon-auto-bucuresti', 'detailing-interior-auto-bucuresti', 'retapitare-scaune-auto-bucuresti'],
  },
  {
    slug: 'curs-detailing-auto-bucuresti',
    name: 'Curs detailing auto',
    navLabel: 'Cursuri',
    category: 'cursuri',
    summary: '7 zile intensive, 90% practică pe mașini reale, individual sau în grupă mică.',
    intro: [
      'Cursurile de detailing auto sunt programe intensive, practice și teoretice, în care înveți procedurile corecte pentru exterior și interior: de la spălare și decontaminare, până la corecția lacului, protecții și organizarea atelierului.',
      'Sunt potrivite dacă vrei să începi o carieră în detailing, să-ți perfecționezi tehnica sau să pui bazele propriei afaceri.',
    ],
    seo: {
      title: 'Curs Detailing Auto București — Practică pe Mașini Reale',
      description:
        'Curs de detailing auto în București: 7 zile, 90% practică, polish, ceramică, interior, business. Curs de grup 5.000 RON + TVA, individual 7.000 RON + TVA.',
    },
    image: 'decontaminare-clay',
    imageAlt: 'Detailer lucrând cu clay pe capota unui Porsche argintiu',
    video: { src: '/video/video-cursuri-auto.mp4', poster: 'decontaminare-clay', label: 'Cursuri de detailing — video' },
    price: { from: 5000, vat: true },
    duration: '7 zile, în funcție de nivel — 90% practică, 10% teorie.',
    sections: [
      {
        kind: 'list',
        title: 'Ce înveți',
        items: [
          'Evaluarea vehiculului — standarde de calitate, inspecție la lumină, plan de lucru.',
          'Produse & echipamente — chimie de bază, pad-uri, mașini DA și rotative.',
          'Spălare corectă și decontaminare chimică & mecanică.',
          'Corecția lacului — test spot, măsurarea grosimii, 1–3 pași.',
          'Protecții — ceară, sealant, ceramică, noțiuni de PPF.',
          'Detailing interior — injecție-extracție, piele, ozon.',
          'Organizarea atelierului — flux de lucru, calcul cost/oră, devize.',
          'Începerea propriei afaceri — poziționare, pachete, garanții.',
          'Examen practic pe mașină reală + feedback individual.',
        ],
      },
      {
        kind: 'list',
        title: 'Format & logistică',
        items: [
          'Individual (1-la-1, personalizat pe nivel) sau grupă mică.',
          'Consumabile, echipamente și mașini de polish incluse; fișe de lucru și checklist-uri.',
          'Certificat de participare și suport post-curs pe cazuri reale.',
        ],
      },
    ],
    priceList: [
      { label: 'Curs de grup', price: 5000, vat: true },
      { label: 'Curs individual 1-la-1', price: 7000, vat: true },
    ],
    priceNote: 'Oferta finală depinde de format, nivel, durată și modulele opționale (ceramică, PPF, antreprenoriat).',
    faq: [
      { q: 'Am nevoie de experiență anterioară?', a: 'Nu. Avem variante pentru începători și pentru avansați (perfecționare pe polish și protecții).' },
      { q: 'Practicăm pe mașini reale?', a: 'Da — pe mașini reale, plus panouri de test pentru tehnici specifice.' },
      { q: 'Ce diferență e între cursul individual și cel de grup?', a: 'La individual primești 100% atenție și program personalizat; în grup ai ritm colaborativ și cost optimizat.' },
      { q: 'Ajutați și cu partea de business?', a: 'Da: pachete, prețuri, poziționare, comunicare, garanții, organizarea spațiului.' },
    ],
    related: ['polish-auto-profesional-bucuresti', 'detailing-interior-auto-bucuresti', 'infoliere-ppf-bucuresti'],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

export const servicesByCategory = (Object.keys(categories) as CategoryKey[]).map((key) => ({
  key,
  ...categories[key],
  items: services.filter((s) => s.category === key),
}));

export const formatPrice = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
