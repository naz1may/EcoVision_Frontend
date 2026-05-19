// src/pages/Dashboard.jsx

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequests } from '../api/axios';

const translations = {
  ru: {
    eyebrow: 'Панель мониторинга EcoVision',
    title: 'Городская экологическая аналитика',
    subtitle:
      'Демонстрационная панель показывает зоны загрязнения, пилотные сигналы по декоративным яблоням, эко-уведомления и отчёты для городских служб.',

    scannedArea: 'Обследовано территории',
    pollutionZones: 'Зон загрязнения',
    pilotTrees: 'Пилотных сигналов по деревьям',
    activeAlerts: 'Активных уведомлений',

    mapTitle: 'Карта экологических событий',
    mapSubtitle:
      'Маркеры показывают демонстрационные точки, которые могут быть получены после анализа фото с дрона или загруженных изображений.',
    wasteMarker: 'Зона загрязнения',
    treeMarker: 'Пилот: декоративная яблоня',
    reportMarker: 'Отчёт по району',

    riskZonesTitle: 'Зоны риска',
    riskHigh: 'Высокий',
    riskMedium: 'Средний',
    riskLow: 'Низкий',

    detectionsTitle: 'AI detections',
    detectionsSubtitle:
      'MVP разделяет результаты на две ветки: мусор и анализ деревьев.',
    wasteDetection: 'Потенциальная зона загрязнения',
    treeDetection:
      'Декоративная яблоня: визуальные признаки стресса',
    confidence: 'Уверенность',

    alertsTitle: 'Эко-уведомления',
    alertsSubtitle: 'События, которые требуют проверки или реагирования.',
    wasteAlert: 'Обнаружена потенциальная зона загрязнения',
    treeAlert:
      'Пилотный модуль отметил признаки стресса декоративной яблони',

    reportsTitle: 'Отчёты',
    reportsSubtitle:
      'Сводка для городских служб: загрязнение, деревья, риски и приоритеты.',
    reportName: 'Демонстрационный экологический отчёт',
    generated: 'Сформирован',

    aiModulesTitle: 'AI-модули',
    wasteModuleTitle: 'Waste AI',
    wasteModuleText:
      'Ветка для детекции мусора.',
    treeModuleTitle: 'Tree Pilot AI',
    treeModuleText:
      'Ветка на базе модели листьев яблони.',

    actionsTitle: 'Быстрые действия',
    testAI: 'Протестировать ИИ',
    requestInspection: 'Заказать обследование',
    openMaterials: 'Материалы',
    refresh: 'Обновить',

    loading: 'Загрузка панели...',
    demoMode:
      'Если backend недоступен, панель показывает демонстрационные данные для презентации MVP.',
    backendWarning:
      'Не удалось получить часть данных с backend. Показана демонстрационная аналитика.'
  },

  en: {
    eyebrow: 'EcoVision Monitoring Dashboard',
    title: 'Urban environmental analytics',
    subtitle:
      'The demo dashboard shows pollution zones, pilot ornamental apple tree signals, eco alerts and reports for city services.',

    scannedArea: 'Scanned area',
    pollutionZones: 'Pollution zones',
    pilotTrees: 'Pilot tree signals',
    activeAlerts: 'Active alerts',

    mapTitle: 'Environmental event map',
    mapSubtitle:
      'Markers show demo points that may come from drone photos or uploaded images.',
    wasteMarker: 'Pollution zone',
    treeMarker: 'Pilot: ornamental apple tree',
    reportMarker: 'District report',

    riskZonesTitle: 'Risk zones',
    riskHigh: 'High',
    riskMedium: 'Medium',
    riskLow: 'Low',

    detectionsTitle: 'AI detections',
    detectionsSubtitle:
      'MVP separates results into two branches: waste and tree analysis.',
    wasteDetection: 'Potential pollution zone',
    treeDetection:
      'Ornamental apple tree: visual stress signs',
    confidence: 'Confidence',

    alertsTitle: 'Eco alerts',
    alertsSubtitle: 'Events that require inspection or response.',
    wasteAlert: 'Potential pollution zone detected',
    treeAlert:
      'Pilot module marked stress signs in an ornamental apple tree',

    reportsTitle: 'Reports',
    reportsSubtitle:
      'Summary for city services: pollution, trees, risks and priorities.',
    reportName: 'Demo environmental report',
    generated: 'Generated',

    aiModulesTitle: 'AI modules',
    wasteModuleTitle: 'Waste AI',
    wasteModuleText:
      'Branch for the waste detection model.',
    treeModuleTitle: 'Tree Pilot AI',
    treeModuleText:
      'Branch based on an apple leaf model.',

    actionsTitle: 'Quick actions',
    testAI: 'Test AI',
    requestInspection: 'Request inspection',
    openMaterials: 'Materials',
    refresh: 'Refresh',

    loading: 'Loading dashboard...',
    demoMode:
      'If the backend is unavailable, the dashboard shows demo data for MVP presentation.',
    backendWarning:
      'Could not load some backend data. Demo analytics are shown.'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const normalizeRisk = (risk) => {
  const value = String(risk || '').toLowerCase();

  if (value.includes('high') || value.includes('выс')) {
    return 'high';
  }

  if (value.includes('low') || value.includes('низ')) {
    return 'low';
  }

  return 'medium';
};

const getRiskLabel = (risk, t) => {
  const normalized = normalizeRisk(risk);

  if (normalized === 'high') {
    return t.riskHigh;
  }

  if (normalized === 'low') {
    return t.riskLow;
  }

  return t.riskMedium;
};

const getRiskClass = (risk) => {
  return `risk-${normalizeRisk(risk)}`;
};

const createDemoData = (t, lang) => {
  return {
    stats: {
      scanned_area: 3.2,
      pollution_zones: 14,
      problem_trees: 8,
      active_alerts: 5
    },

    risk_zones: [
      {
        id: 1,
        name: lang === 'ru' ? 'Парк Ататюрк' : 'Atatürk Park',
        risk: 'high',
        value: 87,
        type: 'waste'
      },
      {
        id: 2,
        name:
          lang === 'ru'
            ? 'Аллея декоративных яблонь'
            : 'Ornamental apple tree alley',
        risk: 'medium',
        value: 64,
        type: 'tree'
      },
      {
        id: 3,
        name: lang === 'ru' ? 'Промышленная зона' : 'Industrial zone',
        risk: 'low',
        value: 32,
        type: 'report'
      }
    ],

    detections: [
      {
        id: 1,
        type: 'waste',
        label: t.wasteDetection,
        confidence: 0.88,
        lat: 42.8746,
        lng: 74.5698
      },
      {
        id: 2,
        type: 'tree',
        label: t.treeDetection,
        confidence: 0.84,
        lat: 42.8791,
        lng: 74.6042
      },
      {
        id: 3,
        type: 'waste',
        label: t.wasteDetection,
        confidence: 0.79,
        lat: 42.8661,
        lng: 74.5903
      }
    ],

    alerts: [
      {
        id: 1,
        type: 'waste',
        risk: 'high',
        message: t.wasteAlert,
        location: lang === 'ru' ? 'Парк Ататюрк' : 'Atatürk Park',
        created_at: new Date().toISOString()
      },
      {
        id: 2,
        type: 'tree',
        risk: 'medium',
        message: t.treeAlert,
        location:
          lang === 'ru'
            ? 'Аллея декоративных яблонь'
            : 'Ornamental apple tree alley',
        created_at: new Date(Date.now() - 86400000).toISOString()
      }
    ],

    reports: [
      {
        id: 1,
        title: t.reportName,
        district: lang === 'ru' ? 'Октябрьский район' : 'Oktyabrsky district',
        pollution_zones: 14,
        problem_trees: 8,
        status: 'generated',
        created_at: new Date().toISOString()
      }
    ]
  };
};

const formatDate = (value, lang) => {
  if (!value) {
    return '';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return String(value);
  }

  return new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-US', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
};

const getPercent = (value) => {
  const numeric = Number(value);

  if (Number.isNaN(numeric)) {
    return 0;
  }

  if (numeric <= 1) {
    return Math.round(numeric * 100);
  }

  return Math.round(numeric);
};

const Dashboard = ({ lang = 'ru' }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const [dashboardData, setDashboardData] = useState(() =>
    createDemoData(t, currentLang)
  );
  const [loading, setLoading] = useState(true);
  const [warning, setWarning] = useState('');

  const demoData = useMemo(() => {
    return createDemoData(t, currentLang);
  }, [t, currentLang]);

  const statCards = useMemo(() => {
    const stats = dashboardData?.stats || demoData.stats;

    return [
      {
        icon: '🗺️',
        value: `${String(stats.scanned_area || 3.2).replace('.', ',')} км²`,
        label: t.scannedArea
      },
      {
        icon: '♻️',
        value: stats.pollution_zones || 14,
        label: t.pollutionZones
      },
      {
        icon: '🌳',
        value: stats.problem_trees || 8,
        label: t.pilotTrees
      },
      {
        icon: '⚠️',
        value: stats.active_alerts || 5,
        label: t.activeAlerts
      }
    ];
  }, [dashboardData, demoData, t]);

  const loadDashboard = async () => {
    setLoading(true);
    setWarning('');

    try {
      const [dashboardResponse, detectionsResponse, alertsResponse, reportsResponse] =
        await Promise.allSettled([
          apiRequests.getDashboard(),
          apiRequests.getDetections(),
          apiRequests.getEcoAlerts(),
          apiRequests.getReports()
        ]);

      const nextData = {
        ...demoData
      };

      if (dashboardResponse.status === 'fulfilled') {
        const data = dashboardResponse.value.data || {};
        nextData.stats = data.stats || demoData.stats;
        nextData.risk_zones = data.risk_zones || data.riskZones || demoData.risk_zones;
      }

      if (detectionsResponse.status === 'fulfilled') {
        const data = detectionsResponse.value.data || {};
        nextData.detections = data.detections || demoData.detections;
      }

      if (alertsResponse.status === 'fulfilled') {
        const data = alertsResponse.value.data || {};
        nextData.alerts = data.alerts || demoData.alerts;
      }

      if (reportsResponse.status === 'fulfilled') {
        const data = reportsResponse.value.data || {};
        nextData.reports = data.reports || demoData.reports;
      }

      const hasRejected = [
        dashboardResponse,
        detectionsResponse,
        alertsResponse,
        reportsResponse
      ].some((item) => item.status === 'rejected');

      if (hasRejected) {
        setWarning(t.backendWarning);
      }

      setDashboardData(nextData);
    } catch (error) {
      console.warn('EcoVision Dashboard: ошибка загрузки данных', error);
      setDashboardData(demoData);
      setWarning(t.backendWarning);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLang]);

  const riskZones = dashboardData?.risk_zones || demoData.risk_zones;
  const detections = dashboardData?.detections || demoData.detections;
  const alerts = dashboardData?.alerts || demoData.alerts;
  const reports = dashboardData?.reports || demoData.reports;

  return (
    <main className="ecovision-dashboard">
      <section className="ecovision-dashboard__hero">
        <div className="ecovision-dashboard__grid"></div>

        <div className="ecovision-dashboard__container">
          <div className="ecovision-dashboard__hero-top">
            <div>
              <div className="ecovision-dashboard__eyebrow">
                <span></span>
                {t.eyebrow}
              </div>

              <h1>{t.title}</h1>
              <p>{t.subtitle}</p>
            </div>

            <button
              type="button"
              className="ecovision-dashboard__refresh"
              onClick={loadDashboard}
              disabled={loading}
            >
              {loading ? t.loading : t.refresh}
            </button>
          </div>
        </div>
      </section>

      <section className="ecovision-dashboard__content">
        <div className="ecovision-dashboard__container">
          {warning && (
            <div className="ecovision-dashboard__warning">
              ⚠️ {warning}
            </div>
          )}

          <div className="ecovision-dashboard__demo-note">
            💡 {t.demoMode}
          </div>

          <div className="ecovision-dashboard__stats">
            {statCards.map((item) => (
              <article key={item.label}>
                <span>{item.icon}</span>
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </article>
            ))}
          </div>

          <div className="ecovision-dashboard__layout">
            <section className="ecovision-dashboard__map-card">
              <div className="ecovision-dashboard__section-head">
                <div>
                  <h2>{t.mapTitle}</h2>
                  <p>{t.mapSubtitle}</p>
                </div>
              </div>

              <div className="ecovision-dashboard__map">
                <div className="ecovision-dashboard__map-grid"></div>

                <div className="ecovision-dashboard__heat ecovision-dashboard__heat--one"></div>
                <div className="ecovision-dashboard__heat ecovision-dashboard__heat--two"></div>
                <div className="ecovision-dashboard__heat ecovision-dashboard__heat--three"></div>

                <button className="ecovision-dashboard__marker ecovision-dashboard__marker--waste">
                  <span>♻️</span>
                  <b>{t.wasteMarker}</b>
                </button>

                <button className="ecovision-dashboard__marker ecovision-dashboard__marker--tree">
                  <span>🌳</span>
                  <b>{t.treeMarker}</b>
                </button>

                <button className="ecovision-dashboard__marker ecovision-dashboard__marker--report">
                  <span>📊</span>
                  <b>{t.reportMarker}</b>
                </button>
              </div>
            </section>

            <aside className="ecovision-dashboard__side">
              <section className="ecovision-dashboard__panel">
                <h2>{t.riskZonesTitle}</h2>

                <div className="ecovision-dashboard__risk-list">
                  {riskZones.map((zone) => (
                    <article key={zone.id}>
                      <div>
                        <strong>{zone.name}</strong>
                        <span>{getRiskLabel(zone.risk, t)}</span>
                      </div>

                      <div className="ecovision-dashboard__risk-bar">
                        <i
                          className={getRiskClass(zone.risk)}
                          style={{ width: `${Math.min(Number(zone.value) || 0, 100)}%` }}
                        ></i>
                      </div>
                    </article>
                  ))}
                </div>
              </section>

              <section className="ecovision-dashboard__panel">
                <h2>{t.aiModulesTitle}</h2>

                <div className="ecovision-dashboard__module-list">
                  <article>
                    <span>♻️</span>
                    <div>
                      <strong>{t.wasteModuleTitle}</strong>
                      <p>{t.wasteModuleText}</p>
                    </div>
                  </article>

                  <article>
                    <span>🌳</span>
                    <div>
                      <strong>{t.treeModuleTitle}</strong>
                      <p>{t.treeModuleText}</p>
                    </div>
                  </article>
                </div>
              </section>
            </aside>
          </div>

          <div className="ecovision-dashboard__bottom-grid">
            <section className="ecovision-dashboard__panel">
              <div className="ecovision-dashboard__section-head">
                <div>
                  <h2>{t.detectionsTitle}</h2>
                  <p>{t.detectionsSubtitle}</p>
                </div>
              </div>

              <div className="ecovision-dashboard__detections">
                {detections.map((item) => (
                  <article key={item.id}>
                    <span>{item.type === 'waste' ? '♻️' : '🌳'}</span>

                    <div>
                      <strong>{item.label}</strong>
                      <p>
                        {t.confidence}: {getPercent(item.confidence)}%
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="ecovision-dashboard__panel">
              <div className="ecovision-dashboard__section-head">
                <div>
                  <h2>{t.alertsTitle}</h2>
                  <p>{t.alertsSubtitle}</p>
                </div>
              </div>

              <div className="ecovision-dashboard__alerts">
                {alerts.map((alert) => (
                  <article key={alert.id}>
                    <div>
                      <strong>{alert.message}</strong>
                      <p>{alert.location}</p>
                      <time>{formatDate(alert.created_at, currentLang)}</time>
                    </div>

                    <b className={getRiskClass(alert.risk)}>
                      {getRiskLabel(alert.risk, t)}
                    </b>
                  </article>
                ))}
              </div>
            </section>

            <section className="ecovision-dashboard__panel">
              <div className="ecovision-dashboard__section-head">
                <div>
                  <h2>{t.reportsTitle}</h2>
                  <p>{t.reportsSubtitle}</p>
                </div>
              </div>

              <div className="ecovision-dashboard__reports">
                {reports.map((report) => (
                  <article key={report.id}>
                    <span>📄</span>

                    <div>
                      <strong>{report.title}</strong>
                      <p>{report.district}</p>
                      <small>
                        {t.pollutionZones}: {report.pollution_zones || 0} · {t.pilotTrees}: {report.problem_trees || 0}
                      </small>
                    </div>

                    <b>{t.generated}</b>
                  </article>
                ))}
              </div>
            </section>

            <section className="ecovision-dashboard__panel ecovision-dashboard__actions-panel">
              <h2>{t.actionsTitle}</h2>

              <div>
                <Link to="/analysis">
                  <span>🧠</span>
                  {t.testAI}
                </Link>

                <Link to="/drone-request">
                  <span>🛰️</span>
                  {t.requestInspection}
                </Link>

                <Link to="/library">
                  <span>📚</span>
                  {t.openMaterials}
                </Link>
              </div>
            </section>
          </div>
        </div>
      </section>

      <style>{`
        .ecovision-dashboard {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-warning: #f59e0b;
          --eco-danger: #ef4444;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-dashboard__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-dashboard__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-dashboard__grid {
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

        .ecovision-dashboard__hero-top {
          position: relative;
          z-index: 1;
          display: flex;
          justify-content: space-between;
          gap: 24px;
          align-items: flex-start;
        }

        .ecovision-dashboard__eyebrow {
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

        .ecovision-dashboard__eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-dashboard__hero h1 {
          max-width: 850px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-dashboard__hero p {
          max-width: 760px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-dashboard__refresh {
          min-height: 46px;
          border: none;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          padding: 12px 18px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 950;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
          white-space: nowrap;
        }

        .ecovision-dashboard__refresh:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .ecovision-dashboard__content {
          padding: 36px 0 90px;
        }

        .ecovision-dashboard__warning,
        .ecovision-dashboard__demo-note {
          margin-bottom: 16px;
          padding: 14px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 700;
        }

        .ecovision-dashboard__warning {
          color: #7a4b05;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.28);
        }

        .ecovision-dashboard__demo-note {
          color: #105842;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
        }

        .ecovision-dashboard__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 24px;
        }

        .ecovision-dashboard__stats article {
          padding: 22px;
          border: 1px solid var(--eco-border);
          border-radius: 24px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-dashboard__stats article > span {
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

        .ecovision-dashboard__stats strong {
          display: block;
          color: var(--eco-text);
          font-size: 30px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-dashboard__stats p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-dashboard__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(320px, 0.65fr);
          gap: 24px;
          align-items: stretch;
        }

        .ecovision-dashboard__map-card,
        .ecovision-dashboard__panel {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-dashboard__map-card,
        .ecovision-dashboard__panel {
          padding: 26px;
        }

        .ecovision-dashboard__section-head {
          display: flex;
          justify-content: space-between;
          gap: 20px;
          align-items: flex-start;
          margin-bottom: 20px;
        }

        .ecovision-dashboard__section-head h2,
        .ecovision-dashboard__panel h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1.08;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-dashboard__section-head p {
          margin: 10px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.6;
          font-weight: 600;
        }

        .ecovision-dashboard__map {
          position: relative;
          overflow: hidden;
          min-height: 500px;
          border-radius: 26px;
          background:
            radial-gradient(circle at 30% 32%, rgba(46, 229, 157, 0.17), transparent 24%),
            radial-gradient(circle at 72% 70%, rgba(54, 214, 255, 0.14), transparent 24%),
            linear-gradient(135deg, #09231d, #0f3b31);
        }

        .ecovision-dashboard__map-grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px);
          background-size: 42px 42px;
        }

        .ecovision-dashboard__heat {
          position: absolute;
          border-radius: 50%;
          filter: blur(8px);
          opacity: 0.62;
        }

        .ecovision-dashboard__heat--one {
          width: 170px;
          height: 170px;
          top: 18%;
          left: 12%;
          background: rgba(245, 158, 11, 0.38);
        }

        .ecovision-dashboard__heat--two {
          width: 220px;
          height: 220px;
          right: 12%;
          bottom: 12%;
          background: rgba(46, 229, 157, 0.3);
        }

        .ecovision-dashboard__heat--three {
          width: 140px;
          height: 140px;
          top: 44%;
          left: 48%;
          background: rgba(54, 214, 255, 0.18);
        }

        .ecovision-dashboard__marker {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 8px;
          border: none;
          border-radius: 999px;
          background: #ffffff;
          color: var(--eco-text);
          padding: 8px 12px 8px 8px;
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.24);
          cursor: pointer;
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-dashboard__marker span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #eefbf5;
          font-size: 18px;
        }

        .ecovision-dashboard__marker--waste {
          top: 22%;
          left: 16%;
        }

        .ecovision-dashboard__marker--tree {
          top: 58%;
          left: 52%;
        }

        .ecovision-dashboard__marker--report {
          top: 36%;
          left: 68%;
        }

        .ecovision-dashboard__side {
          display: grid;
          gap: 24px;
        }

        .ecovision-dashboard__risk-list,
        .ecovision-dashboard__module-list,
        .ecovision-dashboard__detections,
        .ecovision-dashboard__alerts,
        .ecovision-dashboard__reports {
          display: grid;
          gap: 14px;
          margin-top: 20px;
        }

        .ecovision-dashboard__risk-list article {
          padding: 16px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-dashboard__risk-list article > div:first-child {
          display: flex;
          justify-content: space-between;
          gap: 12px;
          align-items: center;
        }

        .ecovision-dashboard__risk-list strong {
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 950;
        }

        .ecovision-dashboard__risk-list span {
          color: var(--eco-muted);
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-dashboard__risk-bar {
          overflow: hidden;
          height: 9px;
          margin-top: 14px;
          border-radius: 999px;
          background: #e5eee9;
        }

        .ecovision-dashboard__risk-bar i {
          display: block;
          height: 100%;
          border-radius: inherit;
        }

        .risk-high {
          background: #ef4444 !important;
        }

        .risk-medium {
          background: #f59e0b !important;
        }

        .risk-low {
          background: #2ee59d !important;
        }

        .ecovision-dashboard__module-list article,
        .ecovision-dashboard__detections article,
        .ecovision-dashboard__alerts article,
        .ecovision-dashboard__reports article {
          display: grid;
          gap: 14px;
          padding: 16px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-dashboard__module-list article,
        .ecovision-dashboard__detections article {
          grid-template-columns: 46px 1fr;
          align-items: start;
        }

        .ecovision-dashboard__module-list article > span,
        .ecovision-dashboard__detections article > span,
        .ecovision-dashboard__reports article > span {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #ffffff;
          font-size: 22px;
          box-shadow: 0 10px 24px rgba(9, 35, 29, 0.06);
        }

        .ecovision-dashboard__module-list strong,
        .ecovision-dashboard__detections strong,
        .ecovision-dashboard__alerts strong,
        .ecovision-dashboard__reports strong {
          display: block;
          color: var(--eco-text);
          font-size: 15px;
          line-height: 1.35;
          font-weight: 950;
        }

        .ecovision-dashboard__module-list p,
        .ecovision-dashboard__detections p,
        .ecovision-dashboard__alerts p,
        .ecovision-dashboard__reports p,
        .ecovision-dashboard__reports small {
          display: block;
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.55;
          font-weight: 650;
        }

        .ecovision-dashboard__bottom-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 24px;
          margin-top: 24px;
        }

        .ecovision-dashboard__alerts article {
          grid-template-columns: 1fr auto;
          align-items: center;
        }

        .ecovision-dashboard__alerts time {
          display: block;
          margin-top: 7px;
          color: #8aa098;
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-dashboard__alerts b {
          padding: 8px 11px;
          border-radius: 999px;
          color: #061713;
          font-size: 12px;
          font-weight: 950;
          white-space: nowrap;
        }

        .ecovision-dashboard__reports article {
          grid-template-columns: 46px 1fr auto;
          align-items: center;
        }

        .ecovision-dashboard__reports b {
          padding: 8px 11px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 950;
          white-space: nowrap;
        }

        .ecovision-dashboard__actions-panel > div {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-dashboard__actions-panel a {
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

        .ecovision-dashboard__actions-panel a:hover {
          transform: translateY(-1px);
          background: #eefbf5;
          border-color: rgba(46, 229, 157, 0.35);
        }

        .ecovision-dashboard__actions-panel a span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          font-size: 18px;
        }

        @media (max-width: 1060px) {
          .ecovision-dashboard__layout,
          .ecovision-dashboard__bottom-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 760px) {
          .ecovision-dashboard__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-dashboard__hero {
            padding: 126px 0 58px;
          }

          .ecovision-dashboard__hero-top {
            flex-direction: column;
          }

          .ecovision-dashboard__refresh {
            width: 100%;
          }

          .ecovision-dashboard__stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-dashboard__map-card,
          .ecovision-dashboard__panel {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-dashboard__map {
            min-height: 420px;
          }

          .ecovision-dashboard__marker {
            max-width: 190px;
          }

          .ecovision-dashboard__marker b {
            white-space: normal;
            text-align: left;
          }

          .ecovision-dashboard__alerts article,
          .ecovision-dashboard__reports article {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 520px) {
          .ecovision-dashboard__stats {
            grid-template-columns: 1fr;
          }

          .ecovision-dashboard__map {
            min-height: 380px;
          }

          .ecovision-dashboard__marker--waste {
            top: 18%;
            left: 8%;
          }

          .ecovision-dashboard__marker--tree {
            top: 58%;
            left: 30%;
          }

          .ecovision-dashboard__marker--report {
            top: 36%;
            left: 38%;
          }
        }
      `}</style>
    </main>
  );
};

export default Dashboard;