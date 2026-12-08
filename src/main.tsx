import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/noto-serif-jp/400.css';
import '@fontsource/noto-serif-jp/500.css';
import '@fontsource/plus-jakarta-sans/latin-400.css';
import '@fontsource/plus-jakarta-sans/latin-500.css';
import '@fontsource/plus-jakarta-sans/latin-600.css';
import '@fontsource/plus-jakarta-sans/latin-700.css';
import '@fontsource/plus-jakarta-sans/latin-800.css';
import { designSystemCss } from './design-system';
import './style.css';
import App from './App';
import { bootstrapAndroidPoc } from './android/bootstrap';
import { installWebBridge } from './web-bridge';
if (typeof __OBO_ANDROID_POC__ !== 'undefined' && __OBO_ANDROID_POC__) {
  bootstrapAndroidPoc();
} else if (!window.obo) {
  installWebBridge();
}
const tokens = document.createElement('style');
tokens.id = 'obo-design-tokens';
tokens.textContent = designSystemCss;
document.head.append(tokens);
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
