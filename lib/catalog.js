export const manufacturers = ['Appassamy','Cristalens','Focus','Freedom','Geuder','I-Optik','Leica','Lumenis','Optopol','Rayner','SBM','Takagi','Tomey','Mediworks','PlenOptika','Surgicut','GMV','Pricon','Meridian','Bolan','Metrovision','Optos','Plusoptix','Elamed','AJL'];
export const manufacturerLinks = {Geuder:'https://www.geuder.de/en/pages/devices',Leica:'https://www.leica-microsystems.com/search/#q=ophtalmologie'};
const baseProducts = [
  {slug:'rayone-hydrophobic-aspheric',name:"RayOne 800C Hydrophobic Aspheric",brand:'Rayner',category:'Implants intraoculaires',sub:"Implants pliables",image:"revisions/rayone-800c.jpg",description:'Implant intraoculaire hydrophobe asphérique.',documents:[{"name": "Fiche technique RayOne 800C", "file": "revisions/rayone-800c.pdf"}, {"name": "Guide de chargement RayOne", "file": "revisions/rayone-guide.pdf"}],videos:["https://www.youtube.com/watch?v=Adye4oRXsUM"],content:["Le RAO800C est un implant monofocal asphérique préchargé en acrylique hydrophobe."]},
  {slug:"rayone-aspheric-600c", name:"RayOne 600C Aspheric", brand:"Rayner", category:"Implants intraoculaires", sub:"Implants pliables", image:"revisions/rayone-600c.jpg", description:"Implant intraoculaire asphérique en acrylique hydrophile à surface hydrophobe.", documents:[{"name": "Fiche technique RayOne 600C", "file": "revisions/rayone-600c.pdf"}, {"name": "Guide de chargement RayOne", "file": "revisions/rayone-guide.pdf"}], videos:["https://www.youtube.com/watch?v=Adye4oRXsUM"],content:["Le RAO600C est un implant monofocal asphérique préchargé en acrylique hydrophile à surface hydrophobe."]},
  {slug:'freedom-sulco',name:'Freedom 3 pièces / Sulco',brand:'Freedom',category:'Implants intraoculaires',sub:"Implants à 3 pièces",image:'IMPLANTS/FREEDOM 3 PIECES/FREEEDOM-SULCO-IOL-400x589.png',description:'Implant intraoculaire Freedom à trois pièces.',content:['La Sulco est une lentille intraoculaire hydrophobe à trois pièces (3PC360) avec haptiques en PVDF, issue de la gamme Freedom Premium.','Son optique et ses haptiques sont conçues pour une implantation dans le sac capsulaire après extraction de cataracte. Elle présente une conception optique biconvexe, une partie asphérique de 6 mm, un bord carré à 360° et une taille globale de 13 mm / 14 mm.'],documents:[{"name": "Fiche Sulco, extrait du catalogue Freedom", "file": "revisions/freedom-sulco.pdf"}]},
  {slug:'iris-claw-pmma',name:'Iris Claw PMMA',brand:'Freedom',category:'Implants intraoculaires',sub:'PMMA à fixation irienne',image:'IMPLANTS/iris claw/IRIS-CLAW-PMMA-INTRAOCULAR-LENS.webp',description:'Implant intraoculaire Iris Claw en PMMA.',documents:[{"name": "Fiche Iris Claw, extrait du catalogue Freedom", "file": "revisions/freedom-iris-claw.pdf"}],content:["Les modèles FIC 4272H, FIC 5085H et FIC 5585H sont des implants monoblocs rigides en PMMA à fixation irienne par enclavement."]},
  {slug:'artis-symbiose',name:'Artis Symbiose',brand:'Cristalens',category:'Implants intraoculaires',sub:'Multifocal',image:'IMPLANTS/CRISTALLENS/SYMBIOSEIOL.png',description:'Implant multifocal préchargé, proposé en profils MID et PLUS et en version torique.',documents:[{"name": "Brochure Artis Symbiose", "file": "revisions/artis-symbiose.pdf"}],content:["Les deux profils MID et PLUS sont conçus pour une utilisation binoculaire complémentaire. La gamme comprend des versions toriques."]},
  {slug:'acryfold',name:'Acryfold',brand:'Appassamy',category:'Implants intraoculaires',sub:'Implants pliables',image:'IMPLANTS/APPASSAMY/acryfold/01_Acryfold-In.jpg.webp',description:'Implant intraoculaire monobloc hydrophile et pliable.',documents:[{"name": "Brochure Acryfold", "file": "revisions/acryfold.pdf"}]},
  {slug:'casia-2',name:'CASIA 2',brand:'Tomey',category:'Exploration & diagnostic',sub:'OCT',image:'EXPLORATION/OCT/TOMEY/60f6bab99564be29e78ee845_casia2.png',description:'Système OCT de segment antérieur.',content:['Le CASIA2 est un système de tomographie à cohérence optique du segment antérieur (AS-OCT) utilisant la technologie Swept-Source. Il est conçu pour l’imagerie tridimensionnelle, la cartographie et l’analyse structurelle de la partie antérieure de l’œil.','Technologie de scan : laser Swept-Source de 1 310 nm. Vitesse ultra-rapide : 50 000 scans-A par seconde. Profondeur de numérisation de 13 mm et largeur de coupe de 16 mm. Examen automatisé, rapide et sans contact.'],documents:[{name:'Brochure CASIA 2',file:'EXPLORATION/OCT/TOMEY/630f5ccc9cfa4256fccdb998_CASIA2_6_seiter_coated_Ansicht.pdf'}]},
  {slug:'revo-fc130',name:'REVO FC130',brand:'Optopol',category:'Exploration & diagnostic',sub:'OCT',image:'EXPLORATION/OCT/OPTOPOL/REVO FC130/REVO_FC130.avif',description:'OCT spectral et caméra couleur du fond d’œil non mydriatique réunis dans un même système.',content:["Le système combine un OCT spectral à 130 000 A-scans par seconde et un rétinographe couleur non mydriatique. AccuTrack assure le suivi oculaire pendant l’acquisition."],documents:[{name:'Brochure REVO FC130',file:'EXPLORATION/OCT/OPTOPOL/REVO FC130/Revo-FC130.pdf'}]},
  {slug:'revo-hr',name:'REVO HR',brand:'Optopol',category:'Exploration & diagnostic',sub:'OCT',image:'EXPLORATION/OCT/OPTOPOL/REVO HR/REVO_HR.avif',description:'Plateforme OCT tout-en-un à très haute résolution.',content:["L’OCT spectral atteint 130 000 A-scans par seconde avec une résolution axiale tissulaire de 3 µm. La plateforme associe une caméra couleur non mydriatique et le suivi oculaire AccuTrack."],documents:[{name:'Brochure REVO HR',file:'EXPLORATION/OCT/OPTOPOL/REVO HR/OPTOPOL_Revo_HR.pdf'}]},
  {slug:'dea520',name:'DEA520',brand:'Mediworks',category:'Exploration & diagnostic',sub:'Topographes cornéens',image:'EXPLORATION/TOPOGRAPHE/DEA520/66ecc79b13116_.webp',description:'Topographe cornéen multifonctionnel combinant analyse de la sécheresse oculaire et topographie cornéenne.',content:['La documentation décrit le DEA520 comme un outil de diagnostic oculaire 2-en-1. Il propose dix examens de sécheresse oculaire et des mesures destinées à étayer la classification et le suivi, ainsi que des fonctions de topographie cornéenne, d’analyse des aberrations et de simulation.'],documents:[{name:'Brochure Corneal Topographer DEA520',file:'EXPLORATION/TOPOGRAPHE/DEA520/Corneal-Topographer-DEA520.pdf'}]},
  {slug:'tsl-900',name:'Tomey TSL-900',brand:'Tomey',category:'Exploration & diagnostic',sub:'Lampes à fente',image:'EXPLORATION/lampe a fente/TOMEY/TSL-900H.png',description:'Gamme de lampes à fente pour le segment antérieur : TSL-900H, TSL-900H Digital et TSL-900Z.',documents:[{name:'Brochure TSL-900',file:'EXPLORATION/lampe a fente/TOMEY/68dd232a9b594c5093cb1c4d_TSL-900H_TSL-900Hdigital_TSL-900Z_w.pdf'}],content:["La série offre cinq grossissements et un éclairage LED. La version H utilise une tour haute et la Z une tour basse. La H Digital intègre une caméra."]},
  {slug:'700gl',name:'700GL',brand:'Takagi',category:'Exploration & diagnostic',sub:'Lampes à fente',image:'EXPLORATION/lampe a fente/TAKAGI/700GL.png',description:'Lampe à fente Takagi avec éclairage LED, cinq grossissements et une fente réglable jusqu’à 14 mm.',documents:[{name:'Fiche technique 700GL',file:'revisions/takagi-700gl.pdf'},{name:'Spécifications 700GL',file:'EXPLORATION/lampe a fente/TAKAGI/Specification-700GL_EN_Rev.2.pdf'}],content:["La 700GL associe un microscope galiléen à cinq grossissements et un éclairage LED avec largeur de fente réglable."]},
  {slug:'rc-900',name:'RC-900',brand:'Tomey',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:'EXPLORATION/REFRACTOMETRE/TOMEY/RC900/RC-900_floating.png',description:'Réfractomètre et kératomètre Tomey avec suivi semi-automatique et déclenchement automatique des mesures.',documents:[{name:'Brochure RC-900',file:'EXPLORATION/REFRACTOMETRE/TOMEY/RC900/RC-900_br_w.pdf'}],content:["Le RC-900 associe un suivi semi-automatique à un déclenchement automatique. Il propose des mesures de kératométrie centrale et périphérique."]},
  {slug:'kr-9600',name:'KR-9600',brand:'I-Optik',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:'EXPLORATION/REFRACTOMETRE/IOPTIK/KR 9600/KR-9600.jpg',description:'Auto-réfractomètre et kératomètre I-Optik avec écran tactile de 7 pouces et mentonnière motorisée.',documents:[{name:'Brochure KR-9600',file:'EXPLORATION/REFRACTOMETRE/IOPTIK/KR 9600/KR-9600-Auto-Ref-Keratometer.pdf'}]},
  {slug:'tfc-1000',name:'TFC-1000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Rétinographie & angiographie',image:'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/TOMEY/TFC1000-FULL02-655x655.jpg',description:'Rétinographe numérique non mydriatique autonome avec suivi oculaire.',content:['Le système propose un capteur 12 MP, une mise au point et une prise de vue automatiques, un champ de 45° × 45°, ainsi que l’imagerie du segment antérieur. Le système permet l’affichage multi-images et peut être piloté à distance pour la téléconsultation.'],documents:[{name:'Brochure TFC-1000',file:'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/TOMEY/RETINO-TFC-1000.pdf'}]},
  {slug:'pts-2000',name:'PTS 2000',brand:'Optopol',category:'Exploration & diagnostic',sub:'Champs visuels automatisés',additionalFamilies:["Cinétique Goldmann"],image:'EXPLORATION/CVA/OPTOPOL/PTS2000/main_pic-1.avif',description:'Périmètre de projection Optopol pour les tests de dépistage, la périmétrie statique automatisée et les examens cinétiques.',documents:[{name:'Brochure PTS 2000',file:'EXPLORATION/CVA/OPTOPOL/PTS2000/PTS.pdf'}],content:["Le PTS 2000 combine la périmétrie statique et cinétique. Il propose les stratégies ZETA, le suivi de la fixation et le module d’analyse de progression DPA."]},
  {slug:'oa-2000',name:'OA-2000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Biométrie & échographie',image:'EXPLORATION/ECHOGRAPHIE/ECHO A/TOMEY/60f6bbd62c14fd2511a20bf7_oa-2000.png',description:'Biomètre optique Tomey. Il mesure notamment la longueur axiale, la profondeur de la chambre antérieure et la courbure cornéenne.',documents:[{name:'Brochure OA-2000',file:'EXPLORATION/ECHOGRAPHIE/ECHO A/TOMEY/6482f5053e1d1307ce391f5e_OA-2000_br_w.pdf'}],content:["L’OA-2000 combine biométrie optique et topographie cornéenne. Il mesure notamment la longueur axiale, la profondeur de chambre antérieure et la courbure cornéenne."]},
  {slug:'densiron-68',name:'Densiron 68',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/SILICONE/3301-Densiron-68-G-80920_G-80910_Packshot.webp',description:'Huile de silicone lourde pour usage intraoculaire.',documents:[{name:'Brochure Fluoron',file:'PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf'}],content:["Le Densiron 68 associe du polydiméthylsiloxane et du perfluorohexyloctane. Sa densité est supérieure à celle de l’eau."]},
  {slug:'easygas-sf6',name:'EasyGas SF6',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/GAZ/3323-EasyGas_SF6_G-80950_new_retention_time_e0951181-5a3b-4a17-a743-213ec78fdbe8.webp',description:'Mélange prérempli et stérile d’hexafluorure de soufre (20 %) et d’air (80 %), présenté en seringue de 60 ml.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}]},
  {slug:'surgicut',name:'Couteaux droits Surgicut',brand:'Surgicut',category:'Chirurgie',sub:'Couteaux ophtalmiques',image:'COUTEAUX/SURGICUT/Straight-Knives-01-scaled-1878x799.webp',description:'Couteaux ophtalmiques de précision.',documents:[{name:'Brochure Surgicut',file:'COUTEAUX/SURGICUT/SURGICUT-brochure.pdf'}]},
  {slug:'optilight',name:'OptiLight',brand:'Lumenis',category:'Dry Eye',sub:"Traitement Dry Eye",image:'site-media/images/optilight.png',description:'Système IPL dédié à la prise en charge de l’œil sec associé à une dysfonction des glandes de Meibomius.',documents:[{name:'Brochure OptiLight',file:'DRY EYE/LUMENIS OPTILIGHT/PB-00029930-Rev-A-OptiLight-Brochure-Letter-web.pdf'},{name:'Brochure patient OptiLight',file:'DRY EYE/LUMENIS OPTILIGHT/OptiLight_Brochure_patient_FR.pdf'}],videos:['/media/DRY%20EYE/LUMENIS%20OPTILIGHT/OptiLIGHT%20Product%20long%20video.mp4'],content:["OptiLight utilise la lumière intense pulsée (IPL). Les brochures fabricant et patient détaillent le système et son usage prévu."]}
];
const supplementalProducts = [
  {slug:'supra-phob',name:'Supra-Phob',brand:'Appassamy',category:'Implants intraoculaires',sub:'Implants pliables',image:'IMPLANTS/APPASSAMY/supra-phob/SUPRA-PHOB-SPNT-300.jpg',description:'Implant de chambre postérieure hydrophobe en acrylique pliable, conçu pour la chirurgie de la cataracte.',content:['Le fabricant présente le Supra-Phob comme un système préchargé, avec injection par petite incision. Son optique asphérique et ses haptiques sont conçues pour favoriser un centrage stable dans le sac capsulaire. Le matériau acrylique hydrophobe comporte un filtre ultraviolet.','La documentation mentionne le code VM-AP-21 et une implantation facilitée par le système préchargé.'],documents:[{name:'Brochure Supra-Phob',file:'IMPLANTS/APPASSAMY/supra-phob/Supra phob.pdf'}]},
  {slug:'artis-prime',name:'Artis Prime',brand:'Cristalens',category:'Implants intraoculaires',sub:'Monofocal',image:"revisions/artis-prime.png",description:'Implant intraoculaire monofocal Cristalens.',documents:[{"name": "Fiche technique Artis Prime", "file": "revisions/artis-prime.pdf"}],content:["L’Artis Prime est un implant monofocal amélioré en acrylique hydrophobe, monobloc et préchargé. Son profil optique étend la vision intermédiaire."]},
  {slug:'artis-bifocal',name:"Artis PL M",brand:'Cristalens',category:'Implants intraoculaires',sub:'Multifocal bifocal',image:"revisions/artis-pl-m.png",description:'Implant intraoculaire bifocal Cristalens.',documents:[{"name": "Brochure Artis PL M", "file": "revisions/artis-pl-m.pdf"}],content:["L’Artis PL M est un implant préchargé en acrylique hydrophobe. Son réseau diffractif antérieur forme deux foyers pour la vision de loin et de près."]},
  {slug:'pmma-freedom',name:'Implants PMMA Freedom',brand:'Freedom',category:'Implants intraoculaires',sub:'PMMA de chambre postérieure',additionalFamilies:['PMMA de chambre antérieure'],image:'IMPLANTS/freedom/pmma-intraocular-lens.png',description:'Gamme Freedom d’implants intraoculaires PMMA pour chambre antérieure et chambre postérieure.',content:['Le tableau fabricant identifie notamment les modèles PCC603H, PMC652H, PMS603 et PSF651. Il récapitule leurs conceptions, diamètres optiques, longueurs totales, constantes A et profondeurs de chambre antérieure.'],documents:[{name:'Catalogue Freedom · implants PMMA',file:'revisions/freedom-iris-claw.pdf'}]},
  {slug:'siluron-1000',name:'Siluron 1000',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/SILICONE/3308-Siluron-1000-G-80720_G-80710_Packshot_8105d75f-3d6c-4242-bdcd-142626572b5c.webp',description:'Huile de silicone pour tamponnement intraoculaire.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}],content:["Le Siluron 1000 est proposé en seringue stérile de 10 ml, notamment sous la référence G-80720."]},
  {slug:'siluron-2000',name:'Siluron 2000',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/SILICONE/3307-Siluron-2000-G-80740_Packshot_00335139-5f75-44ab-af8d-31eae70acb86.webp',description:'Huile de silicone pour tamponnement intraoculaire.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}],content:["Le Siluron 2000 est présenté en seringue stérile. La documentation Fluoron indique son profil de viscosité et son conditionnement."]},
  {slug:'siluron-5000',name:'Siluron 5000',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/SILICONE/3306-Siluron-5000-G-80820_G-80810_Packshot_cfb46fb9-d286-4945-8239-02abcae1a3e4.webp',description:'Huile de silicone pour tamponnement intraoculaire.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}],content:["Le Siluron 5000 est une huile de silicone de haute viscosité, présentée en seringue stérile."]},
  {slug:'densiron-xtra',name:'Densiron Xtra',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/SILICONE/3300-Densiron-XTRA-G-80925_Packshot.webp',description:'Huile de silicone lourde pour tamponnement intraoculaire.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}],content:["Le Densiron Xtra est une huile de silicone lourde dont la formulation comporte des chaînes de très haut poids moléculaire."]},
  {slug:'easygas-c3f8',name:'EasyGas C3F8',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/GAZ/3322-EasyGas_C3F8_G-80970_new_retention_time_ca68466b-d41e-4865-ae61-6cd1fd51356d.webp',description:'Gaz de tamponnement intraoculaire.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}],content:["La seringue préremplie contient un mélange de 12 % d’octafluoropropane (C3F8) et de 88 % d’air."]},
  {slug:'easygas-c2f6',name:'EasyGas C2F6',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/GAZ/3321-EasyGas_C2F6_G-80960_new_retention_time_db814aa7-7a2b-479d-ab8d-31eae70acb86.webp',description:'Gaz de tamponnement intraoculaire.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}],content:["La seringue préremplie contient un mélange de 16 % d’hexafluoroéthane (C2F6) et de 84 % d’air."]},
  {slug:'f-decalin-syringe',name:'F-Decalin seringue',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/DECALIN/3313-F-Decalin-syringe_G-80115_G-80117_Packshot.webp',description:'Perfluorodécaline liquide fluorée à 100 %, en seringue stérile de 7 ml (référence G-80117).',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}]},
  {slug:'f-decalin-vial',name:'F-Decalin flacon',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/DECALIN/3312-F-Decalin-vial-G-80105_G-80107_Packshot.webp',description:'Perfluorocarbone liquide pour chirurgie rétinienne.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}],content:["Le F-Decalin est un perfluorocarbone liquide. Cette fiche présente le conditionnement en flacon."]},
  {slug:'wash-out',name:'Wash-Out',brand:'Geuder',category:'Chirurgie',sub:'Produits de tamponnement',image:'PRODUITS TAMPONEMENTS/WASHOUT/3309-Wash_Out-F4H5-G-80615_Packshot.webp',description:'Solution stérile de rinçage F4H5 en flacon de 5 ml, référence G-80615. Le fabricant recommande une seringue spécifique pour l’application, vendue séparément.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}]},
  {slug:'leica-enfocus',name:"PROVEO 8 avec EnFocus",brand:'Leica',category:'Microscopes opératoires',sub:'Microscopes opératoires',image:"revisions/leica-proveo-8.webp",description:"Microscope opératoire Leica PROVEO 8 avec OCT peropératoire EnFocus intégré.",externalUrl:'https://www.leica-microsystems.com/search/#q=ophtalmologie',videos:["/media/revisions/leica-proveo-8.mp4"],documents:[{"name": "Brochure PROVEO 8 avec EnFocus (FR)", "file": "revisions/leica-proveo-8.pdf"}, {"name": "Brochure EnFocus (FR)", "file": "revisions/leica-enfocus.pdf"}],content:["Le PROVEO 8 fournit la vue du microscope opératoire. Le module EnFocus ajoute une imagerie OCT peropératoire en coupe."]},
  {slug:'scansys-ta517',name:'Scansys TA517',brand:'Mediworks',category:'Exploration & diagnostic',sub:'Topographes cornéens',image:'EXPLORATION/TOPOGRAPHE/SCANSYS MEDIWORKS/683039f0efa8e_.webp',description:'Analyseur 3D du segment antérieur par imagerie Scheimpflug, avec cartographie cornéenne et mesures biométriques.',documents:[{"name": "Brochure Scansys TA517", "file": "revisions/scansys-ta517.pdf"}],content:["Le Scansys TA517 acquiert des images Scheimpflug pour reconstruire les faces antérieure et postérieure de la cornée et produire des cartes cornéennes."]},
  {slug:'ud-800',name:'UD-800',brand:'Tomey',category:'Exploration & diagnostic',sub:'Biométrie & échographie',image:'EXPLORATION/ECHOGRAPHIE/ECHO B/UD-800-FULL02-1-655x655.jpg',description:'Échographe ophtalmique modulaire Tomey avec écran tactile, sondes interchangeables et export USB ou réseau.',documents:[{"name": "Brochure UD-800", "file": "revisions/ud-800.pdf"}],content:["L’UD-800 propose l’échographie en mode B, la biométrie en mode A et des sondes optionnelles pour l’UBM et la pachymétrie."]},
  {slug:'ark-910',name:'ARK-910',brand:'I-Optik',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:'EXPLORATION/REFRACTOMETRE/IOPTIK/ARK910/9B3A3617 (1).jpg',description:'Auto-réfractomètre et kératomètre I-Optik avec suivi 3D, mise au point automatique et kératométrie périphérique.',documents:[{"name": "Brochure ARK-910", "file": "revisions/ark-910.pdf"}]},
  {slug:'kr-9000',name:'KR-9000',brand:'I-Optik',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:'EXPLORATION/REFRACTOMETRE/IOPTIK/KR 9000/KR-9000-01.jpg',description:'Auto-réfractomètre et kératomètre I-Optik avec écran couleur et imprimante thermique intégrée.',documents:[{"name": "Brochure KR-9000", "file": "revisions/kr-9000.pdf"}]},
  {slug:'mr-6000',name:'MR-6000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:'EXPLORATION/REFRACTOMETRE/TOMEY/MR6000/6228a6cfafc1058f4db11cc9_mr-6000.png',description:"Système multifonction Tomey pour la réfraction et la kératométrie, avec module d’évaluation de la sécheresse oculaire.",documents:[{"name": "Brochure MR-6000", "file": "revisions/mr-6000.pdf"}, {"name": "Module Dry Eye", "file": "revisions/mr-6000-dry-eye.pdf"}],content:["Le MR-6000 regroupe plusieurs mesures, dont la réfraction et la kératométrie. Le module Dry Eye ajoute l’évaluation de la surface oculaire."]},
  {slug:'revo-nx130',name:'REVO NX130',brand:'Optopol',category:'Exploration & diagnostic',sub:'OCT',image:'EXPLORATION/OCT/OPTOPOL/REVO NX/REVO_NX130.avif',description:"OCT spectral Optopol pour l’imagerie des segments antérieur et postérieur.",documents:[{"name": "Brochure REVO NX130", "file": "revisions/revo-nx130.pdf"}],content:["Le REVO NX130 est un OCT spectral conçu pour les acquisitions rétiniennes et l’imagerie du segment antérieur."]},
  {slug:'pts-925',name:'PTS 925',brand:'Optopol',category:'Exploration & diagnostic',sub:'Champs visuels automatisés',image:'EXPLORATION/CVA/OPTOPOL/PTS 925/PTS925_upd.avif',description:'Périmètre automatisé compact Optopol à coupole sphérique de 300 mm.',videos:['/media/EXPLORATION/CVA/OPTOPOL/pts-925_2023%20(2160p).mp4'],documents:[{"name": "Brochure PTS 925", "file": "revisions/pts-925.pdf"}],content:["Le PTS 925 est un périmètre statique à coupole LED. Il propose le seuillage ZETA, le suivi de la fixation et l’analyse de progression."]},
  {slug:'afc-100',name:'AFC-100',brand:'I-Optik',category:'Exploration & diagnostic',sub:'Rétinographie & angiographie',image:'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/I-OPTIK/AFC-2-08-600x600.jpg',description:'Rétinographe automatique non mydriatique. Il associe un suivi 3D, une capture automatique et un champ d’imagerie de 45°.',documents:[{"name": "Brochure AFC-100", "file": "revisions/afc-100.pdf"}]}
  ,{slug:'tsl-4000',name:'Tomey TSL-4000H / Z',brand:'Tomey',category:'Exploration & diagnostic',sub:'Lampes à fente',image:'EXPLORATION/lampe a fente/TOMEY/TSL-4000H.png',description:'Lampes à fente Tomey avec éclairage LED au socle, en configuration haute (TSL-4000H) ou basse (TSL-4000Z).',documents:[{name:'Brochure TSL-4000',file:'EXPLORATION/lampe a fente/TOMEY/687792cf18685032f53d88f2_TOMEY_TSL-4000H_TSL-4000Z_w.pdf'}],content:["Les deux versions proposent trois grossissements et un éclairage LED. La TSL-4000H possède une tour d’éclairage supérieure inclinable. La TSL-4000Z utilise une tour d’éclairage inférieure compacte."]},
  {slug:'tsl-7000h',name:'TSL-7000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Lampes à fente',image:'EXPLORATION/lampe a fente/TOMEY/TSL-7000H.png',description:'Gamme de lampes à fente stéréoscopiques Tomey avec éclairage LED et quatre configurations.',documents:[{name:'Brochure TSL-7000',file:'EXPLORATION/lampe a fente/TOMEY/6877934bcec4b6d03b75d36a_TOMEY_TSL-7000H_TSL-7000Hdigital_TSL-7000Z_TSL-7000Zdigital_w.pdf'}],content:["Les versions H et H Digital disposent d’une tour d’éclairage supérieure. Les versions Z et Z Digital disposent d’une tour inférieure. Les deux versions Digital intègrent une caméra et un logiciel d’acquisition."]},
  {slug:'sl-700gl-nsw',name:'700GL NSW',brand:'Takagi',category:'Exploration & diagnostic',sub:'Lampes à fente',image:'EXPLORATION/lampe a fente/TAKAGI/700GL NSW.png',description:'Lampe à fente Takagi.',documents:[{"name": "Spécifications 700GL NSW", "file": "revisions/sl-700gl-nsw.pdf"}],content:["La version NSW permet de réduire l’angle stéréoscopique pour élargir le champ d’observation binoculaire du fond d’œil."]},
  {slug:'oa-2000-ioptik',name:'AXL-100',brand:'I-Optik',category:'Exploration & diagnostic',sub:'Biométrie & échographie',image:'EXPLORATION/ECHOGRAPHIE/ECHO A/IOPTIK/AXL-100_01-600x600.jpg',description:'Biomètre optique à OCT avec mise au point automatique. Il mesure la longueur axiale, l’épaisseur cornéenne et la courbure cornéenne.',documents:[{"name": "Brochure AXL-100", "file": "revisions/oa-2000-ioptik.pdf"}]},
  {slug:'rc-5000',name:'RC-5000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:'EXPLORATION/REFRACTOMETRE/TOMEY/RC5000/685163ab5883b07355fea515_rc-5000.png',description:'Auto-réfractomètre et kératomètre Tomey avec alignement et déclenchement automatiques.',documents:[{"name": "Brochure RC-5000", "file": "revisions/rc-5000.pdf"}],content:["Le RC-5000 automatise le centrage et l’acquisition. Il mesure la réfraction objective, la kératométrie centrale et périphérique ainsi que les diamètres pupillaire et cornéen."]},
  {slug:'em-4000',name:'EM-4000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Microscopes spéculaires',image:'EXPLORATION/MS/TOMEY/60df18d2ed94653726001068_em-4000.png',description:'Microscope spéculaire sans contact avec suivi oculaire 3D et analyse automatisée de l’endothélium cornéen.',documents:[{"name": "Brochure EM-4000", "file": "revisions/em-4000.pdf"}],content:["L’EM-4000 automatise l’alignement et la capture des images endothéliales. Il associe une analyse cellulaire et une pachymétrie optique."]},
  {slug:'ap-4000',name:'AP-4000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Champs visuels automatisés',image:'EXPLORATION/CVA/TOMEY/6620e9d70d2cf24ae658df91_ap-4000.png',description:'Analyseur de vision Tomey.',documents:[{"name": "Brochure AP-4000 et AP-3500", "file": "revisions/ap-4000-3500.pdf"}],videos:["/media/revisions/ap-4000.mp4"],content:["L’AP-4000 est un périmètre automatisé proposant des examens statiques et cinétiques du champ visuel."]},
  {slug:'bolan-slitlamp',name:'Lampe à fente Bolan',brand:'Bolan',category:'Exploration & diagnostic',sub:'Lampes à fente',image:'EXPLORATION/lampe a fente/BOLAN/bild_spaltlampe.png',description:'La lampe à fente Bolan BL-99 dispose d’un changeur de grossissement ×5, d’une longueur de fente de 14 mm et d’un éclairage LED. Les optiques sont traitées antireflet; l’appareil comprend une base d’emboutement pour tonomètre.',documents:[{"name": "Fiche technique Bolan BL-99", "file": "revisions/bolan-slitlamp.pdf"}]},
];
const discoveredProducts = [
  {slug:"geuder-megatron-s4-hps", name:"megaTRON S4 HPS", brand:"Geuder", category:"Chirurgie", sub:"Phacoémulsification & vitrectomie", image:"revisions/geuder-megatron-s4-hps.png", description:"Système de microchirurgie pour la phacoémulsification et la vitrectomie du segment postérieur.", documents:[{"name": "Brochure megaTRON S4 HPS", "file": "revisions/geuder-megatron-s4-hps.pdf"}],content:["Le système combine phacoémulsification et vitrectomie. Sa pompe hybride propose un mode péristaltique et un mode de contrôle direct du vide de type Venturi."]},
  {slug:"freedom-ring", name:"Freedom Ring", brand:"Freedom", category:"Chirurgie", sub:"Anneaux de tension", image:"revisions/freedom-ring.png", description:"Anneaux de tension capsulaire en PMMA, disponibles en plusieurs diamètres.", documents:[{"name": "Catalogue Freedom · Anneaux et segments", "file": "revisions/freedom-iris-claw.pdf"}]},
  {slug:"freedom-segment-ring", name:"Freedom Segment Ring", brand:"Freedom", category:"Chirurgie", sub:"Segments d’anneaux", image:"revisions/freedom-segment-ring.png", description:"Segment de tension capsulaire Freedom FCS-10 avec crochet de fixation.", documents:[{"name": "Catalogue Freedom · Anneaux et segments", "file": "revisions/freedom-iris-claw.pdf"}]},
  {slug:"geuder-iris-retractor", name:"Rétracteur d’iris Geuder G-34523-1", brand:"Geuder", category:"Chirurgie", sub:"Rétracteurs à iris", image:"revisions/geuder-iris-retractor.png", description:"Rétracteur souple à usage unique pour la dilatation mécanique de la pupille.", documents:[{"name": "Catalogue Geuder · Rétracteur d’iris", "file": "revisions/geuder-iris-retractor.pdf"}]},
  {slug:'brilliant-aaom',name:'Brilliant AAOM 230/250 LED',brand:'Appassamy',category:'Microscopes opératoires',sub:'Microscopes opératoires',image:'revisions/brilliant-aaom.png',description:'Microscope opératoire ophtalmologique doté d’une optique apochromatique et d’un éclairage LED réglable.',externalUrl:'https://www.appasamy.com/surgical-iol/brilliant-aaom',content:["La gamme AAOM 230/250 LED associe un changeur manuel à cinq paliers, un éclairage LED réglable et une mise au point fine motorisée commandée au pied."]},
  {slug:"meridian-5g", name:"Meridian 5G 532", brand:"Meridian", category:"Laser", sub:"Photocoagulation", image:"revisions/meridian-5g.jpg", description:"Laser vert de photocoagulation rétinienne à 532 nm.", documents:[{"name": "Fiche technique Meridian 5G 532", "file": "revisions/meridian-5g.pdf"}],content:["Le Meridian 5G 532 propose des motifs de tir multipoints et des interfaces pour lampe à fente, ophtalmoscope indirect et sondes d’endophotocoagulation."]},
  {slug:"instruments-pricon", name:"Instruments chirurgicaux Pricon", brand:"Pricon", category:"Chirurgie", sub:"Instruments chirurgicaux", image:"revisions/instruments-pricon.jpg", description:"Gamme d’instruments pour la chirurgie ophtalmique.", documents:[{"name": "Catalogue Pricon", "file": "revisions/instruments-pricon.pdf"}]},
  {slug:"instruments-geuder", name:"Instruments chirurgicaux Geuder", brand:"Geuder", category:"Chirurgie", sub:"Instruments chirurgicaux", image:"revisions/instruments-geuder.jpg", description:"Gamme d’instruments pour la chirurgie ophtalmique.", documents:[{"name": "Catalogue Geuder", "file": "revisions/instruments-geuder.pdf"}]},
  {slug:"instruments-appassamy", name:"Instruments chirurgicaux Appassamy", brand:"Appassamy", category:"Chirurgie", sub:"Instruments chirurgicaux", image:"revisions/instruments-appassamy.jpg", description:"Gamme d’instruments pour la chirurgie ophtalmique.", documents:[{"name": "Catalogue Appassamy", "file": "revisions/instruments-appassamy.pdf"}]},
  {slug:"instruments-focus", name:"Instruments chirurgicaux Focus", brand:"Focus", category:"Chirurgie", sub:"Instruments chirurgicaux", image:"revisions/instruments-focus.jpg", description:"Gamme d’instruments pour la chirurgie ophtalmique.", documents:[{"name": "Catalogue Focus", "file": "revisions/instruments-focus.pdf"}]},
  {slug:"sophi", name:"SOPHI", brand:"Rayner", category:"Chirurgie", sub:"Phacoémulsification", image:"revisions/sophi.png", description:"Système de phacoémulsification pour la chirurgie de la cataracte.", documents:[{"name": "Brochure Rayner, gamme SOPHI", "file": "revisions/sophi.pdf"}],content:["Le système SOPHI fonctionne sur batterie. Il associe une pédale sans fil et une fluidique à trois pompes : contrôle actif de la pression intraoculaire, péristaltique et Venturi."]},
  {slug:"geuder-couteaux", name:"Couteaux ophtalmiques Geuder", brand:"Geuder", category:"Chirurgie", sub:"Couteaux ophtalmiques", image:"revisions/geuder-couteaux.jpg", description:"Couteaux et lames pour la chirurgie ophtalmique.", documents:[{"name": "Documentation Couteaux ophtalmiques Geuder", "file": "revisions/geuder-couteaux.pdf"}]},
  {slug:"jericho", name:"Jericho 532 nm", brand:"Appassamy", category:"Laser", sub:"Photocoagulation", image:"revisions/jericho.PNG", description:"Laser vert de photocoagulation rétinienne intégré à une lampe à fente.", documents:[{"name": "Documentation Jericho 532 nm", "file": "revisions/jericho.pdf"}],content:["Le Jericho associe des motifs de tir multipoints à une lampe à fente équipée d’un micromanipulateur électronique."]},
  {slug:"appa-yag-slt", name:"YAG SLT Combo", brand:"Appassamy", category:"Laser", sub:"YAG", image:"revisions/appa-yag-slt.webp", description:"Plateforme combinant un laser YAG et un laser SLT.", documents:[{"name": "Documentation YAG SLT Combo", "file": "revisions/appa-yag-slt.pdf"}],content:["Le modèle 507, aussi appelé Twinstar, réunit un laser Nd:YAG à 1 064 nm et un laser SLT à 532 nm sur une même lampe à fente."]},
  {slug:"appa-yag", name:"APPA YAG", brand:"Appassamy", category:"Laser", sub:"YAG", image:"revisions/appa-yag.jpg", description:"Laser Nd:YAG ophtalmique.", documents:[{"name": "Documentation APPA YAG", "file": "revisions/appa-yag.pdf"}],content:["Le modèle APPA YAG 307 intègre un laser Nd:YAG à 1 064 nm et une lampe à fente."]},
  {slug:"takagi-ms1", name:"MS1", brand:"Takagi", category:"Exploration & diagnostic", sub:"Lampes à fente", image:"revisions/takagi-ms1.png", description:"Lampe à fente portable pour l’examen du segment antérieur.", documents:[{"name": "Documentation MS1", "file": "revisions/takagi-ms1.pdf"}], videos:["/media/revisions/takagi-ms1.mp4"],content:["La MS1 permet l’observation et la capture d’images du segment antérieur à l’aide d’un smartphone. Son éclairage LED est réglable et comprend un filtre bleu cobalt."]},
  {slug:"takagi-at-1", name:"AT-1", brand:"Takagi", category:"Exploration & diagnostic", sub:"Tonomètres", image:"revisions/takagi-at-1.jpg", description:"Tonomètre à aplanation pour lampe à fente.", documents:[{"name": "Documentation AT-1", "file": "revisions/takagi-at-1.pdf"}],content:["L’AT-1 utilise le principe d’aplanation de Goldmann et se monte sur une lampe à fente compatible."]},
  {slug:"os-1000", name:"OS1000", brand:"SBM", category:"Exploration & diagnostic", sub:"Topographes cornéens", image:"revisions/os-1000.png", description:"Topographe cornéen à disques de Placido.", documents:[{"name": "Documentation OS1000", "file": "revisions/os-1000.pdf"}],content:["L’OS1000 utilise un disque de Placido pour produire des cartes cornéennes. Il propose aussi des mesures du film lacrymal et la méibographie."]},
  {slug:"fundo", name:"FUNDO", brand:"Optopol", category:"Exploration & diagnostic", sub:"Rétinographie & angiographie", image:"revisions/fundo.avif", description:'Caméra automatique non mydriatique pour l’imagerie couleur grand champ du fond d’œil et l’imagerie du segment antérieur.', documents:[{"name": "Documentation FUNDO", "file": "revisions/fundo.pdf"}],content:["Le FUNDO automatise l’acquisition d’images couleur du fond d’œil. Le système propose également l’imagerie du segment antérieur."]},
  {slug:"revo-2", name:"REVO 2", brand:"Optopol", category:"Exploration & diagnostic", sub:"OCT", image:"revisions/revo-2.avif", description:'Plateforme combinant l’OCT rétinien grand champ et l’imagerie couleur du fond d’œil sur un seul appareil.', documents:[{"name": "Brochure REVO 2", "file": "revisions/revo-2.pdf"}],content:["La plateforme réunit l’OCT rétinien et l’imagerie couleur du fond d’œil."]},
  {slug:"s390l", name:"S390L Firefly", brand:"Mediworks", category:"Dry Eye", sub:"Diagnostic Dry Eye", image:"revisions/s390l.webp", description:"Lampe à fente numérique dotée de fonctions d’évaluation de la sécheresse oculaire.", documents:[{"name": "Brochure S390L", "file": "revisions/s390l.pdf"}],content:["La S390L Firefly associe un microscope galiléen à cinq grossissements, une caméra intégrée et un éclairage LED. Le système propose aussi l’imagerie infrarouge des glandes de Meibomius."]},
  {slug:"idra-x", name:"IDRA X", brand:"SBM", category:"Dry Eye", sub:"Diagnostic Dry Eye", image:"revisions/idra-x.jpg", description:"Analyseur de la surface oculaire et du film lacrymal.", documents:[{"name": "Brochure IDRA X", "file": "revisions/idra-x.pdf"}],content:["L’IDRA X automatise le suivi de l’œil et la mise au point. Il mesure notamment le temps de rupture non invasif du film lacrymal et la hauteur du ménisque lacrymal, et permet la méibographie."]},
  {slug:"activa", name:"Activa", brand:"SBM", category:"Dry Eye", sub:"Traitement Dry Eye", image:"revisions/activa.jpg", description:"Masque chauffant et vibrant pour la prise en charge de la sécheresse oculaire associée à une dysfonction des glandes de Meibomius.", documents:[{"name": "Brochure Activa", "file": "revisions/activa.pdf"}], videos:["/media/revisions/activa.mp4"],content:["Le masque Activa associe chauffage et vibrations. La brochure fabricant présente les réglages et les caractéristiques du dispositif."]},
  {slug:"artis-pl-e", name:"Artis PL E", brand:"Cristalens", category:"Implants intraoculaires", sub:"Monofocal", image:"revisions/artis-pl-e.png", description:"Implant intraoculaire monofocal hydrophobe préchargé.", documents:[{"name": "Brochure Artis PL E", "file": "revisions/artis-pl-e.pdf"}],content:["L’Artis PL E est un implant monobloc en acrylique hydrophobe, à quatre anses fermées et à bord optique carré sur 360°."]},
  {slug:'quicksee-free',name:'QuickSee Free Pro',brand:'PlenOptika',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:'EXPLORATION/REFRACTOMETRE/PLENOPTIKA/QuickSee-Free-Pro-rear-3-4-230901-1024x683.jpg',description:'Réfractomètre portable PlenOptika QuickSee Free Pro.',documents:[{name:'Brochure QuickSee Free Pro',file:'EXPLORATION/REFRACTOMETRE/PLENOPTIKA/QuickSee-Free-Pro-bon-230911.pdf'}],videos:['/media/EXPLORATION/REFRACTOMETRE/PLENOPTIKA/PlenOptika%20How%20to%20use%20QuickSee%20Free%20detailed%20(English).mp4'],content:["Le QuickSee Free Pro est un réfractomètre portable qui utilise l’analyse du front d’onde pour mesurer la réfraction objective."]},
  {slug:'appalens-pmma',name:'Appalens PMMA',brand:'Appassamy',category:'Implants intraoculaires',sub:'PMMA de chambre postérieure',image:'IMPLANTS/pmma cp/appalens/207.jpg',description:'Implant intraoculaire PMMA Appalens.',content:["L’Appalens 207 est un implant monobloc rigide en PMMA avec filtre UV. Il présente une optique biconvexe et des haptiques en C modifié."]},
  {slug:'brilliantpeel',name:'BrilliantPeel',brand:'Geuder',category:'Chirurgie',sub:'Produits de contraste',image:'PRODUITS DE CONTRASTE/bleu geuder/3304-BrilliantPeel-Packshot_G-81015_af672ea7-3e3f-4cde-b73e-05ca85ed7077.webp',description:'Produit de contraste BrilliantPeel de Geuder, identifié dans le dossier de ressources fabricant.',documents:[{"name": "Catalogue Fluoron", "file": "PRODUITS TAMPONEMENTS/396-Geuder-Broschuere-Fluoron-DE-2025-09-web.pdf"}]},
  {slug:'plexr-plus',name:'Plexr Plus',brand:'GMV',category:'Dry Eye',sub:'Traitement Dry Eye',image:'DRY EYE/PLEXR PLUS/_DSC7830.jpg',description:'Dispositif Plexr Plus destiné aux applications ophtalmiques. La brochure et la vidéo du fabricant sont disponibles.',documents:[{name:'Brochure Plexr Plus',file:'DRY EYE/PLEXR PLUS/LOW OphthalmologyFRE.pdf'}],videos:['/media/DRY%20EYE/PLEXR%20PLUS/PLEXR%20PLUS%20-%20Video%20Introduction.mp4']},
  {slug:'plusoptix',name:'Plusoptix Vision Screener',brand:'Plusoptix',category:'Exploration & diagnostic',sub:'Réfractomètres & kératomètres',image:"revisions/plusoptix.jpg",description:'Appareil Plusoptix de dépistage visuel pédiatrique.',videos:['/media/EXPLORATION/REFRACTOMETRE/PLUSOPTIX%20PEDIATRIQUE/YTDown.com_YouTube_Plusoptix-Vision-Screener-Demo-Everythin_Media_IyJCVcmMBuU_001_1080p.mp4'],documents:[{"name": "Brochure Plusoptix", "file": "revisions/plusoptix.pdf"}],content:["Le système Plusoptix mesure la réfraction sans contact dans le cadre du dépistage visuel pédiatrique."]},
  {slug:'easyton',name:'EasyTon',brand:'Elamed',category:'Exploration & diagnostic',sub:'Tonomètres',image:"revisions/easyton.jpg",description:'Tonomètre EasyTon.',documents:[{name:'Brochure EasyTon',file:'EXPLORATION/TONOMETRE/TONOMETRE EASYTON/Easyton Brochure.pdf'}],videos:['/media/EXPLORATION/TONOMETRE/TONOMETRE%20EASYTON/YTDown.com_YouTube_EasyTon-Tonometro-Video-tutorial_Media_pfp4jGrA3sQ_001_720p.mp4'],content:["L’EasyTon EZTN-01 mesure la pression intraoculaire à travers la paupière supérieure, sans contact direct avec la cornée."]},
  {slug:'top1000',name:'TOP-1000',brand:'Tomey',category:'Exploration & diagnostic',sub:'Tonomètres',image:'EXPLORATION/TONOMETRE/TOMEY/TOP1000/1539-1024.png',description:'Tonomètre-pachymètre Tomey sans contact avec suivi 3D et caméra Scheimpflug.',documents:[{name:'Brochure TOP-1000',file:'EXPLORATION/TONOMETRE/TOMEY/TOP1000/TOMEY_TOP-1000_w.pdf'}],videos:['/media/EXPLORATION/TONOMETRE/TOMEY/TOP1000/TOP-1000_General-overview.mp4'],content:["Le TOP-1000 combine tonométrie sans contact et pachymétrie. Le système utilise un suivi 3D et une caméra Scheimpflug."]},
  {slug:'monpack-one',name:'MonPack ONE',brand:'Metrovision',category:'Exploration & diagnostic',sub:'Électrophysiologie',image:'EXPLORATION/ELECTROPHYSIOLOGIE/METROVISION/MON PACK ONE/image_MonPackONE.jpg',description:'Système compact et universel Metrovision pour les examens d’électrophysiologie visuelle.',content:['Le fabricant décrit des stimulations Ganzfeld (champ total), par pattern et multifocales. Elle mentionne un éclairage LED à luminance contrôlée, un capteur infrarouge de contrôle de la fixation et de la taille pupillaire, ainsi que l’enregistrement compressé et la relecture synchronisée des signaux vidéo.'],documents:[{name:'Brochure MonPack ONE',file:'EXPLORATION/ELECTROPHYSIOLOGIE/METROVISION/MON PACK ONE/HVM-MONPACKone_FR.pdf'}]},
  {slug:'moncolor',name:'MonColor',brand:'Metrovision',category:'Exploration & diagnostic',sub:'Électrophysiologie',image:'EXPLORATION/ELECTROPHYSIOLOGIE/METROVISION/MON COLOR/image_MonColor.jpg',description:'Stimulateur Ganzfeld Metrovision pour les examens PEV, ERG par flash et EOG sensoriel.',content:['Le système offre cinq longueurs d’onde de LED, du violet au rouge profond, avec luminance et durée contrôlées. Un capteur infrarouge surveille la fixation et la taille pupillaire. MonColor peut être associé au MonPack ONE pour les examens PEV et ERG avec stimulation par pattern et multifocale.'],documents:[{name:'Brochure MonColor',file:'EXPLORATION/ELECTROPHYSIOLOGIE/METROVISION/MON COLOR/HVM-MONCOLOR_FR.pdf'}]},
  {slug:'monbaby',name:'MonBaby',brand:'Metrovision',category:'Exploration & diagnostic',sub:'Électrophysiologie',image:'EXPLORATION/ELECTROPHYSIOLOGIE/METROVISION/MON BABY/image_MonBaby.jpg',description:'Stimulateur Metrovision destiné aux examens PEV et ERG par flash chez les jeunes enfants et les patients alités.',content:['La capture décrit une dalle de LED à intensité lumineuse et fréquence réglables jusqu’à 30 Hz, proposée avec des sources blanches, rouges et bleues.'],documents:[{name:'Brochure MonBaby',file:'EXPLORATION/ELECTROPHYSIOLOGIE/METROVISION/MON BABY/HVM-MONBABYbox_FR.pdf'}]},
  {slug:'moncv-one',name:'MonCVone',brand:'Metrovision',category:'Exploration & diagnostic',sub:'Champs visuels automatisés',additionalFamilies:["Cinétique Goldmann"],image:'EXPLORATION/champ visuel/METROVISION/image_MonCvONE.jpg',description:'Périmètre automatisé Metrovision MonCVone.',documents:[{name:'Brochure MonCVone',file:'EXPLORATION/champ visuel/METROVISION/HVM-MONCVone_FR.pdf'}],videos:['/media/EXPLORATION/champ%20visuel/METROVISION/video3C.mp4'],content:["Le MonCVone propose la périmétrie statique et cinétique par projection, avec des programmes d’exploration du champ visuel."]},
  {slug:'silverstone',name:'Silverstone',brand:'Optos',category:'Exploration & diagnostic',sub:'OCT',additionalFamilies:["Rétinographie & angiographie"],image:'EXPLORATION/OCT/OPTOS/SILVERSTONE/products-silverstone-device.webp',description:'Système Optos Silverstone d’imagerie rétinienne ultra-grand champ et OCT.',documents:[{name:'Brochure Silverstone',file:'EXPLORATION/OCT/OPTOS/SILVERSTONE/brochure-silverstone-fr.pdf'}],videos:['/media/EXPLORATION/OCT/OPTOS/SILVERSTONE/silverstone%2C%20voici%20l’arriv%C3%89e%20d’une%20nouvelle%20r%C3%89volution%20(720p).mp4'],content:["Le Silverstone associe l’imagerie optomap ultra-grand champ à un OCT Swept Source pour l’imagerie en coupe de la rétine."]},
  {slug:'monaco',name:'Monaco Pro',brand:'Optos',category:'Exploration & diagnostic',sub:'OCT',additionalFamilies:["Rétinographie & angiographie"],image:'EXPLORATION/OCT/OPTOS/MONACO/products-monacopro-device.webp',description:'Système d’imagerie rétinienne et OCT Optos Monaco Pro.',documents:[{name:'Brochure Monaco Pro',file:'EXPLORATION/OCT/OPTOS/MONACO/brochure-monacopro-fr.pdf'}]},
  {slug:'optos-california',name:'California',brand:'Optos',category:'Exploration & diagnostic',sub:'Rétinographie & angiographie',image:'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/OPTOS/CALIFORNIA/products-california-icg-device.webp',description:'Système Optos California d’imagerie rétinienne et d’angiographie.',documents:[{name:'Brochure California',file:'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/OPTOS/CALIFORNIA/brochure-california-fr.pdf'}],videos:['/media/EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/OPTOS/CALIFORNIA/2023_california_rgb%20(1080p).mp4']},
  {slug:'optos-daytona',name:'Daytona',brand:'Optos',category:'Exploration & diagnostic',sub:'Rétinographie & angiographie',image:'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/OPTOS/DAYTONA/products-daytona-aqua-side-device.webp',description:'Système Optos Daytona d’imagerie rétinienne ultra-grand champ.',documents:[{name:'Brochure Daytona',file:'EXPLORATION/ANGIOGRAPHIE-RETINOGRAPHIES/OPTOS/DAYTONA/brochure-daytona-fr.pdf'}]},
  {slug:'takagi-om6',name:'OM-6',brand:'Takagi',category:'Microscopes opératoires',sub:'Microscopes opératoires',image:'revisions/om6.jpg',description:'Microscope opératoire Takagi OM-6.',documents:[{name:'Brochure OM-6',file:'MICROSCOPE/TAKAGI/OM-6_brochure_Rev.0_EN.pdf'},{name:'Spécifications OM-6',file:'MICROSCOPE/TAKAGI/OM-6-EN-std-20240611.pdf'}],content:["L’OM-6 dispose d’un changeur manuel à trois grossissements, d’un éclairage LED et de tubes binoculaires inclinés. Un séparateur de faisceau et une caméra sont proposés en option."]},
  {slug:'takagi-om9',name:'OM-9',brand:'Takagi',category:'Microscopes opératoires',sub:'Microscopes opératoires',image:'revisions/om9.jpg',description:'Microscope opératoire Takagi OM-9.',documents:[{name:'Brochure OM-9',file:'MICROSCOPE/TAKAGI/OM-9_brochure_Rev.0_EN_web.pdf'},{name:'Spécifications OM-9',file:'MICROSCOPE/TAKAGI/OM-9-EN-std-20240611.pdf'}],content:["L’OM-9 combine une optique apochromatique et un double éclairage LED. La version XZ dispose d’un zoom motorisé continu, la XE de cinq grossissements motorisés et la SM de cinq grossissements manuels."]},
  {slug:'takagi-om19',name:'OM-19',brand:'Takagi',category:'Microscopes opératoires',sub:'Microscopes opératoires',image:'revisions/om19.jpg',description:'Microscope opératoire Takagi OM-19.',documents:[{name:'Brochure OM-19',file:'MICROSCOPE/TAKAGI/OM-19_brochure_Rev.0_EN_web.pdf'},{name:'Spécifications OM-19',file:'MICROSCOPE/TAKAGI/OM-19-EN-std-20240611.pdf'}],content:["L’OM-19 associe un zoom continu motorisé à deux éclairages LED indépendants. L’intensité de l’éclairage principal et celle du reflet rétinien se règlent séparément."]},
  {slug:'sm621',name:'SM621',brand:'Mediworks',category:'Microscopes opératoires',sub:'Microscopes opératoires',image:'MICROSCOPE/MEDIWORKS/684a7c30a0742_.webp',description:'Microscope chirurgical ophtalmique MediWorks SM621 doté d’un éclairage LED coaxial, d’une optique apochromatique et d’un verrouillage électromagnétique.',content:['Le système est conçu pour la chirurgie ophtalmique. Les ressources fabricant mentionnent un zoom motorisé, une commande sans fil, un écran multifonction et une vidéo haute résolution 4K.'],documents:[{name:'Documentation SM621',file:'MICROSCOPE/MEDIWORKS/6870aef5686b7.pdf'}]},
  {slug:'artis-torique',name:"Artis T PL E torique",brand:'Cristalens',category:'Implants intraoculaires',sub:'Monofocal torique',image:'IMPLANTS/CRISTALLENS/Artis monofocal/TPLEIOLtorique.png',description:'Variante torique de la gamme d’implants Artis Cristalens.',documents:[{"name": "Notice Artis T PL E (FR)", "file": "revisions/artis-torique.pdf"}],content:["L’Artis T PL E est un implant monofocal torique préchargé en acrylique hydrophobe, avec une géométrie à quatre anses fermées."]}
];
const additions2026 = [
  {
    "slug": "ajl-ring",
    "name": "AJL-RING",
    "brand": "AJL",
    "category": "Chirurgie",
    "sub": "Segments d’anneaux",
    "description": "Segments d’anneaux intracornéens AJL-RING.",
    "image": "dec2026/ajl-ring.png",
    "documents": [
      {
        "name": "Brochure AJL RING",
        "file": "dec2026/ajl-ring.pdf"
      }
    ]
  },
  {
    "slug": "solea",
    "name": "SOLEA",
    "brand": "Geuder",
    "category": "Chirurgie",
    "sub": "Éclairage endoculaire",
    "description": "Source de lumière endoculaire pour la chirurgie ophtalmique.",
    "image": "dec2026/solea.jpg",
    "documents": [
      {
        "name": "Brochure SOLEA",
        "file": "dec2026/solea.pdf"
      }
    ]
  },
  {
    "slug": "vivos",
    "name": "VIVOS",
    "brand": "Geuder",
    "category": "Chirurgie",
    "sub": "Phacoémulsification & vitrectomie",
    "description": "Plateforme de chirurgie vitréorétinienne Geuder.",
    "image": "dec2026/vivos.jpg",
    "documents": [
      {
        "name": "Brochure VIVOS",
        "file": "dec2026/vivos.pdf"
      }
    ]
  },
  {
    "slug": "freedom-iris-retractor",
    "name": "Rétracteurs à iris",
    "brand": "Freedom",
    "category": "Chirurgie",
    "sub": "Rétracteurs à iris",
    "description": "Rétracteurs pour la dilatation mécanique de la pupille.",
    "image": "dec2026/freedom-iris-retractor.png"
  },
  {
    "slug": "trial-frame-10",
    "name": "Trial Frame 10",
    "brand": "Tomey",
    "category": "Exploration & diagnostic",
    "sub": "Lunettes d’essai",
    "description": "Monture d’essai pour la réfraction subjective.",
    "image": "dec2026/trial-frame-10.png",
    "documents": [
      {
        "name": "Brochure Tomey Trial Frame & Lens Sets",
        "file": "dec2026/trial-frame-10.pdf"
      }
    ]
  },
  {
    "slug": "trial-lens-set-266",
    "name": "Trial Lens Set 266",
    "brand": "Tomey",
    "category": "Exploration & diagnostic",
    "sub": "Boîtes à verres",
    "description": "Coffret de 266 verres d’essai pour la réfraction.",
    "image": "dec2026/trial-lens-set-266.png",
    "documents": [
      {
        "name": "Brochure Tomey Trial Frame & Lens Sets",
        "file": "dec2026/trial-frame-10.pdf"
      }
    ]
  },
  {
    "slug": "trial-lens-set-68",
    "name": "Perimeter Lens Set 68",
    "brand": "Tomey",
    "category": "Exploration & diagnostic",
    "sub": "Boîtes à verres",
    "description": "Coffret de 68 verres d’essai pour la périmétrie.",
    "image": "dec2026/trial-lens-set-68.png",
    "documents": [
      {
        "name": "Brochure Tomey Trial Frame & Lens Sets",
        "file": "dec2026/trial-frame-10.pdf"
      }
    ]
  }
];
const revisedMedia = {
  "appalens-pmma": {
    "image": "dec2026/appalens-pmma.jpg",
    "documents": [
      {
        "name": "Brochure APPALENS PMMA",
        "file": "dec2026/appalens-pmma.pdf"
      }
    ]
  },
  "artis-symbiose": {
    "image": "dec2026/artis-symbiose.png"
  },
  "artis-torique": {
    "image": "dec2026/artis-torique.png",
    "documents": [
      {
        "name": "Brochure ARTIS TORIQUE",
        "file": "dec2026/artis-torique.pdf"
      }
    ]
  },
  "instruments-focus": {
    "image": "dec2026/instruments-focus.png"
  },
  "jericho": {
    "image": "dec2026/jericho.png"
  },
  "meridian-5g": {
    "image": "dec2026/meridian-5g.jpg",
    "documents": [
      {
        "name": "Brochure MERIDIAN 5G",
        "file": "dec2026/meridian-5g.pdf"
      }
    ]
  },
  "freedom-ring": {
    "image": "dec2026/freedom-ring.jpg"
  },
  "brilliant-aaom": {
    "videos": [
      "/media/dec2026/brilliant-aaom.mp4"
    ],
    "documents": [
      {
        "name": "Brochure BRILLIANT AAOM",
        "file": "dec2026/brilliant-aaom.pdf"
      }
    ]
  },
  "sophi": {
    "documents": [
      {
        "name": "Brochure SOPHI",
        "file": "dec2026/sophi.pdf"
      }
    ]
  }
};

export const products = [...baseProducts, ...supplementalProducts, ...discoveredProducts].map(product => {
  if (product.slug === 'freedom-sulco') return {...product,image:'IMPLANTS/FREEDOM 3 PIECES/3 pieces/FREEEDOM-SULCO-IOL-400x589.png',videos:['https://www.youtube.com/watch?v=nEs8MDPYfS0']};
  if (product.slug === 'artis-symbiose') return {...product,image:'IMPLANTS/CRISTALLENS/artis multifaux/SYMBIOSEIOL.png'};
  if (product.slug === 'easygas-c2f6') return {...product,image:'PRODUITS TAMPONEMENTS/GAZ/3321-EasyGas_C2F6_G-80960_new_retention_time_db814aa7-7a2b-479d-ab8d-3a674244633e.webp'};
  return product;
}).map(product => {
  const screenshotDescriptions = {
    'freedom-sulco':['Le fabricant décrit une lentille de chambre postérieure hydrophobe en acrylique, absorbant les UV, destinée à être implantée dans le sac capsulaire après extraction de la cataracte. La conception optique comprend une optique biconvexe asphérique de 6 mm et un bord carré à 360°; les longueurs totales proposées sont de 13 mm et 14 mm.','Le système Sulco Jet avec cartouche de 2,6 mm permet une implantation par petite incision. Le tableau comparatif indique les modèles 3HPC630 et 3HPC640, une plage de 5 à 30 dioptries et une profondeur de chambre antérieure de 5,28 mm.'],
    'acryfold':['Le fabricant décrit un implant monobloc hydrophile pliable, à mémoire de forme, conçu pour une implantation par petite incision. Elle cite la biocompatibilité, le polissage de précision et la manipulation des haptiques.'],
    'supra-phob':['La capture fabricant identifie le code VM-AP-21 et décrit une lentille hydrophobe en acrylique pliable, préchargée, à optique asphérique, conçue pour être injectée par petite incision et centrée dans le sac capsulaire.'],
    'dea520':['Le fabricant présente le DEA520 comme un « Master de diagnostic oculaire 2 en 1 » : topographie cornéenne et analyse de la sécheresse oculaire.'],
    'tfc-1000':['Le système propose un capteur de 12 MP, autofocus et prise de vue automatiques, un champ de 45° × 45°, un eye-tracker et l’imagerie du segment antérieur. L’affichage multi-images et le pilotage à distance pour la téléconsultation sont également mentionnés.'],
    'bolan-slitlamp':['La capture décrit la lampe BL-99 avec changeur de grossissement ×5, optiques antireflet, fente de 14 mm et éclairage LED. Elle mentionne une base d’emboutement pour tonomètre.'],
    'monpack-one':['Le fabricant décrit des stimulations Ganzfeld, par pattern et multifocales, un éclairage LED à luminance contrôlée, un capteur infrarouge de fixation et d’évaluation pupillaire, ainsi que l’enregistrement compressé et la relecture synchronisée des signaux vidéo.'],
    'moncolor':['La capture fabricant mentionne cinq longueurs d’onde de LED (du violet au rouge profond), un contrôle de la luminance et de la durée, et un capteur infrarouge de fixation et de taille pupillaire. Le MonColor peut être associé au MonPack ONE pour les examens PEV et ERG.'],
    'monbaby':['Le système offre que le MonBaby est conçu pour les examens PEV et ERG par flash chez les jeunes enfants et les patients alités. Sa dalle LED propose des intensités et fréquences programmables jusqu’à 30 Hz, avec sources blanches, rouges et bleues.'],
    'optos-california':['Le système offre un champ de 200° (jusqu’à 82 % de la rétine) en une prise, une mentonnière motorisée et plusieurs modalités d’imagerie couleur, infrarouge et angiographique.'],
    'optos-daytona':['Le système offre une image optomap de 200° représentant jusqu’à 82 % de la rétine en une acquisition sans contact, avec visualisation et suivi des images via OptosAdvance.'],
    'brilliantpeel':['Le fabricant identifie Brilliant Peel comme un agent stérile de coloration intraoculaire sélective de la membrane limitante interne, en seringue de 0,5 ml et boîte de cinq (référence indiquée sur le visuel : G-81010).'],
    'easygas-sf6':['La capture précise la composition du mélange prérempli : 20 % d’hexafluorure de soufre et 80 % d’air, en seringue stérile de 60 ml.'],
    'f-decalin-syringe':['Le système offre du perfluorodécalin liquide fluoré à 100 %, en seringue stérile de 7 ml, référence G-80117.'],
    'wash-out':['Le système offre une solution de rinçage F4H5 stérile en flacon de 5 ml, référence G-80615. Le fabricant recommande une seringue spécifique pour l’application, non fournie.'],
    'pmma-freedom':['Le tableau fabricant répertorie les modèles PCC603H, PMC652H, PMS603 et PSF651 avec leurs tailles optiques, longueurs globales, constantes A et profondeurs de chambre antérieure.'],
    'sm621':['La documentation décrit un microscope chirurgical ophtalmique avec éclairage LED coaxial, optique apochromatique, verrouillage électromagnétique, zoom motorisé et affichage multifonction.']
  };
  screenshotDescriptions['easygas-c2f6'] = ['Mélange prérempli prêt à l’emploi de 16 % d’hexafluoroéthane et 84 % d’air, en seringue stérile de 60 ml.'];
  screenshotDescriptions['easygas-c3f8'] = ['Mélange prérempli prêt à l’emploi de 12 % d’octafluoropropane et 88 % d’air, en seringue stérile de 60 ml.'];
  screenshotDescriptions['siluron-1000'] = ['La capture fabricant indique une huile de silicone de haute pureté pour usage intraoculaire, en seringue stérile de 10 ml.'];
  screenshotDescriptions['plexr-plus'] = ['La capture explique le principe du microplasma Plexr : un arc électrique contrôlé provoque une sublimation superficielle ciblée sans transmission de chaleur aux tissus environnants. Elle décrit une action non ablative et le concept Soft Surgery.'];
  screenshotDescriptions['optos-california'] = ['Le système offre une couverture de 200° (jusqu’à 82 % de la rétine) en une prise, plusieurs modalités couleur et infrarouge, et l’angiographie fluorescéinique et ICG.'];
  screenshotDescriptions['optos-daytona'] = ['Le système offre une image optomap de 200° représentant jusqu’à 82 % de la rétine en une acquisition sans contact, avec visualisation et suivi via OptosAdvance.'];
  screenshotDescriptions['brilliantpeel'] = ['Le fabricant identifie Brilliant Peel comme un agent stérile de coloration intraoculaire sélective de la membrane limitante interne, en seringue de 0,5 ml et boîte de cinq (référence visible : G-81010).'];
  const imageOverrides = {
    'easygas-c2f6':'PRODUITS TAMPONEMENTS/GAZ/easygas-c2f6.webp'
  };
  const videoOverrides = {
    'silverstone':['/media/EXPLORATION/OCT/OPTOS/SILVERSTONE/silverstone-presentation.mp4']
  };
  const additions = screenshotDescriptions[product.slug];
  return {...product,...(imageOverrides[product.slug] ? {image:imageOverrides[product.slug]} : {}),...(videoOverrides[product.slug] ? {videos:videoOverrides[product.slug]} : {}),...(additions ? {content:[...(product.content || []), ...additions]} : {})};
}).map(product => {
  const revision = revisedMedia[product.slug];
  if (!revision) return product;
  const documents = [...(product.documents || []), ...(revision.documents || [])];
  return {...product, ...revision, documents};
}).concat(additions2026);
export const media = (file) => file.startsWith('http') ? file : `/media/${file.split('/').map(encodeURIComponent).join('/')}`;
export const categories = ['Implants intraoculaires','Exploration & diagnostic','Chirurgie','Dry Eye','Microscopes opératoires','Laser'];
