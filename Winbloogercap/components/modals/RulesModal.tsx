"use client";

interface Props { onClose: () => void; }

export default function RulesModal({ onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <p className="modal-title">Как это работает?</p>
        <div className="rules-steps">
          {[
            { n: 1, cls: "yellow", text: "Принимайте задания от других блогеров — смотрите, лайкайте, комментируйте и зарабатывайте молнии." },
            { n: 2, cls: "green",  text: "Тратьте молнии на рекламу у ТОП-блогеров — только живая аудитория, никаких ботов." },
          ].map(r => (
            <div className="rule-item" key={r.n}>
              <div className={`rule-num ${r.cls}`}>{r.n}</div>
              <p className="rule-text">{r.text}</p>
            </div>
          ))}
        </div>
        <div className="economy-box">
          <h3>Честная экономика ⚡</h3>
          <div className="economy-item"><i className="ph-fill ph-check-circle" style={{ color: "var(--green)", fontSize: 18 }} /> <span>Молния = реальное рекламное внимание</span></div>
          <div className="economy-item"><i className="ph-fill ph-users-three"  style={{ color: "var(--blue)",  fontSize: 18 }} /> <span>Только взаимный пиар, никаких ботов</span></div>
        </div>
        <button className="btn-primary" onClick={onClose}>Всё понятно 👍</button>
      </div>
    </div>
  );
}
