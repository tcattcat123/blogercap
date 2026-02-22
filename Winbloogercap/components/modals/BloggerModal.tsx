"use client";
import type { Blogger } from "@/types";

interface Props { blogger: Blogger; balance: number; onOrder: () => void; onClose: () => void; }

export default function BloggerModal({ blogger: b, balance, onOrder, onClose }: Props) {
  const canAfford = balance >= b.price;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
          <div className="blogger-avatar" style={{ width: 60, height: 60, fontSize: 22 }}>{b.name[1].toUpperCase()}</div>
          <div>
            <p className="blogger-name">{b.name}</p>
            <p className="blogger-meta">{b.niche} · ⭐ {b.rating}</p>
          </div>
        </div>
        <div className="total-box" style={{ marginBottom: 16 }}>
          <span className="total-label">Стоимость размещения:</span>
          <span className="total-val">{b.price.toLocaleString()} ⚡</span>
        </div>
        {!canAfford && (
          <p style={{ fontSize: 12, color: "var(--red)", fontWeight: 700, textAlign: "center", marginBottom: 12 }}>
            Недостаточно молний. Ваш баланс: {balance.toLocaleString()} ⚡
          </p>
        )}
        <button className={`btn-primary${!canAfford ? " disabled" : ""}`} onClick={canAfford ? onOrder : undefined}>
          {canAfford ? "Заказать размещение" : "Пополнить баланс"}
        </button>
      </div>
    </div>
  );
}
