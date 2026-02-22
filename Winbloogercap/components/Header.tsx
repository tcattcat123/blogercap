"use client";

interface HeaderProps {
  balance: number;
  onLogoClick: () => void;
  onWalletClick: () => void;
}

export default function Header({ balance, onLogoClick, onWalletClick }: HeaderProps) {
  return (
    <header className="header">
      <div onClick={onLogoClick} style={{ cursor: "pointer" }}>
        <h1 className="logo">BI<span>FEED</span></h1>
      </div>
      <div className="balance-chip" onClick={onWalletClick}>
        <i className="ph-fill ph-lightning lightning" />
        <span>{balance.toLocaleString()}</span>
      </div>
    </header>
  );
}
