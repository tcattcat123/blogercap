"use client";
/* eslint-disable */
import { useState, useCallback } from "react";
import type { ViewName, Transaction, Blogger } from "@/types";
import { INITIAL_TRANSACTIONS, INITIAL_BALANCE } from "@/data/mockData";

import Header      from "@/components/Header";
import Navigation  from "@/components/Navigation";
import Toast       from "@/components/Toast";
import FeedView    from "@/components/views/FeedView";
import CreateView  from "@/components/views/CreateView";
import WalletView  from "@/components/views/WalletView";
import ProfileView from "@/components/views/ProfileView";
import DepositModal  from "@/components/modals/DepositModal";
import RulesModal    from "@/components/modals/RulesModal";
import BloggerModal  from "@/components/modals/BloggerModal";

export default function Home() {
  const [balance, setBalance]           = useState(INITIAL_BALANCE);
  const [transactions, setTransactions] = useState<Transaction[]>(INITIAL_TRANSACTIONS);
  const [view, setView]                 = useState<ViewName>("feed");
  const [toast, setToast]               = useState({ message: "", visible: false });

  // modals
  const [showDeposit,  setShowDeposit]  = useState(false);
  const [showRules,    setShowRules]    = useState(false);
  const [bloggerModal, setBloggerModal] = useState<Blogger | null>(null);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    setTimeout(() => setToast(t => ({ ...t, visible: false })), 3000);
  }, []);

  const addTx = useCallback((tx: Omit<Transaction, "id">) => {
    setTransactions(prev => [...prev, { ...tx, id: Date.now() }]);
  }, []);

  const handleDeposit = useCallback((amount: number) => {
    setBalance(b => b + amount);
    addTx({ title: "Пополнение баланса", amount, date: new Date().toLocaleDateString("ru-RU"), type: "plus" });
    setShowDeposit(false);
    showToast(`+${amount.toLocaleString()} ⚡ зачислено!`);
  }, [addTx, showToast]);

  const handleLaunch = useCallback((total: number) => {
    setBalance(b => b - total);
    addTx({ title: "Запуск рейда", amount: total, date: new Date().toLocaleDateString("ru-RU"), type: "minus" });
    showToast("Рейд запущен! Исполнители уже идут ⚡");
    setView("feed");
  }, [addTx, showToast]);

  const handleOrder = useCallback(() => {
    if (!bloggerModal) return;
    setBalance(b => b - bloggerModal.price);
    addTx({ title: `Заказ у ${bloggerModal.name}`, amount: bloggerModal.price, date: new Date().toLocaleDateString("ru-RU"), type: "minus" });
    setBloggerModal(null);
    showToast("Заказ размещён! Блогер получил уведомление ✓");
    setView("wallet");
  }, [bloggerModal, addTx, showToast]);

  const handleReferral = useCallback(() => {
    handleDeposit(500);
    showToast("Бонус +500 ⚡ за приглашение друга!");
  }, [handleDeposit, showToast]);

  const showNav = view !== "create";

  return (
    <div className="app-shell">
      <Toast message={toast.message} visible={toast.visible} />

      {showNav && (
        <Header
          balance={balance}
          onLogoClick={() => setView("feed")}
          onWalletClick={() => setView("wallet")}
        />
      )}

      <main className="main">
        {view === "feed" && (
          <FeedView
            onNavigateCreate={() => setView("create")}
            showToast={showToast}
            onOpenRules={() => setShowRules(true)}
          />
        )}
        {view === "create" && (
          <CreateView
            balance={balance}
            onBack={() => setView("feed")}
            onLaunch={handleLaunch}
            showToast={showToast}
          />
        )}
        {view === "wallet" && (
          <WalletView
            balance={balance}
            transactions={transactions}
            onDeposit={() => setShowDeposit(true)}
            showToast={showToast}
          />
        )}
        {view === "profile" && (
          <ProfileView
            balance={balance}
            onReferral={handleReferral}
            showToast={showToast}
          />
        )}
      </main>

      {showNav && <Navigation currentView={view} onNavigate={setView} />}

      {showDeposit  && <DepositModal  onDeposit={handleDeposit} onClose={() => setShowDeposit(false)} />}
      {showRules    && <RulesModal    onClose={() => setShowRules(false)} />}
      {bloggerModal && <BloggerModal  blogger={bloggerModal} balance={balance} onOrder={handleOrder} onClose={() => setBloggerModal(null)} />}
    </div>
  );
}
