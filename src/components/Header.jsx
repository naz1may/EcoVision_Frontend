// src/components/Header.jsx

import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MemoryStorage } from '../api/axios';

const translations = {
  ru: {
    home: 'Главная',
    analysis: 'ИИ-анализ',
    dashboard: 'Панель',
    services: 'Услуги',
    request: 'Заявка',
    about: 'О проекте',

    login: 'Войти',
    register: 'Регистрация',
    profile: 'Мой профиль',
    logout: 'Выйти',

    logoSubtitle: 'Городской ИИ-мониторинг',

    notifications: 'Эко-уведомления',
    noNotifications: 'Нет новых уведомлений',
    unread: 'непрочитанных',

    notificationWaste: 'ИИ обнаружил возможную зону загрязнения',
    notificationTree: 'Анализ дерева завершён: требуется проверка',
    notificationReport: 'Сформирован новый экологический отчёт',

    time10Min: '10 мин назад',
    time1Hour: '1 час назад',
    time2Hours: '2 часа назад',

    openMenu: 'Открыть меню',
    closeMenu: 'Закрыть меню',
    openNotifications: 'Открыть уведомления',
    openProfile: 'Открыть профиль',
    navigationLabel: 'Навигация EcoVision',

    userFallback: 'Пользователь'
  },

  en: {
    home: 'Home',
    analysis: 'AI Analysis',
    dashboard: 'Dashboard',
    services: 'Services',
    request: 'Request',
    about: 'About',

    login: 'Login',
    register: 'Register',
    profile: 'My Profile',
    logout: 'Logout',

    logoSubtitle: 'Urban AI Monitoring',

    notifications: 'Eco Alerts',
    noNotifications: 'No new alerts',
    unread: 'unread',

    notificationWaste: 'AI detected a possible pollution zone',
    notificationTree: 'Tree analysis completed: review required',
    notificationReport: 'New environmental report generated',

    time10Min: '10 min ago',
    time1Hour: '1 hour ago',
    time2Hours: '2 hours ago',

    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    openNotifications: 'Open notifications',
    openProfile: 'Open profile',
    navigationLabel: 'EcoVision navigation',

    userFallback: 'User'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const Header = ({ lang = 'ru', setLang, onOpenRegister, onOpenLogin }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const navItems = [
    {
      id: 'home',
      label: t.home,
      href: '/'
    },
    {
      id: 'analysis',
      label: t.analysis,
      path: '/analysis'
    },
    {
      id: 'dashboard',
      label: t.dashboard,
      path: '/dashboard'
    },
    {
      id: 'services',
      label: t.services,
      hash: 'services'
    },
    {
      id: 'drone-request',
      label: t.request,
      path: '/drone-request'
    },
    {
      id: 'about',
      label: t.about,
      hash: 'about'
    }
  ];

  const initialNotifications = [
    {
      id: 1,
      icon: '♻️',
      text: t.notificationWaste,
      time: t.time10Min,
      read: false
    },
    {
      id: 2,
      icon: '🌳',
      text: t.notificationTree,
      time: t.time1Hour,
      read: false
    },
    {
      id: 3,
      icon: '📍',
      text: t.notificationReport,
      time: t.time2Hours,
      read: true
    }
  ];

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState(initialNotifications);

  useEffect(() => {
    setNotifications((prevNotifications) => {
      const readStateById = prevNotifications.reduce((acc, notification) => {
        acc[notification.id] = notification.read;
        return acc;
      }, {});

      return [
        {
          id: 1,
          icon: '♻️',
          text: t.notificationWaste,
          time: t.time10Min,
          read: readStateById[1] ?? false
        },
        {
          id: 2,
          icon: '🌳',
          text: t.notificationTree,
          time: t.time1Hour,
          read: readStateById[2] ?? false
        },
        {
          id: 3,
          icon: '📍',
          text: t.notificationReport,
          time: t.time2Hours,
          read: readStateById[3] ?? true
        }
      ];
    });
  }, [
    currentLang,
    t.notificationWaste,
    t.notificationTree,
    t.notificationReport,
    t.time10Min,
    t.time1Hour,
    t.time2Hours
  ]);

  const closeMenus = () => {
    setIsMenuOpen(false);
    setShowProfileDropdown(false);
    setShowNotifications(false);
  };

  const getStoredUser = () => {
    try {
      return MemoryStorage.getUser();
    } catch (error) {
      console.warn('EcoVision Header: не удалось получить пользователя', error);
      return null;
    }
  };

  const scrollToSection = (sectionId) => {
    if (sectionId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
      return;
    }

    const element = document.getElementById(sectionId);

    if (!element) {
      return;
    }

    const headerOffset = 82;
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const checkUser = () => {
      const currentUser = getStoredUser();
      setUser(currentUser || null);
    };

    const handleClickOutside = (event) => {
      const target = event.target;

      if (!(target instanceof Element)) {
        return;
      }

      const clickedInsideNotifications = target.closest('.ecovision-notifications');
      const clickedInsideProfile = target.closest('.ecovision-profile');

      if (!clickedInsideNotifications && !clickedInsideProfile) {
        setShowNotifications(false);
        setShowProfileDropdown(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        closeMenus();
      }
    };

    checkUser();

    window.addEventListener('storage', checkUser);
    window.addEventListener('user-login', checkUser);
    window.addEventListener('user-logout', checkUser);
    window.addEventListener('auth-changed', checkUser);

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('storage', checkUser);
      window.removeEventListener('user-login', checkUser);
      window.removeEventListener('user-logout', checkUser);
      window.removeEventListener('auth-changed', checkUser);

      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (!location.hash) {
      return;
    }

    const sectionId = decodeURIComponent(location.hash.replace('#', ''));

    const timerId = window.setTimeout(() => {
      scrollToSection(sectionId);
    }, 80);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [location.pathname, location.hash]);

  const getNavHref = (item) => {
    if (item.id === 'home') {
      return '/';
    }

    if (item.path) {
      return item.path;
    }

    return `/#${item.hash}`;
  };

  const isActiveItem = (item) => {
    if (item.id === 'home') {
      return location.pathname === '/' && !location.hash;
    }

    if (item.path) {
      return location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);
    }

    return location.pathname === '/' && location.hash === `#${item.hash}`;
  };

  const handleNavClick = (item, event) => {
    event.preventDefault();
    closeMenus();

    if (item.id === 'home') {
      if (location.pathname !== '/') {
        navigate('/');
        window.requestAnimationFrame(() => scrollToSection('home'));
      } else {
        scrollToSection('home');
      }

      return;
    }

    if (item.path) {
      navigate(item.path);
      return;
    }

    const targetHash = item.hash || item.id;

    if (location.pathname === '/' && location.hash === `#${targetHash}`) {
      scrollToSection(targetHash);
      return;
    }

    navigate(`/#${targetHash}`);
  };

  const handleLanguageChange = (nextLang) => {
    if (typeof setLang === 'function') {
      setLang(nextLang);
    }

    try {
      localStorage.setItem('appLang', nextLang);
    } catch (error) {
      console.warn('EcoVision Header: не удалось сохранить язык', error);
    }
  };

  const handleOpenLogin = () => {
    closeMenus();

    if (typeof onOpenLogin === 'function') {
      onOpenLogin();
      return;
    }

    navigate('/login');
  };

  const handleOpenRegister = () => {
    closeMenus();

    if (typeof onOpenRegister === 'function') {
      onOpenRegister();
      return;
    }

    navigate('/register');
  };

  const handleLogout = () => {
    try {
      MemoryStorage.clear();
    } catch (error) {
      console.warn('EcoVision Header: не удалось очистить сессию', error);
    }

    setUser(null);
    closeMenus();
    navigate('/');
  };

  const markNotificationAsRead = (id) => {
    setNotifications((prevNotifications) => {
      return prevNotifications.map((notification) => {
        if (notification.id !== id) {
          return notification;
        }

        return {
          ...notification,
          read: true
        };
      });
    });
  };

  const unreadCount = notifications.filter((notification) => !notification.read).length;

  return (
    <header className="ecovision-header">
      <div className="ecovision-header__container">
        <Link
          to="/"
          className="ecovision-logo"
          onClick={(event) => handleNavClick(navItems[0], event)}
          aria-label="EcoVision"
        >
          

          <span className="ecovision-logo__text">
            <span className="ecovision-logo__name">EcoVision</span>
            <span className="ecovision-logo__subtitle">{t.logoSubtitle}</span>
          </span>
        </Link>

        <button
          type="button"
          className={`ecovision-burger ${isMenuOpen ? 'is-active' : ''}`}
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav
          className={`ecovision-nav ${isMenuOpen ? 'is-open' : ''}`}
          aria-label={t.navigationLabel}
        >
          <ul className="ecovision-nav__list">
            {navItems.map((item) => (
              <li key={item.id} className="ecovision-nav__item">
                <a
                  href={getNavHref(item)}
                  className={`ecovision-nav__link ${isActiveItem(item) ? 'is-active' : ''}`}
                  onClick={(event) => handleNavClick(item, event)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ecovision-header__right">
          <div className="ecovision-lang">
            <button
              type="button"
              className={`ecovision-lang__btn ${currentLang === 'ru' ? 'is-active' : ''}`}
              onClick={() => handleLanguageChange('ru')}
            >
              RU
            </button>

            <button
              type="button"
              className={`ecovision-lang__btn ${currentLang === 'en' ? 'is-active' : ''}`}
              onClick={() => handleLanguageChange('en')}
            >
              EN
            </button>
          </div>

          {user && (
            <div className="ecovision-notifications">
              <button
                type="button"
                className="ecovision-icon-btn"
                onClick={(event) => {
                  event.stopPropagation();
                  setShowNotifications((prev) => !prev);
                  setShowProfileDropdown(false);
                }}
                aria-label={t.openNotifications}
                aria-expanded={showNotifications}
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"></path>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                </svg>

                {unreadCount > 0 && (
                  <span className="ecovision-icon-btn__badge">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="ecovision-dropdown ecovision-notifications__dropdown">
                  <div className="ecovision-dropdown__header">
                    <strong>{t.notifications}</strong>

                    {unreadCount > 0 && (
                      <span>
                        {unreadCount} {t.unread}
                      </span>
                    )}
                  </div>

                  <div className="ecovision-notifications__list">
                    {notifications.length > 0 ? (
                      notifications.map((notification) => (
                        <button
                          type="button"
                          key={notification.id}
                          className={`ecovision-notification ${notification.read ? '' : 'is-unread'}`}
                          onClick={() => markNotificationAsRead(notification.id)}
                        >
                          <span className="ecovision-notification__icon">
                            {notification.icon}
                          </span>

                          <span className="ecovision-notification__content">
                            <span className="ecovision-notification__text">
                              {notification.text}
                            </span>

                            <span className="ecovision-notification__time">
                              {notification.time}
                            </span>
                          </span>

                          {!notification.read && (
                            <span className="ecovision-notification__dot"></span>
                          )}
                        </button>
                      ))
                    ) : (
                      <div className="ecovision-empty-state">
                        {t.noNotifications}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {!user ? (
            <div className="ecovision-auth">
              <button
                type="button"
                className="ecovision-auth__btn ecovision-auth__btn--ghost"
                onClick={handleOpenLogin}
              >
                {t.login}
              </button>

              <button
                type="button"
                className="ecovision-auth__btn ecovision-auth__btn--primary"
                onClick={handleOpenRegister}
              >
                {t.register}
              </button>
            </div>
          ) : (
            <div className="ecovision-profile">
              <button
                type="button"
                className="ecovision-profile__btn"
                onClick={(event) => {
                  event.stopPropagation();
                  setShowProfileDropdown((prev) => !prev);
                  setShowNotifications(false);
                }}
                aria-label={t.openProfile}
                aria-expanded={showProfileDropdown}
              >
                <span className="ecovision-profile__avatar">
                  {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                </span>

                <span className="ecovision-profile__name">
                  {user?.name || t.userFallback}
                </span>

                <span className="ecovision-profile__arrow">
                  {showProfileDropdown ? '▲' : '▼'}
                </span>
              </button>

              {showProfileDropdown && (
                <div className="ecovision-dropdown ecovision-profile__dropdown">
                  <Link
                    to="/profile"
                    className="ecovision-dropdown__item"
                    onClick={closeMenus}
                  >
                    <span>👤</span>
                    {t.profile}
                  </Link>

                  <button
                    type="button"
                    className="ecovision-dropdown__item ecovision-dropdown__item--danger"
                    onClick={handleLogout}
                  >
                    <span>↪</span>
                    {t.logout}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        .ecovision-header {
          --eco-bg: #061713;
          --eco-bg-light: #0b2721;
          --eco-border: rgba(255, 255, 255, 0.14);
          --eco-text: #f4fffb;
          --eco-muted: rgba(244, 255, 251, 0.68);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-danger: #ef4444;

          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background:
            radial-gradient(circle at top left, rgba(46, 229, 157, 0.16), transparent 34%),
            linear-gradient(90deg, rgba(6, 23, 19, 0.96), rgba(8, 35, 30, 0.96));
          border-bottom: 1px solid var(--eco-border);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.22);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
        }

        .ecovision-header__container {
          width: min(1240px, 100%);
          height: 74px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 18px;
        }

        .ecovision-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          color: var(--eco-text);
          min-width: 220px;
        }

        .ecovision-logo__icon {
          width: 44px;
          height: 44px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(46, 229, 157, 0.95), rgba(54, 214, 255, 0.85));
          box-shadow: 0 12px 28px rgba(46, 229, 157, 0.22);
          font-size: 24px;
        }

        .ecovision-logo__text {
          display: flex;
          flex-direction: column;
          line-height: 1.05;
        }

        .ecovision-logo__name {
          font-size: 22px;
          font-weight: 800;
          letter-spacing: -0.03em;
        }

        .ecovision-logo__subtitle {
          margin-top: 4px;
          color: var(--eco-muted);
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          flex: 1;
        }

        .ecovision-nav__list {
          display: flex;
          align-items: center;
          justify-content: center;
          list-style: none;
          gap: 8px;
          margin: 0;
          padding: 0;
        }

        .ecovision-nav__link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 38px;
          padding: 9px 13px;
          border-radius: 999px;
          color: var(--eco-muted);
          text-decoration: none;
          font-size: 14px;
          font-weight: 650;
          transition:
            color 0.22s ease,
            background 0.22s ease,
            transform 0.22s ease;
        }

        .ecovision-nav__link:hover {
          color: var(--eco-text);
          background: rgba(255, 255, 255, 0.08);
          transform: translateY(-1px);
        }

        .ecovision-nav__link.is-active {
          color: #071713;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          box-shadow: 0 10px 24px rgba(46, 229, 157, 0.22);
        }

        .ecovision-header__right {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 12px;
          min-width: fit-content;
        }

        .ecovision-lang {
          display: flex;
          align-items: center;
          padding: 4px;
          gap: 2px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
        }

        .ecovision-lang__btn {
          border: none;
          border-radius: 999px;
          background: transparent;
          color: var(--eco-muted);
          padding: 6px 9px;
          cursor: pointer;
          font-size: 12px;
          font-weight: 800;
          transition:
            background 0.2s ease,
            color 0.2s ease;
        }

        .ecovision-lang__btn:hover {
          color: var(--eco-text);
        }

        .ecovision-lang__btn.is-active {
          background: var(--eco-accent);
          color: #061713;
        }

        .ecovision-auth {
          display: flex;
          align-items: center;
          gap: 9px;
        }

        .ecovision-auth__btn {
          border: none;
          border-radius: 999px;
          padding: 10px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 750;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease;
        }

        .ecovision-auth__btn:hover {
          transform: translateY(-1px);
        }

        .ecovision-auth__btn--ghost {
          color: var(--eco-text);
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid var(--eco-border);
        }

        .ecovision-auth__btn--ghost:hover {
          background: rgba(255, 255, 255, 0.12);
        }

        .ecovision-auth__btn--primary {
          color: #061713;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          box-shadow: 0 12px 28px rgba(46, 229, 157, 0.2);
        }

        .ecovision-auth__btn--primary:hover {
          box-shadow: 0 16px 32px rgba(46, 229, 157, 0.28);
        }

        .ecovision-icon-btn {
          position: relative;
          width: 42px;
          height: 42px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--eco-border);
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.06);
          color: var(--eco-text);
          cursor: pointer;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-icon-btn:hover {
          transform: translateY(-1px);
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(46, 229, 157, 0.42);
        }

        .ecovision-icon-btn__badge {
          position: absolute;
          top: -4px;
          right: -3px;
          min-width: 18px;
          height: 18px;
          padding: 0 5px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          background: #ef4444;
          color: #ffffff;
          border: 2px solid #061713;
          font-size: 10px;
          font-weight: 800;
          line-height: 1;
        }

        .ecovision-notifications,
        .ecovision-profile {
          position: relative;
        }

        .ecovision-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 310px;
          overflow: hidden;
          border-radius: 18px;
          background: #ffffff;
          color: #10211d;
          border: 1px solid rgba(6, 23, 19, 0.08);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.22);
          z-index: 1100;
        }

        .ecovision-dropdown__header {
          padding: 16px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          border-bottom: 1px solid rgba(6, 23, 19, 0.08);
        }

        .ecovision-dropdown__header strong {
          font-size: 16px;
        }

        .ecovision-dropdown__header span {
          color: #64756f;
          font-size: 12px;
          font-weight: 650;
        }

        .ecovision-notifications__list {
          max-height: 360px;
          overflow-y: auto;
          padding: 8px;
        }

        .ecovision-notification {
          position: relative;
          width: 100%;
          display: grid;
          grid-template-columns: 34px 1fr 10px;
          align-items: center;
          gap: 10px;
          padding: 12px;
          border: none;
          border-radius: 14px;
          background: transparent;
          color: #10211d;
          text-align: left;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .ecovision-notification:hover {
          background: rgba(46, 229, 157, 0.1);
        }

        .ecovision-notification.is-unread {
          background: rgba(46, 229, 157, 0.12);
        }

        .ecovision-notification__icon {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #eefbf5;
          font-size: 18px;
        }

        .ecovision-notification__content {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .ecovision-notification__text {
          font-size: 13px;
          font-weight: 700;
          line-height: 1.25;
        }

        .ecovision-notification__time {
          color: #6f7f79;
          font-size: 11px;
          font-weight: 600;
        }

        .ecovision-notification__dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #10b981;
        }

        .ecovision-empty-state {
          padding: 32px 16px;
          color: #6f7f79;
          text-align: center;
          font-size: 14px;
        }

        .ecovision-profile__btn {
          display: flex;
          align-items: center;
          gap: 9px;
          min-height: 42px;
          padding: 5px 12px 5px 5px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.06);
          color: var(--eco-text);
          cursor: pointer;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-profile__btn:hover {
          transform: translateY(-1px);
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(46, 229, 157, 0.42);
        }

        .ecovision-profile__avatar {
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-profile__name {
          max-width: 120px;
          overflow: hidden;
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ecovision-profile__arrow {
          color: var(--eco-muted);
          font-size: 9px;
        }

        .ecovision-profile__dropdown {
          width: 230px;
          padding: 8px;
        }

        .ecovision-dropdown__item {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 13px;
          border: none;
          border-radius: 12px;
          background: transparent;
          color: #10211d;
          text-decoration: none;
          text-align: left;
          font-size: 14px;
          font-weight: 700;
          cursor: pointer;
          transition:
            background 0.2s ease,
            color 0.2s ease;
        }

        .ecovision-dropdown__item:hover {
          background: rgba(46, 229, 157, 0.12);
          color: #047857;
        }

        .ecovision-dropdown__item--danger {
          color: var(--eco-danger);
        }

        .ecovision-dropdown__item--danger:hover {
          background: rgba(239, 68, 68, 0.1);
          color: #b91c1c;
        }

        .ecovision-burger {
          display: none;
          position: relative;
          width: 42px;
          height: 42px;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--eco-border);
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.06);
          cursor: pointer;
        }

        .ecovision-burger span {
          position: absolute;
          width: 20px;
          height: 2px;
          border-radius: 999px;
          background: var(--eco-text);
          transition:
            transform 0.24s ease,
            opacity 0.24s ease,
            top 0.24s ease;
        }

        .ecovision-burger span:nth-child(1) {
          top: 14px;
        }

        .ecovision-burger span:nth-child(2) {
          top: 20px;
        }

        .ecovision-burger span:nth-child(3) {
          top: 26px;
        }

        .ecovision-burger.is-active span:nth-child(1) {
          top: 20px;
          transform: rotate(45deg);
        }

        .ecovision-burger.is-active span:nth-child(2) {
          opacity: 0;
        }

        .ecovision-burger.is-active span:nth-child(3) {
          top: 20px;
          transform: rotate(-45deg);
        }

        @media (max-width: 1120px) {
          .ecovision-header__container {
            padding: 0 18px;
            gap: 12px;
          }

          .ecovision-logo {
            min-width: 190px;
          }

          .ecovision-nav__link {
            padding: 9px 10px;
            font-size: 13px;
          }
        }

        @media (max-width: 980px) {
          .ecovision-burger {
            display: inline-flex;
            order: 3;
          }

          .ecovision-nav {
            position: fixed;
            top: 74px;
            left: 0;
            right: 0;
            height: calc(100vh - 74px);
            display: block;
            padding: 22px;
            background:
              radial-gradient(circle at top left, rgba(46, 229, 157, 0.16), transparent 36%),
              linear-gradient(180deg, rgba(6, 23, 19, 0.98), rgba(8, 35, 30, 0.98));
            transform: translateX(-100%);
            opacity: 0;
            pointer-events: none;
            transition:
              transform 0.28s ease,
              opacity 0.28s ease;
          }

          .ecovision-nav.is-open {
            transform: translateX(0);
            opacity: 1;
            pointer-events: auto;
          }

          .ecovision-nav__list {
            width: min(680px, 100%);
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
          }

          .ecovision-nav__link {
            width: 100%;
            min-height: 52px;
            justify-content: flex-start;
            padding: 15px 16px;
            border-radius: 16px;
            background: rgba(255, 255, 255, 0.06);
            border: 1px solid rgba(255, 255, 255, 0.1);
            font-size: 15px;
          }

          .ecovision-header__right {
            margin-left: auto;
          }
        }

        @media (max-width: 720px) {
          .ecovision-header__container {
            height: 70px;
            padding: 0 12px;
          }

          .ecovision-nav {
            top: 70px;
            height: calc(100vh - 70px);
          }

          .ecovision-logo {
            min-width: auto;
          }

          .ecovision-logo__subtitle {
            display: none;
          }

          .ecovision-logo__name {
            font-size: 19px;
          }

          .ecovision-header__right {
            gap: 8px;
          }

          .ecovision-auth {
            gap: 6px;
          }

          .ecovision-auth__btn {
            padding: 9px 11px;
            font-size: 12px;
          }

          .ecovision-profile__name {
            display: none;
          }

          .ecovision-dropdown {
            right: -48px;
          }
        }

        @media (max-width: 520px) {
          .ecovision-logo__text {
            display: none;
          }

          .ecovision-logo__icon {
            width: 40px;
            height: 40px;
            border-radius: 14px;
            font-size: 22px;
          }

          .ecovision-lang__btn {
            padding: 6px 7px;
          }

          .ecovision-auth__btn {
            padding: 8px 9px;
          }

          .ecovision-icon-btn,
          .ecovision-burger {
            width: 40px;
            height: 40px;
          }

          .ecovision-dropdown {
            width: min(310px, calc(100vw - 24px));
            right: -58px;
          }

          .ecovision-profile__dropdown {
            width: 220px;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;