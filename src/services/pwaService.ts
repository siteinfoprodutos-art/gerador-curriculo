// AL Studio Tech — PWA Service (Installation, Offline & Service Worker lifecycle)

export interface PwaState {
  isInstalled: boolean;
  canInstall: boolean;
  isIos: boolean;
  isStandalone: boolean;
  isOnline: boolean;
  hasUpdate: boolean;
}

type PwaStateListener = (state: PwaState) => void;

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

class PwaManager {
  private deferredPrompt: BeforeInstallPromptEvent | null = null;
  private waitingWorker: ServiceWorker | null = null;
  private listeners: Set<PwaStateListener> = new Set();
  private state: PwaState = {
    isInstalled: false,
    canInstall: false,
    isIos: false,
    isStandalone: false,
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    hasUpdate: false,
  };

  constructor() {
    if (typeof window === 'undefined') return;

    this.checkInitialState();
    this.initEventListeners();
    this.registerServiceWorker();
  }

  private checkInitialState() {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as unknown as { standalone?: boolean }).standalone === true ||
      document.referrer.includes('android-app://');

    const isIos =
      /iphone|ipad|ipod/i.test(navigator.userAgent) &&
      !(window as unknown as { MSStream?: unknown }).MSStream;

    this.state = {
      ...this.state,
      isStandalone,
      isInstalled: isStandalone,
      isIos,
      isOnline: navigator.onLine,
    };
  }

  private initEventListeners() {
    // 1. Native beforeinstallprompt for Android, Chromium, Edge, Desktop Chrome
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e as BeforeInstallPromptEvent;
      this.updateState({
        canInstall: true,
        isInstalled: false,
      });
      console.log('[PWA] beforeinstallprompt captured');
    });

    // 2. appinstalled event
    window.addEventListener('appinstalled', () => {
      this.deferredPrompt = null;
      this.updateState({
        isInstalled: true,
        canInstall: false,
      });
      console.log('[PWA] App successfully installed');
    });

    // 3. Online/Offline events
    window.addEventListener('online', () => {
      this.updateState({ isOnline: true });
    });

    window.addEventListener('offline', () => {
      this.updateState({ isOnline: false });
    });

    // 4. Display mode change listener
    try {
      const matchMediaStandalone = window.matchMedia('(display-mode: standalone)');
      matchMediaStandalone.addEventListener('change', (e) => {
        this.updateState({
          isStandalone: e.matches,
          isInstalled: e.matches,
        });
      });
    } catch {
      // Fallback for older browsers
    }
  }

  private registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .then((registration) => {
          console.log('[PWA] Service Worker registered with scope:', registration.scope);

          // Check if an updated service worker is already waiting
          if (registration.waiting) {
            this.waitingWorker = registration.waiting;
            this.updateState({ hasUpdate: true });
          }

          // Listen for new service worker installation
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (!newWorker) return;

            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                // New update available
                this.waitingWorker = newWorker;
                this.updateState({ hasUpdate: true });
                console.log('[PWA] New version ready to activate');
              }
            });
          });
        })
        .catch((err) => {
          console.warn('[PWA] Service Worker registration failed:', err);
        });

      // Reload page when new service worker takes control
      let refreshing = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => {
        if (refreshing) return;
        refreshing = true;
        window.location.reload();
      });
    });
  }

  public getState(): PwaState {
    return { ...this.state };
  }

  public subscribe(listener: PwaStateListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  private updateState(partial: Partial<PwaState>) {
    this.state = { ...this.state, ...partial };
    this.notify();
  }

  private notify() {
    const current = this.getState();
    this.listeners.forEach((listener) => listener(current));
  }

  /**
   * Triggers the native installation prompt
   */
  public async promptInstall(): Promise<{ outcome: 'accepted' | 'dismissed' | 'unsupported' }> {
    if (!this.deferredPrompt) {
      return { outcome: 'unsupported' };
    }

    try {
      await this.deferredPrompt.prompt();
      const choice = await this.deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        this.updateState({ isInstalled: true, canInstall: false });
      }
      this.deferredPrompt = null;
      return { outcome: choice.outcome };
    } catch (err) {
      console.warn('[PWA] Install prompt error:', err);
      return { outcome: 'unsupported' };
    }
  }

  /**
   * Activates waiting service worker and reloads app safely
   */
  public updateApp(): void {
    if (this.waitingWorker) {
      this.waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
      window.location.reload();
    }
  }
}

export const pwaService = new PwaManager();
