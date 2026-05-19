// src/pages/DroneRequest.jsx

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { apiRequests, MemoryStorage } from '../api/axios';

const translations = {
  ru: {
    eyebrow: 'Заявка на обследование',
    title: 'Закажите экологическое обследование территории',
    subtitle:
      'Оставьте заявку на мониторинг парка, двора, промышленной зоны, зелёной территории или другого городского участка. Команда EcoVision сможет провести обследование с помощью дрона и ИИ-анализа.',

    formTitle: 'Данные заявки',
    formSubtitle:
      'Заполните информацию о территории и типе проверки. Для демонстрации проекта заявка может быть отправлена даже без активного сервера.',

    organization: 'Организация',
    organizationPlaceholder: 'Например: мэрия, школа, ЖК, эко-служба',
    contactName: 'Контактное лицо',
    contactNamePlaceholder: 'Ваше имя',
    phone: 'Телефон',
    phonePlaceholder: '+996 ...',
    email: 'Email',
    emailPlaceholder: 'example@mail.com',
    territoryType: 'Тип территории',
    territoryTypePlaceholder: 'Выберите тип территории',
    district: 'Район или локация',
    districtPlaceholder: 'Например: парк, район, улица',
    address: 'Адрес или ориентир',
    addressPlaceholder: 'Опишите место обследования',
    areaSize: 'Площадь территории',
    areaSizePlaceholder: 'Например: 2 га, 500 м², 1 квартал',
    preferredDate: 'Желаемая дата',
    comment: 'Комментарий',
    commentPlaceholder:
      'Опишите проблему: мусор, сухие деревья, загрязнение, необходимость регулярного мониторинга...',

    goalsTitle: 'Что нужно проверить',
    goalWaste: 'Мусор и зоны загрязнения',
    goalTrees: 'Состояние деревьев и зелёных зон',
    goalIllegalDump: 'Потенциальные стихийные свалки',
    goalReport: 'Экологический отчёт',
    goalMap: 'Отображение результатов на карте',

    servicePackage: 'Формат услуги',
    packageBasic: 'Базовый осмотр',
    packageBasicText: 'Фотофиксация, ИИ-анализ и краткое заключение.',
    packageDrone: 'Обследование дроном',
    packageDroneText: 'Сбор фото/видео, координаты, карта проблемных зон.',
    packageFull: 'Полный отчёт',
    packageFullText: 'Дрон, ИИ-анализ, карта, рекомендации и отчёт для городской службы.',

    territoryPark: 'Парк или зелёная зона',
    territoryYard: 'Двор или жилой район',
    territoryStreet: 'Улица или общественное пространство',
    territoryIndustrial: 'Промышленная зона',
    territoryOutskirts: 'Окраина города',
    territoryOther: 'Другое',

    submit: 'Отправить заявку',
    submitting: 'Отправляем...',
    reset: 'Очистить',
    goAnalysis: 'Протестировать ИИ',
    goDashboard: 'Открыть панель',

    requiredError: 'Пожалуйста, заполните обязательные поля.',
    contactError: 'Укажите телефон или email для связи.',
    successTitle: 'Заявка принята',
    successText:
      'Спасибо! Заявка на экологическое обследование сохранена. В демонстрационной версии результат может отображаться без реального сервера.',
    serverWarning:
      'Сервер заявок сейчас недоступен. Заявка показана как демонстрационная, чтобы не прерывать сценарий презентации.',

    infoTitle: 'Что произойдёт после заявки',
    info1Title: '1. Уточнение территории',
    info1Text:
      'Команда согласует границы участка, формат обследования и приоритетные экологические проблемы.',
    info2Title: '2. Сбор данных',
    info2Text:
      'Дрон или оператор собирает изображения территории, зелёных зон и потенциальных зон загрязнения.',
    info3Title: '3. ИИ-анализ и карта',
    info3Text:
      'EcoVision анализирует изображения, отмечает проблемные зоны и готовит данные для панели мониторинга.',
    info4Title: '4. Отчёт и рекомендации',
    info4Text:
      'Заказчик получает список проблемных участков, уровень риска и рекомендации для дальнейших действий.',

    authHint:
      'Если вы войдёте в аккаунт, заявка сможет сохраниться в истории профиля. Без входа будет создана демонстрационная заявка.',

    requiredMark: '*'
  },

  en: {
    eyebrow: 'Inspection request',
    title: 'Request an environmental territory inspection',
    subtitle:
      'Submit a request for monitoring a park, courtyard, industrial zone, green area or another urban territory. The EcoVision team can inspect it using drones and AI analysis.',

    formTitle: 'Request details',
    formSubtitle:
      'Fill in the territory and inspection details. For the project demo, the request can be submitted even without an active server.',

    organization: 'Organization',
    organizationPlaceholder: 'For example: municipality, school, housing complex, eco service',
    contactName: 'Contact person',
    contactNamePlaceholder: 'Your name',
    phone: 'Phone',
    phonePlaceholder: '+996 ...',
    email: 'Email',
    emailPlaceholder: 'example@mail.com',
    territoryType: 'Territory type',
    territoryTypePlaceholder: 'Choose territory type',
    district: 'District or location',
    districtPlaceholder: 'For example: park, district, street',
    address: 'Address or landmark',
    addressPlaceholder: 'Describe the inspection location',
    areaSize: 'Territory size',
    areaSizePlaceholder: 'For example: 2 ha, 500 m², 1 block',
    preferredDate: 'Preferred date',
    comment: 'Comment',
    commentPlaceholder:
      'Describe the issue: waste, dry trees, pollution, need for regular monitoring...',

    goalsTitle: 'What should be checked',
    goalWaste: 'Waste and pollution zones',
    goalTrees: 'Tree and green area condition',
    goalIllegalDump: 'Possible illegal dumping',
    goalReport: 'Environmental report',
    goalMap: 'Map-based results',

    servicePackage: 'Service format',
    packageBasic: 'Basic inspection',
    packageBasicText: 'Photo evidence, AI analysis and short conclusion.',
    packageDrone: 'Drone inspection',
    packageDroneText: 'Photo/video collection, coordinates and map of problem zones.',
    packageFull: 'Full report',
    packageFullText: 'Drone, AI analysis, map, recommendations and report for city services.',

    territoryPark: 'Park or green area',
    territoryYard: 'Courtyard or residential district',
    territoryStreet: 'Street or public space',
    territoryIndustrial: 'Industrial zone',
    territoryOutskirts: 'City outskirts',
    territoryOther: 'Other',

    submit: 'Submit request',
    submitting: 'Submitting...',
    reset: 'Reset',
    goAnalysis: 'Test AI',
    goDashboard: 'Open dashboard',

    requiredError: 'Please fill in the required fields.',
    contactError: 'Please provide a phone number or email.',
    successTitle: 'Request submitted',
    successText:
      'Thank you! The environmental inspection request has been saved. In the demo version, the result may be displayed without a real server.',
    serverWarning:
      'The request server is currently unavailable. The request is shown as a demo result to keep the presentation flow working.',

    infoTitle: 'What happens after the request',
    info1Title: '1. Territory clarification',
    info1Text:
      'The team clarifies the territory boundaries, inspection format and priority environmental issues.',
    info2Title: '2. Data collection',
    info2Text:
      'A drone or operator collects images of the territory, green areas and possible pollution zones.',
    info3Title: '3. AI analysis and map',
    info3Text:
      'EcoVision analyzes images, marks problem zones and prepares data for the monitoring dashboard.',
    info4Title: '4. Report and recommendations',
    info4Text:
      'The client receives a list of problem areas, risk level and recommendations for next steps.',

    authHint:
      'If you log in, the request can be saved in your profile history. Without login, a demo request will be created.',

    requiredMark: '*'
  }
};

const getSafeLang = (lang) => {
  return translations[lang] ? lang : 'ru';
};

const getInitialForm = () => ({
  organization: '',
  contactName: '',
  phone: '',
  email: '',
  territoryType: '',
  district: '',
  address: '',
  areaSize: '',
  preferredDate: '',
  packageType: 'drone',
  goals: ['waste', 'trees'],
  comment: ''
});

const DroneRequest = ({ lang = 'ru' }) => {
  const currentLang = getSafeLang(lang);
  const t = translations[currentLang];

  const [form, setForm] = useState(getInitialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [serverWarning, setServerWarning] = useState('');
  const [successData, setSuccessData] = useState(null);

  const isAuthenticated = MemoryStorage.isAuthenticated();

  const territoryOptions = useMemo(() => {
    return [
      {
        value: 'park',
        label: t.territoryPark
      },
      {
        value: 'yard',
        label: t.territoryYard
      },
      {
        value: 'street',
        label: t.territoryStreet
      },
      {
        value: 'industrial',
        label: t.territoryIndustrial
      },
      {
        value: 'outskirts',
        label: t.territoryOutskirts
      },
      {
        value: 'other',
        label: t.territoryOther
      }
    ];
  }, [t]);

  const goalOptions = useMemo(() => {
    return [
      {
        value: 'waste',
        label: t.goalWaste,
        icon: '♻️'
      },
      {
        value: 'trees',
        label: t.goalTrees,
        icon: '🌳'
      },
      {
        value: 'illegal_dump',
        label: t.goalIllegalDump,
        icon: '⚠️'
      },
      {
        value: 'report',
        label: t.goalReport,
        icon: '📄'
      },
      {
        value: 'map',
        label: t.goalMap,
        icon: '📍'
      }
    ];
  }, [t]);

  const packageOptions = useMemo(() => {
    return [
      {
        value: 'basic',
        title: t.packageBasic,
        text: t.packageBasicText,
        icon: '📷'
      },
      {
        value: 'drone',
        title: t.packageDrone,
        text: t.packageDroneText,
        icon: '🛰️'
      },
      {
        value: 'full',
        title: t.packageFull,
        text: t.packageFullText,
        icon: '📊'
      }
    ];
  }, [t]);

  const processSteps = [
    {
      title: t.info1Title,
      text: t.info1Text
    },
    {
      title: t.info2Title,
      text: t.info2Text
    },
    {
      title: t.info3Title,
      text: t.info3Text
    },
    {
      title: t.info4Title,
      text: t.info4Text
    }
  ];

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setError('');
    setServerWarning('');
  };

  const handleGoalToggle = (goalValue) => {
    setForm((prev) => {
      const hasGoal = prev.goals.includes(goalValue);

      return {
        ...prev,
        goals: hasGoal
          ? prev.goals.filter((item) => item !== goalValue)
          : [...prev.goals, goalValue]
      };
    });

    setError('');
    setServerWarning('');
  };

  const handlePackageSelect = (packageType) => {
    setForm((prev) => ({
      ...prev,
      packageType
    }));

    setError('');
    setServerWarning('');
  };

  const validateForm = () => {
    const requiredFields = [
      form.organization,
      form.contactName,
      form.territoryType,
      form.district,
      form.address
    ];

    const hasEmptyRequiredField = requiredFields.some((value) => !String(value || '').trim());

    if (hasEmptyRequiredField || form.goals.length === 0) {
      setError(t.requiredError);
      return false;
    }

    if (!String(form.phone || '').trim() && !String(form.email || '').trim()) {
      setError(t.contactError);
      return false;
    }

    return true;
  };

  const createPayload = () => {
    const selectedTerritory = territoryOptions.find((item) => item.value === form.territoryType);
    const selectedPackage = packageOptions.find((item) => item.value === form.packageType);

    return {
      project: 'EcoVision',
      type: 'environmental_inspection',
      organization: form.organization.trim(),
      contact_name: form.contactName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      territory_type: form.territoryType,
      territory_type_label: selectedTerritory?.label || form.territoryType,
      district: form.district.trim(),
      address: form.address.trim(),
      area_size: form.areaSize.trim(),
      preferred_date: form.preferredDate,
      package_type: form.packageType,
      package_label: selectedPackage?.title || form.packageType,
      goals: form.goals,
      goals_labels: form.goals
        .map((goal) => goalOptions.find((item) => item.value === goal)?.label)
        .filter(Boolean),
      comment: form.comment.trim(),
      source: 'ecovision_frontend',
      language: currentLang,
      created_at: new Date().toISOString()
    };
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError('');
    setServerWarning('');
    setSuccessData(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    const payload = createPayload();

    try {
      const response = await apiRequests.createDroneRequest(payload);

      setSuccessData({
        source: 'server',
        requestId: response?.data?.id || response?.data?.request_id || `ECO-${Date.now()}`,
        payload
      });
    } catch (requestError) {
      console.warn('EcoVision DroneRequest: сервер заявок недоступен', requestError);

      setServerWarning(t.serverWarning);
      setSuccessData({
        source: 'demo',
        requestId: `ECO-DEMO-${Date.now()}`,
        payload
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setForm(getInitialForm());
    setError('');
    setServerWarning('');
    setSuccessData(null);
  };

  return (
    <main className="ecovision-request">
      <section className="ecovision-request__hero">
        <div className="ecovision-request__grid"></div>

        <div className="ecovision-request__container">
          <div className="ecovision-request__eyebrow">
            <span></span>
            {t.eyebrow}
          </div>

          <h1>{t.title}</h1>

          <p>{t.subtitle}</p>

          <div className="ecovision-request__hero-actions">
            <Link to="/analysis">{t.goAnalysis}</Link>
            <Link to="/dashboard">{t.goDashboard}</Link>
          </div>
        </div>
      </section>

      <section className="ecovision-request__content">
        <div className="ecovision-request__container">
          <div className="ecovision-request__layout">
            <section className="ecovision-request__form-card">
              <div className="ecovision-request__form-header">
                <div>
                  <h2>{t.formTitle}</h2>
                  <p>{t.formSubtitle}</p>
                </div>
              </div>

              {!isAuthenticated && (
                <div className="ecovision-request__notice">
                  💡 {t.authHint}
                </div>
              )}

              {error && (
                <div className="ecovision-request__error">
                  {error}
                </div>
              )}

              {serverWarning && (
                <div className="ecovision-request__warning">
                  {serverWarning}
                </div>
              )}

              {successData && (
                <div className="ecovision-request__success">
                  <strong>{t.successTitle}</strong>
                  <p>{t.successText}</p>
                  <span>№ {successData.requestId}</span>
                </div>
              )}

              <form className="ecovision-request__form" onSubmit={handleSubmit}>
                <div className="ecovision-request__fields">
                  <label>
                    <span>
                      {t.organization} <b>{t.requiredMark}</b>
                    </span>
                    <input
                      type="text"
                      name="organization"
                      value={form.organization}
                      onChange={handleChange}
                      placeholder={t.organizationPlaceholder}
                    />
                  </label>

                  <label>
                    <span>
                      {t.contactName} <b>{t.requiredMark}</b>
                    </span>
                    <input
                      type="text"
                      name="contactName"
                      value={form.contactName}
                      onChange={handleChange}
                      placeholder={t.contactNamePlaceholder}
                    />
                  </label>

                  <label>
                    <span>{t.phone}</span>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t.phonePlaceholder}
                    />
                  </label>

                  <label>
                    <span>{t.email}</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder={t.emailPlaceholder}
                    />
                  </label>

                  <label>
                    <span>
                      {t.territoryType} <b>{t.requiredMark}</b>
                    </span>
                    <select
                      name="territoryType"
                      value={form.territoryType}
                      onChange={handleChange}
                    >
                      <option value="">{t.territoryTypePlaceholder}</option>

                      {territoryOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label>
                    <span>
                      {t.district} <b>{t.requiredMark}</b>
                    </span>
                    <input
                      type="text"
                      name="district"
                      value={form.district}
                      onChange={handleChange}
                      placeholder={t.districtPlaceholder}
                    />
                  </label>

                  <label className="is-wide">
                    <span>
                      {t.address} <b>{t.requiredMark}</b>
                    </span>
                    <input
                      type="text"
                      name="address"
                      value={form.address}
                      onChange={handleChange}
                      placeholder={t.addressPlaceholder}
                    />
                  </label>

                  <label>
                    <span>{t.areaSize}</span>
                    <input
                      type="text"
                      name="areaSize"
                      value={form.areaSize}
                      onChange={handleChange}
                      placeholder={t.areaSizePlaceholder}
                    />
                  </label>

                  <label>
                    <span>{t.preferredDate}</span>
                    <input
                      type="date"
                      name="preferredDate"
                      value={form.preferredDate}
                      onChange={handleChange}
                    />
                  </label>
                </div>

                <div className="ecovision-request__block">
                  <h3>{t.goalsTitle}</h3>

                  <div className="ecovision-request__goals">
                    {goalOptions.map((goal) => (
                      <button
                        type="button"
                        key={goal.value}
                        className={form.goals.includes(goal.value) ? 'is-active' : ''}
                        onClick={() => handleGoalToggle(goal.value)}
                      >
                        <span>{goal.icon}</span>
                        {goal.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="ecovision-request__block">
                  <h3>{t.servicePackage}</h3>

                  <div className="ecovision-request__packages">
                    {packageOptions.map((item) => (
                      <button
                        type="button"
                        key={item.value}
                        className={form.packageType === item.value ? 'is-active' : ''}
                        onClick={() => handlePackageSelect(item.value)}
                      >
                        <span>{item.icon}</span>
                        <strong>{item.title}</strong>
                        <small>{item.text}</small>
                      </button>
                    ))}
                  </div>
                </div>

                <label className="ecovision-request__comment">
                  <span>{t.comment}</span>
                  <textarea
                    name="comment"
                    value={form.comment}
                    onChange={handleChange}
                    placeholder={t.commentPlaceholder}
                    rows={5}
                  ></textarea>
                </label>

                <div className="ecovision-request__actions">
                  <button
                    type="submit"
                    className="ecovision-request__submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t.submitting : t.submit}
                  </button>

                  <button
                    type="button"
                    className="ecovision-request__reset"
                    onClick={handleReset}
                    disabled={isSubmitting}
                  >
                    {t.reset}
                  </button>
                </div>
              </form>
            </section>

            <aside className="ecovision-request__info-card">
              <h2>{t.infoTitle}</h2>

              <div className="ecovision-request__steps">
                {processSteps.map((step) => (
                  <article key={step.title}>
                    <div></div>
                    <h3>{step.title}</h3>
                    <p>{step.text}</p>
                  </article>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      <style>{`
        .ecovision-request {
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

        .ecovision-request__container {
          width: min(1160px, calc(100% - 40px));
          margin: 0 auto;
        }

        .ecovision-request__hero {
          position: relative;
          overflow: hidden;
          padding: 150px 0 74px;
          background:
            radial-gradient(circle at 20% 18%, rgba(46, 229, 157, 0.24), transparent 34%),
            radial-gradient(circle at 82% 8%, rgba(54, 214, 255, 0.16), transparent 28%),
            linear-gradient(135deg, #061713 0%, #0b2721 60%, #0f3b31 100%);
          color: var(--eco-white);
        }

        .ecovision-request__grid {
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

        .ecovision-request__eyebrow {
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

        .ecovision-request__eyebrow span {
          width: 9px;
          height: 9px;
          border-radius: 50%;
          background: var(--eco-accent);
          box-shadow: 0 0 0 7px rgba(46, 229, 157, 0.14);
        }

        .ecovision-request__hero h1 {
          position: relative;
          z-index: 1;
          max-width: 880px;
          margin: 24px 0 0;
          font-size: clamp(42px, 7vw, 74px);
          line-height: 0.95;
          font-weight: 950;
          letter-spacing: -0.075em;
        }

        .ecovision-request__hero p {
          position: relative;
          z-index: 1;
          max-width: 760px;
          margin: 24px 0 0;
          color: var(--eco-white-muted);
          font-size: clamp(17px, 2vw, 21px);
          line-height: 1.65;
        }

        .ecovision-request__hero-actions {
          position: relative;
          z-index: 1;
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 34px;
        }

        .ecovision-request__hero-actions a {
          min-height: 48px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 999px;
          padding: 13px 22px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-request__hero-actions a:first-child {
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 18px 38px rgba(46, 229, 157, 0.23);
        }

        .ecovision-request__hero-actions a:last-child {
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: var(--eco-white);
        }

        .ecovision-request__hero-actions a:hover {
          transform: translateY(-2px);
        }

        .ecovision-request__content {
          padding: 36px 0 90px;
        }

        .ecovision-request__layout {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(330px, 0.65fr);
          gap: 24px;
          align-items: start;
        }

        .ecovision-request__form-card,
        .ecovision-request__info-card {
          border: 1px solid var(--eco-border);
          border-radius: 30px;
          background: #ffffff;
          box-shadow: 0 20px 60px rgba(9, 35, 29, 0.08);
        }

        .ecovision-request__form-card {
          padding: 28px;
        }

        .ecovision-request__info-card {
          position: sticky;
          top: 96px;
          padding: 26px;
        }

        .ecovision-request__form-header h2,
        .ecovision-request__info-card h2 {
          margin: 0;
          color: var(--eco-text);
          font-size: 30px;
          line-height: 1.05;
          font-weight: 950;
          letter-spacing: -0.055em;
        }

        .ecovision-request__form-header p {
          margin: 12px 0 0;
          color: var(--eco-muted);
          font-size: 15px;
          line-height: 1.65;
        }

        .ecovision-request__notice,
        .ecovision-request__warning,
        .ecovision-request__error,
        .ecovision-request__success {
          margin-top: 18px;
          padding: 14px 16px;
          border-radius: 18px;
          font-size: 14px;
          line-height: 1.55;
          font-weight: 700;
        }

        .ecovision-request__notice {
          color: #105842;
          background: rgba(46, 229, 157, 0.1);
          border: 1px solid rgba(46, 229, 157, 0.24);
        }

        .ecovision-request__warning {
          color: #7a4b05;
          background: rgba(245, 158, 11, 0.1);
          border: 1px solid rgba(245, 158, 11, 0.28);
        }

        .ecovision-request__error {
          color: #b91c1c;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.24);
        }

        .ecovision-request__success {
          color: #105842;
          background: rgba(46, 229, 157, 0.12);
          border: 1px solid rgba(46, 229, 157, 0.28);
        }

        .ecovision-request__success strong,
        .ecovision-request__success span {
          display: block;
        }

        .ecovision-request__success p {
          margin: 7px 0;
        }

        .ecovision-request__success span {
          font-size: 12px;
          font-weight: 900;
        }

        .ecovision-request__form {
          margin-top: 24px;
        }

        .ecovision-request__fields {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
        }

        .ecovision-request__fields label,
        .ecovision-request__comment {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .ecovision-request__fields label.is-wide {
          grid-column: 1 / -1;
        }

        .ecovision-request__fields label span,
        .ecovision-request__comment span {
          color: var(--eco-text);
          font-size: 13px;
          font-weight: 850;
        }

        .ecovision-request__fields label b {
          color: var(--eco-danger);
          font-weight: 950;
        }

        .ecovision-request__fields input,
        .ecovision-request__fields select,
        .ecovision-request__comment textarea {
          width: 100%;
          border: 1px solid var(--eco-border);
          border-radius: 16px;
          background: #f8fbfa;
          color: var(--eco-text);
          padding: 13px 14px;
          outline: none;
          font: inherit;
          font-size: 14px;
          font-weight: 600;
          transition:
            border-color 0.2s ease,
            box-shadow 0.2s ease,
            background 0.2s ease;
        }

        .ecovision-request__fields input:focus,
        .ecovision-request__fields select:focus,
        .ecovision-request__comment textarea:focus {
          border-color: rgba(46, 229, 157, 0.65);
          background: #ffffff;
          box-shadow: 0 0 0 4px rgba(46, 229, 157, 0.1);
        }

        .ecovision-request__comment {
          margin-top: 22px;
        }

        .ecovision-request__comment textarea {
          resize: vertical;
          min-height: 130px;
        }

        .ecovision-request__block {
          margin-top: 24px;
        }

        .ecovision-request__block h3 {
          margin: 0 0 14px;
          color: var(--eco-text);
          font-size: 20px;
          font-weight: 950;
          letter-spacing: -0.04em;
        }

        .ecovision-request__goals {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
        }

        .ecovision-request__goals button {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          min-height: 42px;
          border: 1px solid var(--eco-border);
          border-radius: 999px;
          background: #f8fbfa;
          color: var(--eco-muted);
          padding: 10px 13px;
          cursor: pointer;
          font-size: 13px;
          font-weight: 850;
          transition:
            transform 0.2s ease,
            background 0.2s ease,
            color 0.2s ease,
            border-color 0.2s ease;
        }

        .ecovision-request__goals button:hover,
        .ecovision-request__packages button:hover {
          transform: translateY(-1px);
        }

        .ecovision-request__goals button.is-active {
          border-color: transparent;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
        }

        .ecovision-request__packages {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
        }

        .ecovision-request__packages button {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 9px;
          min-height: 170px;
          border: 1px solid var(--eco-border);
          border-radius: 22px;
          background: #f8fbfa;
          color: var(--eco-text);
          padding: 18px;
          cursor: pointer;
          text-align: left;
          transition:
            transform 0.2s ease,
            border-color 0.2s ease,
            background 0.2s ease,
            box-shadow 0.2s ease;
        }

        .ecovision-request__packages button.is-active {
          border-color: rgba(46, 229, 157, 0.48);
          background:
            radial-gradient(circle at top right, rgba(46, 229, 157, 0.18), transparent 42%),
            #ffffff;
          box-shadow: 0 14px 34px rgba(46, 229, 157, 0.14);
        }

        .ecovision-request__packages button span {
          width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 14px;
          background: #eefbf5;
          font-size: 23px;
        }

        .ecovision-request__packages button strong {
          color: var(--eco-text);
          font-size: 16px;
          font-weight: 950;
          line-height: 1.2;
        }

        .ecovision-request__packages button small {
          color: var(--eco-muted);
          font-size: 13px;
          line-height: 1.55;
          font-weight: 600;
        }

        .ecovision-request__actions {
          display: flex;
          gap: 12px;
          margin-top: 24px;
        }

        .ecovision-request__submit,
        .ecovision-request__reset {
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

        .ecovision-request__submit {
          flex: 1;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          color: #061713;
          box-shadow: 0 16px 36px rgba(46, 229, 157, 0.22);
        }

        .ecovision-request__reset {
          background: #eef7f3;
          color: var(--eco-text);
        }

        .ecovision-request__submit:hover,
        .ecovision-request__reset:hover {
          transform: translateY(-1px);
        }

        .ecovision-request__submit:disabled,
        .ecovision-request__reset:disabled {
          opacity: 0.62;
          cursor: not-allowed;
          transform: none;
        }

        .ecovision-request__steps {
          position: relative;
          display: flex;
          flex-direction: column;
          gap: 18px;
          margin-top: 24px;
        }

        .ecovision-request__steps article {
          position: relative;
          padding-left: 34px;
        }

        .ecovision-request__steps article::before {
          content: '';
          position: absolute;
          left: 11px;
          top: 28px;
          bottom: -20px;
          width: 2px;
          background: #d8eee5;
        }

        .ecovision-request__steps article:last-child::before {
          display: none;
        }

        .ecovision-request__steps article > div {
          position: absolute;
          left: 0;
          top: 2px;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--eco-accent), var(--eco-accent-2));
          box-shadow: 0 0 0 6px rgba(46, 229, 157, 0.12);
        }

        .ecovision-request__steps h3 {
          margin: 0;
          color: var(--eco-text);
          font-size: 17px;
          font-weight: 950;
          letter-spacing: -0.03em;
        }

        .ecovision-request__steps p {
          margin: 8px 0 0;
          color: var(--eco-muted);
          font-size: 14px;
          line-height: 1.65;
          font-weight: 600;
        }

        @media (max-width: 980px) {
          .ecovision-request__layout {
            grid-template-columns: 1fr;
          }

          .ecovision-request__info-card {
            position: static;
          }

          .ecovision-request__packages {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 680px) {
          .ecovision-request__container {
            width: min(100% - 28px, 1160px);
          }

          .ecovision-request__hero {
            padding: 126px 0 58px;
          }

          .ecovision-request__fields {
            grid-template-columns: 1fr;
          }

          .ecovision-request__form-card,
          .ecovision-request__info-card {
            padding: 20px;
            border-radius: 24px;
          }

          .ecovision-request__actions,
          .ecovision-request__hero-actions {
            flex-direction: column;
          }

          .ecovision-request__submit,
          .ecovision-request__reset,
          .ecovision-request__hero-actions a {
            width: 100%;
          }
        }
      `}</style>
    </main>
  );
};

export default DroneRequest;