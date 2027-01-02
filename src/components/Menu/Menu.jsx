import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './Menu.css';
import AuthService from '../../services/auth.service';
import Status from '../Status/Status';
import { useContext } from 'react';
import GlobalContext from '../../contexts/GlobalContext';

const Menu = () => {
  const { init, setInit, proc, toggleDarkMode, saveThemeAsDefault, restoreThemeDefault, boot, username, t } =
    useContext(GlobalContext);
  const [currentUser, setCurrentUser] = useState(undefined);

  // Update currentUser whenever username changes
  useEffect(() => {
    setCurrentUser(username);
  }, [username]);

  const handleStatusClick = () => {
    boot();
    toggleDarkMode();
  };

  const handleThemeDoubleClick = () => {
    // Verificar si hay una preferencia guardada
    const hasStoredPreference = localStorage.getItem('themePreference') !== null;

    if (hasStoredPreference) {
      // Si hay preferencia guardada, restaurar el default del sistema
      restoreThemeDefault();
      alert(t('themeSystemDefault') || 'Theme: System Default');
    } else {
      // Si no hay preferencia guardada, guardar la actual como default
      saveThemeAsDefault();
      alert(t('themeUserDefault') || 'Theme: User Default');
    }
  };

  const handleLogout = () => {
    AuthService.logout();
    setInit(Date.now());
    checkboxRef.current.checked = false;
    setCurrentUser(undefined);
  };

  const title = t('finanzTitle'); // Use translation for the title

  const menuItems = [
    { label: t('animecreamApp'), url: 'https://animecream.com/' },
    { label: t('cyfer'), url: 'https://cyfer.animecream.com/', isSessionNeeded: true },
    {
      label: t('userSession'),
      url: '#',
      child: [
        { isSessionNeeded: false, label: t('login'), url: '#' },
        { isSessionNeeded: true, label: t('logout'), url: '#', trigger: handleLogout },
      ],
    },
  ];

  // Same rule as animecream-react's Menu (SPEC §2.1, v0.13)
  const visibleItems = menuItems.filter((menuItem) => !menuItem.isSessionNeeded || currentUser);

  const checkboxRef = useRef(null);

  // A layout effect: on unmount React removes this listener before it detaches the checkbox ref, so
  // the ref is always set whenever the listener can run.
  useLayoutEffect(() => {
    const handleClick = (e) => {
      // El label .hamburger ya alterna el checkbox; solo cerrar al clic fuera
      if (e.target.closest('.hamburger') || e.target.closest('.navbar') !== null) {
        return;
      }
      checkboxRef.current.checked = false;
    };

    document.addEventListener('click', handleClick);

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [init]);

  return (
    <nav className="navbar">
      <div className="nav-links">
        <input type="checkbox" id="checkbox_toggle" ref={checkboxRef} />
        <label htmlFor="checkbox_toggle" className="hamburger" aria-label={t('menu') || 'Menu'}>
          <span className="hamb-line"></span>
        </label>
        <ul className="menu">
          {visibleItems.map((menuItem, index) => (
            <React.Fragment key={index}>
              {menuItem.child ? (
                <>
                  <li key={menuItem.label} className="services">
                    <a href={menuItem.url}>{menuItem.label}</a>
                    <ul className="dropdown">
                      {menuItem.child.map((subMenu) =>
                        subMenu.isSessionNeeded === true && currentUser ? (
                          <li key={subMenu.label}>
                            <a href={subMenu.url} onClick={subMenu.trigger}>
                              {subMenu.label}
                            </a>
                          </li>
                        ) : (
                          !subMenu.isSessionNeeded &&
                          !currentUser && (
                            <li key={subMenu.label}>
                              <a href={subMenu.url} onClick={subMenu?.trigger}>
                                {subMenu.label}
                              </a>
                            </li>
                          )
                        )
                      )}
                    </ul>
                  </li>
                </>
              ) : (
                <li key={menuItem.label}>
                  <a href={menuItem.url}>{menuItem.label}</a>
                </li>
              )}
            </React.Fragment>
          ))}
        </ul>
      </div>
      <div className="logo insetshadow">
        <span className="icon-activity" onClick={handleStatusClick} onDoubleClick={handleThemeDoubleClick}>
          <Status {...{ init, proc }} />
        </span>
        <a href="/" style={{ textDecoration: 'none', color: 'inherit' }}>{title}</a>
      </div>
    </nav>
  );
};

export default Menu;
