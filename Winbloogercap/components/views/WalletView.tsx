"use client";
import type { Transaction } from "@/types";

interface Props {
  balance: number;
  transactions: Transaction[];
  onDeposit: () => void;
  showToast: (m: string) => void;
}

export default function WalletView({ balance, transactions, onDeposit, showToast }: Props) {
  return (
    <section className="view">
      <div className="card wallet-card">
        <p className="wallet-label">Баланс молний</p>
        <div className="wallet-balance">
          <i className="ph-fill ph-lightning icon-lightning" />
          <span>{balance.toLocaleString()}</span>
        </div>
        <div className="wallet-actions">
          <button className="btn-fill" onClick={onDeposit}>Пополнить</button>
          <button className="btn-ghost" onClick={() => showToast("Мин. для вывода: 5 000 ⚡")}>Вывести</button>
        </div>
      </div>

      <p className="view-title">История транзакций</p>
      <div className="tx-list">
        {[...transactions].reverse().map(t => {
          const plus = t.type === "plus";
          return (
            <div className="card tx-item" key={t.id}>
              <div className="tx-left">
                <div className={`tx-icon ${plus ? "plus" : "minus"}`}>
                  <i className={`ph-fill ${plus ? "ph-arrow-up" : "ph-arrow-down"}`} />
                </div>
                <div>
                  <p className="tx-name">{t.title}</p>
                  <p className="tx-date">{t.date}</p>
                </div>
              </div>
              <span className={`tx-amount ${plus ? "plus" : "minus"}`}>
                {plus ? "+" : "-"}{t.amount} ⚡
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
