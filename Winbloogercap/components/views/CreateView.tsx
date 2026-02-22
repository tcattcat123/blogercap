"use client";
import { useState } from "react";

interface Props {
  balance: number;
  onBack: () => void;
  onLaunch: (total: number) => void;
  showToast: (m: string) => void;
}

export default function CreateView({ balance, onBack, onLaunch, showToast }: Props) {
  const [count, setCount] = useState(5);
  const [price, setPrice] = useState(100);
  const [url, setUrl]     = useState("");
  const total = count * price;
  const canAfford = total <= balance;

  return (
    <section className="view">
      <div className="back-header">
        <button className="btn-back" onClick={onBack}><i className="ph ph-arrow-left" /></button>
        <span className="back-title">Новый рейд</span>
        <div style={{ width: 40 }} />
      </div>

      <div className="card create-form">
        <div>
          <label className="field-label">Ссылка на пост / Reels</label>
          <input
            className="field-input"
            type="url"
            placeholder="https://instagram.com/p/..."
            value={url}
            onChange={e => setUrl(e.target.value)}
          />
        </div>

        <div>
          <div className="slider-top">
            <label className="field-label" style={{ margin: 0 }}>Нужно людей</label>
            <span className="slider-val">{count}</span>
          </div>
          <input type="range" min={1} max={50} value={count} onChange={e => setCount(+e.target.value)} />
        </div>

        <div>
          <div className="slider-top">
            <label className="field-label" style={{ margin: 0 }}>Цена за чел. (⚡)</label>
            <span className="slider-val">{price}</span>
          </div>
          <input type="range" min={50} max={1000} step={50} value={price} onChange={e => setPrice(+e.target.value)} />
        </div>

        <div className="total-box">
          <span className="total-label">Итого:</span>
          <span className="total-val">{total.toLocaleString()} ⚡</span>
        </div>

        <button
          className={`btn-primary${!canAfford ? " disabled" : ""}`}
          onClick={() => {
            if (!url.trim()) return showToast("Укажите ссылку на пост");
            if (!canAfford)  return showToast("Недостаточно молний");
            onLaunch(total);
          }}
        >
          {canAfford ? "Запустить Рейд ⚡" : "Недостаточно молний"}
        </button>
      </div>
    </section>
  );
}
