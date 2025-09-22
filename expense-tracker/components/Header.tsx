
import React from 'react';

const WalletIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a2.25 2.25 0 0 0-2.25-2.25H5.25A2.25 2.25 0 0 0 3 12m18 0v6.062c0 .621-.503 1.125-1.125 1.125H4.125A1.125 1.125 0 0 1 3 18.062V12m18 0A2.25 2.25 0 0 1 18.75 9.75h-1.5A2.25 2.25 0 0 1 15 12m-12 0A2.25 2.25 0 0 0 5.25 9.75H3.75A2.25 2.25 0 0 0 1.5 12m15 0A2.25 2.25 0 0 1 18.75 9.75V9A2.25 2.25 0 0 0 16.5 6.75h-9A2.25 2.25 0 0 0 5.25 9v.75A2.25 2.25 0 0 1 3.75 12m15 0v.008" />
  </svg>
);

const UserCircleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
  </svg>
);

const ShoppingCartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
  </svg>
);

const ChartBarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
  </svg>
);

const CogIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12a7.5 7.5 0 0 0 15 0m-15 0a7.5 7.5 0 1 1 15 0m-15 0H3m18 0h-1.5m-15.036-7.026A7.5 7.5 0 0 0 4.5 12H3m18 0h-1.5m-14.25-7.5a7.5 7.5 0 0 0 7.5 7.5M4.501 4.974A7.5 7.5 0 0 0 12 4.5M12 4.5v1.5m0 15v-1.5m7.5-7.5H18m-15 0H4.5M7.5 19.5l-1.5-1.5M18 4.5l-1.5 1.5M19.5 7.5l-1.5 1.5M4.5 16.5l1.5 1.5m12-12m-1.5-1.5" />
  </svg>
);

const HeaderButton: React.FC<{ icon: React.ReactNode; label: string; className?: string; onClick?: () => void }> = ({ icon, label, className, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex items-center space-x-2 px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm font-medium shadow-interactive transition-transform-shadow interactive-lift-button focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base-100 ${className}`}
  >
    {icon}
    <span className="hidden sm:inline">{label}</span>
  </button>
);

interface HeaderProps {
  displayName?: string;
  avatarUrl?: string;
  onWishlistClick?: () => void;
  onReportsClick: () => void; 
  onSettingsClick: () => void; 
}

const Header: React.FC<HeaderProps> = ({ displayName, avatarUrl, onWishlistClick, onReportsClick, onSettingsClick }) => {
  return (
    <header className="bg-card p-4 sm:p-5 rounded-xl shadow-card transition-transform-shadow interactive-lift">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <WalletIcon className="h-8 w-8 sm:h-10 sm:w-10 text-primary" />
          <h1 className="text-2xl sm:text-3xl font-bold text-card-foreground">
            Expense Tracker Pro
          </h1>
          <div className="flex items-center space-x-2 cursor-pointer group" onClick={onSettingsClick} title="Open Settings">
            {avatarUrl ? (
                <img src={avatarUrl} alt={displayName || "User Avatar"} className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover border-2 border-transparent group-hover:border-primary transition-colors"/>
            ) : (
                <UserCircleIcon className="h-7 w-7 sm:h-8 sm:w-8 text-muted group-hover:text-primary transition-colors" />
            )}
            {displayName && <span className="text-sm text-muted group-hover:text-primary transition-colors hidden md:inline">{displayName}</span>}
          </div>
        </div>
        <div className="flex items-center space-x-2 sm:space-x-3">
          <HeaderButton
            icon={<ShoppingCartIcon className="h-5 w-5" />}
            label="Wishlist"
            className="bg-warning/10 text-warning hover:bg-warning/20 focus:ring-warning"
            onClick={onWishlistClick || (() => alert('Wishlist section not found!'))}
          />
          <HeaderButton
            icon={<ChartBarIcon className="h-5 w-5" />}
            label="Reports"
            className="bg-primary/10 text-primary hover:bg-primary/20 focus:ring-primary"
            onClick={onReportsClick}
          />
          <HeaderButton
            icon={<CogIcon className="h-5 w-5" />}
            label="Settings"
            className="bg-muted/10 text-muted hover:bg-muted/20 focus:ring-muted"
            onClick={onSettingsClick}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;