interface VisualItem {
  id: string;
  title: string;
  subtitle?: string;
  poster?: string;
}

interface VisualGroup {
  id: string;
  title: string;
  project: string;
  items: VisualItem[];
}

export const visualGroups: VisualGroup[] = [
  {
    id: 'blood-void-pulse',
    title: 'BLOOD / VOID / PULSE',
    project: 'blood-void-pulse',
    items: [
      { id: 'vj-blood', title: 'BLOOD', subtitle: 'Un núcleo granate dispara filamentos' },
      { id: 'vj-void', title: 'VOID', subtitle: 'Diagonales que se comprimen en profundidad' },
      { id: 'vj-pulse', title: 'PULSE', subtitle: 'Bandas de luz que se abren al golpe' },
    ],
  },
  {
    id: 'nova-rota',
    title: 'Nova Rota',
    project: 'nova-rota',
    items: [
      { id: 'nova-rota', title: 'Nova Rota', subtitle: 'Una galaxia de partículas estalla con el bombo' },
      {
        id: 'nudo-sculta',
        title: 'NUDO SCULTA',
        subtitle: 'Serie 02 de la identidad VJ: un nudo esculpido a 160 BPM',
        poster: '/media/nudo-sculta.png',
      },
    ],
  },
  {
    id: 'latido-505',
    title: 'LATIDO 505',
    project: 'latido-505',
    items: [
      {
        id: 'latido-505',
        title: 'LATIDO',
        subtitle: 'ECG y salas de club para un directo',
        poster: '/media/latido-505.png',
      },
      {
        id: 'rave-is-love',
        title: 'RAVE IS LOVE',
        subtitle: 'Serie de luces y latidos en versión final',
        poster: '/media/rave-is-love.png',
      },
      {
        id: 'rave-kid',
        title: 'RAVE KID',
        subtitle: 'Pieza generativa de 30 segundos en vertical',
        poster: '/media/rave-kid.png',
      },
    ],
  },
  {
    id: 'bubblegum',
    title: 'BUBBLEGUM',
    project: 'bubblegum',
    items: [
      {
        id: 'bubblegum',
        title: 'BUBBLEGUM',
        subtitle: 'Loop pastel para reels, exportado sin audio',
        poster: '/media/bubblegum.png',
      },
    ],
  },
  {
    id: 'nudo-nacon',
    title: 'NUDO · SESIÓN NACON',
    project: 'nudo-nacon',
    items: [
      {
        id: 'nacon-nudo',
        title: 'NUDO',
        subtitle: 'Dos marcos concéntricos controlados con un mando NACON',
        poster: '/media/nacon-nudo.png',
      },
    ],
  },
  {
    id: 'skull',
    title: 'Skull · Pantera Rosa',
    project: 'skull',
    items: [
      {
        id: 'skull',
        title: 'Skull',
        subtitle: 'Calavera líquida que se reconstruye al golpe',
        poster: '/media/skull.png',
      },
      {
        id: 'pantera-rosa',
        title: 'Pantera Rosa',
        subtitle: 'Estudio de forma líquida en rosa',
        poster: '/media/pantera-rosa.png',
      },
    ],
  },
  {
    id: 'hard-techno-160',
    title: 'Hard Techno · 160 BPM',
    project: 'hard-techno-160',
    items: [
      { id: 'hard-techno-again', title: 'AGAIN', subtitle: 'Escultura cromada con acentos azules' },
      { id: 'hard-techno-always', title: 'ALWAYS', subtitle: 'Anillo metálico con núcleo rojo' },
      { id: 'hard-techno-never', title: 'NEVER', subtitle: 'Láminas de metal con acentos lima' },
    ],
  },
  {
    id: 'filament',
    title: 'Filament',
    project: 'techno-filament-engine',
    items: [
      { id: 'td-roar', title: 'ROAR', subtitle: 'Filamentos reactivos al sonido' },
      { id: 'td-desespera', title: 'Desespera', subtitle: 'Partículas al ritmo de la música' },
      { id: 'td-blanco-azul', title: 'Filament 03', subtitle: 'Estudio de luz y movimiento' },
    ],
  },
  {
    id: 'pixel',
    title: 'Pixel',
    project: 'pixel',
    items: [
      { id: 'td-pixel-2', title: 'Pixel 01' },
      { id: 'td-pixel-5', title: 'Pixel 02' },
      { id: 'td-pixel-9', title: 'Pixel 03' },
    ],
  },
];
