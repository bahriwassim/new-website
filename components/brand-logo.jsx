import { media } from '../lib/catalog';

const logos = {
  Appassamy: 'revisions/logo-appassamy.jpg',
  Bolan: 'revisions/logo-bolan.png',
  Cristalens: 'logo-fabricant/LOGO_CRISTALENS_RVB.png',
  Elamed: 'revisions/logo-elamed.png',
  Focus: 'revisions/logo-focus.png',
  Freedom: 'revisions/logo-freedom.png',
  Geuder: 'logo-fabricant/megatron-s4-hps-microsurgical-system-geuder-label-text-logo-symbol-transparent-png-2980051.png',
  GMV: 'revisions/logo-gmv.png',
  'I-Optik': 'revisions/logo-i-optik.png',
  Leica: 'revisions/logo-leica.svg',
  Lumenis: 'revisions/logo-lumenis.png',
  Mani: 'revisions/logo-mani.svg',
  Mediworks: 'revisions/logo-mediworks.svg',
  Meridian: 'revisions/logo-meridian.png',
  Metrovision: 'revisions/logo-metrovision.png',
  Optopol: 'logo-fabricant/Optopol_logo-1024x222.webp',
  Optos: 'logo-fabricant/optos.jpg',
  PlenOptika: 'revisions/logo-plenoptika.svg',
  Plusoptix: 'revisions/logo-plusoptix.png',
  Pricon: 'revisions/logo-pricon.png',
  Rayner: 'logo-fabricant/RaynerLogo_Blk_500px_wide_cropped.png',
  SBM: 'revisions/logo-sbm.jpg',
  Surgicut: 'revisions/logo-surgicut.png',
  Takagi: 'revisions/logo-takagi.png',
  Tomey: 'logo-fabricant/6628f48e0df40de6128cf255_tomey_logo.jpg'
};

export function BrandLogo({ name }) {
  const image = logos[name];
  return <div className="brand-logo">
    {image && <div className={`brand-logo-image${['GMV', 'Lumenis'].includes(name) ? ' brand-logo-dark' : ''}`}>
      <img src={media(image)} alt="" loading="lazy" />
    </div>}
    <strong>{name}</strong>
  </div>;
}
