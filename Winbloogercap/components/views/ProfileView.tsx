"use client";

interface Props {
  balance: number;
  onReferral: () => void;
  showToast: (m: string) => void;
}

export default function ProfileView({ balance, onReferral, showToast }: Props) {
  return (
    <section className="view">
      <div className="card profile-head">
        <div className="profile-top">
          <div className="profile-avatar"><i className="ph-fill ph-user" /></div>
          <div>
            <p className="profile-name">@user_321</p>
            <p className="profile-level">Уровень: Новичок</p>
          </div>
        </div>

        <div className="profile-stats">
          <div className="stat-box">
            <p className="stat-label">Посевов</p>
            <p className="stat-val">14</p>
          </div>
          <div className="stat-box">
            <p className="stat-label">Заработано ⚡</p>
            <p className="stat-val">{balance.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Referral */}
      <div className="referral-banner" style={{ marginBottom: 14 }}>
        <h4>Пригласи друга</h4>
        <p>И получи +500 ⚡ на счёт</p>
        <button className="btn-white" onClick={onReferral}>Получить бонус</button>
      </div>

      {/* Menu */}
      <div className="menu-list">
        {[
          { icon: "ph-fill ph-gear",        label: "Настройки профиля",  action: () => showToast("Скоро...") },
          { icon: "ph-fill ph-bell",         label: "Уведомления",        action: () => showToast("Уведомления включены") },
          { icon: "ph-fill ph-chat-circle",  label: "Поддержка",          action: () => showToast("Напишите нам в Telegram") },
          { icon: "ph-fill ph-question",     label: "Справка",            action: () => showToast("Открываем FAQ...") },
        ].map(item => (
          <button className="card menu-item" key={item.label} onClick={item.action}>
            <div className="menu-left">
              <div className="menu-icon"><i className={item.icon} /></div>
              <span>{item.label}</span>
            </div>
            <i className="ph ph-caret-right caret" />
          </button>
        ))}

        <button className="card menu-item menu-danger" onClick={() => showToast("Выход из аккаунта...")}>
          <div className="menu-left">
            <div className="menu-icon"><i className="ph-fill ph-sign-out" /></div>
            <span>Выйти</span>
          </div>
          <i className="ph ph-caret-right caret" />
        </button>
      </div>
    </section>
  );
}
