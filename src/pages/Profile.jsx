// src/pages/Profile.jsx

import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { API_CONFIG, MemoryStorage } from '../api/axios';

const translations = {
  ru: {
    loading: 'Загрузка профиля...',
    loadError: 'Ошибка загрузки профиля',
    notFoundTitle: 'Профиль не найден',
    notFoundText: 'Пожалуйста, войдите в систему, чтобы открыть личный кабинет.',
    loginButton: 'На главную',

    title: 'Мой профиль',
    subtitle:
      'Личный кабинет EcoVision для истории ИИ-анализов, заявок на экологическое обследование и городских эко-уведомлений.',
    badge: 'Аккаунт EcoVision',

    name: 'Имя',
    email: 'Email',
    phone: 'Телефон',
    location: 'Город или район',
    organization: 'Организация',
    role: 'Тип аккаунта',
    notSpecified: 'Не указано',

    edit: 'Редактировать',
    save: 'Сохранить',
    saving: 'Сохраняем...',
    cancel: 'Отмена',
    saved: 'Профиль успешно обновлён',
    saveError: 'Ошибка сохранения профиля',

    overview: 'Обзор активности',
    analyses: 'ИИ-анализов',
    requests: 'Заявок',
    alerts: 'Эко-уведомлений',
    since: 'С нами с',

    historyTitle: 'Последняя активность',
    historySubtitle:
      'Здесь хранятся результаты двух AI-веток EcoVision: анализ мусора и пилотный анализ декоративных яблонь или похожих городских деревьев.',
    noHistory: 'История пока пустая',
    demoHistory: 'Демо-история',
    backendHistory: 'История backend',

    analysisWaste: 'Анализ мусора',
    analysisWasteText: 'Обнаружена потенциальная зона загрязнения в городской территории.',
    analysisTree: 'Пилотный анализ декоративной яблони',
    analysisTreeText:
      'Найдены визуальные признаки стресса декоративной яблони или похожего городского дерева.',
    requestDrone: 'Заявка на обследование',
    requestDroneText: 'Создана заявка на экологическое обследование территории дроном.',
    alertReport: 'Экологический отчёт',
    alertReportText: 'Сформирован демонстрационный отчёт по району.',

    statusCompleted: 'Завершено',
    statusPending: 'В обработке',
    statusGenerated: 'Сформировано',

    quickActions: 'Быстрые действия',
    testAI: 'Протестировать ИИ',
    requestInspection: 'Заказать обследование',
    openDashboard: 'Открыть панель',
    openMaterials: 'Материалы',

    accountInfo: 'Информация аккаунта',
    securityHint:
      'Данные аккаунта используются для сохранения истории анализов, заявок и отчётов EcoVision.',
    refresh: 'Обновить',
    logout: 'Выйти'
  },

  en: {
    loading: 'Loading profile...',
    loadError: 'Profile loading error',
    notFoundTitle: 'Profile not found',
    notFoundText: 'Please log in to open your personal account.',
    loginButton: 'Go home',

    title: 'My Profile',
    subtitle:
      'EcoVision personal account for AI analysis history, environmental inspection requests and urban eco alerts.',
    badge: 'EcoVision account',

    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    location: 'City or district',
    organization: 'Organization',
    role: 'Account type',
    notSpecified: 'Not specified',

    edit: 'Edit',
    save: 'Save',
    saving: 'Saving...',
    cancel: 'Cancel',
    saved: 'Profile updated successfully',
    saveError: 'Profile saving error',

    overview: 'Activity overview',
    analyses: 'AI analyses',
    requests: 'Requests',
    alerts: 'Eco alerts',
    since: 'Member since',

    historyTitle: 'Latest activity',
    historySubtitle:
      'This section stores results from two EcoVision AI branches: waste analysis and pilot ornamental apple tree analysis.',
    noHistory: 'History is empty yet',
    demoHistory: 'Demo history',
    backendHistory: 'Backend history',

    analysisWaste: 'Waste analysis',
    analysisWasteText: 'A possible pollution zone was detected in an urban area.',
    analysisTree: 'Pilot ornamental apple tree analysis',
    analysisTreeText:
      'Visual stress signs were found in an ornamental apple tree or a similar urban tree.',
    requestDrone: 'Inspection request',
    requestDroneText: 'A drone-based environmental inspection request was created.',
    alertReport: 'Environmental report',
    alertReportText: 'A demo district report was generated.',

    statusCompleted: 'Completed',
    statusPending: 'Pending',
    statusGenerated: 'Generated',

    quickActions: 'Quick actions',
    testAI: 'Test AI',
    requestInspection: 'Request inspection',
    openDashboard: 'Open dashboard',
    openMaterials: 'Materials',

    accountInfo: 'Account information',
    securityHint:
      'Account data is used to save EcoVision analysis history, requests and reports.',
    refresh: 'Refresh',
    logout: 'Logout'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const formatDate = (value, lang) => {
  if (!value) {
    return lang === 'ru' ? 'Неизвестно' : 'Unknown';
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

const getUserName = (user) => {
  return user?.name || user?.full_name || user?.username || '';
};

const normalizeRole = (role, lang) => {
  const value = String(role || '').toLowerCase();

  const ruMap = {
    user: 'Городской оператор',
    eco_service: 'Экологическая служба',
    municipality: 'Муниципалитет',
    admin: 'Администратор'
  };

  const enMap = {
    user: 'City operator',
    eco_service: 'Environmental service',
    municipality: 'Municipality',
    admin: 'Administrator'
  };

  const map = lang === 'ru' ? ruMap : enMap;

  return map[value] || role || map.user;
};

const isWasteHistoryItem = (item) => {
  const values = [
    item?.mode,
    item?.type,
    item?.analysis_type,
    item?.analysisType,
    item?.label,
    item?.displayLabel,
    item?.display_label
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  return (
    values.includes('waste') ||
    values.includes('trash') ||
    values.includes('garbage') ||
    values.includes('pollution') ||
    values.includes('мусор') ||
    values.includes('загряз')
  );
};

const normalizeTreeHistoryText = (value, lang, fallback) => {
  const text = String(value || '').trim();

  if (!text) {
    return fallback;
  }

  const normalized = text.toLowerCase();

  if (lang === 'ru') {
    const rawLabelMap = {
      scab: 'Тёмная пятнистость листа декоративной яблони.',
      rust: 'Ржавчинные признаки на листе декоративной яблони.',
      powdery_mildew: 'Белый налёт на листе декоративной яблони.',
      frog_eye_leaf_spot: 'Круговая пятнистость листа декоративной яблони.',
      complex: 'Смешанные визуальные признаки стресса декоративного городского дерева.',
      healthy: 'Серьёзных визуальных отклонений не обнаружено.'
    };

    if (rawLabelMap[normalized]) {
      return rawLabelMap[normalized];
    }

    return text
      .replace(/городского дерева/gi, 'декоративной яблони или похожего городского дерева')
      .replace(/городское дерево/gi, 'декоративная яблоня или похожее городское дерево')
      .replace(/дерева/gi, 'декоративной яблони')
      .replace(/яблони/gi, 'декоративной яблони');
  }

  const rawLabelMap = {
    scab: 'Dark leaf spotting on an ornamental apple tree.',
    rust: 'Rust-like signs on an ornamental apple tree leaf.',
    powdery_mildew: 'White powder-like coating on an ornamental apple tree leaf.',
    frog_eye_leaf_spot: 'Circular leaf spotting on an ornamental apple tree.',
    complex: 'Mixed visual stress signs in an ornamental urban tree.',
    healthy: 'No serious visual anomalies detected.'
  };

  if (rawLabelMap[normalized]) {
    return rawLabelMap[normalized];
  }

  return text
    .replace(/urban tree/gi, 'ornamental apple tree or similar urban tree')
    .replace(/tree stress/gi, 'ornamental apple tree stress');
};

const getHistoryText = (item, isWaste, t, lang) => {
  const backendText =
    item?.diagnosis_text ||
    item?.displayLabel ||
    item?.display_label ||
    item?.description ||
    item?.symptom_description ||
    item?.result ||
    item?.label ||
    '';

  if (isWaste) {
    return backendText || t.analysisWasteText;
  }

  return normalizeTreeHistoryText(backendText, lang, t.analysisTreeText);
};

const Profile = ({ lang = 'ru' }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [historyItems, setHistoryItems] = useState([]);
  const [historySource, setHistorySource] = useState('demo');
  const [loading, setLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    location: '',
    organization: ''
  });

  const demoHistory = useMemo(() => {
    return [
      {
        id: 'demo-waste',
        icon: '♻️',
        title: t.analysisWaste,
        text: t.analysisWasteText,
        status: t.statusCompleted,
        type: 'analysis',
        date: new Date().toISOString()
      },
      {
        id: 'demo-tree',
        icon: '🌳',
        title: t.analysisTree,
        text: t.analysisTreeText,
        status: t.statusCompleted,
        type: 'analysis',
        date: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: 'demo-request',
        icon: '🛰️',
        title: t.requestDrone,
        text: t.requestDroneText,
        status: t.statusPending,
        type: 'request',
        date: new Date(Date.now() - 2 * 86400000).toISOString()
      },
      {
        id: 'demo-report',
        icon: '📊',
        title: t.alertReport,
        text: t.alertReportText,
        status: t.statusGenerated,
        type: 'report',
        date: new Date(Date.now() - 3 * 86400000).toISOString()
      }
    ];
  }, [t]);

  const stats = useMemo(() => {
    const analysesCount =
      user?.analyses_count ||
      user?.analysis_count ||
      historyItems.filter((item) => item.type === 'analysis').length ||
      2;

    const requestsCount =
      user?.requests_count ||
      user?.services_count ||
      historyItems.filter((item) => item.type === 'request').length ||
      1;

    const alertsCount =
      user?.alerts_count ||
      historyItems.filter((item) => item.type === 'report').length ||
      1;

    return [
      {
        icon: '🧠',
        value: analysesCount,
        label: t.analyses
      },
      {
        icon: '🛰️',
        value: requestsCount,
        label: t.requests
      },
      {
        icon: '⚠️',
        value: alertsCount,
        label: t.alerts
      },
      {
        icon: '📅',
        value: user?.created_at ? formatDate(user.created_at, currentLang) : '2026',
        label: t.since
      }
    ];
  }, [user, historyItems, t, currentLang]);

  const applyUserToForm = (userData) => {
    setFormData({
      name: getUserName(userData),
      phone: userData?.phone || '',
      location: userData?.location || userData?.address || userData?.city || '',
      organization: userData?.organization || userData?.company || ''
    });
  };

  const loadHistory = async () => {
    const userId = MemoryStorage.getUserId();

    if (!userId || userId === 'undefined') {
      setHistoryItems(demoHistory);
      setHistorySource('demo');
      return;
    }

    setHistoryLoading(true);

    try {
      const [historyResponse, servicesResponse] = await Promise.allSettled([
        api.get(API_CONFIG.ENDPOINTS.HISTORY(userId)),
        api.get(API_CONFIG.ENDPOINTS.SERVICES_LIST(userId))
      ]);

      const backendHistory =
        historyResponse.status === 'fulfilled' && Array.isArray(historyResponse.value.data)
          ? historyResponse.value.data
          : [];

      const backendServices =
        servicesResponse.status === 'fulfilled' && Array.isArray(servicesResponse.value.data)
          ? servicesResponse.value.data
          : [];

      const normalizedHistory = backendHistory.map((item, index) => {
        const isWaste = isWasteHistoryItem(item);

        return {
          id: item.id || item._id || `history-${index}`,
          icon: isWaste ? '♻️' : '🌳',
          title: isWaste ? t.analysisWaste : t.analysisTree,
          text: getHistoryText(item, isWaste, t, currentLang),
          status: t.statusCompleted,
          type: 'analysis',
          date: item.created_at || item.date || item.timestamp || new Date().toISOString()
        };
      });

      const normalizedServices = backendServices.map((item, index) => ({
        id: item.id || item._id || `service-${index}`,
        icon: '🛰️',
        title: t.requestDrone,
        text:
          item.location ||
          item.address ||
          item.comment ||
          item.additional_info ||
          t.requestDroneText,
        status:
          item.status === 'completed'
            ? t.statusCompleted
            : item.status === 'approved'
              ? t.statusGenerated
              : t.statusPending,
        type: 'request',
        date: item.created_at || item.date || item.preferred_date || new Date().toISOString()
      }));

      const merged = [...normalizedHistory, ...normalizedServices].sort(
        (a, b) => new Date(b.date) - new Date(a.date)
      );

      if (merged.length > 0) {
        setHistoryItems(merged);
        setHistorySource('backend');
      } else {
        setHistoryItems(demoHistory);
        setHistorySource('demo');
      }
    } catch (historyError) {
      console.warn('EcoVision Profile: не удалось загрузить историю', historyError);
      setHistoryItems(demoHistory);
      setHistorySource('demo');
    } finally {
      setHistoryLoading(false);
    }
  };

  const fetchUserProfile = async () => {
    setLoading(true);
    setError('');
    setNotice('');

    try {
      const userId = MemoryStorage.getUserId();
      const cachedUser = MemoryStorage.getUser();

      if (!userId || userId === 'undefined') {
        if (cachedUser) {
          setUser(cachedUser);
          applyUserToForm(cachedUser);
          setHistoryItems(demoHistory);
          setHistorySource('demo');
          return;
        }

        throw new Error(
          currentLang === 'ru'
            ? 'Пользователь не авторизован или ID потерян'
            : 'User is not authenticated or ID is missing'
        );
      }

      try {
        const endpoint = API_CONFIG.ENDPOINTS.USER_PROFILE(userId);
        const response = await api.get(endpoint);

        const userData = {
          ...cachedUser,
          ...response.data
        };

        setUser(userData);
        applyUserToForm(userData);

        const token = MemoryStorage.getToken();

        if (token) {
          MemoryStorage.saveSession(token, userData);
        }
      } catch (profileError) {
        if (cachedUser) {
          setUser(cachedUser);
          applyUserToForm(cachedUser);
        } else {
          throw profileError;
        }
      }

      await loadHistory();
    } catch (profileError) {
      console.error('EcoVision Profile: ошибка профиля', profileError);
      setError(profileError.message || t.loadError);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLang]);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    if (notice) {
      setNotice('');
    }
  };

  const handleCancelEdit = () => {
    if (user) {
      applyUserToForm(user);
    }

    setEditMode(false);
    setNotice('');
  };

  const handleSaveProfile = async () => {
    if (!user) {
      return;
    }

    setSaving(true);
    setNotice('');

    const userId = MemoryStorage.getUserId();

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      location: formData.location.trim(),
      organization: formData.organization.trim()
    };

    try {
      let serverUser = {};

      if (userId && userId !== 'undefined') {
        const response = await api.patch(`/user/${userId}`, payload);
        serverUser = response?.data || {};
      }

      const updatedUser = {
        ...user,
        ...serverUser,
        ...payload
      };

      const token = MemoryStorage.getToken();

      if (token) {
        MemoryStorage.saveSession(token, updatedUser);
      }

      setUser(updatedUser);
      setEditMode(false);
      setNotice(t.saved);

      window.dispatchEvent(new Event('auth-changed'));
      window.dispatchEvent(new Event('user-login'));
    } catch (saveError) {
      console.error('EcoVision Profile: ошибка сохранения', saveError);

      const message =
        saveError?.response?.data?.message ||
        saveError?.response?.data?.error ||
        saveError?.response?.data?.detail ||
        t.saveError;

      setNotice(message);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    MemoryStorage.clear();
    window.dispatchEvent(new Event('user-logout'));
    window.dispatchEvent(new Event('auth-changed'));
    navigate('/');
  };

  const renderValue = (value) => {
    return value || t.notSpecified;
  };

  if (loading) {
    return (
      <main className="ecovision-profile ecovision-profile--loading">
        <div className="ecovision-profile__loader"></div>
        <p>{t.loading}</p>

        <style>{`
          .ecovision-profile--loading {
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

          .ecovision-profile__loader {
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

  if (error) {
    return (
      <main className="ecovision-profile ecovision-profile--error">
        <section>
          <div>⚠️</div>
          <h1>{t.loadError}</h1>
          <p>{error}</p>
          <Link to="/">{t.loginButton}</Link>
        </section>

        <style>{`
          .ecovision-profile--error {
            min-height: 100vh;
            padding: 150px 20px 80px;
            display: flex;
            justify-content: center;
            background: #f5fbf8;
            color: #10211d;
            font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          }

          .ecovision-profile--error section {
            width: min(520px, 100%);
            padding: 34px;
            border-radius: 28px;
            background: #ffffff;
            text-align: center;
            box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
          }

          .ecovision-profile--error div {
            font-size: 44px;
          }

          .ecovision-profile--error h1 {
            margin: 16px 0 0;
            font-size: 32px;
          }

          .ecovision-profile--error p {
            color: #64756f;
            line-height: 1.6;
          }

          .ecovision-profile--error a {
            display: inline-flex;
            margin-top: 16px;
            padding: 12px 18px;
            border-radius: 999px;
            background: #061713;
            color: #f4fffb;
            text-decoration: none;
            font-weight: 850;
          }
        `}</style>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="ecovision-profile ecovision-profile--error">
        <section>
          <div>👤</div>
          <h1>{t.notFoundTitle}</h1>
          <p>{t.notFoundText}</p>
          <Link to="/">{t.loginButton}</Link>
        </section>
      </main>
    );
  }

  const displayName = getUserName(user) || t.notSpecified;
  const displayEmail = user?.email || t.notSpecified;
  const displayPhone = user?.phone || t.notSpecified;
  const displayLocation = user?.location || user?.address || user?.city || t.notSpecified;
  const displayOrganization = user?.organization || user?.company || t.notSpecified;
  const displayRole = normalizeRole(user?.role, currentLang);
  const avatarLetter =
    displayName && displayName !== t.notSpecified ? displayName.charAt(0).toUpperCase() : 'E';

  return (
    <main className="ecovision-profile">
      <section className="ecovision-profile__hero">
        <div className="ecovision-profile__grid"></div>

        <div className="ecovision-profile__container">
          <div className="ecovision-profile__badge">
            <span></span>
            {t.badge}
          </div>

          <div className="ecovision-profile__hero-content">
            <div className="ecovision-profile__avatar">
              {avatarLetter}
            </div>

            <div>
              <h1>{t.title}</h1>
              <p>{t.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ecovision-profile__content">
        <div className="ecovision-profile__container">
          <div className="ecovision-profile__stats">
            {stats.map((item) => (
              <article key={item.label}>
                <span>{item.icon}</span>
                <strong>{item.value}</strong>
                <p>{item.label}</p>
              </article>
            ))}
          </div>

          <div className="ecovision-profile__layout">
            <section className="ecovision-profile__card">
              <div className="ecovision-profile__card-header">
                <div>
                  <h2>{t.accountInfo}</h2>
                  <p>{t.securityHint}</p>
                </div>

                <div className="ecovision-profile__header-actions">
                  <button
                    type="button"
                    className="ecovision-profile__mini-btn"
                    onClick={fetchUserProfile}
                    disabled={saving}
                  >
                    {t.refresh}
                  </button>

                  {!editMode ? (
                    <button
                      type="button"
                      className="ecovision-profile__edit-btn"
                      onClick={() => setEditMode(true)}
                    >
                      ✏️ {t.edit}
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        className="ecovision-profile__edit-btn"
                        onClick={handleSaveProfile}
                        disabled={saving}
                      >
                        💾 {saving ? t.saving : t.save}
                      </button>

                      <button
                        type="button"
                        className="ecovision-profile__mini-btn"
                        onClick={handleCancelEdit}
                        disabled={saving}
                      >
                        {t.cancel}
                      </button>
                    </>
                  )}
                </div>
              </div>

              {notice && (
                <div className="ecovision-profile__notice">
                  {notice}
                </div>
              )}

              <div className="ecovision-profile__info-grid">
                <label>
                  <span>{t.name}</span>
                  {editMode ? (
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <strong>{renderValue(displayName)}</strong>
                  )}
                </label>

                <label>
                  <span>{t.email}</span>
                  <strong>{renderValue(displayEmail)}</strong>
                </label>

                <label>
                  <span>{t.phone}</span>
                  {editMode ? (
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <strong>{renderValue(displayPhone)}</strong>
                  )}
                </label>

                <label>
                  <span>{t.location}</span>
                  {editMode ? (
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <strong>{renderValue(displayLocation)}</strong>
                  )}
                </label>

                <label>
                  <span>{t.organization}</span>
                  {editMode ? (
                    <input
                      type="text"
                      name="organization"
                      value={formData.organization}
                      onChange={handleInputChange}
                    />
                  ) : (
                    <strong>{renderValue(displayOrganization)}</strong>
                  )}
                </label>

                <label>
                  <span>{t.role}</span>
                  <strong>{displayRole}</strong>
                </label>
              </div>

              <button
                type="button"
                className="ecovision-profile__logout"
                onClick={handleLogout}
              >
                {t.logout}
              </button>
            </section>

            <aside className="ecovision-profile__actions-card">
              <h2>{t.quickActions}</h2>

              <div>
                <Link to="/analysis">
                  <span>🧠</span>
                  {t.testAI}
                </Link>

                <Link to="/drone-request">
                  <span>🛰️</span>
                  {t.requestInspection}
                </Link>

                <Link to="/dashboard">
                  <span>📊</span>
                  {t.openDashboard}
                </Link>

                <Link to="/library">
                  <span>📚</span>
                  {t.openMaterials}
                </Link>
              </div>
            </aside>
          </div>

          <section className="ecovision-profile__history">
            <div className="ecovision-profile__history-header">
              <div>
                <h2>{t.historyTitle}</h2>
                <p>{t.historySubtitle}</p>
              </div>

              <span>
                {historySource === 'backend' ? t.backendHistory : t.demoHistory}
              </span>
            </div>

            {historyLoading ? (
              <div className="ecovision-profile__history-empty">
                {t.loading}
              </div>
            ) : historyItems.length > 0 ? (
              <div className="ecovision-profile__timeline">
                {historyItems.map((item) => (
                  <article key={item.id}>
                    <div className="ecovision-profile__timeline-icon">
                      {item.icon}
                    </div>

                    <div>
                      <div className="ecovision-profile__timeline-top">
                        <h3>{item.title}</h3>
                        <span>{item.status}</span>
                      </div>

                      <p>{item.text}</p>

                      <time>{formatDate(item.date, currentLang)}</time>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="ecovision-profile__history-empty">
                {t.noHistory}
              </div>
            )}
          </section>
        </div>
      </section>

      <style>{`
        .ecovision-profile {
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

          min-height: 100vh;
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.09), transparent 34%),
            #f5fbf8;
          color: var(--eco-text);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-profile__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-profile__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 76px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-profile__grid {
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

        .ecovision-profile__badge {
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

        .ecovision-profile__badge span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-profile__hero-content {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 24px;
          margin-top: 28px;
        }

        .ecovision-profile__avatar {
          width: 112px;
          height: 112px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 34px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          font-size: 54px;
          font-weight: 950;
          box-shadow: 0 24px 60px rgba(46, 229, 157, 0.22);
        }

        .ecovision-profile__hero h1 {
          margin: 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-profile__hero p {
          max-width: 720px;
          margin: 18px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 20px);
          line-height: 1.65;
        }

        .ecovision-profile__content {
          padding: 36px 0 90px;
        }

        .ecovision-profile__stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 18px;
          margin-bottom: 24px;
        }

        .ecovision-profile__stats article,
        .ecovision-profile__card,
        .ecovision-profile__actions-card,
        .ecovision-profile__history {
          border: 1px solid var(--eco-border);
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-profile__stats article {
          padding: 22px;
          border-radius: 24px;
        }

        .ecovision-profile__stats span {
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

        .ecovision-profile__stats strong {
          display: block;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1;
          font-weight: 950;
        }

        .ecovision-profile__stats p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          font-weight: 750;
        }

        .ecovision-profile__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(300px, 0.65fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-profile__card,
        .ecovision-profile__actions-card,
        .ecovision-profile__history {
          border-radius: 30px;
        }

        .ecovision-profile__card,
        .ecovision-profile__actions-card {
          padding: 28px;
        }

        .ecovision-profile__card-header,
        .ecovision-profile__history-header {
          display: flex;
          justify-content: space-between;
          gap: 18px;
          align-items: flex-start;
        }

        .ecovision-profile__card-header h2,
        .ecovision-profile__actions-card h2,
        .ecovision-profile__history-header h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 28px;
          line-height: 1.08;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-profile__card-header p,
        .ecovision-profile__history-header p {
          margin: 10px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.6;
          font-weight: 600;
        }

        .ecovision-profile__header-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: flex-end;
          gap: 8px;
        }

        .ecovision-profile__edit-btn,
        .ecovision-profile__mini-btn,
        .ecovision-profile__logout {
          border: none;
          border-radius: 999px;
          padding: 11px 15px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 900;
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-profile__edit-btn {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 14px 32px rgba(46, 229, 157, 0.18);
        }

        .ecovision-profile__mini-btn {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-profile__edit-btn:hover,
        .ecovision-profile__mini-btn:hover,
        .ecovision-profile__logout:hover {
          transform: translateY(-1px);
        }

        .ecovision-profile__edit-btn:disabled,
        .ecovision-profile__mini-btn:disabled {
          opacity: 0.62;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-profile__notice {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
          color: #105842;
          font-size: 14px;
          font-weight: 750;
          line-height: 1.55;
        }

        .ecovision-profile__info-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-top: 24px;
        }

        .ecovision-profile__info-grid label {
          display: flex;
          flex-direction: column;
          gap: 8px;
          padding: 16px;
          border-radius: 18px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-profile__info-grid span {
          color: var(--eco-muted);
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-profile__info-grid strong {
          color: var(--eco-text);
          font-size: 15px;
          line-height: 1.45;
          font-weight: 850;
          word-break: break-word;
        }

        .ecovision-profile__info-grid input {
          width: 100%;
          border: 1px solid var(--eco-border);
          border-radius: 14px;
          background: #ffffff;
          color: var(--eco-text);
          padding: 12px 13px;
          outline: none;
          font: inherit;
          font-size: 14px;
          font-weight: 650;
        }

        .ecovision-profile__info-grid input:focus {
          border-color: rgba(46, 229, 157, 0.65);
          box-shadow: 0 0 0 4px rgba(46, 229, 157, 0.1);
        }

        .ecovision-profile__logout {
          margin-top: 22px;
          background: rgba(239, 68, 68, 0.1);
          color: #b91c1c;
        }

        .ecovision-profile__actions-card {
          position: sticky;
          top: 96px;
        }

        .ecovision-profile__actions-card > div {
          display: grid;
          gap: 12px;
          margin-top: 20px;
        }

        .ecovision-profile__actions-card a {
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

        .ecovision-profile__actions-card a:hover {
          transform: translateY(-1px);
          background: #eefbf5;
          border-color: rgba(46, 229, 157, 0.35);
        }

        .ecovision-profile__actions-card a span {
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          background: #ffffff;
          font-size: 18px;
        }

        .ecovision-profile__history {
          margin-top: 24px;
          padding: 28px;
        }

        .ecovision-profile__history-header > span {
          display: inline-flex;
          padding: 8px 11px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          white-space: nowrap;
        }

        .ecovision-profile__timeline {
          display: grid;
          gap: 14px;
          margin-top: 24px;
        }

        .ecovision-profile__timeline article {
          display: grid;
          grid-template-columns: 46px 1fr;
          gap: 14px;
          padding: 18px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-profile__timeline-icon {
          width: 46px;
          height: 46px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 16px;
          background: #ffffff;
          font-size: 24px;
          box-shadow: 0 10px 24px rgba(9, 35, 29, 0.06);
        }

        .ecovision-profile__timeline-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .ecovision-profile__timeline h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 17px;
          line-height: 1.25;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-profile__timeline-top span {
          padding: 7px 10px;
          border-radius: 999px;
          background: #eefbf5;
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          white-space: nowrap;
        }

        .ecovision-profile__timeline p {
          margin: 9px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.6;
          font-weight: 600;
        }

        .ecovision-profile__timeline time {
          display: block;
          margin-top: 10px;
          color: #8aa098;
          font-size: 12px;
          font-weight: 800;
        }

        .ecovision-profile__history-empty {
          margin-top: 20px;
          padding: 30px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
          color: var(--eco-muted);
          text-align: center;
          font-weight: 700;
        }

        @media (max-width: 960px) {
          .ecovision-profile__stats {
            grid-template-columns: repeat(2, 1fr);
          }

          .ecovision-profile__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-profile__actions-card {
            position: static;
          }
        }

        @media (max-width: 660px) {
          .ecovision-profile__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-profile__hero {
            padding: 126px 0 58px;
          }

          .ecovision-profile__hero-content {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-profile__avatar {
            width: 92px;
            height: 92px;
            border-radius: 28px;
            font-size: 44px;
          }

          .ecovision-profile__stats,
          .ecovision-profile__info-grid {
            grid-template-columns: 1fr;
          }

          .ecovision-profile__card,
          .ecovision-profile__actions-card,
          .ecovision-profile__history {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-profile__card-header,
          .ecovision-profile__history-header,
          .ecovision-profile__timeline-top {
            flex-direction: column;
            align-items: flex-start;
          }

          .ecovision-profile__header-actions {
            justify-content: flex-start;
          }
        }
      `}</style>
    </main>
  );
};

export default Profile;