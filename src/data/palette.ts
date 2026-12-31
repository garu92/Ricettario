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
  /** Fascia di apertura della home; il testo sopra è bianco se non si dice altro. */
  copertina: string;
  copertinaTenue: string;
  copertinaTesto?: string;
  /** Il colore squillante, usato solo nella fascia, e il testo che ci va sopra. */
  spicco: string;
  suSpicco?: string;
}

export interface Palette {
  id: string;
  nome: string;
  descrizione: string;
  chiaro: Colori;
  /** Assente nelle palette sempre chiare, che ignorano la modalità scura del dispositivo. */
  scuro?: Colori;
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
    id: 'agrumi',
    nome: 'Agrumi',
    descrizione: 'Arancio bruciato e lime.',
    chiaro: { carta: '#faf8f5', cartaAlt: '#f3eee7', cartaScheda: '#ffffff', inchiostro: '#261b12', inchiostroTenue: '#67594d', bordo: '#e5dcd1', accento: '#a84a00', accentoTenue: '#fdeadb', copertina: '#9c4400', copertinaTenue: '#fbdcc3', spicco: '#d9f06b' },
    scuro: { carta: '#15110d', cartaAlt: '#231c16', cartaScheda: '#1d1712', inchiostro: '#f5ede5', inchiostroTenue: '#b8a797', bordo: '#3c3027', accento: '#ffa661', accentoTenue: '#45260f', copertina: '#632d05', copertinaTenue: '#f3d3ba', spicco: '#d9f06b' },
  },
  {
    id: 'lampone',
    nome: 'Lampone',
    descrizione: 'Rosa acceso e giallo burro.',
    chiaro: { carta: '#fbf7f9', cartaAlt: '#f5ebf0', cartaScheda: '#ffffff', inchiostro: '#29141e', inchiostroTenue: '#6e5561', bordo: '#e8d8e0', accento: '#b01e66', accentoTenue: '#fbe2ee', copertina: '#99165a', copertinaTenue: '#f9d3e4', spicco: '#ffe58a' },
    scuro: { carta: '#161013', cartaAlt: '#241a1f', cartaScheda: '#1f161a', inchiostro: '#f7ebf1', inchiostroTenue: '#bca3af', bordo: '#3e2c35', accento: '#ff8dc0', accentoTenue: '#471a31', copertina: '#64103c', copertinaTenue: '#f1c9da', spicco: '#ffe58a' },
  },
  {
    id: 'lavanda',
    nome: 'Lavanda',
    descrizione: 'Indaco e rosa cipria.',
    chiaro: { carta: '#f7f7fc', cartaAlt: '#ececf7', cartaScheda: '#ffffff', inchiostro: '#191a30', inchiostroTenue: '#595b78', bordo: '#dadbeb', accento: '#4b4fc0', accentoTenue: '#e6e7fb', copertina: '#373a96', copertinaTenue: '#d3d5f8', spicco: '#ffc2d6' },
    scuro: { carta: '#0f1017', cartaAlt: '#1a1b27', cartaScheda: '#161721', inchiostro: '#ececf7', inchiostroTenue: '#a4a6c0', bordo: '#2f3145', accento: '#a9adff', accentoTenue: '#262850', copertina: '#292c6b', copertinaTenue: '#d3d5f8', spicco: '#ffc2d6' },
  },
  {
    id: 'laguna',
    nome: 'Laguna',
    descrizione: 'Verde acqua e pesca.',
    chiaro: { carta: '#f4f9f9', cartaAlt: '#e6f0f1', cartaScheda: '#ffffff', inchiostro: '#0f2124', inchiostroTenue: '#4e6468', bordo: '#d0e0e2', accento: '#0a6875', accentoTenue: '#d8f0f3', copertina: '#0a5561', copertinaTenue: '#bce0e5', spicco: '#ffc09a' },
    scuro: { carta: '#0b1314', cartaAlt: '#152022', cartaScheda: '#111b1d', inchiostro: '#e5f1f2', inchiostroTenue: '#99b0b3', bordo: '#26383b', accento: '#68d0de', accentoTenue: '#103840', copertina: '#0b3c45', copertinaTenue: '#bce0e5', spicco: '#ffc09a' },
  },
  {
    id: 'oliva',
    nome: 'Oliva',
    descrizione: 'Verde oliva e zafferano.',
    chiaro: { carta: '#f8f8f3', cartaAlt: '#eeefe4', cartaScheda: '#ffffff', inchiostro: '#1f2114', inchiostroTenue: '#5e614c', bordo: '#dddfce', accento: '#59661a', accentoTenue: '#ecf0d3', copertina: '#454f16', copertinaTenue: '#dde3bd', spicco: '#ffc24a' },
    scuro: { carta: '#12130d', cartaAlt: '#1d1f16', cartaScheda: '#181a12', inchiostro: '#eff0e5', inchiostroTenue: '#a9ac96', bordo: '#33362a', accento: '#c1cf74', accentoTenue: '#31381a', copertina: '#343c12', copertinaTenue: '#dde3bd', spicco: '#ffc24a' },
  },
  {
    id: 'caffe',
    nome: 'Caffè',
    descrizione: 'Marrone tostato e celeste.',
    chiaro: { carta: '#f9f7f5', cartaAlt: '#f0ebe7', cartaScheda: '#ffffff', inchiostro: '#241a15', inchiostroTenue: '#665850', bordo: '#e1d8d2', accento: '#75452b', accentoTenue: '#f3e6de', copertina: '#4a2c1e', copertinaTenue: '#e5d1c6', spicco: '#a9dcf2' },
    scuro: { carta: '#13100e', cartaAlt: '#1f1a17', cartaScheda: '#1a1613', inchiostro: '#f2ebe7', inchiostroTenue: '#b0a29a', bordo: '#372e29', accento: '#dfae92', accentoTenue: '#3d291f', copertina: '#3f261b', copertinaTenue: '#e5d1c6', spicco: '#a9dcf2' },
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
  {
    id: 'limone',
    nome: 'Limone',
    descrizione: 'Giallo tenue e blu.',
    chiaro: { carta: '#fffdf5', cartaAlt: '#faf5e0', cartaScheda: '#ffffff', inchiostro: '#25230f', inchiostroTenue: '#625e40', bordo: '#ebe4c4', accento: '#2f5597', accentoTenue: '#e4ecfa', copertina: '#fff0a8', copertinaTenue: '#5a5633', spicco: '#2f5597', copertinaTesto: '#25230f', suSpicco: '#ffffff' },
  },
  {
    id: 'pesca',
    nome: 'Pesca',
    descrizione: 'Albicocca chiaro e mattone.',
    chiaro: { carta: '#fffaf7', cartaAlt: '#fbf0e9', cartaScheda: '#ffffff', inchiostro: '#2b1a13', inchiostroTenue: '#6c564c', bordo: '#eedfd5', accento: '#ad4322', accentoTenue: '#fde8de', copertina: '#ffdcc8', copertinaTenue: '#6a4c3f', spicco: '#ad4322', copertinaTesto: '#2b1a13', suSpicco: '#ffffff' },
  },
  {
    id: 'menta',
    nome: 'Menta',
    descrizione: 'Verde pastello e smeraldo.',
    chiaro: { carta: '#f8fdfa', cartaAlt: '#eaf6ef', cartaScheda: '#ffffff', inchiostro: '#12231b', inchiostroTenue: '#4d6458', bordo: '#d3e7dc', accento: '#0a6e49', accentoTenue: '#daf4e6', copertina: '#c8f0d9', copertinaTenue: '#3f5c4d', spicco: '#0a6e49', copertinaTesto: '#12231b', suSpicco: '#ffffff' },
  },
  {
    id: 'cielo',
    nome: 'Cielo',
    descrizione: 'Azzurro pastello e blu.',
    chiaro: { carta: '#f8fbfe', cartaAlt: '#eaf3fb', cartaScheda: '#ffffff', inchiostro: '#11202e', inchiostroTenue: '#4e6274', bordo: '#d4e3f0', accento: '#1660a5', accentoTenue: '#dfeefb', copertina: '#cce6fb', copertinaTenue: '#415a70', spicco: '#1660a5', copertinaTesto: '#11202e', suSpicco: '#ffffff' },
  },
  {
    id: 'glicine',
    nome: 'Glicine',
    descrizione: 'Lilla pastello e viola.',
    chiaro: { carta: '#fcfaff', cartaAlt: '#f3eefb', cartaScheda: '#ffffff', inchiostro: '#20182e', inchiostroTenue: '#625975', bordo: '#e2d9ef', accento: '#6a42ad', accentoTenue: '#ede5fb', copertina: '#e4d8fa', copertinaTenue: '#584b6e', spicco: '#6a42ad', copertinaTesto: '#20182e', suSpicco: '#ffffff' },
  },
  {
    id: 'latte',
    nome: 'Latte',
    descrizione: 'Bianco, grigio chiaro e poco altro.',
    chiaro: { carta: '#ffffff', cartaAlt: '#f4f4f4', cartaScheda: '#ffffff', inchiostro: '#1b1b1b', inchiostroTenue: '#5f5f5f', bordo: '#e2e2e2', accento: '#333333', accentoTenue: '#ededed', copertina: '#f1f1f1', copertinaTenue: '#565656', spicco: '#333333', copertinaTesto: '#1b1b1b', suSpicco: '#ffffff' },
  },
];

/** Quello che dipende solo dal modo, uguale per tutte le palette. */
const COMUNI = {
  chiaro: {
    conferma: '#0b6b50',
    errore: '#b3261e',
    erroreTenue: '#fbe6e4',
    forzaTinta: '20%',
    ombra: '0 1px 2px rgba(20,25,30,.05),0 12px 28px -14px rgba(20,25,30,.25)',
  },
  scuro: {
    conferma: '#63d4aa',
    errore: '#ff9d94',
    erroreTenue: '#3d1c1a',
    forzaTinta: '28%',
    ombra: '0 1px 2px rgba(0,0,0,.4),0 12px 28px -14px rgba(0,0,0,.8)',
  },
};

const variabili = (colori: Colori, modo: 'chiaro' | 'scuro') =>
  Object.entries({ copertinaTesto: '#ffffff', suSpicco: '#1b1b1b', ...COMUNI[modo], ...colori })
    .map(([nome, valore]) => `--${nome.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`)}:${valore}`)
    .join(';') + `;color-scheme:${modo === 'chiaro' ? 'light' : 'dark'}`;

/**
 * Le variabili di ogni palette, attive su qualunque elemento con `data-palette`: su <html>
 * colorano il sito, su un riquadro ne mostrano l'anteprima. Prima tutti i chiari, poi gli
 * scuri: a parità di specificità vince l'ordine. Chi non ha lo scuro ripete il chiaro.
 */
export function cssPalette(): string {
  const regole = (modo: 'chiaro' | 'scuro') =>
    PALETTE.map((p, i) => {
      const colori = p[modo];
      const regola = colori ? variabili(colori, modo) : variabili(p.chiaro, 'chiaro');
      return `${i === 0 ? ':root,' : ''}[data-palette="${p.id}"]{${regola}}`;
    }).join('');
  return `${regole('chiaro')}@media (prefers-color-scheme:dark){${regole('scuro')}}`;
}
