import { useState, useEffect, useCallback } from 'react';
import { pwaService, PwaState } from '../services/pwaService';

const PWA_DISMISSED_KEY = 'al_pwa_install_banner_dismissed';

export function usePwa() {
  const [pwaState, setPwaState] = useState<PwaState>(() => pwaService.getState());
  const [isBannerDismissed, setIsBannerDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem(PWA_DISMISSED_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [showIosModal, setShowIosModal] = useState(false);
  const [showOfflineToast, setShowOfflineToast] = useState(false);
  const [offlineToastMessage, setOfflineToastMessage] = useState('');

  useEffect(() => {
    const unsubscribe = pwaService.subscribe((newState) => {
      setPwaState(newState);
    });
    return unsubscribe;
  }, []);

  // Monitor online/offline transitions for discrete feedback
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (!pwaState.isOnline) {
      setOfflineToastMessage('Você está offline. Suas alterações continuam sendo salvas no dispositivo.');
      setShowOfflineToast(true);
    } else if (pwaState.isOnline && offlineToastMessage.includes('offline')) {
      setOfflineToastMessage('Conexão restaurada.');
      setShowOfflineToast(true);
      timeoutId = setTimeout(() => {
        setShowOfflineToast(false);
        setOfflineToastMessage('');
      }, 3500);
    }
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [pwaState.isOnline]);

  const installApp = useCallback(async () => {
    if (pwaState.isIos && !pwaState.isStandalone) {
      setShowIosModal(true);
      return false;
    }

    if (pwaState.canInstall) {
      const result = await pwaService.promptInstall();
      return result.outcome === 'accepted';
    }

    // If browser doesn't offer prompt yet and user requested install, show iOS/browser guide
    setShowIosModal(true);
    return false;
  }, [pwaState.canInstall, pwaState.isIos, pwaState.isStandalone]);

  const updateApp = useCallback(() => {
    pwaService.updateApp();
  }, []);

  const dismissInstallBanner = useCallback(() => {
    setIsBannerDismissed(true);
    try {
      localStorage.setItem(PWA_DISMISSED_KEY, 'true');
    } catch {
      // Ignore localStorage errors
    }
  }, []);

  const resetInstallBannerDismissal = useCallback(() => {
    setIsBannerDismissed(false);
    try {
      localStorage.removeItem(PWA_DISMISSED_KEY);
    } catch {
      // Ignore
    }
  }, []);

  return {
    ...pwaState,
    isBannerDismissed,
    showIosModal,
    setShowIosModal,
    showOfflineToast,
    setShowOfflineToast,
    offlineToastMessage,
    installApp,
    updateApp,
    dismissInstallBanner,
    resetInstallBannerDismissal,
  };
}
