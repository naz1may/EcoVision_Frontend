// src/pages/Analysis.jsx

import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequests, MemoryStorage } from '../api/axios';

const translations = {
  ru: {
    eyebrow: 'ИИ-анализ EcoVision',
    title: 'Проверьте изображение городской среды',
    subtitle:
      'Выберите один из двух AI-модулей: анализ мусора и зон загрязнения или городских деревьев.',

    wasteMode: 'Анализ мусора',
    treeMode: 'Пилот: деревья',

    wasteTitle: 'Распознавание мусора и зон загрязнения',
    wasteDescription:
      'Загрузите фото городской территории: парка, двора, улицы, окраины или зоны возможного загрязнения.',
    
    treeTitle: 'Пилотный анализ декоративной яблони',
    treeDescription:
      'MVP-модуль использует модель, обученную на листьях яблони. В EcoVision она применяется как пилот для декоративных яблонь и визуально похожих городских деревьев.',
    treePilotNotice:
      'Важно: этот модуль не ставит окончательный диагноз. Он помогает отметить дерево для проверки специалистом по озеленению или арбористом.',

    uploadTitle: 'Загрузите изображение',
    uploadSubtitle: 'Поддерживаются JPG, PNG и WEBP',
    chooseFile: 'Выбрать файл',
    replaceFile: 'Заменить файл',
    selectedFile: 'Выбранный файл',
    fileSize: 'Размер',
    analyze: 'Запустить анализ',
    analyzing: 'Идёт анализ...',
    reset: 'Сбросить',

    wastePilotNotice:
      'После загрузки фото ии-модель определит возможные объекты мусора, оценит уровень экологического риска и сформирует рекомендации для городской службы.',
    loginNotice:
      'Для сохранения результата в истории лучше войти в аккаунт. Демонстрационный анализ можно запустить и без сохранения.',
    noFileError: 'Сначала выберите изображение для анализа.',
    unsupportedError: 'Пожалуйста, выберите изображение в формате JPG, PNG или WEBP.',
    serverError:
      'Сервер анализа сейчас недоступен или модель временно недоступна. Показан демонстрационный результат для презентации проекта.',

    resultTitle: 'Результат анализа',
    resultDemo: 'Демонстрационный результат',
    resultFallback: 'Fallback-результат модели',
    resultFromServer: 'Результат от сервера',
    confidence: 'Уверенность',
    riskLevel: 'Уровень риска',
    objectsFound: 'Объектов / признаков',
    recommendation: 'Рекомендации',
    detectedCategory: 'Категория',
    preliminary: 'Предварительный вывод',
    modelUsed: 'AI-модуль',

    riskLow: 'Низкий',
    riskMedium: 'Средний',
    riskHigh: 'Высокий',

    wasteResultTitle: 'Обнаружены признаки загрязнения',
    wasteResultText:
      'На изображении заметны объекты, похожие на мусор или скопление отходов. Участок стоит отметить на карте и передать на проверку городской службе.',
    wasteCategory: 'Потенциальная зона загрязнения',
    wasteRecommendation1: 'Добавить точку на карту экологических рисков.',
    wasteRecommendation2: 'Передать участок на проверку ответственной городской службе.',
    wasteRecommendation3: 'Повторно обследовать территорию после уборки.',

    treeResultTitle: 'Найдены визуальные признаки стресса дерева',
    treeResultText:
      'На изображении заметны визуальные признаки возможного стресса декоративной яблони или похожего городского дерева. Результат является предварительным и требует проверки специалистом.',
    treeCategory: 'Пилотный модуль: декоративная яблоня',
    treeRecommendation1: 'Зафиксировать дерево на карте мониторинга.',
    treeRecommendation2: 'Передать фото специалисту по озеленению или арбористу.',
    treeRecommendation3: 'Повторить наблюдение через 7–14 дней.',

    healthyTitle: 'Серьёзных признаков проблемы не обнаружено',
    healthyText:
      'Система не нашла выраженных визуальных признаков риска. Изображение можно сохранить как контрольную точку мониторинга городской зелёной зоны.',

    howItWorksTitle: 'Как работает анализ',
    step1: 'Выберите режим: мусор или пилотный анализ дерева.',
    step2: 'Загрузите изображение городской территории, мусора, листа или кроны.',
    step3: 'Backend направляет изображение в нужную AI-ветку: waste или tree.',
    step4: 'Результат можно использовать для карты, отчёта или заявки на обследование.',

    openDashboard: 'Открыть панель',
    requestInspection: 'Заказать обследование'
  },

  en: {
    eyebrow: 'EcoVision AI Analysis',
    title: 'Check an urban environment image',
    subtitle:
      'Choose one of two AI modules: waste and pollution analysis or pilot analysis for urban trees.',

    wasteMode: 'Waste analysis',
    treeMode: 'Pilot: trees',

    wasteTitle: 'Waste and pollution zone detection',
    wasteDescription:
      'Upload a photo of an urban area: park, courtyard, street, outskirts or possible pollution zone.',
    
    treeTitle: 'Pilot ornamental apple tree analysis',
    treeDescription:
      'The MVP module uses an model trained on apple leaves. In EcoVision, it is used as a pilot for ornamental apple trees and visually similar urban trees.',
    treePilotNotice:
      'Important: this module does not provide a final diagnosis. It helps mark a tree for review by a greenery specialist or arborist.',

    uploadTitle: 'Upload image',
    uploadSubtitle: 'JPG, PNG and WEBP are supported',
    chooseFile: 'Choose file',
    replaceFile: 'Replace file',
    selectedFile: 'Selected file',
    fileSize: 'Size',
    analyze: 'Start analysis',
    analyzing: 'Analyzing...',
    reset: 'Reset',

    wastePilotNotice:
        'After uploading a photo, EcoVision will detect possible waste objects, estimate the environmental risk level and generate recommendations for city services.',
    loginNotice:
      'To save the result in history, it is better to log in. Demo analysis can be started without saving.',
    noFileError: 'Choose an image first.',
    unsupportedError: 'Please choose a JPG, PNG or WEBP image.',
    serverError:
      'The analysis server or model is currently unavailable. A demo result is shown for the project presentation.',

    resultTitle: 'Analysis result',
    resultDemo: 'Demo result',
    resultFallback: 'Model fallback result',
    resultFromServer: 'Server result',
    confidence: 'Confidence',
    riskLevel: 'Risk level',
    objectsFound: 'Objects / signs',
    recommendation: 'Recommendations',
    detectedCategory: 'Category',
    preliminary: 'Preliminary conclusion',
    modelUsed: 'AI module',

    riskLow: 'Low',
    riskMedium: 'Medium',
    riskHigh: 'High',

    wasteResultTitle: 'Signs of pollution detected',
    wasteResultText:
      'The image contains objects that look like waste or a waste cluster. The area should be marked on the map and sent for city service review.',
    wasteCategory: 'Potential pollution zone',
    wasteRecommendation1: 'Add the point to the environmental risk map.',
    wasteRecommendation2: 'Send the area for responsible city service inspection.',
    wasteRecommendation3: 'Inspect the territory again after cleanup.',

    treeResultTitle: 'Visual signs of tree stress found',
    treeResultText:
      'The image contains visual signs of possible stress in an ornamental apple tree or a similar urban tree. The result is preliminary and requires specialist review.',
    treeCategory: 'Pilot module: ornamental apple tree',
    treeRecommendation1: 'Mark the tree on the monitoring map.',
    treeRecommendation2: 'Send the photo to a greenery specialist or arborist.',
    treeRecommendation3: 'Repeat observation in 7–14 days.',

    healthyTitle: 'No serious issue signs detected',
    healthyText:
      'The system did not find strong visual risk signs. The image can be saved as a baseline monitoring point for the urban green area.',

    howItWorksTitle: 'How analysis works',
    step1: 'Choose the mode: waste or pilot tree analysis.',
    step2: 'Upload an image of an urban area, waste, leaf or crown.',
    step3: 'The backend routes the image to the correct AI branch: waste or tree.',
    step4: 'The result can be used for a map, report or inspection request.',

    openDashboard: 'Open dashboard',
    requestInspection: 'Request inspection'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const validImageTypes = ['image/jpeg', 'image/png', 'image/webp'];

const formatFileSize = (size) => {
  if (!size && size !== 0) {
    return '';
  }

  if (size < 1024 * 1024) {
    return `${Math.max(1, Math.round(size / 1024))} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
};

const getRiskLabel = (risk, t) => {
  const normalizedRisk = String(risk || '').toLowerCase();

  if (normalizedRisk.includes('high') || normalizedRisk.includes('выс')) {
    return t.riskHigh;
  }

  if (normalizedRisk.includes('low') || normalizedRisk.includes('низ')) {
    return t.riskLow;
  }

  return t.riskMedium;
};

const getConfidencePercent = (value) => {
  const numeric = Number(value);

  if (Number.isNaN(numeric)) {
    return 86;
  }

  if (numeric <= 1) {
    return Math.round(numeric * 100);
  }

  return Math.round(numeric);
};

const mapTreeLabelToRussian = (label) => {
  const normalized = String(label || '').toLowerCase();

  if (!label) {
    return 'Анализ декоративной яблони';
  }

  if (
    normalized.includes('декоратив') ||
    normalized.includes('яблон') ||
    normalized.includes('пятнист') ||
    normalized.includes('налёт') ||
    normalized.includes('стресс')
  ) {
    return label;
  }

  if (normalized.includes('healthy')) {
    return 'Серьёзных визуальных отклонений не обнаружено';
  }

  if (normalized.includes('scab')) {
    return 'Тёмная пятнистость листа декоративной яблони';
  }

  if (normalized.includes('rust')) {
    return 'Ржавчинные признаки на листе декоративной яблони';
  }

  if (normalized.includes('mildew')) {
    return 'Белый налёт на листе декоративной яблони';
  }

  if (normalized.includes('frog') || normalized.includes('spot')) {
    return 'Круговая пятнистость листа декоративной яблони';
  }

  if (normalized.includes('complex')) {
    return 'Смешанные визуальные признаки стресса дерева';
  }

  return label || 'Визуальные признаки стресса декоративной яблони';
};

const getResultSource = (data) => {
  if (data?.meta?.fallback || data?.prediction?.fallback) {
    return 'fallback';
  }

  return 'server';
};

const getResultSourceLabel = (source, t) => {
  if (source === 'server') {
    return t.resultFromServer;
  }

  if (source === 'fallback') {
    return t.resultFallback;
  }

  return t.resultDemo;
};

const normalizeRecommendations = (items, mode, t) => {
  if (Array.isArray(items) && items.length > 0) {
    return items.filter(Boolean);
  }

  if (typeof items === 'string' && items.trim()) {
    return items
      .split(/\n|;/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  if (mode === 'waste') {
    return [
      t.wasteRecommendation1,
      t.wasteRecommendation2,
      t.wasteRecommendation3
    ];
  }

  return [
    t.treeRecommendation1,
    t.treeRecommendation2,
    t.treeRecommendation3
  ];
};

const normalizeServerResult = ({ data, mode, t, lang }) => {
  const prediction = data?.prediction || data?.result || data || {};
  const summary = data?.summary || {};
  const meta = data?.meta || {};
  const isTree = mode === 'tree';

  const rawLabel =
    prediction?.displayLabel ||
    prediction?.display_label ||
    prediction?.label ||
    prediction?.class ||
    data?.displayLabel ||
    data?.display_label ||
    data?.label ||
    summary?.label ||
    '';

  const category =
    lang === 'ru' && isTree
      ? mapTreeLabelToRussian(rawLabel)
      : rawLabel || (isTree ? t.treeCategory : t.wasteCategory);

  const confidence = getConfidencePercent(
    prediction?.confidence ||
      prediction?.probability ||
      summary?.confidence ||
      data?.confidence ||
      0.86
  );

  const objectsCount =
    summary?.objectsCount ||
    summary?.objects_count ||
    data?.objectsCount ||
    data?.objects_count ||
    data?.detections?.length ||
    (mode === 'waste' ? 6 : 1);

  const risk =
    prediction?.riskLevel ||
    prediction?.risk_level ||
    summary?.riskLevel ||
    summary?.risk_level ||
    data?.riskLevel ||
    data?.risk_level ||
    'medium';

  const serverRecommendations =
    data?.recommendations ||
    prediction?.recommendations ||
    summary?.recommendations ||
    data?.recommendation ||
    [];

  const recommendations = normalizeRecommendations(serverRecommendations, mode, t);

  const normalizedLabel = String(rawLabel || data?.label || '').toLowerCase();
  const isHealthy = isTree && normalizedLabel.includes('healthy');

  const description =
    summary?.description ||
    data?.symptom_description ||
    data?.description ||
    prediction?.description ||
    (isHealthy ? t.healthyText : mode === 'waste' ? t.wasteResultText : t.treeResultText);

  const modelName =
    prediction?.model ||
    meta?.model ||
    (mode === 'waste' ? 'waste_detection_model / demo fallback' : 'ornamental_apple_tree_pilot');

  const source = getResultSource(data);

  return {
    source,
    title: isHealthy
      ? t.healthyTitle
      : mode === 'waste'
        ? t.wasteResultTitle
        : t.treeResultTitle,
    text: description,
    category,
    confidence,
    riskLabel: isHealthy ? t.riskLow : getRiskLabel(risk, t),
    objectsCount,
    recommendations,
    modelName,
    modelNote: isTree ? t.treePilotNotice : t.wastePilotNotice,
    raw: data
  };
};

const createDemoResult = (mode, t) => {
  if (mode === 'waste') {
    return {
      source: 'demo',
      title: t.wasteResultTitle,
      text: t.wasteResultText,
      category: t.wasteCategory,
      confidence: 88,
      riskLabel: t.riskHigh,
      objectsCount: 6,
      recommendations: [
        t.wasteRecommendation1,
        t.wasteRecommendation2,
        t.wasteRecommendation3
      ],
      modelName: 'waste_detection_demo',
      modelNote: t.wastePilotNotice
    };
  }

  return {
    source: 'demo',
    title: t.treeResultTitle,
    text: t.treeResultText,
    category: t.treeCategory,
    confidence: 84,
    riskLabel: t.riskMedium,
    objectsCount: 1,
    recommendations: [
      t.treeRecommendation1,
      t.treeRecommendation2,
      t.treeRecommendation3
    ],
    modelName: 'ornamental_apple_tree_pilot',
    modelNote: t.treePilotNotice
  };
};

const Analysis = ({ lang = 'ru' }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const fileInputRef = useRef(null);

  const [mode, setMode] = useState('waste');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [serverWarning, setServerWarning] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const isAuthenticated = MemoryStorage.isAuthenticated();

  const modeContent = useMemo(() => {
    if (mode === 'tree') {
      return {
        icon: '🌳',
        title: t.treeTitle,
        description: t.treeDescription,
        notice: t.treePilotNotice
      };
    }

    return {
      icon: '♻️',
      title: t.wasteTitle,
      description: t.wasteDescription,
      notice: t.wastePilotNotice
    };
  }, [mode, t]);

  const steps = [t.step1, t.step2, t.step3, t.step4];

  const handleChooseClick = () => {
    fileInputRef.current?.click();
  };

  const clearPreviewUrl = () => {
    if (preview) {
      URL.revokeObjectURL(preview);
    }
  };

  const handleFileChange = (event) => {
    const selectedFile = event.target.files?.[0];

    setError('');
    setServerWarning('');
    setResult(null);

    if (!selectedFile) {
      return;
    }

    if (!validImageTypes.includes(selectedFile.type)) {
      setFile(null);
      clearPreviewUrl();
      setPreview('');
      setError(t.unsupportedError);
      return;
    }

    clearPreviewUrl();

    setFile(selectedFile);
    setPreview(URL.createObjectURL(selectedFile));
  };

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    setResult(null);
    setError('');
    setServerWarning('');
  };

  const handleReset = () => {
    clearPreviewUrl();
    setFile(null);
    setPreview('');
    setResult(null);
    setError('');
    setServerWarning('');
    setIsAnalyzing(false);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleAnalyze = async () => {
    setError('');
    setServerWarning('');
    setResult(null);

    if (!file) {
      setError(t.noFileError);
      return;
    }

    setIsAnalyzing(true);

    try {
      const response =
        mode === 'waste'
          ? await apiRequests.analyzeWaste(file, { lang: currentLang })
          : await apiRequests.analyzeTree(file, { lang: currentLang });

      const normalizedResult = normalizeServerResult({
        data: response.data,
        mode,
        t,
        lang: currentLang
      });

      setResult(normalizedResult);
    } catch (requestError) {
      console.warn('EcoVision Analysis: backend недоступен или endpoint не готов', requestError);

      setServerWarning(t.serverError);
      setResult(createDemoResult(mode, t));
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <main className="ecovision-analysis">
      <section className="ecovision-analysis__hero">
        <div className="ecovision-analysis__grid"></div>

        <div className="ecovision-analysis__container">
          <div className="ecovision-analysis__eyebrow">
            <span></span>
            {t.eyebrow}
          </div>

          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
      </section>

      <section className="ecovision-analysis__content">
        <div className="ecovision-analysis__container">
          <div className="ecovision-analysis__layout">
            <section className="ecovision-analysis__panel">
              <div className="ecovision-analysis__mode-switch">
                <button
                  type="button"
                  className={mode === 'waste' ? 'is-active' : ''}
                  onClick={() => handleModeChange('waste')}
                >
                  <span>♻️</span>
                  {t.wasteMode}
                </button>

                <button
                  type="button"
                  className={mode === 'tree' ? 'is-active' : ''}
                  onClick={() => handleModeChange('tree')}
                >
                  <span>🌳</span>
                  {t.treeMode}
                </button>
              </div>

              <div className="ecovision-analysis__mode-card">
                <div className="ecovision-analysis__mode-icon">
                  {modeContent.icon}
                </div>

                <div>
                  <h2>{modeContent.title}</h2>
                  <p>{modeContent.description}</p>
                </div>
              </div>

              <div className="ecovision-analysis__model-note">
                💡 {modeContent.notice}
              </div>

              {!isAuthenticated && (
                <div className="ecovision-analysis__notice">
                  💡 {t.loginNotice}
                </div>
              )}

              <div className="ecovision-analysis__upload">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={handleFileChange}
                  hidden
                />

                {!preview ? (
                  <button
                    type="button"
                    className="ecovision-analysis__upload-empty"
                    onClick={handleChooseClick}
                  >
                    <span>⬆️</span>
                    <strong>{t.uploadTitle}</strong>
                    <small>{t.uploadSubtitle}</small>
                    <b>{t.chooseFile}</b>
                  </button>
                ) : (
                  <div className="ecovision-analysis__preview">
                    <img src={preview} alt={file?.name || t.selectedFile} />

                    <div className="ecovision-analysis__file-info">
                      <div>
                        <strong>{t.selectedFile}</strong>
                        <span>{file?.name}</span>
                        <small>
                          {t.fileSize}: {formatFileSize(file?.size)}
                        </small>
                      </div>

                      <button type="button" onClick={handleChooseClick}>
                        {t.replaceFile}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {error && (
                <div className="ecovision-analysis__error">
                  {error}
                </div>
              )}

              {serverWarning && (
                <div className="ecovision-analysis__warning">
                  {serverWarning}
                </div>
              )}

              <div className="ecovision-analysis__actions">
                <button
                  type="button"
                  className="ecovision-analysis__primary"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? t.analyzing : t.analyze}
                </button>

                <button
                  type="button"
                  className="ecovision-analysis__secondary"
                  onClick={handleReset}
                  disabled={isAnalyzing}
                >
                  {t.reset}
                </button>
              </div>
            </section>

            <aside className="ecovision-analysis__result-panel">
              {result ? (
                <div className="ecovision-analysis__result">
                  <div className="ecovision-analysis__result-top">
                    <span>{getResultSourceLabel(result.source, t)}</span>
                    <b>{result.riskLabel}</b>
                  </div>

                  <h2>{t.resultTitle}</h2>
                  <h3>{result.title}</h3>
                  <p>{result.text}</p>

                  <div className="ecovision-analysis__metrics">
                    <div>
                      <strong>{result.confidence}%</strong>
                      <span>{t.confidence}</span>
                    </div>

                    <div>
                      <strong>{result.objectsCount}</strong>
                      <span>{t.objectsFound}</span>
                    </div>
                  </div>

                  <div className="ecovision-analysis__category">
                    <span>{t.detectedCategory}</span>
                    <strong>{result.category}</strong>
                  </div>

                  <div className="ecovision-analysis__model-box">
                    <span>{t.modelUsed}</span>
                    <strong>{result.modelName}</strong>
                    <p>{result.modelNote}</p>
                  </div>

                  <div className="ecovision-analysis__recommendations">
                    <h4>{t.recommendation}</h4>

                    <ul>
                      {result.recommendations.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="ecovision-analysis__result-actions">
                    <Link to="/dashboard">
                      {t.openDashboard}
                    </Link>

                    <Link to="/drone-request">
                      {t.requestInspection}
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="ecovision-analysis__empty-result">
                  <div>🧠</div>
                  <h2>{t.preliminary}</h2>
                  <p>
                    {mode === 'waste' ? t.wasteDescription : t.treeDescription}
                  </p>
                </div>
              )}
            </aside>
          </div>

          <section className="ecovision-analysis__how">
            <h2>{t.howItWorksTitle}</h2>

            <div>
              {steps.map((step, index) => (
                <article key={step}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{step}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </section>

      <style>{`
        .ecovision-analysis {
          --eco-bg: #061713;
          --eco-bg-2: #0b2721;
          --eco-text: #10211d;
          --eco-muted: #64756f;
          --eco-white: #f4fffb;
          --eco-white-muted: rgba(244, 255, 251, 0.74);
          --eco-accent: #2ee59d;
          --eco-accent-2: #36d6ff;
          --eco-border: rgba(6, 23, 19, 0.1);
          --eco-danger: #ef4444;
          --eco-warning: #f59e0b;

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-analysis__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-analysis__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-analysis__grid {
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

        .ecovision-analysis__eyebrow {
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

        .ecovision-analysis__eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-analysis__hero h1 {
          position: relative;
          z-index: 1;
          max-width: 900px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-analysis__hero p {
          position: relative;
          z-index: 1;
          max-width: 790px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-analysis__content {
          padding: 36px 0 90px;
        }

        .ecovision-analysis__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.1fr) minmax(360px, 0.9fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-analysis__panel,
        .ecovision-analysis__result-panel,
        .ecovision-analysis__how {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-analysis__panel {
          padding: 26px;
        }

        .ecovision-analysis__mode-switch {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-bottom: 18px;
        }

        .ecovision-analysis__mode-switch button {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 9px;
          min-height: 48px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: #f5fbf8;
          color: var(--eco-muted);
          cursor: pointer;
          font-size: 14px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            color 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-analysis__mode-switch button:hover {
          transform: translateY(-1px);
        }

        .ecovision-analysis__mode-switch button.is-active {
          border-color: transparent;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 14px 32px rgba(46, 229, 157, 0.2);
        }

        .ecovision-analysis__mode-card {
          display: grid;
          grid-template-columns: 62px 1fr;
          gap: 16px;
          align-items: center;
          padding: 20px;
          border-radius: 24px;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.13), transparent 40%),
            #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-analysis__mode-icon {
          width: 62px;
          height: 62px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          background: #ffffff;
          font-size: 32px;
          box-shadow: 0 12px 30px rgba(9, 35, 29, 0.08);
        }

        .ecovision-analysis__mode-card h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 24px;
          line-height: 1.1;
          font-weight: 950;
          letter-spacing: -0.045em;
        }

        .ecovision-analysis__mode-card p {
          margin: 10px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.6;
        }

        .ecovision-analysis__model-note,
        .ecovision-analysis__notice,
        .ecovision-analysis__warning,
        .ecovision-analysis__error {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 700;
        }

        .ecovision-analysis__model-note {
          color: #0f5132;
          background: rgba(54, 214, 255, 0.09);
          border: 1px solid rgba(54, 214, 255, 0.22);
        }

        .ecovision-analysis__notice {
          color: #105842;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
        }

        .ecovision-analysis__warning {
          color: #7a4b05;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.28);
        }

        .ecovision-analysis__error {
          color: #b91c1c;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.24);
        }

        .ecovision-analysis__upload {
          margin-top: 20px;
        }

        .ecovision-analysis__upload-empty {
          width: 100%;
          min-height: 300px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 10px;
          border: 2px dashed rgba(6, 23, 19, 0.16);
          border-radius: 26px;
          background: #f8fbfa;
          color: var(--eco-text);
          cursor: pointer;
          transition:
            border-color 0.2s ease,
            background 0.2s ease,
            transform 0.2s ease;
        }

        .ecovision-analysis__upload-empty:hover {
          transform: translateY(-2px);
          border-color: rgba(46, 229, 157, 0.55);
          background: #f1fbf6;
        }

        .ecovision-analysis__upload-empty span {
          font-size: 38px;
        }

        .ecovision-analysis__upload-empty strong {
          font-size: 24px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-analysis__upload-empty small {
          color: var(--eco-muted);
          font-size: 14px;
          font-weight: 700;
        }

        .ecovision-analysis__upload-empty b {
          margin-top: 10px;
          padding: 11px 16px;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          font-size: 14px;
        }

        .ecovision-analysis__preview {
          overflow: hidden;
          border: 1px solid var(--eco-border);
          border-radius: 26px;
          background: #f8fbfa;
        }

        .ecovision-analysis__preview img {
          width: 100%;
          height: 340px;
          display: block;
          object-fit: cover;
          background: #e5e7eb;
        }

        .ecovision-analysis__file-info {
          display: flex;
          justify-content: space-between;
          gap: 16px;
          align-items: center;
          padding: 18px;
        }

        .ecovision-analysis__file-info strong,
        .ecovision-analysis__file-info span,
        .ecovision-analysis__file-info small {
          display: block;
        }

        .ecovision-analysis__file-info strong {
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-analysis__file-info span {
          max-width: 360px;
          overflow: hidden;
          margin-top: 5px;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 700;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ecovision-analysis__file-info small {
          margin-top: 4px;
          color: #8aa098;
          font-size: 12px;
          font-weight: 700;
        }

        .ecovision-analysis__file-info button {
          border: none;
          border-radius: 999px;
          background: #061713;
          color: var(--eco-white);
          padding: 11px 15px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 850;
        }

        .ecovision-analysis__actions {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-analysis__primary,
        .ecovision-analysis__secondary {
          min-height: 50px;
          border: none;
          border-radius: 999px;
          padding: 13px 18px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-analysis__primary {
          flex: 1;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
        }

        .ecovision-analysis__secondary {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-analysis__primary:hover,
        .ecovision-analysis__secondary:hover {
          transform: translateY(-1px);
        }

        .ecovision-analysis__primary:disabled,
        .ecovision-analysis__secondary:disabled {
          opacity: 0.62;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-analysis__result-panel {
          position: sticky;
          top: 96px;
          min-height: 520px;
          padding: 26px;
        }

        .ecovision-analysis__empty-result {
          min-height: 460px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          color: var(--eco-muted);
        }

        .ecovision-analysis__empty-result div {
          width: 86px;
          height: 86px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 20px;
          border-radius: 28px;
          background: #eefbf5;
          font-size: 42px;
        }

        .ecovision-analysis__empty-result h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 26px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-analysis__empty-result p {
          max-width: 360px;
          margin: 14px auto 0;
          font-size: 15px;
          line-height: 1.65;
        }

        .ecovision-analysis__result-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 18px;
        }

        .ecovision-analysis__result-top span,
        .ecovision-analysis__result-top b {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 8px 11px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-analysis__result-top span {
          background: #eefbf5;
          color: #047857;
        }

        .ecovision-analysis__result-top b {
          background: #061713;
          color: var(--eco-white);
        }

        .ecovision-analysis__result h2 {
          margin: 0 0 14px;
          color: var(--eco-muted);
          font-size: 14px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .ecovision-analysis__result h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 30px;
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-analysis__result p {
          margin: 16px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.75;
          font-weight: 500;
        }

        .ecovision-analysis__metrics {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          margin-top: 22px;
        }

        .ecovision-analysis__metrics div {
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-analysis__metrics strong {
          display: block;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-analysis__metrics span {
          display: block;
          margin-top: 7px;
          color: var(--eco-muted);
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-analysis__category,
        .ecovision-analysis__model-box {
          margin-top: 14px;
          padding: 18px;
          border-radius: 20px;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.22);
        }

        .ecovision-analysis__model-box {
          background: rgba(54, 214, 255, 0.08);
          border-color: rgba(54, 214, 255, 0.22);
        }

        .ecovision-analysis__category span,
        .ecovision-analysis__category strong,
        .ecovision-analysis__model-box span,
        .ecovision-analysis__model-box strong {
          display: block;
        }

        .ecovision-analysis__category span,
        .ecovision-analysis__model-box span {
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }

        .ecovision-analysis__category strong,
        .ecovision-analysis__model-box strong {
          margin-top: 7px;
          color: var(--eco-text);
          font-size: 17px;
          line-height: 1.35;
          font-weight: 900;
        }

        .ecovision-analysis__model-box p {
          margin-top: 9px;
          font-size: 13px;
          line-height: 1.6;
        }

        .ecovision-analysis__recommendations {
          margin-top: 22px;
        }

        .ecovision-analysis__recommendations h4 {
          margin: 0 0 12px;
          color: var(--eco-text);
          font-size: 18px;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-analysis__recommendations ul {
          display: grid;
          gap: 10px;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .ecovision-analysis__recommendations li {
          position: relative;
          padding-left: 28px;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.55;
          font-weight: 650;
        }

        .ecovision-analysis__recommendations li::before {
          content: '✓';
          position: absolute;
          top: 0;
          left: 0;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-size: 12px;
          font-weight: 950;
        }

        .ecovision-analysis__result-actions {
          display: flex;
          gap: 10px;
          margin-top: 24px;
        }

        .ecovision-analysis__result-actions a {
          flex: 1;
          min-height: 44px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          text-decoration: none;
          font-size: 13px;
          font-weight: 900;
        }

        .ecovision-analysis__result-actions a:first-child {
          background: #061713;
          color: var(--eco-white);
        }

        .ecovision-analysis__result-actions a:last-child {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-analysis__how {
          margin-top: 24px;
          padding: 26px;
        }

        .ecovision-analysis__how h2 {
          margin: 0 0 20px;
          color: var(--eco-text);
          font-size: 28px;
          font-weight: 950;
          letter-spacing: -0.045em;
        }

        .ecovision-analysis__how > div {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
        }

        .ecovision-analysis__how article {
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-analysis__how article span {
          display: block;
          margin-bottom: 12px;
          color: #047857;
          font-size: 26px;
          font-weight: 950;
          letter-spacing: -0.06em;
        }

        .ecovision-analysis__how article p {
          margin: 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.55;
          font-weight: 650;
        }

        @media (max-width: 980px) {
          .ecovision-analysis__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-analysis__result-panel {
            position: static;
          }

          .ecovision-analysis__how > div {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 640px) {
          .ecovision-analysis__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-analysis__hero {
            padding: 126px 0 58px;
          }

          .ecovision-analysis__panel,
          .ecovision-analysis__result-panel,
          .ecovision-analysis__how {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-analysis__mode-switch,
          .ecovision-analysis__metrics,
          .ecovision-analysis__how > div {
            grid-template-columns: 1fr;
          }

          .ecovision-analysis__mode-card {
            grid-template-columns: 1fr;
          }

          .ecovision-analysis__actions,
          .ecovision-analysis__result-actions {
            flex-direction: column;
          }

          .ecovision-analysis__preview img {
            height: 260px;
          }

          .ecovision-analysis__file-info {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-analysis__file-info button {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
};

export default Analysis;