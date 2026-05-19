// src/api/axios.js

import axios from 'axios';

// === ECO VISION SESSION STATE ===
let memoryToken = null;
let memoryUser = null;
let memoryUserId = null;

const STORAGE_KEYS = {
  token: 'eco_token',
  user: 'eco_user',
  userId: 'eco_userId',
  lang: 'appLang'
};

// Старые ключи AgriVision оставляем только для миграции.
const LEGACY_STORAGE_KEYS = {
  token: 'agri_token',
  user: 'agri_user',
  userId: 'agri_userId'
};

// Можно переопределить через .env:
// VITE_API_BASE_URL=http://localhost:5000/api
const API_BASE_URL = import.meta?.env?.VITE_API_BASE_URL || '/api';

const safeGetLocalStorage = (key) => {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn(`EcoVision API: не удалось прочитать localStorage key="${key}"`, error);
    return null;
  }
};

const safeSetLocalStorage = (key, value) => {
  try {
    if (value === undefined || value === null) {
      localStorage.removeItem(key);
      return;
    }

    localStorage.setItem(key, String(value));
  } catch (error) {
    console.warn(`EcoVision API: не удалось записать localStorage key="${key}"`, error);
  }
};

const safeRemoveLocalStorage = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (error) {
    console.warn(`EcoVision API: не удалось удалить localStorage key="${key}"`, error);
  }
};

const safeParseJSON = (value, fallback = null) => {
  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value);
  } catch (error) {
    console.warn('EcoVision API: не удалось распарсить JSON из localStorage', error);
    return fallback;
  }
};

const dispatchAuthEvent = (eventName) => {
  try {
    window.dispatchEvent(new Event(eventName));
    window.dispatchEvent(new Event('auth-changed'));
  } catch (error) {
    console.warn(`EcoVision API: не удалось отправить событие "${eventName}"`, error);
  }
};

const removeLegacySession = () => {
  safeRemoveLocalStorage(LEGACY_STORAGE_KEYS.token);
  safeRemoveLocalStorage(LEGACY_STORAGE_KEYS.user);
  safeRemoveLocalStorage(LEGACY_STORAGE_KEYS.userId);

  safeRemoveLocalStorage('token');
  safeRemoveLocalStorage('user');
  safeRemoveLocalStorage('userId');
};

const getUserIdFromUserData = (userData) => {
  return (
    userData?.user_id ||
    userData?.userId ||
    userData?.id ||
    userData?._id ||
    userData?.user?.id ||
    userData?.user?._id ||
    userData?.user?.user_id ||
    null
  );
};

const normalizeUserData = (userData = {}) => {
  const nestedUser = userData?.user && typeof userData.user === 'object' ? userData.user : {};
  const userId = getUserIdFromUserData(userData);

  return {
    ...nestedUser,
    ...userData,
    id: userId,
    user_id: userData?.user_id || nestedUser?.user_id || userId,
    email: nestedUser?.email || userData?.email || '',
    name:
      nestedUser?.name ||
      userData?.name ||
      userData?.full_name ||
      userData?.username ||
      userData?.email ||
      '',
    role: nestedUser?.role || userData?.role || 'user'
  };
};

// === RESTORE SESSION ===
const restoreSession = () => {
  try {
    const savedEcoToken = safeGetLocalStorage(STORAGE_KEYS.token);
    const savedEcoUser = safeGetLocalStorage(STORAGE_KEYS.user);
    const savedEcoUserId = safeGetLocalStorage(STORAGE_KEYS.userId);

    const savedLegacyToken = safeGetLocalStorage(LEGACY_STORAGE_KEYS.token);
    const savedLegacyUser = safeGetLocalStorage(LEGACY_STORAGE_KEYS.user);
    const savedLegacyUserId = safeGetLocalStorage(LEGACY_STORAGE_KEYS.userId);

    const restoredToken = savedEcoToken || savedLegacyToken;
    const restoredUserRaw = savedEcoUser || savedLegacyUser;
    const restoredUserId = savedEcoUserId || savedLegacyUserId;

    if (restoredToken) {
      memoryToken = restoredToken;
    }

    if (restoredUserRaw) {
      memoryUser = safeParseJSON(restoredUserRaw, null);
    }

    if (restoredUserId) {
      memoryUserId = restoredUserId;
    } else if (memoryUser) {
      memoryUserId = getUserIdFromUserData(memoryUser);
    }

    // Миграция старой AgriVision-сессии в EcoVision-ключи.
    if (!savedEcoToken && savedLegacyToken) {
      safeSetLocalStorage(STORAGE_KEYS.token, savedLegacyToken);
    }

    if (!savedEcoUser && savedLegacyUser) {
      safeSetLocalStorage(STORAGE_KEYS.user, savedLegacyUser);
    }

    if (!savedEcoUserId && restoredUserId) {
      safeSetLocalStorage(STORAGE_KEYS.userId, restoredUserId);
    }

    console.info('EcoVision API: сессия восстановлена', {
      hasToken: Boolean(memoryToken),
      userId: memoryUserId || null
    });
  } catch (error) {
    console.error('EcoVision API: ошибка восстановления сессии', error);
  }
};

restoreSession();

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,

  ENDPOINTS: {
    // === Auth ===
    REGISTER: '/register',
    LOGIN: '/login',
    USER_PROFILE: (id) => `/user/${id}`,

    // === AI Analysis ===
    // Старый backend обычно принимает анализ листа сюда.
    ANALYZE: (id) => `/user/${id}/analyze`,
    ANALYZE_TREE: (id) => `/user/${id}/analyze`,

    // Новый endpoint под мусор.
    ANALYZE_WASTE: (id) => `/user/${id}/analyze/waste`,

    // Универсальный endpoint на будущее.
    ANALYZE_BY_MODE: (id, mode) => `/user/${id}/analyze/${mode}`,

    // Публичные demo-endpoint'ы, если backend будет позволять анализ без входа.
    PUBLIC_ANALYZE: '/analyze',
    PUBLIC_ANALYZE_TREE: '/analyze',
    PUBLIC_ANALYZE_WASTE: '/analyze/waste',
    PUBLIC_ANALYZE_BY_MODE: (mode) => `/analyze/${mode}`,

    // === User history / services ===
    HISTORY: (id) => `/user/${id}/history`,
    SERVICE_REQUEST: (id) => `/user/${id}/service-request`,
    DRONE_REQUEST: (id) => `/user/${id}/service-request`,
    SERVICES_LIST: (id) => `/user/${id}/services`,

    // Публичная заявка, если пользователь не авторизован.
    PUBLIC_SERVICE_REQUEST: '/service-request',
    PUBLIC_DRONE_REQUEST: '/service-request',

    // === EcoVision Dashboard ===
    DASHBOARD: (id) => `/user/${id}/dashboard`,
    DETECTIONS: (id) => `/user/${id}/detections`,
    ECO_ALERTS: (id) => `/user/${id}/eco-alerts`,
    REPORTS: (id) => `/user/${id}/reports`,

    // Публичные demo-данные для dashboard, если backend будет поддерживать.
    PUBLIC_DASHBOARD: '/dashboard',
    PUBLIC_DETECTIONS: '/detections',
    PUBLIC_ECO_ALERTS: '/eco-alerts',
    PUBLIC_REPORTS: '/reports',

    // === Library / Materials ===
    LIBRARY: '/library',
    LIBRARY_ITEM: (id) => `/library/${id}`,

    // === Favorites ===
    SAVE_FAVORITE: (userId, itemId) => `/user/${userId}/save/${itemId}`,
    FAVORITES: (userId) => `/user/${userId}/favorites`
  }
};

// === AXIOS INSTANCE ===
const api = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: 20000
});

// === REQUEST INTERCEPTOR ===
api.interceptors.request.use(
  (config) => {
    const token = memoryToken || safeGetLocalStorage(STORAGE_KEYS.token);
    const lang = safeGetLocalStorage(STORAGE_KEYS.lang) || 'ru';

    if (!config.headers) {
      config.headers = {};
    }

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (!config.headers['Accept-Language']) {
      config.headers['Accept-Language'] = lang;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// === RESPONSE INTERCEPTOR ===
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      console.warn('EcoVision API: 401 Unauthorized. Сессия может быть устаревшей.');
    }

    return Promise.reject(error);
  }
);

/**
 * MemoryStorage — единый интерфейс для auth/session.
 */
export const MemoryStorage = {
  saveSession(token, userData) {
    const normalizedUser = normalizeUserData(userData);
    const userId = getUserIdFromUserData(normalizedUser);

    memoryToken = token || null;
    memoryUser = normalizedUser || null;
    memoryUserId = userId || null;

    if (token) {
      safeSetLocalStorage(STORAGE_KEYS.token, token);
    }

    if (normalizedUser) {
      safeSetLocalStorage(STORAGE_KEYS.user, JSON.stringify(normalizedUser));
    }

    if (userId) {
      safeSetLocalStorage(STORAGE_KEYS.userId, userId);
    }

    removeLegacySession();

    console.info('EcoVision API: сессия сохранена', {
      email: normalizedUser?.email || null,
      userId: memoryUserId
    });

    dispatchAuthEvent('user-login');

    return normalizedUser;
  },

  clear() {
    memoryToken = null;
    memoryUser = null;
    memoryUserId = null;

    safeRemoveLocalStorage(STORAGE_KEYS.token);
    safeRemoveLocalStorage(STORAGE_KEYS.user);
    safeRemoveLocalStorage(STORAGE_KEYS.userId);

    removeLegacySession();

    console.info('EcoVision API: сессия очищена');

    dispatchAuthEvent('user-logout');
  },

  getToken() {
    if (memoryToken) {
      return memoryToken;
    }

    const token = safeGetLocalStorage(STORAGE_KEYS.token);

    if (token) {
      memoryToken = token;
    }

    return token;
  },

  getUser() {
    if (memoryUser) {
      return memoryUser;
    }

    const rawUser = safeGetLocalStorage(STORAGE_KEYS.user);

    if (!rawUser) {
      return null;
    }

    const parsedUser = safeParseJSON(rawUser, null);

    if (!parsedUser) {
      return null;
    }

    memoryUser = normalizeUserData(parsedUser);

    return memoryUser;
  },

  getUserId() {
    if (memoryUserId) {
      return memoryUserId;
    }

    const savedUserId = safeGetLocalStorage(STORAGE_KEYS.userId);

    if (savedUserId && savedUserId !== 'undefined' && savedUserId !== 'null') {
      memoryUserId = savedUserId;
      return savedUserId;
    }

    const currentUser = this.getUser();
    const userId = getUserIdFromUserData(currentUser);

    if (userId) {
      memoryUserId = userId;
      safeSetLocalStorage(STORAGE_KEYS.userId, userId);
    }

    return userId;
  },

  isAuthenticated() {
    return Boolean(this.getToken());
  }
};

const getCurrentLang = (lang) => {
  return lang || safeGetLocalStorage(STORAGE_KEYS.lang) || 'ru';
};

const getOptionalUserId = () => {
  const userId = MemoryStorage.getUserId();

  if (!userId || userId === 'undefined' || userId === 'null') {
    return null;
  }

  return userId;
};

const getRequiredUserId = () => {
  const userId = getOptionalUserId();

  if (!userId) {
    throw new Error('EcoVision API: пользователь не авторизован или userId отсутствует.');
  }

  return userId;
};

const createAnalysisFormData = (file, mode = 'tree', extraData = {}) => {
  if (!file) {
    throw new Error('EcoVision API: файл для анализа не передан.');
  }

  const formData = new FormData();

  formData.append('file', file);
  formData.append('mode', mode);

  Object.entries(extraData).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') {
      return;
    }

    if (Array.isArray(value) || typeof value === 'object') {
      formData.append(key, JSON.stringify(value));
      return;
    }

    formData.append(key, String(value));
  });

  return formData;
};

const postAnalysisRequest = async ({
  file,
  mode,
  privateEndpoint,
  publicEndpoint,
  lang,
  extraData = {}
}) => {
  const userId = getOptionalUserId();
  const formData = createAnalysisFormData(file, mode, extraData);

  const headers = {
    'Accept-Language': getCurrentLang(lang)
  };

  // Если пользователь авторизован — используем user endpoint.
  if (userId && typeof privateEndpoint === 'function') {
    return api.post(privateEndpoint(userId), formData, { headers });
  }

  // Если пользователь не авторизован — пробуем public endpoint.
  // Если такого endpoint нет на backend, компонент поймает ошибку и покажет demo-result.
  return api.post(publicEndpoint, formData, { headers });
};

const analyzeTreeRequest = (file, options = {}) => {
  return postAnalysisRequest({
    file,
    mode: 'tree',
    privateEndpoint: API_CONFIG.ENDPOINTS.ANALYZE_TREE,
    publicEndpoint: API_CONFIG.ENDPOINTS.PUBLIC_ANALYZE_TREE,
    lang: options.lang,
    extraData: {
      source: options.source || 'upload',
      areaType: options.areaType || 'urban_green_zone',
      latitude: options.latitude,
      longitude: options.longitude,
      locationName: options.locationName
    }
  });
};

const analyzeWasteRequest = (file, options = {}) => {
  return postAnalysisRequest({
    file,
    mode: 'waste',
    privateEndpoint: API_CONFIG.ENDPOINTS.ANALYZE_WASTE,
    publicEndpoint: API_CONFIG.ENDPOINTS.PUBLIC_ANALYZE_WASTE,
    lang: options.lang,
    extraData: {
      source: options.source || 'upload',
      areaType: options.areaType || 'urban_area',
      latitude: options.latitude,
      longitude: options.longitude,
      locationName: options.locationName
    }
  });
};

const analyzeByModeRequest = (file, mode = 'tree', options = {}) => {
  const normalizedMode = String(mode || '').toLowerCase();

  if (normalizedMode === 'waste' || normalizedMode === 'trash' || normalizedMode === 'garbage') {
    return analyzeWasteRequest(file, options);
  }

  if (
    normalizedMode === 'tree' ||
    normalizedMode === 'plant' ||
    normalizedMode === 'leaf' ||
    normalizedMode === 'greenery'
  ) {
    return analyzeTreeRequest(file, options);
  }

  throw new Error(`EcoVision API: неизвестный режим анализа "${mode}".`);
};

const createRequestPayload = (data = {}) => {
  return {
    ...data,
    project: data.project || 'EcoVision',
    source: data.source || 'ecovision_frontend',
    language: data.language || getCurrentLang(),
    created_at: data.created_at || new Date().toISOString()
  };
};

const createServiceRequest = (data, userId = getOptionalUserId()) => {
  const payload = createRequestPayload(data);

  if (userId) {
    return api.post(API_CONFIG.ENDPOINTS.SERVICE_REQUEST(userId), payload);
  }

  return api.post(API_CONFIG.ENDPOINTS.PUBLIC_SERVICE_REQUEST, payload);
};

const createDroneRequest = (data, userId = getOptionalUserId()) => {
  const payload = createRequestPayload({
    ...data,
    type: data?.type || 'environmental_inspection'
  });

  if (userId) {
    return api.post(API_CONFIG.ENDPOINTS.DRONE_REQUEST(userId), payload);
  }

  return api.post(API_CONFIG.ENDPOINTS.PUBLIC_DRONE_REQUEST, payload);
};

export const apiRequests = {
  // === Auth ===
  register: (data) => api.post(API_CONFIG.ENDPOINTS.REGISTER, data),

  login: (data) => api.post(API_CONFIG.ENDPOINTS.LOGIN, data),

  getUserProfile: (userId = getOptionalUserId()) => {
    const id = userId || getRequiredUserId();
    return api.get(API_CONFIG.ENDPOINTS.USER_PROFILE(id));
  },

  updateUserProfile: (data, userId = getOptionalUserId()) => {
    const id = userId || getRequiredUserId();
    return api.patch(API_CONFIG.ENDPOINTS.USER_PROFILE(id), data);
  },

  // === AI Analysis ===
  analyzeTree: analyzeTreeRequest,

  analyzeWaste: analyzeWasteRequest,

  analyzeByMode: analyzeByModeRequest,

  // Старое имя оставляем, чтобы текущие компоненты не упали.
  analyzeLeaf: analyzeTreeRequest,

  // === History ===
  getHistory: (userId = getOptionalUserId()) => {
    const id = userId || getRequiredUserId();
    return api.get(API_CONFIG.ENDPOINTS.HISTORY(id));
  },

  // === Services / Drone Requests ===
  createServiceRequest,

  createDroneRequest,

  getServices: (userId = getOptionalUserId()) => {
    const id = userId || getRequiredUserId();
    return api.get(API_CONFIG.ENDPOINTS.SERVICES_LIST(id));
  },

  // === Dashboard ===
  getDashboard: (userId = getOptionalUserId()) => {
    if (userId) {
      return api.get(API_CONFIG.ENDPOINTS.DASHBOARD(userId));
    }

    return api.get(API_CONFIG.ENDPOINTS.PUBLIC_DASHBOARD);
  },

  getDetections: (userId = getOptionalUserId()) => {
    if (userId) {
      return api.get(API_CONFIG.ENDPOINTS.DETECTIONS(userId));
    }

    return api.get(API_CONFIG.ENDPOINTS.PUBLIC_DETECTIONS);
  },

  getEcoAlerts: (userId = getOptionalUserId()) => {
    if (userId) {
      return api.get(API_CONFIG.ENDPOINTS.ECO_ALERTS(userId));
    }

    return api.get(API_CONFIG.ENDPOINTS.PUBLIC_ECO_ALERTS);
  },

  getReports: (userId = getOptionalUserId()) => {
    if (userId) {
      return api.get(API_CONFIG.ENDPOINTS.REPORTS(userId));
    }

    return api.get(API_CONFIG.ENDPOINTS.PUBLIC_REPORTS);
  },

  // === Library / Materials ===
  getLibrary: () => api.get(API_CONFIG.ENDPOINTS.LIBRARY),

  getLibraryItem: (itemId) => api.get(API_CONFIG.ENDPOINTS.LIBRARY_ITEM(itemId)),

  // === Favorites ===
  saveFavorite: (itemId, userId = getOptionalUserId()) => {
    const id = userId || getRequiredUserId();
    return api.post(API_CONFIG.ENDPOINTS.SAVE_FAVORITE(id, itemId));
  },

  getFavorites: (userId = getOptionalUserId()) => {
    const id = userId || getRequiredUserId();
    return api.get(API_CONFIG.ENDPOINTS.FAVORITES(id));
  }
};

export default api;