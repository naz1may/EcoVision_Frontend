// src/pages/Admin.jsx

import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MemoryStorage } from '../api/axios';

const translations = {
  ru: {
    loading: 'Загрузка панели администратора...',
    accessDeniedTitle: 'Доступ запрещён',
    accessDeniedText: 'Эта страница доступна только администратору EcoVision.',
    goHome: 'На главную',

    badge: 'Админ-панель EcoVision',
    title: 'Управление платформой экологического мониторинга',
    subtitle:
      'Здесь можно просматривать пользователей, заявки на обследование, материалы базы знаний, ИИ-анализы и эко-уведомления.',

    users: 'Пользователи',
    analyses: 'ИИ-анализы',
    requests: 'Заявки',
    alerts: 'Эко-уведомления',

    overview: 'Обзор',
    requestList: 'Заявки',
    materials: 'Материалы',
    monitoring: 'Мониторинг',

    latestRequests: 'Последние заявки на обследование',
    latestMaterials: 'Материалы базы знаний',
    monitoringEvents: 'События мониторинга',

    organization: 'Организация',
    location: 'Локация',
    type: 'Тип',
    status: 'Статус',
    date: 'Дата',

    requestPark: 'Обследование парковой зоны',
    requestYard: 'Проверка двора и контейнерной зоны',
    requestIndustrial: 'Мониторинг промышленной территории',

    materialWaste: 'Как EcoVision обнаруживает мусор',
    materialTrees: 'Мониторинг состояния городских деревьев',
    materialGis: 'ГИС-карта экологических рисков',

    eventWaste: 'Обнаружена зона загрязнения',
    eventTree: 'Отмечено проблемное дерево',
    eventReport: 'Сформирован экологический отчёт',

    completed: 'Завершено',
    pending: 'В обработке',
    high: 'Высокий риск',
    medium: 'Средний риск',
    low: 'Низкий риск',

    quickActions: 'Быстрые действия',
    openDashboard: 'Открыть панель',
    openAnalysis: 'Открыть ИИ-анализ',
    openLibrary: 'Открыть материалы',
    openRequest: 'Создать заявку',

    adminHint:
      'Это демонстрационная админ-панель. Позже сюда можно подключить реальные endpoint-ы для пользователей, заявок, отчётов и материалов.',
    currentAdmin: 'Текущий администратор',
    role: 'Роль',
    email: 'Email',
    refresh: 'Обновить данные'
  },

  en: {
    loading: 'Loading admin panel...',
    accessDeniedTitle: 'Access denied',
    accessDeniedText: 'This page is available only to the EcoVision administrator.',
    goHome: 'Go home',

    badge: 'EcoVision Admin Panel',
    title: 'Environmental monitoring platform management',
    subtitle:
      'Here you can view users, inspection requests, knowledge base materials, AI analyses and eco alerts.',

    users: 'Users',
    analyses: 'AI analyses',
    requests: 'Requests',
    alerts: 'Eco alerts',

    overview: 'Overview',
    requestList: 'Requests',
    materials: 'Materials',
    monitoring: 'Monitoring',

    latestRequests: 'Latest inspection requests',
    latestMaterials: 'Knowledge base materials',
    monitoringEvents: 'Monitoring events',

    organization: 'Organization',
    location: 'Location',
    type: 'Type',
    status: 'Status',
    date: 'Date',

    requestPark: 'Park area inspection',
    requestYard: 'Courtyard and container zone check',
    requestIndustrial: 'Industrial territory monitoring',

    materialWaste: 'How EcoVision detects waste',
    materialTrees: 'Urban tree health monitoring',
    materialGis: 'GIS map of environmental risks',

    eventWaste: 'Pollution zone detected',
    eventTree: 'Problem tree marked',
    eventReport: 'Environmental report generated',

    completed: 'Completed',
    pending: 'Pending',
    high: 'High risk',
    medium: 'Medium risk',
    low: 'Low risk',

    quickActions: 'Quick actions',
    openDashboard: 'Open dashboard',
    openAnalysis: 'Open AI analysis',
    openLibrary: 'Open materials',
    openRequest: 'Create request',

    adminHint:
      'This is a demo admin panel. Later, real endpoints for users, requests, reports and materials can be connected here.',
    currentAdmin: 'Current administrator',
    role: 'Role',
    email: 'Email',
    refresh: 'Refresh data'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const getStoredUser = () => {
  try {
    const memoryUser = MemoryStorage.getUser();

    if (memoryUser) {
      return memoryUser;
    }

    const ecoUser = localStorage.getItem('eco_user');

    if (ecoUser) {
      return JSON.parse(ecoUser);
    }

    const legacyUser = localStorage.getItem('currentUser');

    if (legacyUser) {
      return JSON.parse(legacyUser);
    }

    return null;
  } catch (error) {
    console.warn('EcoVision Admin: не удалось прочитать пользователя', error);
    return null;
  }
};

const formatDate = (value, lang) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
};

const Admin = ({ lang = 'ru' }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(true);
  const [accessDenied, setAccessDenied] = useState(false);
  const [adminUser, setAdminUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const demoStats = useMemo(() => {
    return [
      {
        id: 'users',
        icon: '👥',
        label: t.users,
        value: '12'
      },
      {
        id: 'analyses',
        icon: '🧠',
        label: t.analyses,
        value: '34'
      },
      {
        id: 'requests',
        icon: '🛰️',
        label: t.requests,
        value: '8'
      },
      {
        id: 'alerts',
        icon: '⚠️',
        label: t.alerts,
        value: '5'
      }
    ];
  }, [t]);

  const requests = useMemo(() => {
    return [
      {
        id: 'REQ-001',
        organization: currentLang === 'ru' ? 'Городская служба озеленения' : 'City Greenery Service',
        location: currentLang === 'ru' ? 'Парк Ататюрк' : 'Atatürk Park',
        type: t.requestPark,
        status: t.pending,
        date: new Date().toISOString()
      },
      {
        id: 'REQ-002',
        organization: currentLang === 'ru' ? 'Жилой комплекс GreenLine' : 'GreenLine Residential Complex',
        location: currentLang === 'ru' ? '12 микрорайон' : '12th microdistrict',
        type: t.requestYard,
        status: t.completed,
        date: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'REQ-003',
        organization: currentLang === 'ru' ? 'Эко-инспекция города' : 'City Eco Inspection',
        location: currentLang === 'ru' ? 'Промышленная зона' : 'Industrial zone',
        type: t.requestIndustrial,
        status: t.pending,
        date: new Date(Date.now() - 2 * 86400000).toISOString()
      }
    ];
  }, [currentLang, t]);

  const materials = useMemo(() => {
    return [
      {
        id: 'MAT-001',
        title: t.materialWaste,
        category: currentLang === 'ru' ? 'Мусор' : 'Waste',
        status: t.completed,
        date: new Date().toISOString()
      },
      {
        id: 'MAT-002',
        title: t.materialTrees,
        category: currentLang === 'ru' ? 'Деревья' : 'Trees',
        status: t.completed,
        date: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'MAT-003',
        title: t.materialGis,
        category: currentLang === 'ru' ? 'ГИС' : 'GIS',
        status: t.completed,
        date: new Date(Date.now() - 3 * 86400000).toISOString()
      }
    ];
  }, [currentLang, t]);

  const events = useMemo(() => {
    return [
      {
        id: 'EV-001',
        icon: '♻️',
        title: t.eventWaste,
        risk: t.high,
        location: currentLang === 'ru' ? 'Парк Ататюрк' : 'Atatürk Park',
        date: new Date().toISOString()
      },
      {
        id: 'EV-002',
        icon: '🌳',
        title: t.eventTree,
        risk: t.medium,
        location: currentLang === 'ru' ? 'Бульвар Эркиндик' : 'Erkindik Boulevard',
        date: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'EV-003',
        icon: '📊',
        title: t.eventReport,
        risk: t.low,
        location: currentLang === 'ru' ? 'Октябрьский район' : 'Oktyabrsky district',
        date: new Date(Date.now() - 2 * 86400000).toISOString()
      }
    ];
  }, [currentLang, t]);

  const tabs = [
    {
      id: 'overview',
      label: t.overview
    },
    {
      id: 'requests',
      label: t.requestList
    },
    {
      id: 'materials',
      label: t.materials
    },
    {
      id: 'monitoring',
      label: t.monitoring
    }
  ];

  useEffect(() => {
    const timerId = window.setTimeout(() => {
      const currentUser = getStoredUser();

      if (!currentUser || currentUser.role !== 'admin') {
        setAccessDenied(true);
        setIsLoading(false);
        return;
      }

      setAdminUser(currentUser);
      setIsLoading(false);
    }, 600);

    return () => {
      window.clearTimeout(timerId);
    };
  }, []);

  const handleRefresh = () => {
    setIsLoading(true);

    window.setTimeout(() => {
      const currentUser = getStoredUser();

      if (!currentUser || currentUser.role !== 'admin') {
        setAccessDenied(true);
        setIsLoading(false);
        return;
      }

      setAdminUser(currentUser);
      setAccessDenied(false);
      setIsLoading(false);
    }, 500);
  };

  if (isLoading) {
    return (
      <main className="ecovision-admin ecovision-admin--loading">
        <div className="ecovision-admin__loader"></div>
        <p>{t.loading}</p>

        <style>{`
          .ecovision-admin--loading {
            min-height: 100vh;
            padding-top: 160px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 18px;
            background: #061713;
            color: #f4fffb;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-admin__loader {
            width: 46px;
            height: 46px;
            border-radius: 50%;
            border: 4px solid rgba(255, 255, 255, 0.14);
            border-top-color: #2ee59d;
            animation: ecovisionSpin 0.8s linear infinite;
          }

          @keyframes ecovisionSpin {
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </main>
    );
  }

  if (accessDenied) {
    return (
      <main className="ecovision-admin ecovision-admin--denied">
        <section>
          <div>🔒</div>
          <h1>{t.accessDeniedTitle}</h1>
          <p>{t.accessDeniedText}</p>

          <button type="button" onClick={() => navigate('/')}>
            {t.goHome}
          </button>
        </section>

        <style>{`
          .ecovision-admin--denied {
            min-height: 100vh;
            padding: 150px 20px 80px;
            display: flex;
            justify-content: center;
            background: #f5fbf8;
            color: #10211d;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-admin--denied section {
            width: min(520px, 100%);
            padding: 34px;
            border-radius: 28px;
            background: #ffffff;
            text-align: center;
            box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
          }

          .ecovision-admin--denied div {
            font-size: 46px;
          }

          .ecovision-admin--denied h1 {
            margin: 16px 0 0;
            color: #10211d;
            font-size: 34px;
            font-weight: 950;
            letter-spacing: -0.05em;
          }

          .ecovision-admin--denied p {
            margin: 14px 0 0;
            color: #64756f;
            line-height: 1.6;
            font-weight: 600;
          }

          .ecovision-admin--denied button {
            margin-top: 22px;
            border: none;
            border-radius: 999px;
            background: #061713;
            color: #f4fffb;
            padding: 13px 20px;
            cursor: pointer;
            font-size: 14px;
            font-weight: 900;
          }
        `}</style>
      </main>
    );
  }

  return (
    <main className="ecovision-admin">
      <section className="ecovision-admin__hero">
        <div className="ecovision-admin__grid"></div>

        <div className="ecovision-admin__container">
          <div className="ecovision-admin__badge">
            <span></span>
            {t.badge}
          </div>

          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>

          <div className="ecovision-admin__admin-card">
            <div>
              <strong>{t.currentAdmin}</strong>
              <span>{adminUser?.name || adminUser?.email || 'Admin'}</span>
            </div>

            <div>
              <strong>{t.email}</strong>
              <span>{adminUser?.email || 'admin@ecovision.local'}</span>
            </div>

            <div>
              <strong>{t.role}</strong>
              <span>{adminUser?.role || 'admin'}</span>
            </div>

            <button type="button" onClick={handleRefresh}>
              {t.refresh}
            </button>
          </div>
        </div>
      </section>

      <section className="ecovision-admin__content">
        <div className="ecovision-admin__container">
          <div className="ecovision-admin__stats">
            {demoStats.map((item) => (
              <article key={item.id}>
                <span>{item.icon}</span>
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </article>
            ))}
          </div>

          <div className="ecovision-admin__tabs">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.id}
                className={activeTab === tab.id ? 'is-active' : ''}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="ecovision-admin__layout">
            <section className="ecovision-admin__panel">
              {activeTab === 'overview' && (
                <>
                  <div className="ecovision-admin__panel-header">
                    <h2>{t.latestRequests}</h2>
                  </div>

                  <div className="ecovision-admin__table">
                    {requests.map((request) => (
                      <article key={request.id}>
                        <div>
                          <strong>{request.type}</strong>
                          <span>{request.id}</span>
                        </div>

                        <div>
                          <small>{t.organization}</small>
                          <span>{request.organization}</span>
                        </div>

                        <div>
                          <small>{t.location}</small>
                          <span>{request.location}</span>
                        </div>

                        <div>
                          <small>{t.status}</small>
                          <b>{request.status}</b>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 'requests' && (
                <>
                  <div className="ecovision-admin__panel-header">
                    <h2>{t.latestRequests}</h2>
                  </div>

                  <div className="ecovision-admin__table ecovision-admin__table--full">
                    {requests.map((request) => (
                      <article key={request.id}>
                        <div>
                          <strong>{request.type}</strong>
                          <span>{request.id}</span>
                        </div>

                        <div>
                          <small>{t.organization}</small>
                          <span>{request.organization}</span>
                        </div>

                        <div>
                          <small>{t.location}</small>
                          <span>{request.location}</span>
                        </div>

                        <div>
                          <small>{t.date}</small>
                          <span>{formatDate(request.date, currentLang)}</span>
                        </div>

                        <div>
                          <small>{t.status}</small>
                          <b>{request.status}</b>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 'materials' && (
                <>
                  <div className="ecovision-admin__panel-header">
                    <h2>{t.latestMaterials}</h2>
                  </div>

                  <div className="ecovision-admin__table ecovision-admin__table--full">
                    {materials.map((material) => (
                      <article key={material.id}>
                        <div>
                          <strong>{material.title}</strong>
                          <span>{material.id}</span>
                        </div>

                        <div>
                          <small>{t.type}</small>
                          <span>{material.category}</span>
                        </div>

                        <div>
                          <small>{t.date}</small>
                          <span>{formatDate(material.date, currentLang)}</span>
                        </div>

                        <div>
                          <small>{t.status}</small>
                          <b>{material.status}</b>
                        </div>
                      </article>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 'monitoring' && (
                <>
                  <div className="ecovision-admin__panel-header">
                    <h2>{t.monitoringEvents}</h2>
                  </div>

                  <div className="ecovision-admin__events">
                    {events.map((event) => (
                      <article key={event.id}>
                        <div className="ecovision-admin__event-icon">
                          {event.icon}
                        </div>

                        <div>
                          <h3>{event.title}</h3>
                          <p>{event.location}</p>
                          <time>{formatDate(event.date, currentLang)}</time>
                        </div>

                        <b>{event.risk}</b>
                      </article>
                    ))}
                  </div>
                </>
              )}
            </section>

            <aside className="ecovision-admin__side">
              <section className="ecovision-admin__quick">
                <h2>{t.quickActions}</h2>

                <div>
                  <Link to="/dashboard">
                    <span>📊</span>
                    {t.openDashboard}
                  </Link>

                  <Link to="/analysis">
                    <span>🧠</span>
                    {t.openAnalysis}
                  </Link>

                  <Link to="/library">
                    <span>📚</span>
                    {t.openLibrary}
                  </Link>

                  <Link to="/drone-request">
                    <span>🛰️</span>
                    {t.openRequest}
                  </Link>
                </div>
              </section>

              <section className="ecovision-admin__hint">
                <h2>EcoVision</h2>
                <p>{t.adminHint}</p>
              </section>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        .ecovision-admin {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-admin__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-admin__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-admin__grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-admin__badge {
          position: relative;
          z-index: 1;
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 850;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ecovision-admin__badge span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-admin__hero h1 {
          position: relative;
          z-index: 1;
          max-width: 880px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-admin__hero p {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-admin__admin-card {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin-top: 34px;
          padding: 16px;
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(14px);
        }

        .ecovision-admin__admin-card div {
          padding: 14px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.08);
        }

        .ecovision-admin__admin-card strong,
        .ecovision-admin__admin-card span {
          display: block;
        }

        .ecovision-admin__admin-card strong {
          color: var(--eco-white-muted);
          font-size: 12px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-admin__admin-card span {
          margin-top: 6px;
          color: var(--eco-white);
          font-size: 14px;
          font-weight: 850;
          word-break: break-word;
        }

        .ecovision-admin__admin-card button {
          border: none;
          border-radius: 18px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          cursor: pointer;
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-admin__content {
          padding: 36px 0 90px;
        }

        .ecovision-admin__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 24px;
        }

        .ecovision-admin__stats article {
          padding: 22px;
          border: 1px solid var(--eco-border);
          border-radius: 24px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-admin__stats article > span {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          border-radius: 16px;
          background: #eefbf5;
          font-size: 24px;
        }

        .ecovision-admin__stats strong {
          display: block;
          color: var(--eco-text);
          font-size: 32px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-admin__stats p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-admin__tabs {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 24px;
        }

        .ecovision-admin__tabs button {
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: #ffffff;
          color: var(--eco-muted);
          padding: 11px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 900;
          transition:
            background 0.2s ease,
            color 0.2s ease,
            transform 0.2s ease;
        }

        .ecovision-admin__tabs button:hover {
          transform: translateY(-1px);
          color: var(--eco-text);
        }

        .ecovision-admin__tabs button.is-active {
          border-color: transparent;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
        }

        .ecovision-admin__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-admin__panel,
        .ecovision-admin__quick,
        .ecovision-admin__hint {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-admin__panel,
        .ecovision-admin__quick,
        .ecovision-admin__hint {
          padding: 28px;
        }

        .ecovision-admin__panel-header h2,
        .ecovision-admin__quick h2,
        .ecovision-admin__hint h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1.08;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-admin__table,
        .ecovision-admin__events {
          display: grid;
          gap: 14px;
          margin-top: 22px;
        }

        .ecovision-admin__table article {
          display: grid;
          grid-template-columns: 1.25fr 1fr 1fr 0.8fr;
          gap: 14px;
          align-items: center;
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-admin__table--full article {
          grid-template-columns: 1.35fr 1fr 1fr 0.7fr 0.7fr;
        }

        .ecovision-admin__table strong,
        .ecovision-admin__table span,
        .ecovision-admin__table small,
        .ecovision-admin__table b {
          display: block;
        }

        .ecovision-admin__table strong {
          color: var(--eco-text);
          font-size: 15px;
          font-weight: 950;
          line-height: 1.3;
        }

        .ecovision-admin__table small {
          margin-bottom: 5px;
          color: var(--eco-muted);
          font-size: 11px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-admin__table span {
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.45;
          font-weight: 700;
        }

        .ecovision-admin__table b {
          width: fit-content;
          padding: 7px 10px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-admin__events article {
          display: grid;
          grid-template-columns: 48px 1fr auto;
          gap: 14px;
          align-items: center;
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-admin__event-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #ffffff;
          font-size: 24px;
          box-shadow: 0 10px 24px rgba(9, 35, 29, 0.06);
        }

        .ecovision-admin__events h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 17px;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-admin__events p,
        .ecovision-admin__events time {
          display: block;
          margin: 6px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.45;
          font-weight: 700;
        }

        .ecovision-admin__events b {
          padding: 8px 11px;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          font-size: 12px;
          font-weight: 900;
          white-space: nowrap;
        }

        .ecovision-admin__side {
          display: grid;
          gap: 24px;
          position: sticky;
          top: 96px;
        }

        .ecovision-admin__quick > div {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-admin__quick a {
          display: flex;
          align-items: center;
          gap: 12px;
          min-height: 54px;
          padding: 12px 14px;
          border-radius: 18px;
          background: #f8fbfa;
          color: var(--eco-text);
          text-decoration: none;
          border: 1px solid var(--eco-border);
          font-size: 14px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-admin__quick a:hover {
          transform: translateY(-1px);
          background: #eefbf5;
          border-color: rgba(46, 229, 157, 0.35);
        }

        .ecovision-admin__quick a span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          font-size: 18px;
        }

        .ecovision-admin__hint p {
          margin: 14px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.65;
          font-weight: 650;
        }

        @media (max-width: 1040px) {
          .ecovision-admin__admin-card {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-admin__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-admin__side {
            position: static;
          }
        }

        @media (max-width: 860px) {
          .ecovision-admin__stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-admin__table article,
          .ecovision-admin__table--full article {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 620px) {
          .ecovision-admin__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-admin__hero {
            padding: 126px 0 58px;
          }

          .ecovision-admin__stats,
          .ecovision-admin__admin-card {
            grid-template-columns: 1fr;
          }

          .ecovision-admin__panel,
          .ecovision-admin__quick,
          .ecovision-admin__hint {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-admin__events article {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </main>
  );
};

export default Admin;