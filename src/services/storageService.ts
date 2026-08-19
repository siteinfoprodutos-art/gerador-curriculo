import { ResumeData } from '../types/resume';
import { AppSettings } from '../types/settings';

const DB_NAME = 'al_studio_curriculo_db';
const DB_VERSION = 1;
const STORE_CURRICULO = 'curriculo';
const STORE_CONFIG = 'configuracoes';
const KEY_CURRENT_CURRICULO = 'current_resume';
const KEY_CURRENT_CONFIG = 'current_settings';

// Fallback local storage keys
const LS_CURRICULO_KEY = 'al_studio_resume_data';
const LS_CONFIG_KEY = 'al_studio_settings_data';

/**
 * Open or initialize IndexedDB
 */
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB não suportado neste ambiente.'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      if (!db.objectStoreNames.contains(STORE_CURRICULO)) {
        db.createObjectStore(STORE_CURRICULO);
      }

      if (!db.objectStoreNames.contains(STORE_CONFIG)) {
        db.createObjectStore(STORE_CONFIG);
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error || new Error('Erro ao abrir IndexedDB'));
    };
  });
}

/**
 * Salvar dados do currículo no IndexedDB (com fallback em localStorage)
 */
export async function salvarCurriculo(dados: ResumeData): Promise<void> {
  const dadosAtualizados: ResumeData = {
    ...dados,
    updatedAt: new Date().toISOString(),
  };

  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([STORE_CURRICULO], 'readwrite');
      const store = transaction.objectStore(STORE_CURRICULO);
      const request = store.put(dadosAtualizados, KEY_CURRENT_CURRICULO);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch {
    // Fallback seguro para localStorage
    try {
      localStorage.setItem(LS_CURRICULO_KEY, JSON.stringify(dadosAtualizados));
    } catch {
      // Falha silenciosa ou de cota
    }
  }
}

/**
 * Carregar dados do currículo salvos no IndexedDB
 */
export async function carregarCurriculo(): Promise<ResumeData | null> {
  try {
    const db = await openDB();
    const result = await new Promise<ResumeData | null>((resolve, reject) => {
      const transaction = db.transaction([STORE_CURRICULO], 'readonly');
      const store = transaction.objectStore(STORE_CURRICULO);
      const request = store.get(KEY_CURRENT_CURRICULO);

      request.onsuccess = () => {
        resolve(request.result || null);
      };
      request.onerror = () => reject(request.error);
    });

    if (result) return result;
  } catch {
    // Tentar fallback
  }

  try {
    const saved = localStorage.getItem(LS_CURRICULO_KEY);
    if (saved) {
      return JSON.parse(saved) as ResumeData;
    }
  } catch {
    // Ignorar erro
  }

  return null;
}

/**
 * Excluir dados do currículo do IndexedDB
 */
export async function excluirCurriculo(): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([STORE_CURRICULO], 'readwrite');
      const store = transaction.objectStore(STORE_CURRICULO);
      const request = store.delete(KEY_CURRENT_CURRICULO);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch {
    // Fallback
  }

  try {
    localStorage.removeItem(LS_CURRICULO_KEY);
  } catch {
    // Ignorar
  }
}

/**
 * Salvar configurações do aplicativo
 */
export async function salvarConfiguracoes(config: AppSettings): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([STORE_CONFIG], 'readwrite');
      const store = transaction.objectStore(STORE_CONFIG);
      const request = store.put(config, KEY_CURRENT_CONFIG);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  } catch {
    // Fallback
    try {
      localStorage.setItem(LS_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Ignorar
    }
  }
}

/**
 * Carregar configurações do aplicativo
 */
export async function carregarConfiguracoes(): Promise<AppSettings | null> {
  try {
    const db = await openDB();
    const result = await new Promise<AppSettings | null>((resolve, reject) => {
      const transaction = db.transaction([STORE_CONFIG], 'readonly');
      const store = transaction.objectStore(STORE_CONFIG);
      const request = store.get(KEY_CURRENT_CONFIG);

      request.onsuccess = () => {
        resolve(request.result || null);
      };
      request.onerror = () => reject(request.error);
    });

    if (result) return result;
  } catch {
    // Tentar fallback
  }

  try {
    const saved = localStorage.getItem(LS_CONFIG_KEY);
    if (saved) {
      return JSON.parse(saved) as AppSettings;
    }
  } catch {
    // Ignorar
  }

  return null;
}

/**
 * Limpar todos os dados armazenados localmente
 */
export async function resetarDados(): Promise<void> {
  await excluirCurriculo();
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const transaction = db.transaction([STORE_CURRICULO, STORE_CONFIG], 'readwrite');
      transaction.objectStore(STORE_CURRICULO).clear();
      transaction.objectStore(STORE_CONFIG).clear();
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  } catch {
    // Fallback
  }

  try {
    localStorage.removeItem(LS_CURRICULO_KEY);
    localStorage.removeItem(LS_CONFIG_KEY);
  } catch {
    // Ignorar
  }
}

const LS_ONBOARDING_COMPLETED_KEY = 'al_studio_onboarding_completed';

/**
 * Verifica se o usuário já completou o onboarding
 */
export function isOnboardingCompleted(): boolean {
  try {
    return localStorage.getItem(LS_ONBOARDING_COMPLETED_KEY) === 'true';
  } catch {
    return false;
  }
}

/**
 * Marca o onboarding como concluído ou pendente
 */
export function setOnboardingCompleted(completed: boolean): void {
  try {
    localStorage.setItem(LS_ONBOARDING_COMPLETED_KEY, completed ? 'true' : 'false');
  } catch {
    // Ignorar
  }
}

