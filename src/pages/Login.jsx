// src/pages/Login.jsx

import React, { useState } from 'react';
import { apiRequests, MemoryStorage } from '../api/axios';

const translations = {
  ru: {
    title: 'Вход в EcoVision',
    subtitle:
      'Войдите в аккаунт, чтобы сохранять историю ИИ-анализов, заявки на обследование и эко-уведомления.',
    email: 'Email',
    emailPlaceholder: 'example@mail.com',
    password: 'Пароль',
    passwordPlaceholder: 'Введите пароль',
    submit: 'Войти',
    loading: 'Входим...',
    close: 'Закрыть',
    requiredError: 'Введите email и пароль.',
    tokenError: 'Сервер не вернул токен авторизации.',
    invalidCredentials: 'Неверный email или пароль.',
    serverError: 'Ошибка сервера. Попробуйте позже.',
    networkError: 'Не удалось подключиться к серверу.',
    unknownError: 'Ошибка входа.',
    demoHint:
      'После входа вы сможете сохранять результаты анализа, заявки и данные мониторинга.',
    secure: 'Защищённый вход',
    accountHint: 'Используйте аккаунт EcoVision'
  },
  en: {
    title: 'Login to EcoVision',
    subtitle:
      'Log in to save AI analysis history, inspection requests and eco alerts.',
    email: 'Email',
    emailPlaceholder: 'example@mail.com',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    submit: 'Login',
    loading: 'Logging in...',
    close: 'Close',
    requiredError: 'Enter email and password.',
    tokenError: 'The server did not return an authorization token.',
    invalidCredentials: 'Invalid email or password.',
    serverError: 'Server error. Please try again later.',
    networkError: 'Could not connect to the server.',
    unknownError: 'Login error.',
    demoHint:
      'After login, you can save analysis results, requests and monitoring data.',
    secure: 'Secure login',
    accountHint: 'Use your EcoVision account'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const getTokenFromResponse = (data) => {
  return (
    data?.access_token ||
    data?.accessToken ||
    data?.token ||
    data?.jwt ||
    null
  );
};

const getUserIdFromResponse = (data) => {
  return (
    data?.user_id ||
    data?.userId ||
    data?.id ||
    data?._id ||
    data?.user?.id ||
    data?.user?._id ||
    data?.user?.user_id ||
    null
  );
};

const getUserDataFromResponse = (data, email) => {
  const nestedUser = data?.user && typeof data.user === 'object' ? data.user : {};

  const finalId = getUserIdFromResponse(data);

  return {
    ...nestedUser,
    ...data,
    email: nestedUser.email || data?.email || email,
    name: nestedUser.name || data?.name || data?.full_name || data?.username || email,
    id: finalId,
    user_id: data?.user_id || nestedUser.user_id || finalId,
    role: nestedUser.role || data?.role || 'user'
  };
};

const getErrorMessage = (error, t) => {
  if (error?.response) {
    const status = error.response.status;
    const serverMessage =
      error.response.data?.message ||
      error.response.data?.error ||
      error.response.data?.detail;

    if (status === 401 || status === 403) {
      return serverMessage || t.invalidCredentials;
    }

    if (status >= 500) {
      return t.serverError;
    }

    return serverMessage || t.unknownError;
  }

  if (error?.request) {
    return t.networkError;
  }

  return error?.message || t.unknownError;
};

const Login = ({ lang = 'ru', onClose }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleClose = () => {
    if (loading) {
      return;
    }

    if (typeof onClose === 'function') {
      onClose();
    }
  };

  const handleChange = (field) => (event) => {
    setFormData((prev) => ({
      ...prev,
      [field]: event.target.value
    }));

    if (error) {
      setError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const email = formData.email.trim();
    const password = formData.password.trim();

    if (!email || !password) {
      setError(t.requiredError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await apiRequests.login({
        email,
        password
      });

      const responseData = response?.data || {};
      const token = getTokenFromResponse(responseData);

      if (!token) {
        throw new Error(t.tokenError);
      }

      const userData = getUserDataFromResponse(responseData, email);

      MemoryStorage.saveSession(token, userData);

      window.dispatchEvent(new Event('user-login'));
      window.dispatchEvent(new Event('auth-changed'));

      if (typeof onClose === 'function') {
        onClose();
      }
    } catch (requestError) {
      console.error('EcoVision Login: ошибка входа', requestError);
      setError(getErrorMessage(requestError, t));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="ecovision-login"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ecovision-login-title"
      onMouseDown={handleClose}
    >
      <div
        className="ecovision-login__modal"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="ecovision-login__close"
          onClick={handleClose}
          disabled={loading}
          aria-label={t.close}
        >
          ×
        </button>

        <div className="ecovision-login__badge">
          <span>🔐</span>
          {t.secure}
        </div>

        <h2 id="ecovision-login-title">
          {t.title}
        </h2>

        <p className="ecovision-login__subtitle">
          {t.subtitle}
        </p>

        {error && (
          <div className="ecovision-login__error">
            ⚠️ {error}
          </div>
        )}

        <form className="ecovision-login__form" onSubmit={handleSubmit}>
          <label>
            <span>{t.email}</span>
            <input
              type="email"
              placeholder={t.emailPlaceholder}
              value={formData.email}
              onChange={handleChange('email')}
              required
              disabled={loading}
              autoComplete="email"
            />
          </label>

          <label>
            <span>{t.password}</span>
            <input
              type="password"
              placeholder={t.passwordPlaceholder}
              value={formData.password}
              onChange={handleChange('password')}
              required
              disabled={loading}
              autoComplete="current-password"
            />
          </label>

          <button
            type="submit"
            className="ecovision-login__submit"
            disabled={loading}
          >
            {loading ? t.loading : t.submit}
          </button>
        </form>

        <div className="ecovision-login__hint">
          <strong>{t.accountHint}</strong>
          <p>{t.demoHint}</p>
        </div>
      </div>

      <style>{`
        .ecovision-login {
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

          position: fixed;
          inset: 0;
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 22px;
          background: rgba(6, 23, 19, 0.72);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          font-family: Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
        }

        .ecovision-login__modal {
          position: relative;
          width: min(460px, 100%);
          overflow: hidden;
          padding: 34px;
          border-radius: 30px;
          border: 1px solid rgba(255, 255, 255, 0.12);
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.14), transparent 36%),
            #ffffff;
          color: var(--eco-text);
          box-shadow: 0 34px 100px rgba(0, 0, 0, 0.34);
        }

        .ecovision-login__modal::before {
          content: '';
          position: absolute;
          inset: 0;
          height: 7px;
          background: linear-gradient(90deg, var(--eco-accent), var(--eco-accent-2));
        }

        .ecovision-login__close {
          position: absolute;
          top: 16px;
          right: 16px;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: none;
          border-radius: 50%;
          background: #eef7f3;
          color: var(--eco-text);
          cursor: pointer;
          font-size: 28px;
          line-height: 1;
          transition:
            background 0.2s ease,
            transform 0.2s ease,
            opacity 0.2s ease;
        }

        .ecovision-login__close:hover {
          transform: rotate(8deg);
          background: #dff7ee;
        }

        .ecovision-login__close:disabled {
          opacity: 0.55;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-login__badge {
          width: fit-content;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 9px 13px;
          border-radius: 999px;
          background: rgba(46, 229, 157, 0.12);
          color: #047857;
          font-size: 12px;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 0.07em;
        }

        .ecovision-login__badge span {
          font-size: 15px;
        }

        .ecovision-login h2 {
          margin: 22px 42px 0 0;
          color: var(--eco-text);
          font-size: 34px;
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.06em;
        }

        .ecovision-login__subtitle {
          margin: 14px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.65;
          font-weight: 500;
        }

        .ecovision-login__error {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          border: 1px solid rgba(239, 68, 68, 0.24);
          background: rgba(239, 68, 68, 0.1);
          color: #b91c1c;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 750;
        }

        .ecovision-login__form {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-top: 24px;
        }

        .ecovision-login__form label {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ecovision-login__form label span {
          color: var(--eco-text);
          font-size: 13px;
          font-weight: 850;
        }

        .ecovision-login__form input {
          width: 100%;
          border: 1px solid var(--eco-border);
          border-radius: 16px;
          background: #f8fbfa;
          color: var(--eco-text);
          padding: 14px 15px;
          outline: none;
          font: inherit;
          font-size: 15px;
          font-weight: 650;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease,
            opacity 0.2s ease;
        }

        .ecovision-login__form input:focus {
          border-color: rgba(46, 229, 157, 0.65);
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(46, 229, 157, 0.1);
        }

        .ecovision-login__form input:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }

        .ecovision-login__submit {
          min-height: 50px;
          margin-top: 4px;
          border: none;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          padding: 13px 18px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 950;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
          transition:
            transform 0.2s ease,
            opacity 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-login__submit:hover {
          transform: translateY(-1px);
          box-shadow: 0 20px 42px rgba(46, 229, 157, 0.28);
        }

        .ecovision-login__submit:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-login__hint {
          margin-top: 22px;
          padding: 16px;
          border-radius: 20px;
          background: #f8fbfa;
          border: 1px solid var(--eco-border);
        }

        .ecovision-login__hint strong {
          display: block;
          color: var(--eco-text);
          font-size: 14px;
          font-weight: 900;
        }

        .ecovision-login__hint p {
          margin: 7px 0 0;
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.55;
          font-weight: 600;
        }

        @media (max-width: 520px) {
          .ecovision-login {
            padding: 14px;
          }

          .ecovision-login__modal {
            padding: 28px 22px;
            border-radius: 24px;
          }

          .ecovision-login h2 {
            font-size: 30px;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;