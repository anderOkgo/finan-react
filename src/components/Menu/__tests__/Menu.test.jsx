import { vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Menu from '../Menu';
import GlobalContext from '../../../contexts/GlobalContext';

vi.mock('../../../services/auth.service', () => ({
  default: { logout: vi.fn() },
}));
import AuthService from '../../../services/auth.service';

const t = (key) => key;

const baseContext = {
  init: true,
  setInit: vi.fn(),
  proc: false,
  toggleDarkMode: vi.fn(),
  saveThemeAsDefault: vi.fn(),
  restoreThemeDefault: vi.fn(),
  boot: vi.fn(),
  username: undefined,
  t,
};

const renderMenu = (contextOverrides = {}) =>
  render(
    <GlobalContext.Provider value={{ ...baseContext, ...contextOverrides }}>
      <Menu />
    </GlobalContext.Provider>
  );

beforeEach(() => {
  vi.clearAllMocks();
  localStorage.clear();
  vi.spyOn(window, 'alert').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('Menu', () => {
  it('shows the login link and hides logout when logged out', () => {
    renderMenu({ username: undefined });
    expect(screen.getByText('login')).toBeInTheDocument();
    expect(screen.queryByText('logout')).not.toBeInTheDocument();
  });

  it('shows the logout link and hides login when logged in', () => {
    renderMenu({ username: 'alice' });
    expect(screen.getByText('logout')).toBeInTheDocument();
    expect(screen.queryByText('login')).not.toBeInTheDocument();
  });

  it('shows Cyfer only with a session, and hides it on logout (M1-M3)', () => {
    const { unmount } = renderMenu({ username: undefined });
    expect(screen.queryByText('cyfer')).not.toBeInTheDocument();
    expect(screen.getByText('animecreamApp')).toHaveAttribute('href', 'https://animecream.com/');
    unmount();

    renderMenu({ username: 'alice' });
    expect(screen.getByText('cyfer')).toHaveAttribute('href', 'https://cyfer.animecream.com/');
    fireEvent.click(screen.getByText('logout'));
    expect(screen.queryByText('cyfer')).not.toBeInTheDocument();
    expect(screen.getByText('animecreamApp')).toBeInTheDocument();
  });

  it('boots and toggles dark mode when the status icon is clicked', () => {
    const boot = vi.fn();
    const toggleDarkMode = vi.fn();
    const { container } = renderMenu({ boot, toggleDarkMode });

    fireEvent.click(container.querySelector('.icon-activity'));
    expect(boot).toHaveBeenCalledTimes(1);
    expect(toggleDarkMode).toHaveBeenCalledTimes(1);
  });

  it('saves the theme as default on first double-click (no stored preference)', () => {
    const saveThemeAsDefault = vi.fn();
    const { container } = renderMenu({ saveThemeAsDefault });

    fireEvent.doubleClick(container.querySelector('.icon-activity'));
    expect(saveThemeAsDefault).toHaveBeenCalledTimes(1);
    expect(window.alert).toHaveBeenCalled();
  });

  it('restores the system default theme on double-click when a preference is stored', () => {
    localStorage.setItem('themePreference', 'dark');
    const restoreThemeDefault = vi.fn();
    const { container } = renderMenu({ restoreThemeDefault });

    fireEvent.doubleClick(container.querySelector('.icon-activity'));
    expect(restoreThemeDefault).toHaveBeenCalledTimes(1);
  });

  it('logs out, marks init, and closes the mobile menu on logout click', () => {
    const setInit = vi.fn();
    renderMenu({ username: 'alice', setInit });

    fireEvent.click(screen.getByText('logout'));

    expect(AuthService.logout).toHaveBeenCalledTimes(1);
    expect(setInit).toHaveBeenCalled();
    expect(document.getElementById('checkbox_toggle').checked).toBe(false);
  });

  it('uses plain-text alerts and label when the keys are not translated', () => {
    const { container } = renderMenu({ t: () => '' });
    const icon = container.querySelector('.icon-activity');
    fireEvent.doubleClick(icon);
    expect(window.alert).toHaveBeenCalledWith('Theme: User Default');
    localStorage.setItem('themePreference', 'dark');
    fireEvent.doubleClick(icon);
    expect(window.alert).toHaveBeenCalledWith('Theme: System Default');
    expect(container.querySelector('.hamburger')).toHaveAttribute('aria-label', 'Menu');
  });

  it('closes the open menu on a click outside it, and keeps it open on a click inside', () => {
    renderMenu();
    const toggle = document.getElementById('checkbox_toggle');
    toggle.checked = true;
    fireEvent.click(screen.getByText('animecreamApp'));
    expect(toggle.checked).toBe(true);
    const outside = document.createElement('div');
    document.body.appendChild(outside);
    fireEvent.click(outside);
    expect(toggle.checked).toBe(false);
    outside.remove();
  });

  it('stops listening for outside clicks once unmounted', () => {
    const { unmount } = renderMenu();
    unmount();
    expect(() => fireEvent.click(document.body)).not.toThrow();
  });
});
