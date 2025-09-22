
import React from 'react';
import { WishlistItem } from '../../types';
import WishlistItemCard from './WishlistItemCard';

interface WishlistSectionProps {
  items: WishlistItem[];
  onOpenAddModal: () => void;
  onDeleteItem: (id: string) => void;
  currencySymbol: string;
}

const GiftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 0 1-1.5 1.5H7.5a1.5 1.5 0 0 1-1.5-1.5v-8.25M12 4.875A3.375 3.375 0 0 0 6.375 8.25H17.625A3.375 3.375 0 0 0 12 4.875Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9.75V21M6.375 8.25H3.75m16.5 0h-2.625m0 0A3.375 3.375 0 0 1 12 12.75v-4.5A3.375 3.375 0 0 1 17.625 8.25Z" />
    </svg>
);


const WishlistSection: React.FC<WishlistSectionProps> = ({ items, onOpenAddModal, onDeleteItem, currencySymbol }) => {
  return (
    <section id="wishlist-section" className="p-6 bg-card rounded-xl shadow-card transition-transform-shadow interactive-lift">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
            <GiftIcon className="h-6 w-6 text-warning" />
            <h2 className="text-xl sm:text-2xl font-semibold text-card-foreground">My Wishlist</h2>
        </div>
        <button
          onClick={onOpenAddModal}
          className="bg-warning hover:bg-warning/90 text-white font-medium py-2 px-4 rounded-lg shadow-interactive hover:shadow-lifted transition-transform-shadow interactive-lift-button text-sm flex items-center space-x-1.5"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          <span>Add Item</span>
        </button>
      </div>
      {items.length === 0 ? (
        <p className="text-muted text-center py-4">No items added to your wishlist yet. Start dreaming!</p>
      ) : (
        <ul className="space-y-4">
          {items.map(item => (
            <WishlistItemCard key={item.id} item={item} onDelete={onDeleteItem} currencySymbol={currencySymbol} />
          ))}
        </ul>
      )}
    </section>
  );
};

export default WishlistSection;