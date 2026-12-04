import { App as CapApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { installAndroidPocBridge } from './poc-bridge';
import './android-shell.css';

export function bootstrapAndroidPoc(): void {
  if (window.obo) return;
  if (!Capacitor.isNativePlatform() && !__OBO_ANDROID_POC__) return;

  installAndroidPocBridge();

  if (Capacitor.isNativePlatform()) {
    void CapApp.addListener('backButton', ({ canGoBack }) => {
      const appEl = document.querySelector<HTMLElement>('.app');
      const scene = appEl?.dataset.scene;
      const hasDialog = Boolean(document.querySelector('[role="dialog"]'));

      if (hasDialog || scene === 'settings') {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        return;
      }
      if (scene === 'reader') {
        const libBtn = document.querySelector<HTMLButtonElement>('.library-destination');
        if (libBtn) {
          libBtn.click();
          return;
        }
      }
      if (canGoBack) {
        window.history.back();
        return;
      }
      void CapApp.minimizeApp();
    });
  }
}
