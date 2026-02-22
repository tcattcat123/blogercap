"use client";

const PACKAGES = [500, 1000, 2500, 5000];

interface Props { onDeposit: (amt: number) => void; onClose: () => void; }

export default function DepositModal({ onDeposit, onClose }: Props) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={e => e.stopPropagation()}>
        <div className="modal-handle" />
        <p className="modal-title">Пополнить <span>⚡</span></p>
        <div className="deposit-grid">
          {PACKAGES.map(amt => (
            <button key={amt} className="deposit-btn" onClick={() => onDeposit(amt)}>
              {amt.toLocaleString()}
            </button>
          ))}
        </div>
        <p className="deposit-hint">Покупайте молнии для роста и заказов у блогеров</p>
      </div>
    </div>
  );
}
