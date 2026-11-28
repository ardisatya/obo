import { readFileSync } from 'node:fs';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { prefersReducedMotion, scheduleDelayedFlag } from '../src/motion';
import { buildReaderSrcDoc } from '../src/Reader';
import { designSystemCss, themes } from '../src/design-system';

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('anti-flash delayed flag', () => {
  it('suppresses loading indicator for fast operations that cancel before delayMs', () => {
    vi.useFakeTimers();
    const updates: boolean[] = [];
    const cancel = scheduleDelayedFlag(true, 140, value => updates.push(value));
    vi.advanceTimersByTime(100);
    cancel();
    vi.advanceTimersByTime(200);
    expect(updates).toEqual([]);
  });

  it('reveals loading indicator once delayMs elapses and clears immediately when inactive', () => {
    vi.useFakeTimers();
    const updates: boolean[] = [];
    scheduleDelayedFlag(true, 140, value => updates.push(value));
    vi.advanceTimersByTime(139);
    expect(updates).toEqual([]);
    vi.advanceTimersByTime(1);
    expect(updates).toEqual([true]);

    scheduleDelayedFlag(false, 140, value => updates.push(value));
    expect(updates).toEqual([true, false]);
  });
});

describe('prefersReducedMotion helper', () => {
  it('reflects the media query and defaults safely when window is unavailable', () => {
    expect(prefersReducedMotion()).toBe(false);
    vi.stubGlobal('window', { matchMedia: () => ({ matches: true }) });
    expect(prefersReducedMotion()).toBe(true);
  });
});

describe('Reader pre-styled srcDoc', () => {
  it('embeds fonts, theme styles and mark styles before body while preserving strict scriptless CSP', () => {
    const darkBg = themes.dark['reader-bg'];
    const doc = buildReaderSrcDoc({
      html: '<h1 data-block="b0">第1章</h1><p data-block="b1">静かな夜。</p>',
      css: `html{background:${darkBg};color:${themes.dark['reader-ink']}}`,
      markCss: '::highlight(obo-saved-vocabulary){background-color:#244C41}',
      fontRules: '@font-face{font-family:"Noto Serif JP";src:url("file:///font.woff2")}',
    });
    expect(doc).toContain("script-src 'none'");
    expect(doc).toContain("default-src 'none'");
    expect(doc).toContain(`<style id="reader-fonts">@font-face`);
    expect(doc).toContain(`<style id="reader-style">html{background:${darkBg}`);
    expect(doc).toContain('<style id="reader-mark-style">::highlight(obo-saved-vocabulary)');
    expect(doc.indexOf('id="reader-style"')).toBeLessThan(doc.indexOf('<body>'));
    expect(doc).toContain('<h1 data-block="b0">第1章</h1>');
  });
});

describe('shared motion tokens and CSS contract', () => {
  it('exposes fluid motion tokens, directional/exit keyframes, ambient scenes, and reduced-motion overrides', () => {
    expect(designSystemCss).toContain('--duration-fluid:240ms');
    expect(designSystemCss).toContain('--ease-fluid:cubic-bezier(.22, 1, .36, 1)');
    expect(designSystemCss).toContain('--duration-ambient:520ms');

    const css = readFileSync('src/style.css', 'utf8');
    for (const keyframe of [
      'obo-fade-in',
      'obo-fade-out',
      'obo-popover-in',
      'obo-dialog-in',
      'obo-toast-in',
      'obo-slide-in-right',
      'obo-slide-in-left',
      'obo-step-in-forward',
      'obo-step-in-back',
      'obo-settings-in',
      'obo-settings-out',
      'obo-panel-reveal',
      'obo-panel-out',
    ]) {
      expect(css).toContain(`@keyframes ${keyframe}`);
    }
    expect(css).toContain('.app[data-scene="learn"]::before');
    expect(css).toContain('.sliding-pill');
    const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
    expect(reduced).toContain('transition: none !important');
    expect(reduced).toContain('animation: none !important');
    expect(reduced).toContain('.app::before, .app::after { transform: none !important; }');
    expect(reduced).toContain('animation: spin 2s linear infinite !important');
  });
});
