// Verified business information — sourced from https://www.detailingmaniacs.ro/ (October 2026).
// Do not add details here that the client has not published or confirmed.

export const site = {
  name: 'Detailing Maniacs',
  url: 'https://www.detailingmaniacs.ro',
  tagline: 'Perfecțiunea stă în detalii',
  since: 2023,
  company: {
    legalName: 'DETAILING MANIACS EXPERTS SRL',
    cui: 'RO 47760835',
    regCom: 'J40/4412/2023',
  },
  contact: {
    phoneDisplay: '0738 368 842',
    phoneHref: 'tel:+40738368842',
    whatsappNumber: '40738368842',
    email: 'contact@detailingmaniacs.ro',
  },
  address: {
    street: 'Strada Violetelor',
    district: 'Sector 6',
    city: 'București',
    area: 'Militari',
    full: 'Strada Violetelor, Sector 6, București',
    // Access areas as published by the client on every service page.
    nearby: ['Militari', 'Drumul Taberei', 'Crângași', 'Ghencea', 'Regie'],
    mapsUrl: 'https://www.google.com/maps?cid=17659579207144528973',
    mapsEmbed:
      'https://maps.google.com/maps?q=Detailing%20Maniacs%2C%20Bucuresti%2C%20Romania&t=m&z=14&output=embed&iwloc=near',
  },
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/detailing_maniacs_bucharest/' },
    { label: 'Facebook', href: 'https://www.facebook.com/DetailingManiacs/' },
    { label: 'YouTube', href: 'https://www.youtube.com/@DetailingManiacs' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@detailing_maniacs' },
  ],
  // Figures published on /despre-noi/.
  stats: {
    cars: '850+',
    hours: '20.400',
  },
  legal: [
    { label: 'Politica de confidențialitate', href: '/politica-de-confidentialitate-gdpr/' },
    { label: 'ANPC', href: 'https://anpc.ro/' },
    {
      label: 'SOL',
      href: 'https://ec.europa.eu/consumers/odr/main/index.cfm?event=main.home2.show&lng=RO',
    },
  ],
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.contact.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const mainNav = [
  { label: 'Servicii', href: '/servicii/' },
  { label: 'Galerie', href: '/galerie/' },
  { label: 'Despre noi', href: '/despre-noi/' },
  { label: 'Cursuri', href: '/curs-detailing-auto-bucuresti/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contact', href: '/contact/' },
];

// Google reviews shown on the current site, with links to the original review.
// Text is kept verbatim (shortened only where marked with an ellipsis).
export const reviews = [
  {
    name: 'Laurentiu Șulai',
    service: 'Polish + protecție ceramică',
    text: 'Am ajuns la ei cu o masina Alfa Romeo Brera fabricată in 2009 care avea vopseaua mătuită si plină de tot felul de contaminanți. Nu am avut așteptări prea mari însă am preferat să fac la ei un polish si o protecție ceramică decât să revopsesc mașina. Rezultatul a fost de necrezut. Mașina are aspect de mașină nouă.',
    href: 'https://share.google/CSjbYSI2g1w3J5R2B',
  },
  {
    name: 'Tudor Lotrea',
    service: 'Folie protecție faruri',
    text: 'Am fost aici pentru aplicarea unei folii de protecție pe faruri și sunt extrem de mulțumit de rezultat! Băieții sunt foarte amabili, profesioniști și se vede clar că pun suflet în ceea ce fac. Mi-au oferit răspunsuri și soluții pentru orice întrebare am avut, explicând totul cu răbdare.',
    href: 'https://share.google/45hyoohNetkAJ7Iut',
  },
  {
    name: 'Gabriel Ciucă-Albu',
    service: 'Detailing interior',
    text: 'Le-am lasat masina dimineata si am luat-o urmatoarea zi de dimineata. Nu am mai vazut interiorul masinii intr-o singura culoare de cand am scos-o din reprezentanta. Toate petele de cafea […], nisipul din mocheta si orice alte imperfectiuni s-au dus ca prin minune.',
    href: 'https://share.google/ZkaHKSAffZGqBJ79j',
  },
  {
    name: 'Dorin Duta',
    service: 'Detailing exterior',
    text: 'Am fost recent la Detailing Maniacs pentru un detailing exterior complet și pot spune că experiența a fost excelentă din toate punctele de vedere! Mașina arată impecabil, de parcă ar fi ieșit din showroom — luciul vopselei, atenția la detalii și grija pentru fiecare colț sunt impresionante.',
    href: 'https://share.google/uy2WFog6dAcK3dutA',
  },
  {
    name: 'Alexandru Ionut Lacatus',
    service: 'Corecție zgârieturi',
    text: 'Am fost cu masina la o spalatorie automata si ambele laterale au fost zgariate de periile de cauciuc, masina find neagra se observa foarte usor zgarieturile. Am avut si ocazia stau de vorba cu ei cand am lasat masina si dupa 5 minute de discutie pasiunea lor iese la suprafața, oferind si sfaturi cum sa îți intretii masina.',
    href: 'https://share.google/BB5p8PUrXyB4LtD4P',
  },
  {
    name: 'Vlad Barbu',
    service: 'Detailing',
    text: 'De la început până la sfârșit, totul a fost profesionist și bine organizat. Personalul a fost prietenos, comunicativ și pasionat de ceea ce face – mi-au explicat clar toate serviciile disponibile și m-au ajutat să aleg varianta potrivită pentru mașina mea.',
    href: 'https://share.google/YOA3NIwYBIdceQ47a',
  },
  {
    name: 'Rotaru Daniel',
    service: 'Polish faruri + folie',
    text: 'Isi dau interesul pentru orice masina fie ea de 2k euro sau 2 milioane, asta inseamna sa ai pasiune si sa ai clienti multumiti. […] Imi pare rau ca nu am poze mai clare cu farurile before, dar daca mariti imaginea se vede cat de matuite erau si cat de perfecte au iesit dupa.',
    href: 'https://share.google/S4wpcnHl3kbZKU4TK',
  },
  {
    name: 'Razvan Radulescu',
    service: 'Interior + decontaminare caroserie',
    text: 'Am fost recent la baieti pentru un detailing interior + o decontaminare a caroseriei si o aplicare de tratament pe geamuri, totul a decurs minunat, baietii mi-au prezentat o gama mai larga de servicii si produse la preturi variabile […] din care eu am avut de ales in functie de bugetul propriu.',
    href: 'https://share.google/C26ha0lGeGTnYUxPJ',
  },
  {
    name: 'Daniel Sarpe',
    service: 'Detailing exterior complet',
    text: 'I-am gasit pe baieti in urma review-urilor pozitive si nu regret. Am lasat masina pentru un detailing exterior complet si am luat o masina cu totul noua. […] preturile sunt accesibile, mai ales daca prindeti unul din pachetele de sezon.',
    href: 'https://share.google/DsD0rPxCGSxFt4fgG',
  },
  {
    name: 'Cristian Nitu',
    service: 'Detailing',
    text: 'Foarte multumit de serviciile de detailing prin care mi-au reinnoit efectiv masina dupa doi ani de utilizare prin mizeria de Bucuresti/Romania … arata de parca acum a iesit de pe linia de fabricatie.',
    href: 'https://share.google/KYaTjQDlmlWdF9k1U',
  },
  {
    name: 'Caprita Alexandru',
    service: 'Curățare și întreținere',
    text: 'Echipa este profesionistă, atentă la detalii și pasionată de ceea ce face, iar rezultatul final a fost peste așteptări. Mașina arăta ca nouă, atât la exterior, cât și la interior.',
    href: 'https://share.google/9qa5oYeG808bZHJpO',
  },
  {
    name: 'Vimary Global',
    service: 'Corecții',
    text: 'Echipa a dat dovadă de profesionalism și atenție la detalii, reușind să rezolve impecabil și micile probleme apărute în urma retușurilor făcute de mine. Mașina arată acum ca nouă, mult peste așteptările mele!',
    href: 'https://share.google/gCQUiS3yK0wakbclD',
  },
  {
    name: 'Mihai Stancescu',
    service: 'Detailing',
    text: 'Baieti de nota 10, foarte amabili si extrem de atenti la toate detaliile. Au facut mult mai mult decat ma asteptam. Jos palaria, clar voi reveni.',
    href: 'https://share.google/W6IuPeX6atYZYwrUj',
  },
  {
    name: 'ionel babei',
    service: 'Curățenie interioară',
    text: 'Am făcut o curățenie interioară a mașinii, Skoda octavia. Când am luat-o, nu-mi venea să cred! Mirosea foarte frumos, miros pe care încă îl păstrează si acum. Exteriorul impecabil.',
    href: 'https://share.google/BB5p8PUrXyB4LtD4P',
  },
  {
    name: 'Alin Burlan',
    service: 'Detailing interior',
    text: 'Odată la 4 ani consider ca un detailing interior este bun, am ajuns la acești băieți minunați care au reușit sa imi dea inapoi o mașină nouă. Nu credeam ca se mai poate face fata la ceea ce era in interior. Ei bine, surpriza totala.',
    href: 'https://share.google/B7IwQ55rAVO5rS4eL',
  },
];

// Articles published on the client's blog (live URLs preserved).
export const blogPosts = [
  {
    title: 'Restaurarea interiorului la o mașină clasică: ce păstrezi original și ce refaci',
    href: 'https://www.detailingmaniacs.ro/interior-masina-clasica-ce-pastrezi-ce-refaci/',
    image: 'interior-restaurat-masina-clasica',
    alt: 'Bord și volan roșu al unei mașini clasice',
  },
  {
    title: 'Un far nou lângă unul vechi: cum egalizezi aspectul după ce înlocuiești un far',
    href: 'https://www.detailingmaniacs.ro/far-nou-far-vechi-diferite-cum-egalizezi-aspectul/',
    image: 'reconditionare-far',
    alt: 'Far mascat cu bandă pregătit pentru recondiționare',
  },
  {
    title: 'Plafon cu trapă sau panoramic: ce e diferit la retapițare (ramă, infiltrații, airbag cortină)',
    href: 'https://www.detailingmaniacs.ro/plafon-trapa-panoramic-ce-e-diferit-la-retapitare/',
    image: 'trapa-auto',
    alt: 'Plafon auto cu trapă panoramică',
  },
  {
    title: 'Insonorizare mașini electrice: De ce se aude rularea și ce poți reduce',
    href: 'https://www.detailingmaniacs.ro/insonorizare-masini-electrice/',
    image: 'insonorizare-masina-electrica',
    alt: 'Mașină electrică albă conectată la stația de încărcare',
  },
  {
    title: 'Audi RS6 Avant în atelier: cum pregătim și protejăm complet o mașină performantă',
    href: 'https://www.detailingmaniacs.ro/audi-rs6-avant-detailing-protectie-ceramica/',
    image: 'audi-rs6-detailing-exterior',
    alt: 'Audi RS6 Avant gri în atelierul Detailing Maniacs',
  },
  {
    title: 'Cum alegi materialul, culoarea și cusăturile pentru retapițarea volanului',
    href: 'https://www.detailingmaniacs.ro/material-culoare-cusaturi-retapitare-volan/',
    image: 'retapitare-volan-bucuresti',
    alt: 'Volan din piele într-un habitaclu sport',
  },
];
