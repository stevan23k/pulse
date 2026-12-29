export const SITE = {
  name: 'Gym Hub',
  tagline: 'Tus rutinas, tu progreso y tus estadísticas de entrenamiento.',
  version: 'v1.3.1+7',
  versionShort: '1.3.1',
  buildNumber: 7,
  releaseDate: '2026-12-29',
  apkName: 'gym_hub-v1.3.1+7.apk',
  apkSizeMB: '84.2 MB',
  githubRepo: 'https://github.com/stevan23k/gym_hub',
  githubReleases: 'https://github.com/stevan23k/gym_hub/releases',
  githubLatestRelease: 'https://github.com/stevan23k/gym_hub/releases/tag/v1.3.1%2B7',
  apkDownloadUrl:
    'https://github.com/stevan23k/gym_hub/releases/download/v1.3.1%2B7/gym_hub-v1.3.1%2B7.apk',
  repdbUrl: 'https://repdb.co',
} as const;

export const NAV_LINKS = [
  { href: '/funciones', label: 'Funciones' },
  { href: '/ejercicios', label: 'Ejercicios' },
  { href: '/temas', label: 'Temas' },
  { href: '/arquitectura', label: 'Arquitectura' },
  { href: '/novedades', label: 'Novedades' },
  { href: '/descargas', label: 'Descargas' },
] as const;

export interface AppThemeSpec {
  id: string;
  label: string;
  brightness: 'light' | 'dark';
  description: string;
  isNew?: boolean;
  seeds: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
  preview: {
    bg: string;
    surface: string;
    surfaceAlt: string;
    ink: string;
    muted: string;
    border: string;
    primary: string;
    onPrimary: string;
    secondary: string;
    tertiary: string;
    primarySoft: string;
    secondarySoft: string;
  };
}

/**
 * Diez paletas reales tomadas de `lib/themes.dart` en gym_hub.
 * Los colores semilla coinciden exactamente con el código fuente de la app.
 */
export const APP_THEMES: AppThemeSpec[] = [
  {
    id: 'mint',
    label: 'Menta',
    brightness: 'light',
    isNew: true,
    description: 'Menta, aguamarina y lima con aire fresco.',
    seeds: {
      primary: '#00897B',
      secondary: '#26A69A',
      tertiary: '#7CB342',
    },
    preview: {
      bg: '#F4FAF8',
      surface: '#FFFFFF',
      surfaceAlt: '#E6F2F0',
      ink: '#12201E',
      muted: '#485B57',
      border: '#C8DDD9',
      primary: '#00897B',
      onPrimary: '#FFFFFF',
      secondary: '#26A69A',
      tertiary: '#7CB342',
      primarySoft: '#D1EEE9',
      secondarySoft: '#E3F5D1',
    },
  },
  {
    id: 'light',
    label: 'Claro',
    brightness: 'light',
    description: 'Índigo, fucsia y turquesa sobre fondos claros.',
    seeds: {
      primary: '#4F46E5',
      secondary: '#D81B60',
      tertiary: '#0F9B8E',
    },
    preview: {
      bg: '#F7F7FC',
      surface: '#FFFFFF',
      surfaceAlt: '#ECECF8',
      ink: '#171726',
      muted: '#52526B',
      border: '#D6D6EA',
      primary: '#4F46E5',
      onPrimary: '#FFFFFF',
      secondary: '#D81B60',
      tertiary: '#0F9B8E',
      primarySoft: '#E0E0FC',
      secondarySoft: '#FADCE8',
    },
  },
  {
    id: 'dark',
    label: 'Oscuro',
    brightness: 'dark',
    description: 'Índigo, rosa y cian con superficies profundas.',
    seeds: {
      primary: '#6366F1',
      secondary: '#EC407A',
      tertiary: '#26C6DA',
    },
    preview: {
      bg: '#12131A',
      surface: '#1A1C26',
      surfaceAlt: '#242736',
      ink: '#ECEEF8',
      muted: '#A3A8C0',
      border: '#32364A',
      primary: '#7D80F6',
      onPrimary: '#10122A',
      secondary: '#F06292',
      tertiary: '#4DD0E1',
      primarySoft: '#2A2D52',
      secondarySoft: '#452236',
    },
  },
  {
    id: 'ocean',
    label: 'Océano',
    brightness: 'light',
    description: 'Turquesa, azul y ámbar con aire fresco.',
    seeds: {
      primary: '#00838F',
      secondary: '#1E88E5',
      tertiary: '#F59E0B',
    },
    preview: {
      bg: '#F3FAFB',
      surface: '#FFFFFF',
      surfaceAlt: '#E3F2F5',
      ink: '#102124',
      muted: '#425B60',
      border: '#C5DDE2',
      primary: '#00838F',
      onPrimary: '#FFFFFF',
      secondary: '#1E88E5',
      tertiary: '#D98206',
      primarySoft: '#CFECEF',
      secondarySoft: '#DCEBFC',
    },
  },
  {
    id: 'forest',
    label: 'Bosque',
    brightness: 'light',
    description: 'Verde bosque, azul cielo y dorado natural.',
    seeds: {
      primary: '#2E7D32',
      secondary: '#0288D1',
      tertiary: '#B7791F',
    },
    preview: {
      bg: '#F5F9F5',
      surface: '#FFFFFF',
      surfaceAlt: '#E6F0E6',
      ink: '#142115',
      muted: '#475A48',
      border: '#C9DBC9',
      primary: '#2E7D32',
      onPrimary: '#FFFFFF',
      secondary: '#0288D1',
      tertiary: '#B7791F',
      primarySoft: '#D6EAD7',
      secondarySoft: '#D6ECFA',
    },
  },
  {
    id: 'sunset',
    label: 'Atardecer',
    brightness: 'light',
    description: 'Naranja, rosa y violeta con calidez de atardecer.',
    seeds: {
      primary: '#EF6C00',
      secondary: '#D81B60',
      tertiary: '#7B1FA2',
    },
    preview: {
      bg: '#FCF7F3',
      surface: '#FFFFFF',
      surfaceAlt: '#F7ECE3',
      ink: '#241810',
      muted: '#665143',
      border: '#E6D2C2',
      primary: '#D45C00',
      onPrimary: '#FFFFFF',
      secondary: '#D81B60',
      tertiary: '#7B1FA2',
      primarySoft: '#FDE4CE',
      secondarySoft: '#FADCE8',
    },
  },
  {
    id: 'lavender',
    label: 'Lavanda',
    brightness: 'light',
    description: 'Violeta, azul y rosa en tonos suaves.',
    seeds: {
      primary: '#6A1B9A',
      secondary: '#3949AB',
      tertiary: '#D81B60',
    },
    preview: {
      bg: '#F9F5FC',
      surface: '#FFFFFF',
      surfaceAlt: '#EFE6F5',
      ink: '#1E1426',
      muted: '#5A4A66',
      border: '#DACBE6',
      primary: '#6A1B9A',
      onPrimary: '#FFFFFF',
      secondary: '#3949AB',
      tertiary: '#D81B60',
      primarySoft: '#E9D4F5',
      secondarySoft: '#DFE3FA',
    },
  },
  {
    id: 'discord',
    label: 'Discord',
    brightness: 'dark',
    description: 'Tema inspirado en los colores de Discord.',
    seeds: {
      primary: '#7289DA',
      secondary: '#424549',
      tertiary: '#1E2124',
    },
    preview: {
      bg: '#1E2124',
      surface: '#282B30',
      surfaceAlt: '#36393E',
      ink: '#F2F4F8',
      muted: '#AEB4C0',
      border: '#424549',
      primary: '#7289DA',
      onPrimary: '#FFFFFF',
      secondary: '#9EA8B8',
      tertiary: '#5C6470',
      primarySoft: '#2E3654',
      secondarySoft: '#3D424A',
    },
  },
  {
    id: 'rose',
    label: 'Rose',
    brightness: 'dark',
    description: 'Paleta de color rosa, agradable.',
    seeds: {
      primary: '#6D0008',
      secondary: '#045C7A',
      tertiary: '#F2CED8',
    },
    preview: {
      bg: '#191113',
      surface: '#24181B',
      surfaceAlt: '#312125',
      ink: '#F7ECEF',
      muted: '#BFA6AD',
      border: '#463036',
      primary: '#E07A86',
      onPrimary: '#2A080C',
      secondary: '#5FA7C0',
      tertiary: '#F2CED8',
      primarySoft: '#4A1F26',
      secondarySoft: '#1D3742',
    },
  },
  {
    id: 'love',
    label: 'Love',
    brightness: 'light',
    description: 'El amor es como una rosa: hermoso, pero a la vez frágil.',
    seeds: {
      primary: '#892325',
      secondary: '#F10222',
      tertiary: '#FFF9F2',
    },
    preview: {
      bg: '#FCF6F5',
      surface: '#FFFFFF',
      surfaceAlt: '#F5E8E7',
      ink: '#261414',
      muted: '#664849',
      border: '#E6CECE',
      primary: '#892325',
      onPrimary: '#FFFFFF',
      secondary: '#C9142B',
      tertiary: '#B87A62',
      primarySoft: '#F3D8D9',
      secondarySoft: '#FCE0E3',
    },
  },
];

export interface ReleaseEntry {
  version: string;
  date: string;
  summary: string;
  added?: string[];
  changed?: string[];
  fixed?: string[];
  apkUrl?: string;
  apkSize?: string;
  tagUrl: string;
}

export const RELEASES: ReleaseEntry[] = [
  {
    version: 'v1.3.1+7',
    date: '2026-12-29',
    summary: 'Nueva paleta de colores Menta.',
    added: ['Nueva paleta de colores "Menta".'],
    apkUrl:
      'https://github.com/stevan23k/gym_hub/releases/download/v1.3.1%2B7/gym_hub-v1.3.1%2B7.apk',
    apkSize: '84.2 MB',
    tagUrl: 'https://github.com/stevan23k/gym_hub/releases/tag/v1.3.1%2B7',
  },
  {
    version: 'v1.3.0+6',
    date: '2026-12-29',
    summary: 'Avisos de actualización dentro de la app.',
    added: [
      'Aviso dentro de la app cuando hay una nueva versión disponible, con un resumen de novedades y acceso a la descarga.',
      'Opción en Ajustes para buscar actualizaciones manualmente.',
    ],
    apkUrl:
      'https://github.com/stevan23k/gym_hub/releases/download/v1.3.0%2B6/gym_hub-v1.3.0%2B6.apk',
    apkSize: '84 MB',
    tagUrl: 'https://github.com/stevan23k/gym_hub/releases/tag/v1.3.0%2B6',
  },
  {
    version: 'v1.2.0+5',
    date: '2026-12-29',
    summary: 'Días de descanso diferenciados en el calendario.',
    added: [
      'Los días de descanso se muestran con un color distinto en el calendario.',
    ],
    apkUrl:
      'https://github.com/stevan23k/gym_hub/releases/download/v1.2.0%2B5/gym_hub-v1.2.0%2B5.apk',
    apkSize: '83 MB',
    tagUrl: 'https://github.com/stevan23k/gym_hub/releases/tag/v1.2.0%2B5',
  },
  {
    version: 'v1.1.1+4',
    date: '2026-12-29',
    summary: 'La racha respeta los días de descanso.',
    fixed: [
      'La racha no se rompe cuando un día configurado como descanso no tiene ejercicios completados.',
    ],
    apkUrl:
      'https://github.com/stevan23k/gym_hub/releases/download/v1.1.1%2B4/gym_hub-v1.1.1%2B4.apk',
    apkSize: '83 MB',
    tagUrl: 'https://github.com/stevan23k/gym_hub/releases/tag/v1.1.1%2B4',
  },
  {
    version: 'v1.1.0+3',
    date: '2026-12-29',
    summary: 'Soporte de base de datos local en la versión web.',
    added: [
      'Soporte de base de datos local en la versión web, para que la app pueda guardar y leer datos en el navegador.',
    ],
    changed: [
      'Nombre y descripción de la app actualizados en la versión web.',
    ],
    apkUrl:
      'https://github.com/stevan23k/gym_hub/releases/download/v1.1.0%2B3/gym_hub-v1.1.0%2B3.apk',
    apkSize: '83 MB',
    tagUrl: 'https://github.com/stevan23k/gym_hub/releases/tag/v1.1.0%2B3',
  },
  {
    version: 'v1.0.1+2',
    date: '2026-12-29',
    summary: 'Corrección de la hoja de detalle en el calendario.',
    fixed: [
      'El detalle de un día en el calendario ya se muestra por encima de la barra de navegación.',
    ],
    tagUrl: 'https://github.com/stevan23k/gym_hub/releases/tag/v1.0.1%2B2',
  },
];

export const LABELS = {
  bodyPart: {
    back: 'Espalda',
    chest: 'Pecho',
    core: 'Core',
    full_body: 'Cuerpo completo',
    lower_arms: 'Antebrazos',
    lower_legs: 'Piernas inferiores',
    shoulders: 'Hombros',
    upper_arms: 'Brazos',
    upper_legs: 'Muslos',
  } as Record<string, string>,
  category: {
    strength: 'Fuerza',
    cardio: 'Cardio',
    olympic: 'Olímpico',
    plyometrics: 'Pliometría',
    stretching: 'Estiramiento',
  } as Record<string, string>,
  difficulty: {
    beginner: 'Principiante',
    intermediate: 'Intermedio',
    advanced: 'Avanzado',
  } as Record<string, string>,
  mechanic: {
    compound: 'Compuesto',
    isolation: 'Aislamiento',
  } as Record<string, string>,
  forceType: {
    push: 'Empuje',
    pull: 'Tracción',
    dynamic: 'Dinámico',
    static: 'Estático',
  } as Record<string, string>,
  muscle: {
    abductors: 'Abductores',
    adductors: 'Aductores',
    anterior_deltoid: 'Deltoides anterior',
    biceps_brachii: 'Bíceps',
    brachialis: 'Braquial',
    brachioradialis: 'Braquiorradial',
    erector_spinae: 'Erector de la columna',
    forearm_extensors: 'Extensores del antebrazo',
    forearm_flexors: 'Flexores del antebrazo',
    forearms: 'Antebrazos',
    gastrocnemius: 'Gastrocnemio',
    gluteus_maximus: 'Glúteo mayor',
    gluteus_medius: 'Glúteo medio',
    hamstrings: 'Isquiotibiales',
    hip_flexors: 'Flexores de cadera',
    lateral_deltoid: 'Deltoides lateral',
    latissimus_dorsi: 'Dorsal ancho',
    obliques: 'Oblicuos',
    pectoralis_major: 'Pectoral mayor',
    posterior_deltoid: 'Deltoides posterior',
    quadratus_lumborum: 'Cuadrado lumbar',
    quadriceps: 'Cuádriceps',
    rectus_abdominis: 'Recto abdominal',
    rhomboids: 'Romboides',
    serratus_anterior: 'Serrato anterior',
    soleus: 'Sóleo',
    supraspinatus: 'Supraespinoso',
    transverse_abdominis: 'Transverso abdominal',
    trapezius: 'Trapecio',
    triceps_brachii: 'Tríceps',
  } as Record<string, string>,
  equipment: {
    ab_crunch_machine: 'Máquina de abdominales',
    ab_wheel: 'Rueda abdominal',
    air_bike: 'Bicicleta de aire',
    assisted_pullup_machine: 'Dominadas asistidas',
    back_extension_machine: 'Extensión de espalda',
    barbell: 'Barra',
    battle_rope: 'Cuerda de batalla',
    bicep_curl_machine: 'Curl de bíceps',
    cable: 'Polea',
    chest_fly_machine: 'Máquina de aperturas',
    chest_press_machine: 'Press de pecho',
    climbing_rope: 'Cuerda de escalada',
    dip_machine: 'Máquina de fondos',
    dip_station: 'Estación de fondos',
    donkey_calf_raise_machine: 'Gemelos burro',
    dumbbell: 'Mancuerna',
    elliptical: 'Elíptica',
    ez_bar: 'Barra EZ',
    flat_bench: 'Banco plano',
    glute_ham_developer: 'GHD',
    hack_squat: 'Hack squat',
    hip_abduction_machine: 'Abducción de cadera',
    hip_adduction_machine: 'Aducción de cadera',
    hip_thrust_machine: 'Hip thrust',
    jump_rope: 'Cuerda para saltar',
    kettlebell: 'Pesa rusa',
    lat_pulldown_machine: 'Jalón al pecho',
    leg_curl: 'Curl femoral',
    leg_extension: 'Extensión de cuádriceps',
    leg_press: 'Prensa de piernas',
    loop_band: 'Banda elástica',
    pec_deck: 'Pec deck',
    plate_loaded_lateral_raise_machine: 'Elevaciones laterales',
    plates: 'Discos',
    plyo_box: 'Cajón pliométrico',
    preacher_curl_machine: 'Curl predicador',
    pull_up_bar: 'Barra de dominadas',
    resistance_band: 'Banda de resistencia',
    rings: 'Anillas',
    rower: 'Remo',
    seated_calf_raise_machine: 'Gemelos sentado',
    shoulder_press_machine: 'Press de hombros',
    shrug_machine: 'Encogimientos',
    slam_ball: 'Balón medicinal',
    sled: 'Trineo',
    smith_machine: 'Máquina Smith',
    stability_ball: 'Balón de estabilidad',
    stair_climber: 'Escaladora',
    standing_calf_raise_machine: 'Gemelos de pie',
    stationary_bike: 'Bicicleta estática',
    suspension_trainer: 'Entrenador de suspensión',
    trap_bar: 'Barra hexagonal',
    treadmill: 'Cinta de correr',
    tricep_extension_machine: 'Extensión de tríceps',
    wrist_roller: 'Rodillo de muñeca',
  } as Record<string, string>,
};

export const MUSCLES_WITHOUT_IMAGE = new Set([
  'forearms',
  'quadratus_lumborum',
  'supraspinatus',
]);

export function muscleImageUrl(muscle: string): string | null {
  if (MUSCLES_WITHOUT_IMAGE.has(muscle)) return null;
  return `/images/muscles/${muscle.replace(/_/g, '-')}.webp`;
}

