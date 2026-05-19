// src/pages/Home.jsx

import React from 'react';
import { Link } from 'react-router-dom';

const translations = {
  ru: {
    eyebrow: 'Платформа экологического мониторинга',
    title: 'EcoVision помогает городам быстрее находить экологические проблемы',
    subtitle:
      'Система использует дроны, компьютерное зрение и ГИС-карты, чтобы обнаруживать мусор, зоны загрязнения и визуальные признаки стресса у городских деревьев.',
    primaryCta: 'Протестировать ИИ',
    secondaryCta: 'Заказать обследование',
    dashboardCta: 'Открыть панель',

    statArea: 'км² территории в демо-мониторинге',
    statWaste: 'зон загрязнения найдено',
    statTrees: 'деревьев отмечено пилотным модулем',
    statAlerts: 'активных эко-уведомлений',

    problemEyebrow: 'Проблема',
    problemTitle: 'Ручной экологический мониторинг слишком медленный',
    problemSubtitle:
      'Городские службы часто узнают о мусоре, загрязнённых участках и проблемах зелёных зон слишком поздно. Большие территории сложно регулярно проверять вручную.',
    problem1Title: 'Разрозненные данные',
    problem1Text:
      'Фотографии, жалобы и отчёты часто хранятся отдельно и не дают полной картины состояния территории.',
    problem2Title: 'Медленная реакция',
    problem2Text:
      'Инспекторам нужно много времени, чтобы объехать парки, дворы, промышленные зоны и окраины города.',
    problem3Title: 'Нет карты рисков',
    problem3Text:
      'Без привязки к карте сложно понять, где проблемы повторяются и какие зоны требуют приоритетной проверки.',

    solutionEyebrow: 'Решение',
    solutionTitle: 'EcoVision превращает изображения в экологическую аналитику',
    solutionSubtitle:
      'Платформа анализирует фото с дронов или загруженные изображения, направляет их в нужную AI-ветку и отображает результат в формате, удобном для городского оператора.',

    featureWasteTitle: 'Детекция мусора',
    featureWasteText:
      'Отдельная AI-ветка предназначена для поиска мусора, скоплений отходов и потенциальных стихийных свалок.',
    featureTreeTitle: 'Анализ деревьев',
    featureTreeText:
      'MVP использует модель, обученную на листьях яблони, как пилот для декоративных яблонь и визуально похожих городских деревьев. В дальнейшем будут добавлены ии-модели для других видов деревьев.',
    featureMapTitle: 'ГИС-карта',
    featureMapText:
      'Результаты анализа можно отображать на карте как маркеры, зоны риска и тепловые участки.',
    featureAlertsTitle: 'Эко-уведомления',
    featureAlertsText:
      'Система помогает быстро выделять участки, которые требуют проверки или реагирования городских служб.',

    howEyebrow: 'Как это работает',
    howTitle: 'От снимка до решения — за несколько шагов',
    step1Title: 'Сбор данных',
    step1Text:
      'Дрон или пользователь загружает фото городской территории: парка, двора, зелёной зоны, мусора или дерева.',
    step2Title: 'Выбор AI-модуля',
    step2Text:
      'Backend направляет изображение в нужную ветку: анализ мусора или пилотный анализ декоративной яблони.',
    step3Title: 'Карта и уведомления',
    step3Text:
      'Результаты появляются в панели: оператор видит карту, статистику, проблемные зоны и эко-уведомления.',
    step4Title: 'Реагирование',
    step4Text:
      'Городская служба получает приоритетный список участков для проверки, уборки или повторного обследования.',

    servicesEyebrow: 'Услуги',
    servicesTitle: 'Что можно заказать через EcoVision',
    servicesSubtitle:
      'EcoVision можно использовать как цифровую платформу и как сервис обследования территорий с помощью дронов.',
    service1Title: 'Обследование территории дроном',
    service1Text:
      'Сбор фото и видео с городской территории: парки, дворы, промышленные зоны, окраины и зелёные участки.',
    service2Title: 'ИИ-анализ изображений',
    service2Text:
      'Проверка изображений на наличие мусора, зон загрязнения и визуальных признаков стресса у деревьев.',
    service3Title: 'Экологический отчёт',
    service3Text:
      'Формирование отчёта с проблемными зонами, приоритетами, статистикой и рекомендациями для городской службы.',
    service4Title: 'Городская панель мониторинга',
    service4Text:
      'Демонстрационная панель с картой, уведомлениями, фильтрами и аналитикой по экологическим событиям.',
    requestService: 'Оставить заявку',

    audienceEyebrow: 'Для кого',
    audienceTitle: 'EcoVision подходит для городских и экологических команд',
    audienceMunicipal: 'Муниципалитеты',
    audienceMunicipalText: 'Мониторинг парков, дворов, окраин и общественных пространств.',
    audienceEco: 'Экологические службы',
    audienceEcoText: 'Быстрое выявление загрязнённых участков и зон риска.',
    audienceSmart: 'Проекты умного города',
    audienceSmartText: 'Интеграция экологических данных в городскую цифровую инфраструктуру.',
    audienceOperators: 'Операторы инфраструктуры',
    audienceOperatorsText: 'Контроль состояния территорий, зелёных зон и объектов обслуживания.',

    aboutEyebrow: 'О проекте',
    aboutTitle: 'EcoVision — это не просто детектор мусора',
    aboutText1:
      'EcoVision позиционируется как платформа городской экологической аналитики. Её задача — не заменить специалистов, а ускорить обнаружение проблем и помочь принимать решения на основе данных.',
    aboutText2:
      'В демонстрационной версии проект показывает две AI-ветки: модуль детекции мусора и пилотный анализ декоративных яблонь. Такой подход позволяет показать работающий MVP сейчас и расширить систему позже.',
    aboutPoint1: 'Дроны для быстрого сбора данных',
    aboutPoint2: 'Две AI-ветки: мусор и пилотный анализ деревьев',
    aboutPoint3: 'ГИС-карта для отображения проблемных зон',
    aboutPoint4: 'Отчёты и уведомления для городских служб',

    finalTitle: 'Город видит экологические проблемы раньше',
    finalSubtitle:
      'Запустите демонстрационный анализ или оставьте заявку на обследование территории.',
    finalPrimary: 'Перейти к анализу',
    finalSecondary: 'Заказать обследование'
  },

  en: {
    eyebrow: 'Environmental monitoring platform',
    title: 'EcoVision helps cities detect environmental issues faster',
    subtitle:
      'The system uses drones, computer vision and GIS maps to detect waste, pollution zones and visual stress signs in urban trees.',
    primaryCta: 'Test AI',
    secondaryCta: 'Request inspection',
    dashboardCta: 'Open dashboard',

    statArea: 'km² in demo monitoring',
    statWaste: 'pollution zones detected',
    statTrees: 'trees marked by pilot module',
    statAlerts: 'active eco alerts',

    problemEyebrow: 'Problem',
    problemTitle: 'Manual environmental monitoring is too slow',
    problemSubtitle:
      'City services often learn about waste, polluted areas and green zone issues too late. Large territories are difficult to inspect manually on a regular basis.',
    problem1Title: 'Fragmented data',
    problem1Text:
      'Photos, complaints and reports are often stored separately and do not provide a complete picture of the territory.',
    problem2Title: 'Slow response',
    problem2Text:
      'Inspectors need a lot of time to cover parks, courtyards, industrial zones and city outskirts.',
    problem3Title: 'No risk map',
    problem3Text:
      'Without map-based data, it is difficult to understand where problems repeat and which zones require priority inspection.',

    solutionEyebrow: 'Solution',
    solutionTitle: 'EcoVision turns images into environmental intelligence',
    solutionSubtitle:
      'The platform analyzes drone photos or uploaded images, routes them to the correct AI branch and displays results in a city-operator-friendly format.',

    featureWasteTitle: 'Waste detection',
    featureWasteText:
      'A separate AI branch is designed to detect litter, waste clusters and possible illegal dumping areas.',
    featureTreeTitle: 'Pilot ornamental apple tree analysis',
    featureTreeText:
      'The MVP uses an existing model trained on apple leaves as a pilot for ornamental apple trees and visually similar urban trees.',
    featureMapTitle: 'GIS map',
    featureMapText:
      'Analysis results can be displayed on the map as markers, risk zones and heat areas.',
    featureAlertsTitle: 'Eco alerts',
    featureAlertsText:
      'The system helps highlight areas that require inspection or response from city services.',

    howEyebrow: 'How it works',
    howTitle: 'From image to decision in a few steps',
    step1Title: 'Data collection',
    step1Text:
      'A drone or user uploads a photo of an urban area: park, courtyard, green zone, waste or tree.',
    step2Title: 'AI module selection',
    step2Text:
      'The backend routes the image to the correct branch: waste analysis or pilot tree analysis.',
    step3Title: 'Map and alerts',
    step3Text:
      'Results appear in the dashboard: the operator sees a map, statistics, problem zones and eco alerts.',
    step4Title: 'Response',
    step4Text:
      'The city service receives a prioritized list of areas for inspection, cleanup or repeated monitoring.',

    servicesEyebrow: 'Services',
    servicesTitle: 'What can be ordered through EcoVision',
    servicesSubtitle:
      'EcoVision can be used as a digital platform and as a drone-based inspection service.',
    service1Title: 'Drone territory inspection',
    service1Text:
      'Photo and video collection from urban areas: parks, courtyards, industrial zones, outskirts and green areas.',
    service2Title: 'AI image analysis',
    service2Text:
      'Image analysis for waste, pollution zones and visual stress signs in urban trees.',
    service3Title: 'Environmental report',
    service3Text:
      'Report generation with problem zones, priorities, statistics and recommendations for city services.',
    service4Title: 'City monitoring dashboard',
    service4Text:
      'Demo dashboard with a map, alerts, filters and analytics for environmental events.',
    requestService: 'Submit request',

    audienceEyebrow: 'For whom',
    audienceTitle: 'EcoVision is built for city and environmental teams',
    audienceMunicipal: 'Municipalities',
    audienceMunicipalText: 'Monitoring of parks, courtyards, outskirts and public spaces.',
    audienceEco: 'Environmental services',
    audienceEcoText: 'Fast detection of polluted areas and risk zones.',
    audienceSmart: 'Smart city programs',
    audienceSmartText: 'Integration of environmental data into urban digital infrastructure.',
    audienceOperators: 'Infrastructure operators',
    audienceOperatorsText: 'Control of territories, green zones and service areas.',

    aboutEyebrow: 'About the project',
    aboutTitle: 'EcoVision is more than a trash detector',
    aboutText1:
      'EcoVision is positioned as an urban environmental intelligence platform. Its goal is not to replace specialists, but to speed up issue detection and support data-driven decisions.',
    aboutText2:
      'The demo version shows two AI branches: a future waste detection module and a pilot ornamental apple tree analysis based on an already trained apple leaf model. This makes it possible to show a working MVP now and expand the system later.',
    aboutPoint1: 'Drones for fast data collection',
    aboutPoint2: 'Two AI branches: waste and pilot tree analysis',
    aboutPoint3: 'GIS map for displaying problem zones',
    aboutPoint4: 'Reports and alerts for city services',

    finalTitle: 'The city sees environmental issues earlier',
    finalSubtitle:
      'Start the demo analysis or request a territory inspection.',
    finalPrimary: 'Go to analysis',
    finalSecondary: 'Request inspection'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const Home = ({ lang = 'ru' }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const stats = [
    {
      value: currentLang === 'ru' ? '3,2' : '3.2',
      label: t.statArea
    },
    {
      value: '14',
      label: t.statWaste
    },
    {
      value: '8',
      label: t.statTrees
    },
    {
      value: '5',
      label: t.statAlerts
    }
  ];

  const problems = [
    {
      icon: '🧩',
      title: t.problem1Title,
      text: t.problem1Text
    },
    {
      icon: '⏱️',
      title: t.problem2Title,
      text: t.problem2Text
    },
    {
      icon: '🗺️',
      title: t.problem3Title,
      text: t.problem3Text
    }
  ];

  const features = [
    {
      icon: '♻️',
      title: t.featureWasteTitle,
      text: t.featureWasteText
    },
    {
      icon: '🌳',
      title: t.featureTreeTitle,
      text: t.featureTreeText
    },
    {
      icon: '📍',
      title: t.featureMapTitle,
      text: t.featureMapText
    },
    {
      icon: '⚠️',
      title: t.featureAlertsTitle,
      text: t.featureAlertsText
    }
  ];

  const steps = [
    {
      number: '01',
      title: t.step1Title,
      text: t.step1Text
    },
    {
      number: '02',
      title: t.step2Title,
      text: t.step2Text
    },
    {
      number: '03',
      title: t.step3Title,
      text: t.step3Text
    },
    {
      number: '04',
      title: t.step4Title,
      text: t.step4Text
    }
  ];

  const services = [
    {
      icon: '🛰️',
      title: t.service1Title,
      text: t.service1Text
    },
    {
      icon: '🧠',
      title: t.service2Title,
      text: t.service2Text
    },
    {
      icon: '📄',
      title: t.service3Title,
      text: t.service3Text
    },
    {
      icon: '📊',
      title: t.service4Title,
      text: t.service4Text
    }
  ];

  const audience = [
    {
      icon: '🏛️',
      title: t.audienceMunicipal,
      text: t.audienceMunicipalText
    },
    {
      icon: '🌿',
      title: t.audienceEco,
      text: t.audienceEcoText
    },
    {
      icon: '🏙️',
      title: t.audienceSmart,
      text: t.audienceSmartText
    },
    {
      icon: '🔧',
      title: t.audienceOperators,
      text: t.audienceOperatorsText
    }
  ];

  const aboutPoints = [
    t.aboutPoint1,
    t.aboutPoint2,
    t.aboutPoint3,
    t.aboutPoint4
  ];

  return (
    <main className="ecovision-home">
      <section className="ecovision-hero" id="home">
        <div className="ecovision-hero__grid"></div>

        <div className="ecovision-container ecovision-hero__content">
          <div className="ecovision-hero__left">
            <div className="ecovision-eyebrow">
              <span></span>
              {t.eyebrow}
            </div>

            <h1>{t.title}</h1>

            <p className="ecovision-hero__subtitle">
              {t.subtitle}
            </p>

            <div className="ecovision-hero__actions">
              <Link to="/analysis" className="ecovision-btn ecovision-btn--primary">
                {t.primaryCta}
              </Link>

              <Link to="/drone-request" className="ecovision-btn ecovision-btn--ghost">
                {t.secondaryCta}
              </Link>

              <Link to="/dashboard" className="ecovision-btn ecovision-btn--soft">
                {t.dashboardCta}
              </Link>
            </div>
          </div>

          <div className="ecovision-hero__visual" aria-hidden="true">
            <div className="ecovision-map-card">
              <div className="ecovision-map-card__top">
                <span>EcoVision</span>
                <b>{currentLang === 'ru' ? 'Мониторинг' : 'Monitoring'}</b>
              </div>

              <div className="ecovision-map-card__map">
                <div className="ecovision-map-card__lines"></div>

                <span className="ecovision-map-marker ecovision-map-marker--one">♻️</span>
                <span className="ecovision-map-marker ecovision-map-marker--two">🌳</span>
                <span className="ecovision-map-marker ecovision-map-marker--three">⚠️</span>

                <div className="ecovision-map-heat ecovision-map-heat--one"></div>
                <div className="ecovision-map-heat ecovision-map-heat--two"></div>
              </div>

              <div className="ecovision-map-card__bottom">
                <div>
                  <strong>14</strong>
                  <span>{currentLang === 'ru' ? 'событий' : 'events'}</span>
                </div>

                <div>
                  <strong>87%</strong>
                  <span>{currentLang === 'ru' ? 'приоритет' : 'priority'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ecovision-container">
          <div className="ecovision-stats">
            {stats.map((item) => (
              <article key={item.label} className="ecovision-stat">
                <strong>{item.value}</strong>
                <span>{item.label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ecovision-section ecovision-section--light">
        <div className="ecovision-container">
          <div className="ecovision-section-heading">
            <div className="ecovision-eyebrow ecovision-eyebrow--dark">
              <span></span>
              {t.problemEyebrow}
            </div>

            <h2>{t.problemTitle}</h2>

            <p>{t.problemSubtitle}</p>
          </div>

          <div className="ecovision-card-grid ecovision-card-grid--three">
            {problems.map((item) => (
              <article key={item.title} className="ecovision-info-card">
                <div className="ecovision-info-card__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ecovision-section ecovision-section--dark">
        <div className="ecovision-container">
          <div className="ecovision-split">
            <div>
              <div className="ecovision-eyebrow">
                <span></span>
                {t.solutionEyebrow}
              </div>

              <h2>{t.solutionTitle}</h2>

              <p>{t.solutionSubtitle}</p>
            </div>

            <div className="ecovision-feature-list">
              {features.map((item) => (
                <article key={item.title} className="ecovision-feature">
                  <div className="ecovision-feature__icon">{item.icon}</div>

                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ecovision-section ecovision-section--light">
        <div className="ecovision-container">
          <div className="ecovision-section-heading">
            <div className="ecovision-eyebrow ecovision-eyebrow--dark">
              <span></span>
              {t.howEyebrow}
            </div>

            <h2>{t.howTitle}</h2>
          </div>

          <div className="ecovision-steps">
            {steps.map((step) => (
              <article key={step.number} className="ecovision-step">
                <span>{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ecovision-section ecovision-section--soft" id="services">
        <div className="ecovision-container">
          <div className="ecovision-section-heading">
            <div className="ecovision-eyebrow ecovision-eyebrow--dark">
              <span></span>
              {t.servicesEyebrow}
            </div>

            <h2>{t.servicesTitle}</h2>

            <p>{t.servicesSubtitle}</p>
          </div>

          <div className="ecovision-card-grid ecovision-card-grid--four">
            {services.map((item) => (
              <article key={item.title} className="ecovision-service-card">
                <div className="ecovision-service-card__icon">{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="ecovision-center-action">
            <Link to="/drone-request" className="ecovision-btn ecovision-btn--primary-dark">
              {t.requestService}
            </Link>
          </div>
        </div>
      </section>

      <section className="ecovision-section ecovision-section--light">
        <div className="ecovision-container">
          <div className="ecovision-section-heading">
            <div className="ecovision-eyebrow ecovision-eyebrow--dark">
              <span></span>
              {t.audienceEyebrow}
            </div>

            <h2>{t.audienceTitle}</h2>
          </div>

          <div className="ecovision-card-grid ecovision-card-grid--four">
            {audience.map((item) => (
              <article key={item.title} className="ecovision-audience-card">
                <div>{item.icon}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ecovision-section ecovision-section--dark" id="about">
        <div className="ecovision-container">
          <div className="ecovision-about">
            <div>
              <div className="ecovision-eyebrow">
                <span></span>
                {t.aboutEyebrow}
              </div>

              <h2>{t.aboutTitle}</h2>

              <p>{t.aboutText1}</p>
              <p>{t.aboutText2}</p>
            </div>

            <div className="ecovision-about__panel">
              {aboutPoints.map((point) => (
                <div key={point} className="ecovision-about__point">
                  <span>✓</span>
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ecovision-final">
        <div className="ecovision-container ecovision-final__content">
          <h2>{t.finalTitle}</h2>
          <p>{t.finalSubtitle}</p>

          <div className="ecovision-final__actions">
            <Link to="/analysis" className="ecovision-btn ecovision-btn--primary">
              {t.finalPrimary}
            </Link>

            <Link to="/drone-request" className="ecovision-btn ecovision-btn--ghost">
              {t.finalSecondary}
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        .ecovision-home {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-bg-3: #0f3b31;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);

          min-height: 100vh;
          background: #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 48px;
          background:
            radial-gradient(circle at 18% 18%, rgba(46, 229, 157, 0.24), transparent 32%),
            radial-gradient(circle at 82% 10%, rgba(54, 214, 255, 0.18), transparent 30%),
            linear-gradient(135deg, #061713 0%, #0b2721 58%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-hero__grid {
          position: absolute;
          inset: 0;
          opacity: 0.17;
          background-image:
            linear-gradient(rgba(255,255,255,0.16) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.16) 1px, transparent 1px);
          background-size: 46px 46px;
          mask-image: linear-gradient(180deg, black, transparent 82%);
          pointer-events: none;
        }

        .ecovision-hero__content {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: minmax(0, 1.08fr) minmax(380px, 0.92fr);
          gap: 54px;
          align-items: center;
        }

        .ecovision-eyebrow {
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
          backdrop-filter: blur(12px);
        }

        .ecovision-eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-eyebrow--dark {
          border-color: rgba(6, 23, 19, 0.09);
          background: rgba(46, 229, 157, 0.1);
          color: #047857;
        }

        .ecovision-hero h1 {
          margin: 24px 0 0;
          max-width: 760px;
          font-size: clamp(44px, 7vw, 78px);
          line-height: 0.94;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-hero__subtitle {
          max-width: 680px;
          margin: 26px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.68;
          font-weight: 500;
        }

        .ecovision-hero__actions,
        .ecovision-final__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 34px;
        }

        .ecovision-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 50px;
          padding: 14px 22px;
          border-radius: 999px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          font-size: 15px;
          font-weight: 850;
          transition:
            transform 0.22s ease,
            box-shadow 0.22s ease,
            background 0.22s ease;
        }

        .ecovision-btn:hover {
          transform: translateY(-2px);
        }

        .ecovision-btn--primary,
        .ecovision-btn--primary-dark {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 18px 38px rgba(46, 229, 157, 0.23);
        }

        .ecovision-btn--ghost {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white);
        }

        .ecovision-btn--soft {
          border: 1px solid rgba(46, 229, 157, 0.28);
          background: rgba(46, 229, 157, 0.12);
          color: var(--eco-white);
        }

        .ecovision-btn--primary-dark {
          width: fit-content;
        }

        .ecovision-hero__visual {
          position: relative;
        }

        .ecovision-map-card {
          position: relative;
          overflow: hidden;
          padding: 18px;
          border: 1px solid rgba(255, 255, 255, 0.16);
          border-radius: 34px;
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 34px 100px rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(18px);
        }

        .ecovision-map-card__top,
        .ecovision-map-card__bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }

        .ecovision-map-card__top {
          margin-bottom: 16px;
        }

        .ecovision-map-card__top span {
          color: var(--eco-white);
          font-size: 22px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-map-card__top b {
          padding: 8px 11px;
          border-radius: 999px;
          background: rgba(46, 229, 157, 0.16);
          color: var(--eco-accent);
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-map-card__map {
          position: relative;
          overflow: hidden;
          min-height: 360px;
          border-radius: 26px;
          background:
            radial-gradient(circle at 30% 32%, rgba(46, 229, 157, 0.17), transparent 24%),
            radial-gradient(circle at 72% 70%, rgba(54, 214, 255, 0.14), transparent 24%),
            linear-gradient(135deg, #09231d, #0f3b31);
        }

        .ecovision-map-card__lines {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.22) 1px, transparent 1px);
          background-size: 42px 42px;
        }

        .ecovision-map-marker {
          position: absolute;
          z-index: 3;
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #ffffff;
          box-shadow: 0 16px 34px rgba(0, 0, 0, 0.24);
          font-size: 23px;
        }

        .ecovision-map-marker--one {
          top: 24%;
          left: 20%;
        }

        .ecovision-map-marker--two {
          top: 56%;
          left: 56%;
        }

        .ecovision-map-marker--three {
          top: 34%;
          left: 76%;
        }

        .ecovision-map-heat {
          position: absolute;
          z-index: 1;
          border-radius: 50%;
          filter: blur(8px);
          opacity: 0.62;
        }

        .ecovision-map-heat--one {
          width: 160px;
          height: 160px;
          top: 18%;
          left: 12%;
          background: rgba(245, 158, 11, 0.38);
        }

        .ecovision-map-heat--two {
          width: 210px;
          height: 210px;
          right: 10%;
          bottom: 10%;
          background: rgba(46, 229, 157, 0.32);
        }

        .ecovision-map-card__bottom {
          margin-top: 16px;
        }

        .ecovision-map-card__bottom div {
          flex: 1;
          padding: 16px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ecovision-map-card__bottom strong {
          display: block;
          color: var(--eco-white);
          font-size: 28px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-map-card__bottom span {
          display: block;
          margin-top: 7px;
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 700;
        }

        .ecovision-stats {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-top: 58px;
        }

        .ecovision-stat {
          padding: 22px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.08);
          backdrop-filter: blur(14px);
        }

        .ecovision-stat strong {
          display: block;
          color: var(--eco-white);
          font-size: 34px;
          line-height: 1;
          font-weight: 950;
          letter-spacing: -0.05em;
        }

        .ecovision-stat span {
          display: block;
          margin-top: 8px;
          color: var(--eco-white-muted);
          font-size: 13px;
          line-height: 1.45;
          font-weight: 700;
        }

        .ecovision-section {
          padding: 92px 0;
        }

        .ecovision-section--light {
          background: #f5fbf8;
        }

        .ecovision-section--soft {
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.12), transparent 32%),
            #eef7f2;
        }

        .ecovision-section--dark {
          background:
            radial-gradient(circle at 18% 20%, rgba(46, 229, 157, 0.16), transparent 34%),
            linear-gradient(135deg, #061713, #0b2721);
          color: var(--eco-white);
        }

        .ecovision-section-heading {
          max-width: 820px;
          margin: 0 auto 42px;
          text-align: center;
        }

        .ecovision-section-heading h2,
        .ecovision-split h2,
        .ecovision-about h2,
        .ecovision-final h2 {
          margin: 20px 0 0;
          font-size: clamp(34px, 5vw, 56px);
          line-height: 1;
          font-weight: 950;
          letter-spacing: -0.065em;
        }

        .ecovision-section-heading p,
        .ecovision-split p,
        .ecovision-about p,
        .ecovision-final p {
          margin: 20px 0 0;
          color: var(--eco-muted);
          font-size: 17px;
          line-height: 1.75;
          font-weight: 500;
        }

        .ecovision-section--dark .ecovision-split p,
        .ecovision-section--dark .ecovision-about p,
        .ecovision-section--dark .ecovision-section-heading p {
          color: var(--eco-white-muted);
        }

        .ecovision-card-grid {
          display: grid;
          gap: 22px;
        }

        .ecovision-card-grid--three {
          grid-template-columns: repeat(3, 1fr);
        }

        .ecovision-card-grid--four {
          grid-template-columns: repeat(4, 1fr);
        }

        .ecovision-info-card,
        .ecovision-service-card,
        .ecovision-audience-card {
          padding: 26px;
          border: 1px solid var(--eco-border);
          border-radius: 28px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-info-card__icon,
        .ecovision-service-card__icon,
        .ecovision-audience-card div {
          width: 52px;
          height: 52px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 22px;
          border-radius: 18px;
          background: #eefbf5;
          font-size: 26px;
        }

        .ecovision-info-card h3,
        .ecovision-service-card h3,
        .ecovision-audience-card h3,
        .ecovision-feature h3,
        .ecovision-step h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 21px;
          line-height: 1.18;
          font-weight: 900;
          letter-spacing: -0.035em;
        }

        .ecovision-info-card p,
        .ecovision-service-card p,
        .ecovision-audience-card p,
        .ecovision-feature p,
        .ecovision-step p {
          margin: 12px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.7;
          font-weight: 500;
        }

        .ecovision-split {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: 46px;
          align-items: start;
        }

        .ecovision-section--dark .ecovision-split h2,
        .ecovision-section--dark .ecovision-feature h3,
        .ecovision-section--dark .ecovision-about h2 {
          color: var(--eco-white);
        }

        .ecovision-feature-list {
          display: grid;
          grid-template-columns: 1fr;
          gap: 16px;
        }

        .ecovision-feature {
          display: grid;
          grid-template-columns: 54px 1fr;
          gap: 16px;
          padding: 20px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 24px;
          background: rgba(255, 255, 255, 0.08);
        }

        .ecovision-feature__icon {
          width: 54px;
          height: 54px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 18px;
          background: rgba(46, 229, 157, 0.14);
          font-size: 26px;
        }

        .ecovision-feature p {
          color: var(--eco-white-muted);
        }

        .ecovision-steps {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          counter-reset: steps;
        }

        .ecovision-step {
          position: relative;
          padding: 26px;
          overflow: hidden;
          border: 1px solid var(--eco-border);
          border-radius: 28px;
          background: #ffffff;
          box-shadow: 0 18px 50px rgba(9, 35, 29, 0.08);
        }

        .ecovision-step span {
          display: inline-flex;
          margin-bottom: 24px;
          color: #047857;
          font-size: 36px;
          font-weight: 950;
          letter-spacing: -0.07em;
        }

        .ecovision-center-action {
          display: flex;
          justify-content: center;
          margin-top: 38px;
        }

        .ecovision-audience-card {
          text-align: left;
        }

        .ecovision-about {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(360px, 0.95fr);
          gap: 52px;
          align-items: center;
        }

        .ecovision-about__panel {
          padding: 28px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-radius: 30px;
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 26px 70px rgba(0, 0, 0, 0.2);
        }

        .ecovision-about__point {
          display: grid;
          grid-template-columns: 34px 1fr;
          gap: 13px;
          align-items: center;
          padding: 16px 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .ecovision-about__point:last-child {
          border-bottom: none;
        }

        .ecovision-about__point span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-weight: 950;
        }

        .ecovision-about__point p {
          margin: 0;
          color: var(--eco-white);
          font-size: 15px;
          line-height: 1.5;
          font-weight: 750;
        }

        .ecovision-final {
          padding: 96px 0;
          background:
            radial-gradient(circle at 20% 20%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 80% 20%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713, #0b2721);
          color: var(--eco-white);
          text-align: center;
        }

        .ecovision-final__content {
          max-width: 820px;
        }

        .ecovision-final h2 {
          margin: 0;
        }

        .ecovision-final p {
          max-width: 620px;
          margin: 20px auto 0;
          color: var(--eco-white-muted);
        }

        .ecovision-final__actions {
          justify-content: center;
        }

        @media (max-width: 1040px) {
          .ecovision-hero__content,
          .ecovision-split,
          .ecovision-about {
            grid-template-columns: 1fr;
          }

          .ecovision-card-grid--four {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-steps {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 760px) {
          .ecovision-container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-hero {
            padding: 126px 0 40px;
          }

          .ecovision-hero__content {
            gap: 38px;
          }

          .ecovision-hero__actions,
          .ecovision-final__actions {
            flex-direction: column;
          }

          .ecovision-btn {
            width: 100%;
          }

          .ecovision-stats {
            grid-template-columns: repeat(2, 1fr);
            margin-top: 38px;
          }

          .ecovision-card-grid--three,
          .ecovision-card-grid--four,
          .ecovision-steps {
            grid-template-columns: 1fr;
          }

          .ecovision-section {
            padding: 72px 0;
          }

          .ecovision-map-card__map {
            min-height: 300px;
          }
        }

        @media (max-width: 480px) {
          .ecovision-stats {
            grid-template-columns: 1fr;
          }

          .ecovision-map-card {
            padding: 12px;
            border-radius: 26px;
          }

          .ecovision-map-card__bottom {
            flex-direction: column;
          }

          .ecovision-map-card__bottom div {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
};

export default Home;