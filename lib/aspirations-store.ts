import {
  AspirationItem,
  INITIAL_ASPIRATIONS,
} from './portal-data';
import {
  AspirationInput,
  createAspirationRecord,
} from './portal-logic';

const STORAGE_KEY = 'dpm_unusantara_aspirations_v1';
const ASPIRATIONS_EVENT = 'dpm-aspirations-updated';

let cachedRawAspirations: string | null = null;
let cachedParsedAspirations: AspirationItem[] = INITIAL_ASPIRATIONS;

function normalizeLegacyItems(items: AspirationItem[]): AspirationItem[] {
  return items.map((item) => {
    const rawStatus = item.status as string;
    if (rawStatus === 'Dalam Kajian Komisi') {
      return { ...item, status: 'Dikaji Komisi' };
    }
    return item;
  });
}

export function subscribeAspirations(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(ASPIRATIONS_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(ASPIRATIONS_EVENT, callback);
  };
}

export function getAspirationsSnapshot(): AspirationItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRawAspirations = null;
      cachedParsedAspirations = INITIAL_ASPIRATIONS;
      return INITIAL_ASPIRATIONS;
    }
    if (raw === cachedRawAspirations) {
      return cachedParsedAspirations;
    }
    const parsed = JSON.parse(raw) as AspirationItem[];
    if (Array.isArray(parsed) && parsed.length >= INITIAL_ASPIRATIONS.length) {
      cachedRawAspirations = raw;
      cachedParsedAspirations = normalizeLegacyItems(parsed);
      return cachedParsedAspirations;
    }
  } catch {
    // Ignore storage read errors in restricted environments
  }
  return INITIAL_ASPIRATIONS;
}

export function getServerAspirationsSnapshot(): AspirationItem[] {
  return INITIAL_ASPIRATIONS;
}

export function saveNewAspiration(
  input: AspirationInput,
  currentList: AspirationItem[]
): AspirationItem {
  const todayFormatted = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  const newItem = createAspirationRecord(input, currentList, todayFormatted);
  const updatedList = [newItem, ...currentList];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));
    window.dispatchEvent(new Event(ASPIRATIONS_EVENT));
  } catch {
    // Ignore storage write errors
  }
  return newItem;
}
