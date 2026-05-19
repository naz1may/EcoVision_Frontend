// src/components/Library.jsx

import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const translations = {
  ru: {
    loading: 'Загрузка материалов...',
    eyebrow: 'База знаний EcoVision',
    title: 'Экологические материалы и отчёты',
    subtitle:
      'Материалы о городском экологическом мониторинге, ИИ-распознавании мусора, состоянии зелёных зон, ГИС-картах и обследованиях с помощью дронов.',
    backendError:
      'Не удалось загрузить материалы с сервера. Сейчас показаны демонстрационные материалы для проекта.',
    fallbackNotice:
      'Материалы с сервера пока не добавлены. Показаны базовые материалы EcoVision для демонстрации.',
    readMore: 'Открыть материал',
    close: 'Закрыть',
    updated: 'Обновлено',
    minutes: 'мин чтения',
    featured: 'Демо-материал',
    noArticles: 'Материалы пока не найдены',
    noArticlesSub:
      'Позже здесь появятся экологические отчёты, инструкции по ИИ-анализу и аналитика по городским территориям.',
    all: 'Все',
    categoryWaste: 'Мусор',
    categoryTrees: 'Деревья',
    categoryGis: 'ГИС',
    categoryDrone: 'Дроны',
    categoryAi: 'ИИ',
    categoryReports: 'Отчёты',
    testAI: 'Протестировать ИИ',
    openDashboard: 'Открыть панель',
    pageHint:
      'Эта страница показывает, что EcoVision — не просто детектор мусора, а городская платформа экологической аналитики.'
  },
  en: {
    loading: 'Loading materials...',
    eyebrow: 'EcoVision Knowledge Base',
    title: 'Environmental Insights & Reports',
    subtitle:
      'Materials about urban environmental monitoring, AI waste detection, tree health, GIS maps and drone inspections.',
    backendError:
      'Could not load materials from the server. Demo project materials are shown instead.',
    fallbackNotice:
      'No server materials have been added yet. Basic EcoVision materials are shown for the demo.',
    readMore: 'Open material',
    close: 'Close',
    updated: 'Updated',
    minutes: 'min read',
    featured: 'Demo material',
    noArticles: 'No materials found yet',
    noArticlesSub:
      'Environmental reports, AI guides and urban analytics will appear here later.',
    all: 'All',
    categoryWaste: 'Waste',
    categoryTrees: 'Trees',
    categoryGis: 'GIS',
    categoryDrone: 'Drones',
    categoryAi: 'AI',
    categoryReports: 'Reports',
    testAI: 'Test AI',
    openDashboard: 'Open dashboard',
    pageHint:
      'This page shows that EcoVision is not just a trash detector, but a full urban environmental intelligence platform.'
  }
};

const fallbackArticles = {
  ru: [
    {
      id: 'fallback-waste-detection',
      title: 'Как EcoVision обнаруживает мусор и стихийные свалки',
      description:
        'ИИ-модуль анализирует изображения городской территории и находит признаки мусора, скоплений отходов и потенциальных зон загрязнения.',
      content:
        'Модуль распознавания мусора использует компьютерное зрение для поиска объектов, связанных с загрязнением городской среды. В демонстрационной версии система может анализировать загруженные изображения и выделять зоны, где заметны пластиковый мусор, смешанные отходы, крупные объекты или потенциальные свалки. Для городского оператора это превращается не просто в картинку с рамками, а в понятный экологический сигнал: где находится проблема, насколько она приоритетна и нужно ли отправить участок на проверку.',
      category: 'waste',
      readTime: 4,
      date: '2026-05-17',
      tags: ['ИИ-распознавание', 'Мусор', 'Городской мониторинг']
    },
    {
      id: 'fallback-tree-health',
      title: 'Мониторинг состояния городских деревьев',
      description:
        'Пилотный ИИ-модуль анализирует визуальные признаки стресса, пятнистости, ржавчинных поражений и налёта на листьях городских деревьев.',
      content:
        'В демонстрационной версии EcoVision можно использовать уже обученный модуль анализа листьев как пилотный инструмент для декоративных городских деревьев. Система не заменяет специалиста по озеленению, но помогает быстрее найти визуальные признаки проблемы: пятнистость, ржавчинные поражения, налёт или общее ухудшение состояния листа. Такой подход хорошо подходит для демонстрации идеи: город получает ранний сигнал и может быстрее направить инспектора или арбориста на проверку.',
      category: 'trees',
      readTime: 5,
      date: '2026-05-17',
      tags: ['Деревья', 'Зелёные зоны', 'Пилотный ИИ']
    },
    {
      id: 'fallback-gis-dashboard',
      title: 'Зачем EcoVision нужна ГИС-панель',
      description:
        'Карта превращает отдельные результаты анализа в понятную систему мониторинга: тепловые зоны, уведомления, районы риска и историю обследований.',
      content:
        'ГИС-панель — ключевая часть EcoVision. Без карты ИИ-анализ остаётся отдельным результатом по одной фотографии. С картой городская служба видит распределение проблем по территории: где чаще появляется мусор, какие зоны требуют повторной проверки, где ухудшается состояние зелёных насаждений. В демонстрационной версии можно использовать тестовые данные, маркеры и тепловые зоны, чтобы показать полный сценарий работы платформы.',
      category: 'gis',
      readTime: 3,
      date: '2026-05-17',
      tags: ['ГИС', 'Тепловые зоны', 'Эко-уведомления']
    },
    {
      id: 'fallback-drone-monitoring',
      title: 'Обследование городских территорий с помощью дронов',
      description:
        'Дроны помогают быстро обследовать парки, дворы, промышленные зоны и окраины города без постоянных ручных инспекций.',
      content:
        'Обследование с помощью дронов — это сервисная часть EcoVision. Город или организация может заказать проверку территории, после чего дрон собирает фото, видео и координаты. Затем данные проходят через ИИ-анализ и отображаются на карте. Такой сценарий хорошо подходит для работы с городскими структурами: заказчик получает не просто фотографии, а структурированный экологический отчёт с проблемными зонами и приоритетами.',
      category: 'drone',
      readTime: 4,
      date: '2026-05-17',
      tags: ['Дроны', 'Умный город', 'Обследование']
    },
    {
      id: 'fallback-ai-pipeline',
      title: 'Как работает ИИ-анализ EcoVision',
      description:
        'Изображение загружается в систему, ИИ определяет объекты, интерфейс показывает результат, а панель добавляет событие на карту.',
      content:
        'Базовый процесс EcoVision можно объяснить просто: пользователь или дрон загружает изображение, сервер отправляет его в модель компьютерного зрения, модель возвращает класс, уверенность и координаты объектов, интерфейс отображает результат, а панель превращает найденную проблему в эко-уведомление. Даже если часть данных в демонстрационной версии тестовая, архитектура выглядит масштабируемой и понятной для развития проекта.',
      category: 'ai',
      readTime: 4,
      date: '2026-05-17',
      tags: ['ИИ', 'Компьютерное зрение', 'Серверный анализ']
    },
    {
      id: 'fallback-reports',
      title: 'Экологические отчёты для городских служб',
      description:
        'EcoVision может формировать отчёты по районам: количество проблемных зон, типы рисков, динамика и приоритеты реагирования.',
      content:
        'Отчётность делает EcoVision полезным не только как техническую демонстрацию, но и как продукт для городских структур. Система может показывать количество найденных зон загрязнения, проблемных деревьев, уровень риска по районам и историю изменений. Для демонстрационной версии достаточно показать карточки статистики и пример отчёта, чтобы объяснить ценность платформы.',
      category: 'reports',
      readTime: 3,
      date: '2026-05-17',
      tags: ['Отчёты', 'Аналитика', 'Городские службы']
    }
  ],
  en: [
    {
      id: 'fallback-waste-detection',
      title: 'How EcoVision detects waste and illegal dumping',
      description:
        'The AI module analyzes urban images and detects visible signs of litter, waste clusters and possible pollution zones.',
      content:
        'The waste detection module uses computer vision to identify pollution-related objects in urban environments. In the demo version, the system can analyze uploaded images and highlight zones with plastic waste, mixed trash, bulky objects or possible dumping areas. For an urban operator, this becomes more than a detection result: it becomes a clear environmental signal with priority and suggested action.',
      category: 'waste',
      readTime: 4,
      date: '2026-05-17',
      tags: ['AI Detection', 'Waste', 'Urban Monitoring']
    },
    {
      id: 'fallback-tree-health',
      title: 'Tree health monitoring for urban green areas',
      description:
        'The pilot AI module analyzes visual signs of stress, leaf spots, rust-like symptoms and powdery coating on city trees.',
      content:
        'In the EcoVision demo version, the existing leaf analysis model can be positioned as a pilot module for ornamental urban trees. The system does not replace a tree specialist, but helps detect visual symptoms earlier and route suspicious cases for review.',
      category: 'trees',
      readTime: 5,
      date: '2026-05-17',
      tags: ['Tree Health', 'Urban Greenery', 'Pilot AI']
    },
    {
      id: 'fallback-gis-dashboard',
      title: 'Why EcoVision needs a GIS dashboard',
      description:
        'A map turns separate AI outputs into a monitoring system with heat zones, alerts, risk areas and inspection history.',
      content:
        'The GIS dashboard is a core part of EcoVision. Without a map, AI analysis is just a result for a single image. With a map, city teams can see where problems are concentrated, which areas require attention and how the situation changes over time.',
      category: 'gis',
      readTime: 3,
      date: '2026-05-17',
      tags: ['GIS', 'Heat Zones', 'Eco Alerts']
    },
    {
      id: 'fallback-drone-monitoring',
      title: 'Drone monitoring as a city service',
      description:
        'Drones help inspect parks, courtyards, industrial zones and city outskirts faster than manual inspections.',
      content:
        'Drone monitoring services represent the service layer of EcoVision. A city or organization can request an inspection, drone data is collected, AI analyzes it and the results appear on the map as structured environmental intelligence.',
      category: 'drone',
      readTime: 4,
      date: '2026-05-17',
      tags: ['Drones', 'Smart City', 'Inspection']
    },
    {
      id: 'fallback-ai-pipeline',
      title: 'How EcoVision AI analysis works',
      description:
        'An image is uploaded, AI detects objects, the interface shows the result and the dashboard adds the event to the map.',
      content:
        'The basic EcoVision process is simple: the user or drone uploads an image, backend sends it to the computer vision model, the model returns class, confidence and coordinates, the frontend displays the result and the dashboard turns the detection into an eco alert.',
      category: 'ai',
      readTime: 4,
      date: '2026-05-17',
      tags: ['AI', 'Computer Vision', 'Backend Analysis']
    },
    {
      id: 'fallback-reports',
      title: 'Environmental reports for city teams',
      description:
        'EcoVision can generate district-level reports: problem zones, risk types, dynamics and response priorities.',
      content:
        'Reporting makes EcoVision useful not only as a technical demo, but also as a product for city operators. The system can show detected pollution zones, tree health issues, risk levels and historical changes.',
      category: 'reports',
      readTime: 3,
      date: '2026-05-17',
      tags: ['Reports', 'Analytics', 'City Teams']
    }
  ]
};

const categoryOrder = ['waste', 'trees', 'gis', 'drone', 'ai', 'reports'];

const replacementRules = {
  ru: [
    [/AI/gi, 'ИИ'],
    [/Dashboard/gi, 'Панель'],
    [/Eco Alerts/gi, 'Эко-уведомления'],
    [/Reports/gi, 'Отчёты'],
    [/Insights/gi, 'Материалы'],
    [/MVP/gi, 'демонстрационная версия'],
    [/Demo/gi, 'демо'],
    [/GIS/gi, 'ГИС'],
    [/Drone/gi, 'Дрон'],
    [/Drones/gi, 'Дроны'],
    [/Waste Detection/gi, 'Распознавание мусора'],
    [/Tree Health/gi, 'Состояние деревьев'],
    [/Computer Vision/gi, 'Компьютерное зрение'],
    [/Smart City/gi, 'Умный город'],
    [/сельском хозяйстве/gi, 'городской экологии'],
    [/сельского хозяйства/gi, 'городской среды'],
    [/сельское хозяйство/gi, 'городская экология'],
    [/сельскохозяйственн[а-яё]*/gi, 'экологический'],
    [/фермерск[а-яё]*/gi, 'городской'],
    [/фермеров/gi, 'городских операторов'],
    [/фермеры/gi, 'городские службы'],
    [/фермер/gi, 'городской оператор'],
    [/агрономов/gi, 'экологических инспекторов'],
    [/агрономы/gi, 'экологические инспекторы'],
    [/агроном/gi, 'экологический инспектор'],
    [/садов/gi, 'зелёных зон'],
    [/сады/gi, 'зелёные зоны'],
    [/сада/gi, 'зелёной зоны'],
    [/сад/gi, 'зелёная зона'],
    [/полей/gi, 'городских территорий'],
    [/поля/gi, 'территории'],
    [/поле/gi, 'территория'],
    [/урожая/gi, 'состояния среды'],
    [/урожай/gi, 'состояние среды'],
    [/растений/gi, 'городских деревьев'],
    [/растения/gi, 'городские деревья'],
    [/растение/gi, 'городское дерево'],
    [/яблонь/gi, 'декоративных городских деревьев'],
    [/яблони/gi, 'городского дерева'],
    [/яблоня/gi, 'городское дерево'],
    [/болезнях растений/gi, 'экологических рисках'],
    [/болезни растений/gi, 'проблемы зелёных зон'],
    [/болезней растений/gi, 'экологических рисков']
  ],
  en: [
    [/agriculture/gi, 'urban ecology'],
    [/agricultural/gi, 'environmental'],
    [/farmers/gi, 'city operators'],
    [/farmer/gi, 'city operator'],
    [/farming/gi, 'urban monitoring'],
    [/agronomists/gi, 'environmental inspectors'],
    [/agronomist/gi, 'environmental inspector'],
    [/orchards/gi, 'green zones'],
    [/orchard/gi, 'green zone'],
    [/fields/gi, 'urban areas'],
    [/field/gi, 'urban area'],
    [/crops/gi, 'urban greenery'],
    [/crop/gi, 'urban greenery'],
    [/plant diseases/gi, 'environmental risks'],
    [/plants/gi, 'city trees'],
    [/plant/gi, 'city tree'],
    [/apple trees/gi, 'ornamental city trees'],
    [/apple tree/gi, 'ornamental city tree']
  ]
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const sanitizeEcoText = (value, lang) => {
  if (typeof value !== 'string') {
    return '';
  }

  const rules = replacementRules[lang] || replacementRules.ru;

  return rules.reduce((text, [pattern, replacement]) => {
    return text.replace(pattern, replacement);
  }, value).trim();
};

const detectCategory = (article, index = 0) => {
  const source = [
    article?.category,
    article?.type,
    article?.title,
    article?.description,
    article?.content,
    article?.body
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (
    source.includes('мусор') ||
    source.includes('свал') ||
    source.includes('отход') ||
    source.includes('trash') ||
    source.includes('waste') ||
    source.includes('dump')
  ) {
    return 'waste';
  }

  if (
    source.includes('дерев') ||
    source.includes('лист') ||
    source.includes('зелён') ||
    source.includes('зелен') ||
    source.includes('tree') ||
    source.includes('leaf') ||
    source.includes('green')
  ) {
    return 'trees';
  }

  if (
    source.includes('гис') ||
    source.includes('gis') ||
    source.includes('карта') ||
    source.includes('map') ||
    source.includes('гео') ||
    source.includes('координат')
  ) {
    return 'gis';
  }

  if (
    source.includes('дрон') ||
    source.includes('drone') ||
    source.includes('uav') ||
    source.includes('бпла')
  ) {
    return 'drone';
  }

  if (
    source.includes('ии') ||
    source.includes('ai') ||
    source.includes('yolo') ||
    source.includes('opencv') ||
    source.includes('computer vision') ||
    source.includes('нейро')
  ) {
    return 'ai';
  }

  if (
    source.includes('отчёт') ||
    source.includes('отчет') ||
    source.includes('report') ||
    source.includes('analytics') ||
    source.includes('аналит')
  ) {
    return 'reports';
  }

  return categoryOrder[index % categoryOrder.length];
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
    year: 'numeric'
  }).format(date);
};

const getFallbackArticles = (lang) => {
  const selectedFallback = fallbackArticles[lang] || fallbackArticles.ru;

  return selectedFallback.map((article) => ({
    ...article,
    isFallback: true
  }));
};

const normalizeArticle = (article, index, lang) => {
  const selectedFallback = getFallbackArticles(lang);
  const fallback = selectedFallback[index % selectedFallback.length];

  const title = sanitizeEcoText(
    article?.title || article?.name || article?.heading || fallback.title,
    lang
  );

  const description = sanitizeEcoText(
    article?.description ||
      article?.summary ||
      article?.excerpt ||
      article?.content ||
      article?.body ||
      fallback.description,
    lang
  );

  const content = sanitizeEcoText(
    article?.content ||
      article?.body ||
      article?.text ||
      article?.description ||
      article?.summary ||
      fallback.content,
    lang
  );

  const category = detectCategory(article, index);

  const tags =
    Array.isArray(article?.tags) && article.tags.length > 0
      ? article.tags.map((tag) => sanitizeEcoText(String(tag), lang)).filter(Boolean)
      : fallback.tags;

  return {
    id: article?.id || article?._id || `backend-article-${index}`,
    title: title || fallback.title,
    description: description || fallback.description,
    content: content || fallback.content,
    category,
    readTime: Number(article?.readTime || article?.read_time || fallback.readTime || 4),
    date: article?.date || article?.created_at || article?.updated_at || fallback.date,
    tags,
    isFallback: false
  };
};

const Library = ({ lang = 'ru' }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasBackendError, setHasBackendError] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchArticles = async () => {
      setLoading(true);
      setHasBackendError(false);

      try {
        const response = await api.get('/library');
        const serverArticles = Array.isArray(response.data) ? response.data : [];

        if (!isMounted) {
          return;
        }

        if (serverArticles.length > 0) {
          const normalizedArticles = serverArticles.map((article, index) => {
            return normalizeArticle(article, index, currentLang);
          });

          setArticles(normalizedArticles);
          setUsingFallback(false);
        } else {
          setArticles(getFallbackArticles(currentLang));
          setUsingFallback(true);
        }
      } catch (error) {
        if (!isMounted) {
          return;
        }

        console.warn('EcoVision Library: не удалось загрузить /library', error);
        setArticles(getFallbackArticles(currentLang));
        setHasBackendError(true);
        setUsingFallback(true);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchArticles();

    return () => {
      isMounted = false;
    };
  }, [currentLang]);

  useEffect(() => {
    if (!selectedArticle) {
      return undefined;
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedArticle(null);
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [selectedArticle]);

  const availableCategories = useMemo(() => {
    const categoriesFromArticles = articles
      .map((article) => article.category)
      .filter(Boolean);

    const uniqueCategories = Array.from(new Set(categoriesFromArticles));

    uniqueCategories.sort((a, b) => {
      return categoryOrder.indexOf(a) - categoryOrder.indexOf(b);
    });

    return ['all', ...uniqueCategories];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    if (activeCategory === 'all') {
      return articles;
    }

    return articles.filter((article) => article.category === activeCategory);
  }, [articles, activeCategory]);

  const getCategoryLabel = (category) => {
    const categoryLabels = {
      all: t.all,
      waste: t.categoryWaste,
      trees: t.categoryTrees,
      gis: t.categoryGis,
      drone: t.categoryDrone,
      ai: t.categoryAi,
      reports: t.categoryReports
    };

    return categoryLabels[category] || category;
  };

  if (loading) {
    return (
      <div className="ecovision-library-loading">
        <div className="ecovision-loader"></div>
        <p>{t.loading}</p>

        <style>{`
          .ecovision-library-loading {
            min-height: 100vh;
            padding-top: 160px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: flex-start;
            gap: 18px;
            background: #061713;
            color: #f4fffb;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-loader {
            width: 46px;
            height: 46px;
            border-radius: 50%;
            border: 4px solid rgba(255, 255, 255, 0.14);
            border-top-color: #2ee59d;
            animation: ecovisionSpin 0.8s linear infinite;
          }

          .ecovision-library-loading p {
            margin: 0;
            color: rgba(244, 255, 251, 0.76);
            font-size: 16px;
            font-weight: 600;
          }

          @keyframes ecovisionSpin {
            to {
              transform: rotate(360deg);
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <main className="ecovision-library">
      <section className="ecovision-library__hero">
        <div className="ecovision-library__hero-grid"></div>

        <div className="ecovision-library__container ecovision-library__hero-content">
          <div className="ecovision-library__eyebrow">
            <span className="ecovision-library__pulse"></span>
            {t.eyebrow}
          </div>

          <h1>{t.title}</h1>

          <p className="ecovision-library__subtitle">
            {t.subtitle}
          </p>

          <div className="ecovision-library__actions">
            <Link to="/analysis" className="ecovision-library__action ecovision-library__action--primary">
              {t.testAI}
            </Link>

            <Link to="/dashboard" className="ecovision-library__action ecovision-library__action--ghost">
              {t.openDashboard}
            </Link>
          </div>

          <p className="ecovision-library__hint">
            {t.pageHint}
          </p>
        </div>
      </section>

      <section className="ecovision-library__content">
        <div className="ecovision-library__container">
          {(hasBackendError || usingFallback) && (
            <div className={`ecovision-library__notice ${hasBackendError ? 'is-error' : ''}`}>
              <span>{hasBackendError ? '⚠️' : '💡'}</span>
              <p>
                {hasBackendError ? t.backendError : t.fallbackNotice}
              </p>
            </div>
          )}

          <div className="ecovision-library__filters" aria-label="EcoVision categories">
            {availableCategories.map((category) => (
              <button
                type="button"
                key={category}
                className={`ecovision-library__filter ${activeCategory === category ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {getCategoryLabel(category)}
              </button>
            ))}
          </div>

          {filteredArticles.length > 0 ? (
            <div className="ecovision-library__grid">
              {filteredArticles.map((article) => (
                <article key={article.id} className="ecovision-card">
                  <div className="ecovision-card__top">
                    <span className={`ecovision-card__category ecovision-card__category--${article.category}`}>
                      {getCategoryLabel(article.category)}
                    </span>

                    {article.isFallback && (
                      <span className="ecovision-card__featured">
                        {t.featured}
                      </span>
                    )}
                  </div>

                  <h2>{article.title}</h2>

                  <p className="ecovision-card__description">
                    {article.description}
                  </p>

                  <div className="ecovision-card__tags">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span key={`${article.id}-${tag}`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="ecovision-card__footer">
                    <div className="ecovision-card__meta">
                      {article.date && (
                        <span>
                          {t.updated}: {formatDate(article.date, currentLang)}
                        </span>
                      )}

                      <span>
                        {article.readTime} {t.minutes}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="ecovision-card__button"
                      onClick={() => setSelectedArticle(article)}
                    >
                      {t.readMore}
                      <span>→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="ecovision-library__empty">
              <div className="ecovision-library__empty-icon">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                  <path d="M8 7h8" />
                  <path d="M8 11h8" />
                  <path d="M8 15h5" />
                </svg>
              </div>

              <h2>{t.noArticles}</h2>
              <p>{t.noArticlesSub}</p>
            </div>
          )}
        </div>
      </section>

      {selectedArticle && (
        <div
          className="ecovision-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ecovision-modal-title"
          onMouseDown={() => setSelectedArticle(null)}
        >
          <div
            className="ecovision-modal__content"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="ecovision-modal__close"
              onClick={() => setSelectedArticle(null)}
              aria-label={t.close}
            >
              ×
            </button>

            <span className={`ecovision-card__category ecovision-card__category--${selectedArticle.category}`}>
              {getCategoryLabel(selectedArticle.category)}
            </span>

            <h2 id="ecovision-modal-title">
              {selectedArticle.title}
            </h2>

            <div className="ecovision-modal__meta">
              {selectedArticle.date && (
                <span>
                  {t.updated}: {formatDate(selectedArticle.date, currentLang)}
                </span>
              )}

              <span>
                {selectedArticle.readTime} {t.minutes}
              </span>
            </div>

            <p className="ecovision-modal__lead">
              {selectedArticle.description}
            </p>

            <div className="ecovision-modal__body">
              {selectedArticle.content}
            </div>

            <div className="ecovision-modal__tags">
              {selectedArticle.tags.map((tag) => (
                <span key={`modal-${selectedArticle.id}-${tag}`}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .ecovision-library {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-surface: #ffffff;
          --eco-surface-soft: #f4fbf8;
          --eco-border: rgba(6, 23, 19, 0.09);
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.1), transparent 34%),
            linear-gradient(180deg, #f5fbf8 0%, #eef7f2 45%, #f8fafb 100%);
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-library__container {
          width: min(1120px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-library__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 78px;
          background:
            radial-gradient(circle at 18% 12%, rgba(46, 229, 157, 0.24), transparent 32%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 58%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-library__hero::after {
          content: '';
          position: absolute;
          inset: auto -10% -120px -10%;
          height: 220px;
          background: #f5fbf8;
          border-radius: 50% 50% 0 0;
          z-index: 0;
        }

        .ecovision-library__hero-grid {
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

        .ecovision-library__hero-content {
          position: relative;
          z-index: 1;
          max-width: 920px;
          text-align: center;
        }

        .ecovision-library__eyebrow {
          width: fit-content;
          margin: 0 auto 18px;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 9px 14px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white-muted);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          backdrop-filter: blur(12px);
        }

        .ecovision-library__pulse {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-library__hero h1 {
          margin: 0;
          font-size: clamp(42px, 7vw, 76px);
          line-height: 0.95;
          font-weight: 900;
          letter-spacing: -0.07em;
        }

        .ecovision-library__subtitle {
          max-width: 780px;
          margin: 24px auto 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
          font-weight: 500;
        }

        .ecovision-library__actions {
          margin-top: 34px;
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 14px;
        }

        .ecovision-library__action {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 13px 22px;
          border-radius: 999px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 800;
          transition:
            transform 0.22s ease,
            box-shadow 0.22s ease,
            background 0.22s ease;
        }

        .ecovision-library__action:hover {
          transform: translateY(-2px);
        }

        .ecovision-library__action--primary {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 18px 38px rgba(46, 229, 157, 0.23);
        }

        .ecovision-library__action--ghost {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white);
        }

        .ecovision-library__hint {
          max-width: 760px;
          margin: 26px auto 0;
          color: rgba(244, 255, 251, 0.58);
          font-size: 14px;
          line-height: 1.7;
        }

        .ecovision-library__content {
          position: relative;
          z-index: 2;
          padding: 30px 0 90px;
        }

        .ecovision-library__notice {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          margin-bottom: 24px;
          padding: 16px 18px;
          border-radius: 18px;
          border: 1px solid rgba(46, 229, 157, 0.26);
          background: rgba(46, 229, 157, 0.1);
          color: #105842;
        }

        .ecovision-library__notice.is-error {
          border-color: rgba(245, 158, 11, 0.32);
          background: rgba(245, 158, 11, 0.1);
          color: #7a4b05;
        }

        .ecovision-library__notice p {
          margin: 0;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 650;
        }

        .ecovision-library__filters {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-bottom: 30px;
        }

        .ecovision-library__filter {
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.76);
          color: var(--eco-muted);
          padding: 10px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 800;
          transition:
            transform 0.2s ease,
            color 0.2s ease,
            background 0.2s ease,
            border-color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-library__filter:hover {
          transform: translateY(-1px);
          color: var(--eco-text);
          border-color: rgba(46, 229, 157, 0.4);
        }

        .ecovision-library__filter.is-active {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          border-color: transparent;
          box-shadow: 0 12px 28px rgba(46, 229, 157, 0.22);
        }

        .ecovision-library__grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 24px;
        }

        .ecovision-card {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          min-height: 390px;
          padding: 26px;
          border-radius: 26px;
          border: 1px solid var(--eco-border);
          background:
            linear-gradient(180deg, rgba(255,255,255,0.96), rgba(255,255,255,0.88)),
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.16), transparent 30%);
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
          transition:
            transform 0.24s ease,
            box-shadow 0.24s ease,
            border-color 0.24s ease;
        }

        .ecovision-card:hover {
          transform: translateY(-6px);
          border-color: rgba(46, 229, 157, 0.36);
          box-shadow: 0 26px 70px rgba(9, 35, 29, 0.14);
        }

        .ecovision-card__top {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-bottom: 22px;
        }

        .ecovision-card__category,
        .ecovision-card__featured {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
          line-height: 1;
          white-space: nowrap;
        }

        .ecovision-card__category {
          padding: 9px 12px;
          background: rgba(46, 229, 157, 0.12);
          color: #047857;
        }

        .ecovision-card__category--waste {
          background: rgba(245, 158, 11, 0.13);
          color: #a15c00;
        }

        .ecovision-card__category--trees {
          background: rgba(16, 185, 129, 0.13);
          color: #047857;
        }

        .ecovision-card__category--gis {
          background: rgba(14, 165, 233, 0.13);
          color: #0369a1;
        }

        .ecovision-card__category--drone {
          background: rgba(99, 102, 241, 0.13);
          color: #4f46e5;
        }

        .ecovision-card__category--ai {
          background: rgba(168, 85, 247, 0.13);
          color: #7e22ce;
        }

        .ecovision-card__category--reports {
          background: rgba(15, 23, 42, 0.08);
          color: #334155;
        }

        .ecovision-card__featured {
          padding: 8px 10px;
          background: #061713;
          color: var(--eco-white);
        }

        .ecovision-card h2 {
          position: relative;
          z-index: 1;
          margin: 0 0 14px;
          color: var(--eco-text);
          font-size: 22px;
          line-height: 1.18;
          font-weight: 900;
          letter-spacing: -0.035em;
        }

        .ecovision-card__description {
          position: relative;
          z-index: 1;
          margin: 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.7;
          font-weight: 500;
        }

        .ecovision-card__tags {
          position: relative;
          z-index: 1;
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 22px;
        }

        .ecovision-card__tags span,
        .ecovision-modal__tags span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 7px 10px;
          border-radius: 999px;
          background: #eef7f3;
          color: #31544a;
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-card__footer {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: auto;
          padding-top: 28px;
        }

        .ecovision-card__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 8px 14px;
          color: #7b8a85;
          font-size: 12px;
          font-weight: 700;
        }

        .ecovision-card__button {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          border: none;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          padding: 12px 16px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-card__button:hover {
          transform: translateY(-1px);
          background: #0b2721;
          box-shadow: 0 12px 28px rgba(6, 23, 19, 0.18);
        }

        .ecovision-library__empty {
          padding: 80px 20px;
          text-align: center;
        }

        .ecovision-library__empty-icon {
          width: 132px;
          height: 132px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 28px;
          border-radius: 50%;
          background:
            radial-gradient(circle at 30% 20%, rgba(46, 229, 157, 0.18), transparent 42%),
            #eef7f3;
          color: #8aa098;
        }

        .ecovision-library__empty h2 {
          margin: 0 0 10px;
          color: var(--eco-text);
          font-size: 32px;
          font-weight: 900;
          letter-spacing: -0.04em;
        }

        .ecovision-library__empty p {
          max-width: 520px;
          margin: 0 auto;
          color: var(--eco-muted);
          font-size: 17px;
          line-height: 1.65;
        }

        .ecovision-modal {
          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          background: rgba(6, 23, 19, 0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }

        .ecovision-modal__content {
          position: relative;
          width: min(780px, 100%);
          max-height: min(760px, calc(100vh - 48px));
          overflow-y: auto;
          padding: 34px;
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.12), transparent 34%),
            #ffffff;
          color: var(--eco-text);
          box-shadow: 0 34px 100px rgba(0, 0, 0, 0.34);
        }

        .ecovision-modal__close {
          position: absolute;
          top: 18px;
          right: 18px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: #eef7f3;
          color: #10211d;
          cursor: pointer;
          font-size: 28px;
          line-height: 1;
          transition:
            background 0.2s ease,
            transform 0.2s ease;
        }

        .ecovision-modal__close:hover {
          transform: rotate(8deg);
          background: #dff7ee;
        }

        .ecovision-modal h2 {
          margin: 22px 42px 14px 0;
          color: var(--eco-text);
          font-size: clamp(28px, 4vw, 42px);
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-modal__meta {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 16px;
          margin-bottom: 22px;
          color: #7b8a85;
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-modal__lead {
          margin: 0 0 22px;
          color: #31544a;
          font-size: 18px;
          line-height: 1.65;
          font-weight: 650;
        }

        .ecovision-modal__body {
          color: #33413d;
          font-size: 16px;
          line-height: 1.85;
          font-weight: 500;
          white-space: pre-line;
        }

        .ecovision-modal__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 28px;
        }

        @media (max-width: 760px) {
          .ecovision-library__container {
            width: min(100% - 28px, 1120px);
          }

          .ecovision-library__hero {
            padding: 128px 0 66px;
          }

          .ecovision-library__subtitle {
            font-size: 16px;
          }

          .ecovision-library__actions {
            flex-direction: column;
          }

          .ecovision-library__action {
            width: 100%;
          }

          .ecovision-library__grid {
            grid-template-columns: 1fr;
          }

          .ecovision-card {
            min-height: auto;
            padding: 22px;
            border-radius: 22px;
          }

          .ecovision-card__top {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-modal {
            padding: 14px;
          }

          .ecovision-modal__content {
            padding: 26px 22px;
            border-radius: 24px;
          }
        }
      `}</style>
    </main>
  );
};

export default Library;