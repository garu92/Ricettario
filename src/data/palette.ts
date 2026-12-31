/**
 * Le palette del sito: si scelgono da /impostazioni/ e valgono per il browser di chi legge.
 *
 * È l'unico posto in cui stanno i colori: `cssPalette()` li trasforma in variabili CSS e
 * sito.css le usa soltanto. Aggiungere una palette qui la fa comparire nelle impostazioni.
 * Il libro stampato non c'entra: ha i suoi colori in libro.css.
 */
interface Colori {
  /** Sfondo della pagina, dei riquadri secondari e delle schede. */
  carta: string;
  cartaAlt: string;
  cartaScheda: string;
  inchiostro: string;
  inchiostroTenue: string;
  bordo: string;
  /** Link, pulsanti e numeri dei passaggi. */
  accento: string;
  accentoTenue: string;
  /** Fascia di apertura della home, con testo chiaro sopra. */
  copertina: string;
  copertinaTenue: string;
  /** Il colore squillante, usato solo nella fascia: ci va sopra testo scuro. */
  spicco: string;
}

export interface Palette {
  id: string;
  nome: string;
  descrizione: string;
  chiaro: Colori;
  scuro: Colori;
}

/** Chiave di localStorage in cui resta la scelta. */
export const CHIAVE_PALETTE = 'ricettario:palette';

/** La prima è quella predefinita. */
export const PALETTE: readonly Palette[] = [
  {
    id: 'basilico',
    nome: 'Basilico',
    descrizione: 'Verde profondo e giallo limone.',
    chiaro: { carta: '#f5f8f6', cartaAlt: '#e9f0ec', cartaScheda: '#ffffff', inchiostro: '#13211c', inchiostroTenue: '#52635c', bordo: '#d5e0da', accento: '#0b6b50', accentoTenue: '#dcf1e8', copertina: '#0b4d3b', copertinaTenue: '#bfdcd0', spicco: '#ffd84d' },
    scuro: { carta: '#0d1412', cartaAlt: '#17211d', cartaScheda: '#141d1a', inchiostro: '#e8f1ec', inchiostroTenue: '#9db0a7', bordo: '#293833', accento: '#63d4aa', accentoTenue: '#12352a', copertina: '#0c3328', copertinaTenue: '#bfdcd0', spicco: '#ffd84d' },
  },
  {
    id: 'pomodoro',
    nome: 'Pomodoro',
    descrizione: 'Rosso maturo e verde menta.',
    chiaro: { carta: '#faf7f7', cartaAlt: '#f3ebeb', cartaScheda: '#ffffff', inchiostro: '#271517', inchiostroTenue: '#6b5557', bordo: '#e5d8d9', accento: '#b4232f', accentoTenue: '#fbe4e5', copertina: '#a51d2a', copertinaTenue: '#fbdcdc', spicco: '#a8ecc8' },
    scuro: { carta: '#161011', cartaAlt: '#241a1c', cartaScheda: '#1f1618', inchiostro: '#f6ebec', inchiostroTenue: '#b9a3a5', bordo: '#3d2c2f', accento: '#ff8a8f', accentoTenue: '#451a20', copertina: '#6b1420', copertinaTenue: '#f3cccd', spicco: '#a8ecc8' },
  },
  {
    id: 'mare',
    nome: 'Mare',
    descrizione: 'Blu intenso e corallo.',
    chiaro: { carta: '#f5f8fb', cartaAlt: '#e8eff6', cartaScheda: '#ffffff', inchiostro: '#101d2c', inchiostroTenue: '#516173', bordo: '#d3dee9', accento: '#0c5fa8', accentoTenue: '#ddecfa', copertina: '#0b3f73', copertinaTenue: '#c3daf0', spicco: '#ffa38f' },
    scuro: { carta: '#0c1219', cartaAlt: '#16202b', cartaScheda: '#121b25', inchiostro: '#e7eff7', inchiostroTenue: '#9cafc2', bordo: '#273645', accento: '#7dbcf5', accentoTenue: '#12304c', copertina: '#0d2f52', copertinaTenue: '#c3daf0', spicco: '#ffa38f' },
  },
  {
    id: 'melanzana',
    nome: 'Melanzana',
    descrizione: 'Viola scuro e albicocca.',
    chiaro: { carta: '#f9f7fb', cartaAlt: '#f0ebf5', cartaScheda: '#ffffff', inchiostro: '#20162a', inchiostroTenue: '#645770', bordo: '#e0d8e8', accento: '#6d3a9c', accentoTenue: '#efe4f9', copertina: '#43215f', copertinaTenue: '#dccbec', spicco: '#ffc38a' },
    scuro: { carta: '#130f17', cartaAlt: '#201926', cartaScheda: '#1b1521', inchiostro: '#f1ebf6', inchiostroTenue: '#b0a2bd', bordo: '#372c42', accento: '#c9a0f0', accentoTenue: '#352047', copertina: '#351a4c', copertinaTenue: '#dccbec', spicco: '#ffc38a' },
  },
  {
    id: 'grafite',
    nome: 'Grafite',
    descrizione: 'Quasi bianco e nero, con un tocco di arancio.',
    chiaro: { carta: '#f7f7f7', cartaAlt: '#ededed', cartaScheda: '#ffffff', inchiostro: '#181818', inchiostroTenue: '#5e5e5e', bordo: '#dcdcdc', accento: '#2f2f2f', accentoTenue: '#e6e6e6', copertina: '#1f1f1f', copertinaTenue: '#cfcfcf', spicco: '#ff9d4d' },
    scuro: { carta: '#101010', cartaAlt: '#1e1e1e', cartaScheda: '#181818', inchiostro: '#f0f0f0', inchiostroTenue: '#a8a8a8', bordo: '#333333', accento: '#e2e2e2', accentoTenue: '#2e2e2e', copertina: '#232323', copertinaTenue: '#cfcfcf', spicco: '#ff9d4d' },
  },
  {
    id: 'terracotta',
    nome: 'Terracotta',
    descrizione: 'I colori caldi della prima versione del sito.',
    chiaro: { carta: '#faf7f0', cartaAlt: '#f2ece0', cartaScheda: '#fffdf8', inchiostro: '#2c2723', inchiostroTenue: '#6b6259', bordo: '#e0d7c6', accento: '#a8452c', accentoTenue: '#f6e7e1', copertina: '#8c3a24', copertinaTenue: '#f3d9cd', spicco: '#f6d28b' },
    scuro: { carta: '#17140f', cartaAlt: '#201c16', cartaScheda: '#221e18', inchiostro: '#f0e9dd', inchiostroTenue: '#a99f91', bordo: '#373026', accento: '#e59078', accentoTenue: '#3a231c', copertina: '#5a2819', copertinaTenue: '#f3d9cd', spicco: '#f6d28b' },
  },
];

const variabili = (colori: Colori) =>
  Object.entries(colori)
    .map(([nome, valore]) => `--${nome.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}:${valore}`)
    .join(';');

/**
 * Le variabili di ogni palette, attive su qualunque elemento con `data-palette`: su <html>
 * colorano il sito, su un riquadro ne mostrano l'anteprima. Prima tutti i chiari, poi gli
 * scuri: a parità di specificità vince l'ordine.
 */
export function cssPalette(): string {
  const regole = (modo: 'chiaro' | 'scuro') =>
    PALETTE.map(
      (p, i) => `${i === 0 ? ':root,' : ''}[data-palette="${p.id}"]{${variabili(p[modo])}}`,
    ).join('');
  return `${regole('chiaro')}@media (prefers-color-scheme:dark){${regole('scuro')}}`;
}
