import { CONFIG } from './data.js';
import { formatTime } from './format.js';

// To add Arabic later: add an `ar` block with dir: 'rtl'; layout uses logical CSS properties.
export const LANGS = ['fr', 'en', 'es'];
const STORE_KEY = 'zaatar.lang';
const { chef } = CONFIG;

const DICT = {
  fr: {
    dir: 'ltr', name: 'Français', locale: 'fr-FR',
    days: ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'],
    daysShort: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
    meta: {
      home: ["ZA'ATAR — Boulangerie libanaise à Lille · Man'ouches, fatayers, wraps",
        "ZA'ATAR, le furn libanais de la rue des Postes à Lille : man'ouches, fatayers, wraps et knefeh cuits au four. Du mardi au dimanche."],
      carte: ["La Carte — ZA'ATAR, boulangerie libanaise à Lille",
        "Man'ouches, fatayers & beignets, wraps, pizzas, desserts et boissons : la carte de ZA'ATAR, 139 rue des Postes à Lille."],
      infos: ["Infos pratiques — ZA'ATAR, 139 Rue des Postes, Lille",
        "Adresse, horaires, téléphone et questions fréquentes : tout pour venir chez ZA'ATAR, boulangerie libanaise à Lille."],
      mentions: ["Mentions légales · ZA'ATAR",
        "Éditeur, hébergeur, données personnelles et cookies du site de ZA'ATAR."],
    },
    a11y: {
      skip: 'Aller au contenu', nav: 'Navigation principale', lang: 'Langue', menuOpen: 'Ouvrir le menu',
      menuClose: 'Fermer le menu', close: 'Fermer', prev: 'Photo précédente', next: 'Photo suivante',
      pause: 'Pause', play: 'Lecture', mapTitle: "Carte : ZA'ATAR, 139 Rue des Postes, Lille",
      newTab: '(nouvel onglet)', home: "ZA'ATAR, accueil", photo: 'Voir la photo',
      routeLoaded: (p) => `Page ${p} chargée`,
    },
    nav: { home: 'Accueil', carte: 'La Carte', infos: 'Infos', mentions: 'Mentions légales' },
    status: {
      open: 'Ouvert maintenant', openShort: 'Ouvert',
      until: (t) => `jusqu'à ${t}`,
      closed: 'Fermé',
      opensAt: (t) => `ouvre à ${t}`,
      opensTomorrow: (t) => `ouvre demain à ${t}`,
      opensDay: (d, t) => `ouvre ${d} à ${t}`,
    },
    ticker: ["ZA'ATAR", 'Boulangerie libanaise', 'Cuit au four', 'Fait à la main', 'Lille', '10h–15h · 18h–20h30'],
    actions: { call: 'Appeler', route: 'Itinéraire', menu: 'La carte' },
    hoursSentence: (D, f, to, slots, closed) => (closed
      ? (f === to ? `Fermé le ${D[f]}` : `Fermé du ${D[f]} au ${D[to]}`)
      : `${f === to ? `Le ${D[f]}` : `Du ${D[f]} au ${D[to]}`} : ${slots}`),
    common: {
      directions: 'Itinéraire', seeMenu: 'Voir toute la carte', discover: 'Découvrir',
      review: 'Laisser un avis Google', profile: 'Voir la fiche Google', delivery: 'Livraison', address: 'Adresse', hours: 'Horaires',
      phone: 'Téléphone', instagram: 'Instagram', closed: 'Fermé', today: "Aujourd'hui",
      veg: 'Végétarien', and: 'et', rating: (v, n) => `${v}/5 · ${n} avis Google`, ratingLine: (v, n) => `${v}/5 sur ${n} avis Google`,
    },
    footer: {
      signed: `Signé chef ${chef.name}, aussi à ${chef.otherHouse} (Lille)`,
      follow: 'Suivre', rights: `© ${CONFIG.year} ZA'ATAR · Lille`,
    },
    legal: {
      link: 'Mentions légales',
      title: 'Mentions <em>légales</em>',
      publisher: 'Éditeur du site',
      company: 'Société',
      companyLine: '{form} au capital de {capital}',
      seat: 'Siège social',
      siret: 'SIRET',
      register: 'Immatriculation',
      vat: 'TVA intracommunautaire',
      phone: 'Téléphone',
      email: 'Email',
      director: 'Directeur de la publication',
      directorRole: '{name}, représentant légal de la société',
      host: 'Hébergeur',
      hostName: 'Nom',
      address: 'Adresse',
      website: 'Site web',
      ip: 'Propriété intellectuelle',
      ipTexts: [
        'Les textes, le logo, les photos, la carte et la mise en page de ce site sont protégés. Ils appartiennent au restaurant ou à leurs auteurs respectifs : toute reproduction sans accord écrit est interdite.',
        "Le plan vient d'OpenStreetMap, © les contributeurs d'OpenStreetMap, licence ODbL.",
      ],
      data: 'Données personnelles',
      dataIntro: "Ce site ne contient aucun formulaire, aucune publicité et aucun outil de mesure d'audience. Le restaurant n'y collecte aucune donnée sur vous.",
      dataTexts: [
        "Quand vous ouvrez une page, Cloudflare reçoit votre adresse IP, nécessaire pour vous envoyer le site et le protéger. OpenStreetMap la reçoit aussi quand le plan s'affiche.",
        "Cloudflare est une société américaine : des données peuvent être traitées hors de l'Union européenne, avec les garanties prévues par le RGPD.",
        "Vous pouvez demander l'accès à vos données, leur rectification, leur effacement, leur portabilité ou la limitation de leur utilisation, et vous y opposer. Il suffit de contacter le restaurant, dont les coordonnées sont en haut de cette page. Vous pouvez aussi adresser une réclamation à la CNIL, sur cnil.fr.",
      ],
      cookies: 'Cookies',
      cookiesTexts: [
        "Ce site ne pose aucun cookie. Votre navigateur retient la langue que vous choisissez (« zaatar.lang »), jusqu'à ce que vous l'effaciez, et le fait que l'animation d'accueil a déjà été jouée (« zaatar.visited »), jusqu'à la fermeture de l'onglet.",
        "Cloudflare peut ajouter un cookie technique de sécurité pour écarter les robots. Rien de tout cela ne sert à vous suivre : votre accord n'est pas requis, et aucun bandeau ne s'affiche.",
      ],
      reviews: 'Avis clients',
      reviewsText: "La note affichée est celle de la fiche Google du restaurant à la date du relevé. Le restaurant n'a pas vérifié que les auteurs des avis sont venus sur place.",
      mediation: 'Médiation de la consommation',
      mediationText: "En cas de litige, contactez d'abord le restaurant. Sans solution, vous pouvez saisir gratuitement le médiateur de la consommation dont il relève.",
      mediator: 'Médiateur',
      prevail: '',
    },
    home: {
      eyebrow: 'Lille',
      lead: 'Le four de Lille',
      ctaMenu: 'Découvrir la carte', ctaFind: 'Nous trouver',
      maison: {
        eyebrow: 'La maison', title: "Du feu, du ZA'ATAR, <em>de l'envie.</em>",
      },
      process: {
        eyebrow: 'Du pétrin au four', title: 'Quatre gestes, <em>une galette.</em>',
        steps: [
          ['Garnir', 'On étale, on garnit, à la main.'],
          ['Enfourner', 'Sur la pelle, direction le feu.'],
          ['Plier', 'Elle sort du four, on la plie encore chaude.'],
          ['Rouler', 'Ou on la roule et on la grille : voilà un wrap.'],
        ],
      },
      chef: {
        eyebrow: 'Le chef', title: `Signé <em>${chef.name}.</em>`,
        p: `Derrière le four, le chef ${chef.name}. Il fait vivre plusieurs maisons à Lille, dont ${chef.otherHouse}.\nZA'ATAR, c'est sa boulangerie libanaise, rue des Postes.`,
      },
      sig: { eyebrow: 'Le plat signature', title: 'Trois classiques, <em>un seul four.</em>' },
      envies: {
        title: 'Une seule envie, <em>tout goûter.</em>',
        lead: 'Salé, sucré, frais : chaque page de la carte est une bonne raison d\'y céder.',
      },
      reviews: { eyebrow: 'Avis Google', title: 'Vous en <em>parlez.</em>' },
      find: { eyebrow: 'Nous trouver', title: 'Rue des Postes, <em>à Lille.</em>' },
    },
    carte: {
      title: 'La Carte', script: 'Tout sort du four',
      filters: 'Filtrer la carte', categories: 'Catégories', all: 'Tout',
      search: 'Rechercher un plat', searchPh: 'épinards, halloumi, jebné…', clear: 'Effacer la recherche',
      count: (n) => (n === 0 ? 'Aucun plat' : n === 1 ? '1 plat' : `${n} plats`),
      empty: 'Rien ne sort du four avec ces filtres.', emptyHint: 'Essayez un autre mot, ou repartez de zéro.',
      reset: 'Tout réinitialiser', note: 'Allergènes et compositions : demandez à l’équipe. Prix service compris.',
      photoOf: (n) => `Photo : ${n}`, extras: 'Suppléments :',
    },
    infos: {
      title: 'Adresse <em>& accès.</em>',
      weekTitle: 'Horaires de la semaine',
      gallery: {
        eyebrow: 'Instagram', title: 'Le four <em>en images.</em>',
        lead: 'Les fournées, les nouveautés, la carte en story : tout passe par Instagram.',
        follow: 'Suivre sur Instagram',
      },
      faq: {
        eyebrow: 'FAQ', title: 'Questions <em>fréquentes.</em>',
        items: [
          ['La viande est-elle halal ?', "Oui, notre viande est halal."],
          ['Réservation, à emporter, groupes ?', `Le plus simple : appelez-nous au ${CONFIG.phone.display}.`],
          ['Avez-vous des options végétariennes ?', "Oui : plusieurs man'ouches (za'atar, fromage, labneh…), les mini fromage et mini épinards, le wrap halloumi pesto et le knefeh. Pour les allergènes, demandez à l'équipe."],
        ],
      },
    },
  },

  en: {
    dir: 'ltr', name: 'English', locale: 'en-GB',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    daysShort: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    meta: {
      home: ["ZA'ATAR — Lebanese bakery in Lille · Man'ouches, fatayers, wraps",
        "ZA'ATAR, the Lebanese furn on Rue des Postes in Lille: oven-baked man'ouches, fatayers, wraps and knefeh. Tuesday to Sunday."],
      carte: ["The Menu — ZA'ATAR, Lebanese bakery in Lille",
        "Man'ouches, fatayers & pastries, wraps, pizzas, desserts and drinks: the ZA'ATAR menu, 139 Rue des Postes, Lille."],
      infos: ["Visit — ZA'ATAR, 139 Rue des Postes, Lille",
        "Address, opening hours, phone and FAQ: everything you need to visit ZA'ATAR, Lebanese bakery in Lille."],
      mentions: ["Legal notice · ZA'ATAR",
        "Publisher, host, personal data and cookies of the ZA'ATAR website."],
    },
    a11y: {
      skip: 'Skip to content', nav: 'Main navigation', lang: 'Language', menuOpen: 'Open menu',
      menuClose: 'Close menu', close: 'Close', prev: 'Previous photo', next: 'Next photo',
      pause: 'Pause', play: 'Play', mapTitle: "Map: ZA'ATAR, 139 Rue des Postes, Lille",
      newTab: '(new tab)', home: "ZA'ATAR, home", photo: 'View photo',
      routeLoaded: (p) => `${p} page loaded`,
    },
    nav: { home: 'Home', carte: 'Menu', infos: 'Visit', mentions: 'Legal notice' },
    status: {
      open: 'Open now', openShort: 'Open',
      until: (t) => `until ${t}`,
      closed: 'Closed',
      opensAt: (t) => `opens at ${t}`,
      opensTomorrow: (t) => `opens tomorrow at ${t}`,
      opensDay: (d, t) => `opens ${d} at ${t}`,
    },
    ticker: ["ZA'ATAR", 'Lebanese bakery', 'Oven-baked', 'Handmade', 'Lille', '10am–3pm · 6pm–8:30pm'],
    actions: { call: 'Call', route: 'Directions', menu: 'Menu' },
    hoursSentence: (D, f, to, slots, closed) => (closed
      ? `Closed on ${D[f]}${f === to ? '' : ` to ${D[to]}`}`
      : `${D[f]}${f === to ? '' : ` to ${D[to]}`}: ${slots}`),
    common: {
      directions: 'Directions', seeMenu: 'See the full menu', discover: 'Discover',
      review: 'Leave a Google review', profile: 'View on Google', delivery: 'Delivery', address: 'Address', hours: 'Hours',
      phone: 'Phone', instagram: 'Instagram', closed: 'Closed', today: 'Today',
      veg: 'Vegetarian', and: 'and', rating: (v, n) => `${v}/5 · ${n} Google reviews`, ratingLine: (v, n) => `${v}/5 from ${n} Google reviews`,
    },
    footer: {
      signed: `By chef ${chef.name}, also at ${chef.otherHouse} (Lille)`,
      follow: 'Follow', rights: `© ${CONFIG.year} ZA'ATAR · Lille`,
    },
    legal: {
      link: 'Legal notice',
      title: 'Legal <em>notice</em>',
      publisher: 'Publisher',
      company: 'Company',
      companyLine: '{form} (French company), share capital {capital}',
      seat: 'Registered office',
      siret: 'SIRET number',
      register: 'Registration',
      vat: 'VAT number',
      phone: 'Phone',
      email: 'Email',
      director: 'Publication director',
      directorRole: '{name}, legal representative of the company',
      host: 'Host',
      hostName: 'Name',
      address: 'Address',
      website: 'Website',
      ip: 'Intellectual property',
      ipTexts: [
        'The texts, logo, photos, menu and layout of this site are protected. They belong to the restaurant or to their respective authors: no reproduction without written permission.',
        'The map comes from OpenStreetMap, © OpenStreetMap contributors, ODbL licence.',
      ],
      data: 'Personal data',
      dataIntro: 'This site has no form, no advertising and no audience measurement. The restaurant collects no data about you here.',
      dataTexts: [
        'When you open a page, Cloudflare receives your IP address, which is needed to send you the site and protect it. OpenStreetMap also receives it when the map is shown.',
        'Cloudflare is an American company: data may be processed outside the European Union, with the safeguards required by the GDPR.',
        'You can ask for access to your data, its correction, deletion, portability or restricted use, and object to its use. Simply contact the restaurant, using the details at the top of this page. You can also lodge a complaint with the CNIL, the French data protection authority, at cnil.fr.',
      ],
      cookies: 'Cookies',
      cookiesTexts: [
        'This site sets no cookies. Your browser remembers the language you choose (“zaatar.lang”), until you clear it, and that the opening animation has already played (“zaatar.visited”), until you close the tab.',
        'Cloudflare may add a technical security cookie to keep robots out. None of this is used to track you: your consent is not required, and no banner is shown.',
      ],
      reviews: 'Customer reviews',
      reviewsText: 'The rating shown is the one on the restaurant’s Google listing on the day it was noted. The restaurant has not checked that the authors of the reviews came to the restaurant.',
      mediation: 'Consumer mediation',
      mediationText: 'In case of a dispute, contact the restaurant first. If no solution is found, you can refer the matter, free of charge, to its consumer mediator.',
      mediator: 'Mediator',
      prevail: 'If the translations differ, the French version prevails.',
    },
    home: {
      eyebrow: 'Lille',
      lead: "Lille's oven",
      ctaMenu: 'See the menu', ctaFind: 'Find us',
      maison: {
        eyebrow: 'The house', title: "Fire, ZA'ATAR, <em>appetite.</em>",
      },
      process: {
        eyebrow: 'From dough to oven', title: 'Four moves, <em>one flatbread.</em>',
        steps: [
          ['Top', 'Rolled out and topped by hand.'],
          ['Bake', 'Onto the peel, into the fire.'],
          ['Fold', 'Out of the oven, folded while still hot.'],
          ['Roll', 'Or rolled and grilled: that’s a wrap.'],
        ],
      },
      chef: {
        eyebrow: 'The chef', title: `Signed <em>${chef.name}.</em>`,
        p: `Behind the oven: chef ${chef.name}. He runs several places in Lille, including ${chef.otherHouse}.\nZA'ATAR is his Lebanese bakery on Rue des Postes.`,
      },
      sig: { eyebrow: 'Signature dishes', title: 'Three classics, <em>one oven.</em>' },
      envies: {
        title: 'One craving, <em>taste it all.</em>',
        lead: 'Savoury, sweet, fresh: every page of the menu is a good reason to give in.',
      },
      reviews: { eyebrow: 'Google reviews', title: 'You <em>talk about us.</em>' },
      find: { eyebrow: 'Find us', title: 'Rue des Postes, <em>Lille.</em>' },
    },
    carte: {
      title: 'The Menu', script: 'Tout sort du four',
      filters: 'Filter the menu', categories: 'Categories', all: 'All',
      search: 'Search a dish', searchPh: 'spinach, halloumi, jebné…', clear: 'Clear search',
      count: (n) => (n === 0 ? 'No dishes' : n === 1 ? '1 dish' : `${n} dishes`),
      empty: 'Nothing comes out of the oven with these filters.', emptyHint: 'Try another word, or start over.',
      reset: 'Reset all', note: 'Allergens and ingredients: please ask the team. Service included.',
      photoOf: (n) => `Photo: ${n}`, extras: 'Extras:',
    },
    infos: {
      title: 'Address <em>& access.</em>',
      weekTitle: 'Opening hours',
      gallery: {
        eyebrow: 'Instagram', title: 'The oven <em>in pictures.</em>',
        lead: 'Fresh batches, new things, the menu in stories: it all goes through Instagram.',
        follow: 'Follow on Instagram',
      },
      faq: {
        eyebrow: 'FAQ', title: 'Frequently <em>asked.</em>',
        items: [
          ['Is the meat halal?', 'Yes, our meat is halal.'],
          ['Reservations, takeaway, groups?', `The easiest way: call us on ${CONFIG.phone.display}.`],
          ['Do you have vegetarian options?', "Yes: several man'ouches (za'atar, cheese, labneh…), the mini cheese and mini spinach, the halloumi pesto wrap and the knefeh. For allergens, please ask the team."],
        ],
      },
    },
  },

  es: {
    dir: 'ltr', name: 'Español', locale: 'es-ES',
    days: ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'],
    daysShort: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    meta: {
      home: ["ZA'ATAR — Panadería libanesa en Lille · Man'ouches, fatayers, wraps",
        "ZA'ATAR, el furn libanés de la Rue des Postes en Lille: man'ouches, fatayers, wraps y knefeh al horno. De martes a domingo."],
      carte: ["La Carta — ZA'ATAR, panadería libanesa en Lille",
        "Man'ouches, fatayers y buñuelos, wraps, pizzas, postres y bebidas: la carta de ZA'ATAR, 139 Rue des Postes, Lille."],
      infos: ["Información — ZA'ATAR, 139 Rue des Postes, Lille",
        "Dirección, horarios, teléfono y preguntas frecuentes: todo para visitar ZA'ATAR, panadería libanesa en Lille."],
      mentions: ["Aviso legal · ZA'ATAR",
        "Editor, alojamiento, datos personales y cookies del sitio de ZA'ATAR."],
    },
    a11y: {
      skip: 'Ir al contenido', nav: 'Navegación principal', lang: 'Idioma', menuOpen: 'Abrir el menú',
      menuClose: 'Cerrar el menú', close: 'Cerrar', prev: 'Foto anterior', next: 'Foto siguiente',
      pause: 'Pausa', play: 'Reproducir', mapTitle: "Mapa: ZA'ATAR, 139 Rue des Postes, Lille",
      newTab: '(pestaña nueva)', home: "ZA'ATAR, inicio", photo: 'Ver la foto',
      routeLoaded: (p) => `Página ${p} cargada`,
    },
    nav: { home: 'Inicio', carte: 'La Carta', infos: 'Info', mentions: 'Aviso legal' },
    status: {
      open: 'Abierto ahora', openShort: 'Abierto',
      until: (t) => `hasta las ${t}`,
      closed: 'Cerrado',
      opensAt: (t) => `abre a las ${t}`,
      opensTomorrow: (t) => `abre mañana a las ${t}`,
      opensDay: (d, t) => `abre el ${d} a las ${t}`,
    },
    ticker: ["ZA'ATAR", 'Panadería libanesa', 'Al horno', 'Hecho a mano', 'Lille', '10:00–15:00 · 18:00–20:30'],
    actions: { call: 'Llamar', route: 'Cómo llegar', menu: 'La carta' },
    hoursSentence: (D, f, to, slots, closed) => (closed
      ? (f === to ? `Cerrado el ${D[f]}` : `Cerrado de ${D[f]} a ${D[to]}`)
      : `${f === to ? `El ${D[f]}` : `De ${D[f]} a ${D[to]}`}: ${slots}`),
    common: {
      directions: 'Cómo llegar', seeMenu: 'Ver toda la carta', discover: 'Descubrir',
      review: 'Dejar una reseña en Google', profile: 'Ver la ficha de Google', delivery: 'Entrega', address: 'Dirección', hours: 'Horario',
      phone: 'Teléfono', instagram: 'Instagram', closed: 'Cerrado', today: 'Hoy',
      veg: 'Vegetariano', and: 'y', rating: (v, n) => `${v}/5 · ${n} reseñas de Google`, ratingLine: (v, n) => `${v}/5 en ${n} reseñas de Google`,
    },
    footer: {
      signed: `Firmado por el chef ${chef.name}, también en ${chef.otherHouse} (Lille)`,
      follow: 'Seguir', rights: `© ${CONFIG.year} ZA'ATAR · Lille`,
    },
    legal: {
      link: 'Aviso legal',
      title: 'Aviso <em>legal</em>',
      publisher: 'Editor del sitio',
      company: 'Sociedad',
      companyLine: '{form} (sociedad francesa), capital social {capital}',
      seat: 'Domicilio social',
      siret: 'Número SIRET',
      register: 'Registro mercantil',
      vat: 'IVA intracomunitario',
      phone: 'Teléfono',
      email: 'Correo electrónico',
      director: 'Director de la publicación',
      directorRole: '{name}, representante legal de la sociedad',
      host: 'Alojamiento',
      hostName: 'Nombre',
      address: 'Dirección',
      website: 'Sitio web',
      ip: 'Propiedad intelectual',
      ipTexts: [
        'Los textos, el logotipo, las fotos, la carta y el diseño de este sitio están protegidos. Pertenecen al restaurante o a sus respectivos autores: se prohíbe toda reproducción sin permiso escrito.',
        'El mapa procede de OpenStreetMap, © los colaboradores de OpenStreetMap, licencia ODbL.',
      ],
      data: 'Datos personales',
      dataIntro: 'Este sitio no contiene formularios, publicidad ni herramientas de medición de audiencia. El restaurante no recoge aquí ningún dato sobre ti.',
      dataTexts: [
        'Cuando abres una página, Cloudflare recibe tu dirección IP, necesaria para enviarte el sitio y protegerlo. OpenStreetMap también la recibe cuando se muestra el mapa.',
        'Cloudflare es una empresa estadounidense: algunos datos pueden tratarse fuera de la Unión Europea, con las garantías que exige el RGPD.',
        'Puedes solicitar el acceso a tus datos, su rectificación, su supresión, su portabilidad o la limitación de su uso, y oponerte a él. Basta con contactar con el restaurante, cuyos datos figuran al principio de esta página. También puedes reclamar ante la CNIL, la autoridad francesa de protección de datos, en cnil.fr.',
      ],
      cookies: 'Cookies',
      cookiesTexts: [
        'Este sitio no instala ninguna cookie. Tu navegador recuerda el idioma que eliges («zaatar.lang»), hasta que lo borres, y que la animación de inicio ya se ha mostrado («zaatar.visited»), hasta que cierres la pestaña.',
        'Cloudflare puede añadir una cookie técnica de seguridad para alejar a los robots. Nada de esto sirve para seguirte: no hace falta tu consentimiento y no aparece ningún aviso.',
      ],
      reviews: 'Reseñas de clientes',
      reviewsText: 'La nota mostrada es la de la ficha de Google del restaurante en la fecha de consulta. El restaurante no ha comprobado que los autores de las reseñas hayan acudido al local.',
      mediation: 'Mediación de consumo',
      mediationText: 'En caso de litigio, contacta primero con el restaurante. Si no hay solución, puedes acudir gratuitamente a su mediador de consumo.',
      mediator: 'Mediador',
      prevail: 'Si hay diferencias entre las traducciones, prevalece la versión francesa.',
    },
    home: {
      eyebrow: 'Lille',
      lead: 'El horno de Lille',
      ctaMenu: 'Descubrir la carta', ctaFind: 'Encontrarnos',
      maison: {
        eyebrow: 'La casa', title: "Fuego, ZA'ATAR, <em>antojo.</em>",
      },
      process: {
        eyebrow: 'De la masa al horno', title: 'Cuatro gestos, <em>una torta.</em>',
        steps: [
          ['Preparar', 'Se estira y se cubre a mano.'],
          ['Hornear', 'A la pala, directo al fuego.'],
          ['Doblar', 'Sale del horno y se dobla aún caliente.'],
          ['Enrollar', 'O se enrolla y se tuesta: eso es un wrap.'],
        ],
      },
      chef: {
        eyebrow: 'El chef', title: `Firmado <em>${chef.name}.</em>`,
        p: `Detrás del horno, el chef ${chef.name}. Lleva varias casas en Lille, entre ellas ${chef.otherHouse}.\nZA'ATAR es su panadería libanesa en la Rue des Postes.`,
      },
      sig: { eyebrow: 'Los platos estrella', title: 'Tres clásicos, <em>un solo horno.</em>' },
      envies: {
        title: 'Un solo antojo, <em>probarlo todo.</em>',
        lead: 'Salado, dulce, fresco: cada página de la carta es una buena razón para ceder.',
      },
      reviews: { eyebrow: 'Reseñas de Google', title: 'Habláis <em>de nosotros.</em>' },
      find: { eyebrow: 'Encontrarnos', title: 'Rue des Postes, <em>en Lille.</em>' },
    },
    carte: {
      title: 'La Carta', script: 'Tout sort du four',
      filters: 'Filtrar la carta', categories: 'Categorías', all: 'Todo',
      search: 'Buscar un plato', searchPh: 'espinacas, halloumi, jebné…', clear: 'Borrar la búsqueda',
      count: (n) => (n === 0 ? 'Ningún plato' : n === 1 ? '1 plato' : `${n} platos`),
      empty: 'Nada sale del horno con estos filtros.', emptyHint: 'Prueba otra palabra o empieza de nuevo.',
      reset: 'Restablecer todo', note: 'Alérgenos e ingredientes: pregunta al equipo. Servicio incluido.',
      photoOf: (n) => `Foto: ${n}`, extras: 'Suplementos:',
    },
    infos: {
      title: 'Dirección <em>y acceso.</em>',
      weekTitle: 'Horario de la semana',
      gallery: {
        eyebrow: 'Instagram', title: 'El horno <em>en imágenes.</em>',
        lead: 'Las hornadas, las novedades, la carta en stories: todo pasa por Instagram.',
        follow: 'Seguir en Instagram',
      },
      faq: {
        eyebrow: 'FAQ', title: 'Preguntas <em>frecuentes.</em>',
        items: [
          ['¿La carne es halal?', 'Sí, nuestra carne es halal.'],
          ['¿Reservas, para llevar, grupos?', `Lo más fácil: llámanos al ${CONFIG.phone.display}.`],
          ['¿Tenéis opciones vegetarianas?', "Sí: varias man'ouches (za'atar, queso, labneh…), los mini de queso y de espinacas, el wrap halloumi pesto y el knefeh. Para los alérgenos, pregunta al equipo."],
        ],
      },
    },
  },
};

let current = 'fr';

function stored() {
  try { return localStorage.getItem(STORE_KEY); } catch { return null; }
}

export function initLang() {
  const s = stored();
  if (LANGS.includes(s)) current = s;
  applyDocumentLang();
  return current;
}

export function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  current = lang;
  try { localStorage.setItem(STORE_KEY, lang); } catch { /* private mode */ }
  applyDocumentLang();
}

function applyDocumentLang() {
  document.documentElement.lang = current;
  document.documentElement.dir = DICT[current].dir;
}

export const lang = () => current;
export const t = () => DICT[current];
export const tl = (l) => DICT[l];
export const time = (hhmm) => formatTime(hhmm, current);
