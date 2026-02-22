"use client";
import { useState } from "react";
import type { TabName } from "@/types";

const MOCK_REQUESTS = [
  { id: 1, name: "Анна Кулинар",    subs: "125K", niche: "Кулинария",   color: "#F87171", desc: "Ищу взаимку с блогерами кулинарной тематики",  ago: "2ч 15м" },
  { id: 2, name: "Макс Фитнес",     subs: "89K",  niche: "Фитнес",      color: "#60A5FA", desc: "Взаимная реклама спортивного контента",         ago: "5ч 30м" },
  { id: 3, name: "Лена Стиль",      subs: "203K", niche: "Мода",        color: "#F9A8D4", desc: "Коллаборация в сфере моды и стиля",             ago: "1ч 45м" },
  { id: 4, name: "Дима Тех",        subs: "156K", niche: "Технологии",  color: "#6EE7B7", desc: "Обзоры гаджетов и новых технологий",            ago: "3ч 20м" },
  { id: 5, name: "Катя Путешествия",subs: "178K", niche: "Путешествия", color: "#FCD34D", desc: "Совместные проекты о путешествиях",             ago: "4ч 10м" },
  { id: 6, name: "Артём Бизнес",    subs: "95K",  niche: "Бизнес",      color: "#A78BFA", desc: "Контент про предпринимательство",              ago: "6ч 00м" },
];

const MOCK_JOBS = [
  { id: 1, title: "Посмотри Reels до конца",  sub: "30 сек · Lifestyle", reward: 80  },
  { id: 2, title: "Подпишись + лайк",          sub: "5 сек · Tech",       reward: 120 },
  { id: 3, title: "Оставь комментарий",         sub: "15 сек · Beauty",    reward: 200 },
];

interface Props {
  onNavigateCreate: () => void;
  showToast: (m: string) => void;
  onOpenRules: () => void;
}

export default function FeedView({ onNavigateCreate, showToast, onOpenRules }: Props) {
  const [tab, setTab] = useState<TabName>("hire");

  return (
    <section className="view">
      {/* Guide card */}
      <div className="card guide-card" onClick={onOpenRules} style={{ cursor: "pointer" }}>
        <div className="guide-top">
          <div>
            <h2>Твой путь к ТОПу 🚀</h2>
            <p className="guide-subtitle">Нажми, чтобы узнать как это работает</p>
          </div>
          <i className="ph ph-caret-up" style={{ color: "var(--muted)", fontSize: 20 }} />
        </div>
        <div className="steps">
          <div className="step">
            <div className="step-icon blue"><i className="ph-fill ph-eye" /></div>
            <span className="step-label">Смотри</span>
          </div>
          <div className="step">
            <div className="step-icon yellow"><i className="ph-fill ph-lightning" /></div>
            <span className="step-label">Копи</span>
          </div>
          <div className="step">
            <div className="step-icon green"><i className="ph-fill ph-chart-line-up" /></div>
            <span className="step-label">Расти</span>
          </div>
        </div>
        <div className="guide-steps-list">
          {[
            { n: "01", text: 'Выполняй задания других пользователей во вкладке "Заработать".' },
            { n: "02", text: "Получай ⚡ за каждый проверенный отчёт." },
            { n: "03", text: "Создавай свои кампании, чтобы люди продвигали твой контент." },
          ].map(s => (
            <div className="guide-step-row" key={s.n}>
              <span className="guide-step-num">{s.n}</span>
              <p className="guide-step-text">{s.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs">
        <button className={`tab ${tab === "hire" ? "active" : "inactive"}`} onClick={() => setTab("hire")}>
          Нанять рой
        </button>
        <button className={`tab ${tab === "work" ? "active" : "inactive"}`} onClick={() => setTab("work")}>
          Заработать
        </button>
      </div>

      {tab === "hire" && (
        <>
          {/* Raid CTA */}
          <div className="raid-cta">
            <h3>Запусти РЕЙД ⚡</h3>
            <p>Микро-посев на 5+ человек</p>
            <button className="btn-raid" onClick={onNavigateCreate}>Создать кампанию →</button>
          </div>

          {/* Active requests */}
          <p className="view-title">
            <span>Активные заявки</span>
            <span style={{ color: "var(--green)", fontWeight: 900 }}>{MOCK_REQUESTS.length} онлайн</span>
          </p>
          <div className="requests-list">
            {MOCK_REQUESTS.map(r => (
              <div className="card request-card" key={r.id}>
                <div className="request-top">
                  <div className="request-avatar" style={{ background: r.color }}>
                    {r.name[0]}
                  </div>
                  <div className="request-meta">
                    <p className="request-name">{r.name}</p>
                    <p className="request-subs"><i className="ph ph-users" /> {r.subs}</p>
                  </div>
                </div>
                <span className="niche-badge">{r.niche}</span>
                <p className="request-desc">{r.desc}</p>
                <div className="request-footer">
                  <span className="request-ago"><i className="ph ph-clock" /> {r.ago}</span>
                  <button className="btn-respond" onClick={() => showToast("Заявка отправлена!")}>
                    Откликнуться
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "work" && (
        <>
          <p className="view-title">
            <span>Доступные задания</span>
            <span style={{ color: "var(--green)", fontWeight: 900 }}>+{MOCK_JOBS.reduce((s, j) => s + j.reward, 0)} ⚡ всего</span>
          </p>
          <div className="jobs-list">
            {MOCK_JOBS.map(job => (
              <div className="card job-card" key={job.id} onClick={() => showToast(`+${job.reward} ⚡ — задание принято!`)}>
                <div className="job-icon"><i className="ph-fill ph-play-circle" /></div>
                <div className="job-info">
                  <p className="job-title">{job.title}</p>
                  <p className="job-sub">{job.sub}</p>
                </div>
                <p className="job-reward">+{job.reward} ⚡</p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
