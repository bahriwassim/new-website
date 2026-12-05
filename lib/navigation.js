import { catalogueHref } from './catalogue-filters';

const image = {
  implants: 'revisions/rayone-800c.jpg',
  knives: 'COUTEAUX/SURGICUT/Straight-Knives-01-scaled-1878x799.webp',
  rings: 'revisions/freedom-ring.png',
  iris: 'revisions/geuder-iris-retractor.png',
  contrast: 'PRODUITS DE CONTRASTE/bleu geuder/3304-BrilliantPeel-Packshot_G-81015_af672ea7-3e3f-4cde-b73e-05ca85ed7077.webp',
  tamponnement: 'PRODUITS TAMPONEMENTS/SILICONE/3301-Densiron-68-G-80920_G-80910_Packshot.webp',
  oct: 'EXPLORATION/OCT/OPTOPOL/REVO FC130/REVO_FC130.avif',
  retina: 'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/TOMEY/TFC1000-FULL02-655x655.jpg',
  consultation: 'EXPLORATION/lampe a fente/TOMEY/TSL-900H.png',
  biometry: 'EXPLORATION/ECHOGRAPHIE/ECHO A/TOMEY/60f6bbd62c14fd2511a20bf7_oa-2000.png',
  fields: 'EXPLORATION/CVA/OPTOPOL/PTS2000/main_pic-1.avif',
  surgery: 'site-media/images/sophi-system.png',
  microscope: 'site-media/images/leica-proveo8.jpg',
  dryDiagnostic: 'revisions/idra-x.jpg'
};

const item = (name, slug, picture, description, visual = {}) => ({ name, slug, image: picture, description, ...visual });

export const megaMenu = [
  { name: 'Consommables', slug: 'consommables', href: '/produits?collection=consommables', items: [
    item('Implants intraoculaires', 'implants-intraoculaires', image.implants, 'Solutions implantables pour la chirurgie de la cataracte.'),
    item('Couteaux ophtalmiques', 'couteaux-ophtalmiques', image.knives, 'Couteaux et lames de microchirurgie de précision.'),
    item('Anneaux', 'anneaux', image.rings, 'Anneaux et segments dédiés au soutien capsulaire.'),
    item('Rétracteurs à iris', 'retracteurs-a-iris', image.iris, 'Dispositifs de maintien et de dilatation pupillaire.'),
    item('Produits de contraste', 'produits-de-contraste', image.contrast, 'Produits utilisés pour la visualisation et le contraste.'),
    item('Produits de tamponnement', 'produits-de-tamponnement', image.tamponnement, 'Gaz, huiles et liquides destinés au tamponnement vitréo-rétinien.')
  ]},
  { name: 'Explorations fonctionnelles', slug: 'explorations-fonctionnelles', items: [
    item('OCT', 'oct', image.oct, 'Tomographie par cohérence optique pour l’analyse oculaire.'),
    item('Rétinographes + angiographes', 'retinographes-angiographes', image.retina, 'Imagerie du fond d’œil et angiographie.'),
    item('Unités de consultation', 'unites-de-consultation', image.consultation, 'Équipements essentiels à l’examen ophtalmologique.'),
    item('Biomètres + échographes', 'biometres-echographes', image.biometry, 'Mesures biométriques et échographies oculaires.'),
    item('Champs visuels', 'champs-visuels', image.fields, 'Périmétrie et exploration du champ visuel.')
  ]},
  { name: 'Laser', slug: 'laser', items: [
    item('Photocoagulation rétinienne', 'laser-ppr', 'revisions/meridian-5g.jpg', 'Lasers verts pour la photocoagulation rétinienne.'),
    item('YAG', 'laser-yag', 'revisions/appa-yag.jpg', 'Solutions laser YAG pour les traitements du segment antérieur.')
  ]},
  { name: 'Instruments chirurgicaux', slug: 'instruments-chirurgicaux', items: [
    item('Marque Focus', 'instruments-focus', 'revisions/instruments-focus.jpg', 'Instruments chirurgicaux de la marque Focus.'),
    item('Marque Appassamy', 'instruments-appasamy', 'revisions/instruments-appassamy.jpg', 'Instruments chirurgicaux de la marque Appassamy.'),
    item('Marque Geuder', 'instruments-geuder', 'revisions/instruments-geuder.jpg', 'Instruments chirurgicaux de la marque Geuder.'),
    item('Marque Pricon', 'instruments-pricon', 'revisions/instruments-pricon.jpg', 'Instruments chirurgicaux de la marque Pricon.')
  ]},
  { name: 'Appareils de chirurgie', slug: 'appareils-de-chirurgie', items: [
    item('Rayner – SOPHI', 'rayner-sophi', image.surgery, 'Appareils de chirurgie Rayner et SOPHI.'),
    item('Geuder', 'appareils-geuder', 'revisions/geuder-megatron-s4-hps.png', 'Appareils de chirurgie de la marque Geuder.')
  ]},
  { name: 'Microscopes opératoires', slug: 'microscopes-operatoires', items: [
    item('Leica', 'microscopes-leica', image.microscope, 'Microscopes opératoires Leica.'),
    item('Mediworks', 'microscopes-mediworks', 'MICROSCOPE/MEDIWORKS/684a7c30a0742_.webp', 'Microscopes opératoires Mediworks.'),
    item('Takagi', 'microscopes-takagi', 'revisions/om19.jpg', 'Microscopes opératoires Takagi.'),
    item('Appassamy', 'microscopes-appasamy', 'revisions/brilliant-aaom.png', 'Microscopes opératoires Appassamy.')
  ]},
  { name: 'Dry Eye', slug: 'dry-eye', items: [
    item('Plexr Plus', 'dry-eye-plexer', 'DRY EYE/PLEXR PLUS/_DSC7830.jpg', 'Technologie plasma Plexr Plus de GMV.'),
    item('OptiLight', 'dry-eye-optilight', 'site-media/images/optilight.png', 'Technologie IPL OptiLight de Lumenis.'),
    item('Activa', 'dry-eye-activa', 'revisions/activa.jpg', 'Masque chauffant et vibrant de SBM.'),
    item('Diagnostic Dry Eye', 'diagnostic-dry-eye', image.dryDiagnostic, 'Évaluation de la surface oculaire et du film lacrymal.')
  ]}
];

const productHref = (category, sub, brand) => catalogueHref({ category, sub, brand });
const surgicalSystems = brand => catalogueHref({ category: 'Chirurgie', brand, collection: 'appareils-de-chirurgie' });

megaMenu[1].href = productHref('Exploration & diagnostic');
megaMenu[2].href = productHref('Laser');
megaMenu[3].href = productHref('Chirurgie', 'Instruments chirurgicaux');
megaMenu[4].href = surgicalSystems();
megaMenu[5].href = productHref('Microscopes opératoires');
megaMenu[6].href = productHref('Dry Eye');

megaMenu[0].items[1].href = productHref('Chirurgie', 'Couteaux ophtalmiques');
megaMenu[0].items[3].href = productHref('Chirurgie', 'Rétracteurs à iris');
megaMenu[0].items[4].href = productHref('Chirurgie', 'Produits de contraste');
megaMenu[0].items[5].href = productHref('Chirurgie', 'Produits de tamponnement');
megaMenu[1].items[0].href = productHref('Exploration & diagnostic', 'OCT');
megaMenu[1].items[1].href = productHref('Exploration & diagnostic', 'Rétinographie & angiographie');
megaMenu[1].items[3].href = productHref('Exploration & diagnostic', 'Biométrie & échographie');
megaMenu[2].items[0].href = productHref('Laser', 'Photocoagulation');
megaMenu[2].items[1].href = productHref('Laser', 'YAG');
megaMenu[3].items.forEach(entry => {
  entry.href = productHref('Chirurgie', 'Instruments chirurgicaux', entry.name.slice('Marque '.length));
});
megaMenu[4].items[0].href = surgicalSystems('Rayner');
megaMenu[4].items[1].href = surgicalSystems('Geuder');
megaMenu[5].items.forEach(entry => {
  entry.href = productHref('Microscopes opératoires', undefined, entry.name);
});
megaMenu[6].items[0].href = '/produits/plexr-plus';
megaMenu[6].items[1].href = '/produits/optilight';
megaMenu[6].items[2].href = '/produits/activa';
megaMenu[6].items[3].href = productHref('Dry Eye', 'Diagnostic Dry Eye');

const specialPages = {
  'implants-intraoculaires': [
    item('Pliables', 'implants-pliables', 'catalogue/iol-pliable-rayone.webp', 'Implants pliables pour une implantation par micro-incision.', { imageAlt: 'Implant pliable RayOne Hydrophobic' }),
    item('PMMA de chambre postérieure', 'implants-pmmacp', 'IMPLANTS/pmma cp/appalens/207.jpg', 'Implants PMMA de chambre postérieure.', { imageAlt: 'Implant Appalens PMMA', detailImage: 'catalogue/iol-pmma-posterieure.webp', detailAlt: 'Implant Freedom PCC603H' }),
    item('PMMA de chambre antérieure', 'implants-pmmaca', 'catalogue/iol-pmma-anterieure.webp', 'Implants PMMA de chambre antérieure.', { imageAlt: 'Photographie d’un implant PMMA de chambre antérieure', detailImage: 'catalogue/iol-pmma-pms603.webp', detailAlt: 'Implant Freedom PMS603', illustrative: true }),
    item('3 pièces', 'implants-3-pieces', 'catalogue/iol-trois-pieces-sulco.webp', 'Implants intraoculaires à 3 pièces.', { imageAlt: 'Implant à trois pièces Freedom Sulco' })
  ],
  anneaux: [
    item('Anneaux de tension', 'anneaux-de-tension', image.rings, 'Anneaux de tension capsulaire.'),
    item('Segments d’anneaux', 'segments-danneaux', 'revisions/freedom-segment-ring.png', 'Segments d’anneaux pour le soutien capsulaire localisé.')
  ],
  'unites-de-consultation': [
    item('Tables de consultation', 'tables-de-consultation', 'catalogue/table-de-consultation.webp', 'Tables et postes de consultation ophtalmologique.', { illustrative: true }),
    item('Lampes à fente', 'lampes-a-fente', image.consultation, 'Lampes à fente pour l’examen du segment antérieur.'),
    item('Réfractomètres', 'refractometres', 'EXPLORATION/REFRACTOMETRE/TOMEY/RC900/RC-900_floating.png', 'Réfractomètres et auto-réfractomètres.'),
    item('Tensiomètres', 'tensiometres', 'EXPLORATION/TONOMETRE/TOMEY/TOP1000/1539-1024.png', 'Tensiomètres pour la mesure de la pression intraoculaire.'),
    item('Boîtes à verres', 'boites-a-verres', 'catalogue/coffret-verres-essai.webp', 'Boîtes à verres d’essai pour la réfraction subjective.', { illustrative: true }),
    item('Lunettes d’essai', 'lunettes-dessai', 'catalogue/monture-essai.webp', 'Lunettes d’essai pour les examens de réfraction.', { illustrative: true })
  ],
  'champs-visuels': [
    item('Automatiques', 'champs-visuels-automatiques', image.fields, 'Périmètres automatiques pour l’exploration du champ visuel.'),
    item('Cinétique Goldmann', 'champs-visuels-oldmar', 'EXPLORATION/CVA/OPTOPOL/PTS2000/kinetictesting-2048x1426.avif', 'Périmètre avec tests cinétiques de type Goldmann.')
  ]
};

const implantCategory = 'Implants intraoculaires';
specialPages['implants-intraoculaires'][0].href = catalogueHref({ category: implantCategory, collection: 'implants-pliables' });
specialPages['implants-intraoculaires'][1].href = productHref(implantCategory, 'PMMA de chambre postérieure');
specialPages['implants-intraoculaires'][2].href = productHref(implantCategory, 'PMMA de chambre antérieure');
specialPages['implants-intraoculaires'][3].href = productHref(implantCategory, 'Implants à 3 pièces');
specialPages.anneaux.forEach(entry => {
  entry.href = productHref('Chirurgie', entry.name);
});
const consultationFamilies = ['Tables de consultation', 'Lampes à fente', 'Réfractomètres & kératomètres', 'Tonomètres', 'Boîtes à verres', 'Lunettes d’essai'];
specialPages['unites-de-consultation'].forEach((entry, index) => {
  entry.href = productHref('Exploration & diagnostic', consultationFamilies[index]);
});
specialPages['champs-visuels'][0].href = productHref('Exploration & diagnostic', 'Champs visuels automatisés');
specialPages['champs-visuels'][1].href = productHref('Exploration & diagnostic', 'Cinétique Goldmann');

const allItems = megaMenu.flatMap(section => section.items);
const sectionPages = megaMenu.map(section => ({ name: section.name, slug: section.slug, href: section.href, image: section.items[0].image, description: `Découvrez notre sélection ${section.name.toLowerCase()} pour les professionnels de l’ophtalmologie.`, items: section.items }));
export const catalogPages = [...sectionPages, ...allItems.map(page => ({ ...page, items: specialPages[page.slug] || [] })), ...Object.values(specialPages).flat().map(page => ({ ...page, items: [] }))];
export const getCatalogPage = slug => catalogPages.find(page => page.slug === slug);
