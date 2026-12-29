import type { AppThemeSpec, ReleaseEntry } from '../data/site';
import type { Locale } from './utils';

export const THEME_COPY: Record<
  Locale,
  Record<string, { label: string; description: string }>
> = {
  es: {
    mint: { label: 'Menta', description: 'Menta, aguamarina y lima con aire fresco.' },
    light: { label: 'Claro', description: 'Índigo, fucsia y turquesa sobre fondos claros.' },
    dark: { label: 'Oscuro', description: 'Índigo, rosa y cian con superficies profundas.' },
    ocean: { label: 'Océano', description: 'Turquesa, azul y ámbar con aire fresco.' },
    forest: { label: 'Bosque', description: 'Verde bosque, azul cielo y dorado natural.' },
    sunset: { label: 'Atardecer', description: 'Naranja, rosa y violeta con calidez de atardecer.' },
    lavender: { label: 'Lavanda', description: 'Violeta, azul y rosa en tonos suaves.' },
    discord: { label: 'Discord', description: 'Tema inspirado en los colores de Discord.' },
    rose: { label: 'Rose', description: 'Paleta de color rosa, agradable.' },
    love: { label: 'Love', description: 'El amor es como una rosa: hermoso, pero a la vez frágil.' },
  },
  en: {
    mint: { label: 'Mint', description: 'Mint, aquamarine and lime with a fresh feel.' },
    light: { label: 'Light', description: 'Indigo, fuchsia and turquoise on light backgrounds.' },
    dark: { label: 'Dark', description: 'Indigo, pink and cyan on deep surfaces.' },
    ocean: { label: 'Ocean', description: 'Turquoise, blue and amber with a fresh feel.' },
    forest: { label: 'Forest', description: 'Forest green, sky blue and natural gold.' },
    sunset: { label: 'Sunset', description: 'Orange, pink and violet with the warmth of a sunset.' },
    lavender: { label: 'Lavender', description: 'Violet, blue and pink in soft tones.' },
    discord: { label: 'Discord', description: 'Theme inspired by Discord colors.' },
    rose: { label: 'Rose', description: 'A pleasant rose color palette.' },
    love: {
      label: 'Love',
      description: 'Love is like a rose: beautiful, yet delicate.',
    },
  },
  de: {
    mint: { label: 'Mint', description: 'Mint, Aquamarin und Limette mit frischem Charme.' },
    light: { label: 'Hell', description: 'Indigo, Fuchsia und Türkis auf hellen Flächen.' },
    dark: { label: 'Dunkel', description: 'Indigo, Rosa und Cyan auf tiefen Oberflächen.' },
    ocean: { label: 'Ozean', description: 'Türkis, Blau und Bernstein mit frischem Charme.' },
    forest: { label: 'Wald', description: 'Waldgrün, Himmelblau und natürliches Gold.' },
    sunset: { label: 'Sonnenuntergang', description: 'Orange, Rosa und Violett mit warmer Abendstimmung.' },
    lavender: { label: 'Lavendel', description: 'Violett, Blau und Rosa in sanften Tönen.' },
    discord: { label: 'Discord', description: 'Design inspiriert von den Discord-Farben.' },
    rose: { label: 'Rose', description: 'Eine angenehme Rosafarbpalette.' },
    love: {
      label: 'Love',
      description: 'Liebe ist wie eine Rose: schön, aber zugleich zerbrechlich.',
    },
  },
};

export function localizedTheme(theme: AppThemeSpec, locale: Locale): AppThemeSpec {
  const copy = THEME_COPY[locale][theme.id] ?? THEME_COPY.es[theme.id];
  return { ...theme, label: copy.label, description: copy.description };
}

interface ReleaseCopy {
  summary: string;
  added?: string[];
  changed?: string[];
  fixed?: string[];
}

export const RELEASE_COPY: Record<Locale, Record<string, ReleaseCopy>> = {
  es: {
    'v1.4.0+9': {
      summary: 'Catálogos de traducción para español, inglés y alemán.',
      added: ['Se incorporan recursos de traducción para español, inglés y alemán.'],
    },
    'v1.3.2+8': {
      summary: 'La app ahora se llama Pulse.',
      added: ['Nuevo nombre: Pulse, en la app y en el sitio web.'],
    },
    'v1.3.1+7': {
      summary: 'Nueva paleta de colores Menta.',
      added: ['Nueva paleta de colores "Menta".'],
    },
    'v1.3.0+6': {
      summary: 'Avisos de actualización dentro de la app.',
      added: [
        'Aviso dentro de la app cuando hay una nueva versión disponible, con un resumen de novedades y acceso a la descarga.',
        'Opción en Ajustes para buscar actualizaciones manualmente.',
      ],
    },
    'v1.2.0+5': {
      summary: 'Días de descanso diferenciados en el calendario.',
      added: ['Los días de descanso se muestran con un color distinto en el calendario.'],
    },
    'v1.1.1+4': {
      summary: 'La racha respeta los días de descanso.',
      fixed: [
        'La racha no se rompe cuando un día configurado como descanso no tiene ejercicios completados.',
      ],
    },
    'v1.1.0+3': {
      summary: 'Guardado de rutinas y progreso también en la versión web.',
      added: ['La versión web ahora puede guardar y leer tus datos directamente en el navegador.'],
      changed: ['Nombre y descripción de la app actualizados en la versión web.'],
    },
    'v1.0.1+2': {
      summary: 'Corrección de la hoja de detalle en el calendario.',
      fixed: ['El detalle de un día en el calendario ya se muestra por encima de la barra de navegación.'],
    },
  },
  en: {
    'v1.4.0+9': {
      summary: 'Translation catalogs for Spanish, English, and German.',
      added: ['Translation resources for Spanish, English, and German are included.'],
    },
    'v1.3.2+8': {
      summary: 'The app is now called Pulse.',
      added: ['New name: Pulse, across the app and the website.'],
    },
    'v1.3.1+7': {
      summary: 'New Mint color palette.',
      added: ['New "Mint" color palette.'],
    },
    'v1.3.0+6': {
      summary: 'In-app update notices.',
      added: [
        'In-app notice when a new version is available, with a summary of changes and a link to download it.',
        'Option in Settings to check for updates manually.',
      ],
    },
    'v1.2.0+5': {
      summary: 'Rest days stand out on the calendar.',
      added: ['Rest days are shown in a different color on the calendar.'],
    },
    'v1.1.1+4': {
      summary: 'Your streak respects rest days.',
      fixed: ['The streak no longer breaks when a rest day has no completed exercises.'],
    },
    'v1.1.0+3': {
      summary: 'Routines and progress saved in the web version too.',
      added: ['The web version can now save and read your data directly in the browser.'],
      changed: ['Updated the app name and description in the web version.'],
    },
    'v1.0.1+2': {
      summary: 'Fixed the calendar day detail sheet.',
      fixed: ['The calendar day detail now appears above the navigation bar.'],
    },
  },
  de: {
    'v1.4.0+9': {
      summary: 'Übersetzungskataloge für Spanisch, Englisch und Deutsch.',
      added: ['Übersetzungsressourcen für Spanisch, Englisch und Deutsch sind enthalten.'],
    },
    'v1.3.2+8': {
      summary: 'Die App heißt jetzt Pulse.',
      added: ['Neuer Name: Pulse, in der App und auf der Website.'],
    },
    'v1.3.1+7': {
      summary: 'Neue Farbpalette Mint.',
      added: ['Neue Farbpalette „Mint“.'],
    },
    'v1.3.0+6': {
      summary: 'Update-Hinweise direkt in der App.',
      added: [
        'Hinweis in der App, sobald eine neue Version verfügbar ist, mit Zusammenfassung der Neuerungen und Download-Zugang.',
        'Option in den Einstellungen, um manuell nach Updates zu suchen.',
      ],
    },
    'v1.2.0+5': {
      summary: 'Ruhetage im Kalender hervorgehoben.',
      added: ['Ruhetage werden im Kalender in einer anderen Farbe angezeigt.'],
    },
    'v1.1.1+4': {
      summary: 'Die Serie berücksichtigt Ruhetage.',
      fixed: [
        'Die Serie reißt nicht mehr ab, wenn an einem Ruhetag keine Übungen abgeschlossen wurden.',
      ],
    },
    'v1.1.0+3': {
      summary: 'Routinen und Fortschritt auch in der Webversion gespeichert.',
      added: ['Die Webversion kann deine Daten jetzt direkt im Browser speichern und lesen.'],
      changed: ['App-Name und -Beschreibung in der Webversion aktualisiert.'],
    },
    'v1.0.1+2': {
      summary: 'Detailblatt im Kalender korrigiert.',
      fixed: ['Die Tagesdetails im Kalender werden jetzt über der Navigationsleiste angezeigt.'],
    },
  },
};

export function localizedRelease(release: ReleaseEntry, locale: Locale): ReleaseEntry {
  const copy = RELEASE_COPY[locale][release.version] ?? RELEASE_COPY.es[release.version];
  return copy
    ? { ...release, summary: copy.summary, added: copy.added, changed: copy.changed, fixed: copy.fixed }
    : release;
}

const EXERCISE_SUFFIX: Record<Locale, 'Es' | 'En' | 'De'> = {
  es: 'Es',
  en: 'En',
  de: 'De',
};

export interface LocalizedExerciseFields {
  name: string;
  description: string;
  instructions: string[];
  tips: string[];
}

export function exerciseText<
  T extends {
    nameEs: string;
    nameEn: string;
    nameDe: string;
    descriptionEs: string;
    descriptionEn: string;
    descriptionDe: string;
    instructionsEs: string[];
    instructionsEn: string[];
    instructionsDe: string[];
    tipsEs: string[];
    tipsEn: string[];
    tipsDe: string[];
  },
>(ex: T, locale: Locale): LocalizedExerciseFields {
  const s = EXERCISE_SUFFIX[locale];
  return {
    name: ex[`name${s}`],
    description: ex[`description${s}`],
    instructions: ex[`instructions${s}`],
    tips: ex[`tips${s}`],
  };
}
