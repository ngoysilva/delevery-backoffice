/**
 * Validation des formulaires backoffice (champs obligatoires, formats).
 * Afficher les erreurs via toast (react-toastify).
 */

export type FieldRule = { value: unknown; label: string };

/** Retourne le libellé du premier champ obligatoire vide, ou null si tout est rempli. */
export function getFirstMissingRequired(fields: FieldRule[]): string | null {
  for (const { value, label } of fields) {
    if (value === undefined || value === null) return label;
    if (typeof value === 'string' && value.trim() === '') return label;
    if (Array.isArray(value) && value.length === 0) return label;
    if (Array.isArray(value) && value.every((v) => v === undefined || v === null || (typeof v === 'string' && v.trim() === ''))) return label;
  }
  return null;
}

/** Formats supportés pour la validation et le blocage de saisie */
export type InputFormat = 'text' | 'number' | 'phone' | 'countryCode' | 'textAndNumbers';

const TEXT_REGEX = /^[\p{L}\p{N}\s\-'%.]*$/u;
const TEXT_AND_NUMBERS_REGEX = /^[\p{L}\p{N}\s\-'%.,]*$/u;
const PHONE_REGEX = /^\+\d{10,15}$/;
const COUNTRY_CODE_REGEX = /^\+\d{1,4}$/;

/** Vérifie si une valeur respecte le format. */
export function validateFormat(
  value: string,
  format: InputFormat
): { valid: boolean; message?: string } {
  if (!value) return { valid: true };
  switch (format) {
    case 'text':
      if (!TEXT_REGEX.test(value)) return { valid: false, message: 'Ce champ n\'accepte que des lettres, espaces et quelques signes (- \' % .).' };
      break;
    case 'textAndNumbers':
      if (!TEXT_AND_NUMBERS_REGEX.test(value)) return { valid: false, message: 'Ce champ n\'accepte que des lettres, chiffres et espaces (pas de signes spéciaux).' };
      break;
    case 'number':
      if (!/^\d*\.?\d*$/.test(value)) return { valid: false, message: 'Ce champ n\'accepte que des chiffres.' };
      break;
    case 'phone':
      if (!PHONE_REGEX.test(value)) return { valid: false, message: 'Le téléphone doit commencer par + suivi de 10 à 15 chiffres (ex: +243991234567).' };
      break;
    case 'countryCode':
      if (!COUNTRY_CODE_REGEX.test(value)) return { valid: false, message: 'Le code pays doit être + suivi de 1 à 4 chiffres (ex: +243).' };
      break;
  }
  return { valid: true };
}

/** Caractères autorisés par format (pour bloquer la saisie). */
function getAllowedPattern(format: InputFormat): RegExp | null {
  switch (format) {
    case 'text':
      return /[\p{L}\p{N}\s\-'%.]/u;
    case 'textAndNumbers':
      return /[\p{L}\p{N}\s\-'%.,]/u;
    case 'number':
      return /[\d.]/;
    case 'phone':
      return null;
    case 'countryCode':
      return null;
    default:
      return null;
  }
}

/** Gestionnaire onKeyDown pour bloquer les caractères non autorisés et afficher un toast. */
export function createKeyDownHandler(
  format: InputFormat,
  showToast: (msg: string) => void
): (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => void {
  const pattern = getAllowedPattern(format);
  return (e: React.KeyboardEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (e.key === 'Backspace' || e.key === 'Delete' || e.key === 'Tab' || e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') return;
    if (e.ctrlKey || e.metaKey) {
      if (['a', 'c', 'v', 'x'].includes(e.key.toLowerCase())) return;
    }
    if (e.key.length === 1) {
      if (format === 'phone') {
        const target = e.target as HTMLInputElement;
        const current = target.value || '';
        if (current.startsWith('+')) {
          if (!/\d/.test(e.key)) {
            e.preventDefault();
            showToast('Le téléphone ne doit contenir que + au début puis des chiffres (10 à 15).');
          }
        } else {
          if (e.key !== '+') {
            e.preventDefault();
            showToast('Le téléphone doit commencer par + (ex: +243991234567).');
          }
        }
        return;
      }
      if (format === 'countryCode') {
        const target = e.target as HTMLInputElement;
        const current = target.value || '';
        if (current.startsWith('+')) {
          if (!/\d/.test(e.key)) {
            e.preventDefault();
            showToast('Le code pays : + suivi de 1 à 4 chiffres uniquement.');
          }
        } else {
          if (e.key !== '+') {
            e.preventDefault();
            showToast('Le code pays doit commencer par + (ex: +243).');
          }
        }
        return;
      }
      if (pattern && !pattern.test(e.key)) {
        e.preventDefault();
        const msg = format === 'number' ? 'Seuls les chiffres sont autorisés.' : 'Caractères spéciaux non autorisés dans ce champ.';
        showToast(msg);
      }
    }
  };
}

/** Gestionnaire onChange pour champs numériques : ne garder que chiffres et un point décimal. */
export function handleNumberChange(
  currentValue: string,
  e: React.ChangeEvent<HTMLInputElement>,
  onChange: (value: string) => void,
  showToast: (msg: string) => void
): void {
  const v = e.target.value;
  if (/^[\d.]*$/.test(v)) {
    onChange(v);
  } else {
    showToast('Seuls les chiffres et le point décimal sont autorisés.');
  }
}
