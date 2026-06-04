import React, { useState } from 'react';
import { EquipmentItem, CartItem } from './types';
import { EQUIPMENT_ITEMS } from './data';
import Header from './components/Header';
import Hero from './components/Hero';
import IndustrySelector from './components/IndustrySelector';
import CategoryGrid from './components/CategoryGrid';
import ValueProps from './components/ValueProps';
import QuoteEngine from './components/QuoteEngine';
import QuoteCartDrawer from './components/QuoteCartDrawer';
import Footer from './components/Footer';

export default function App() {
  // Quote Cart state (maps item.id to quantity)
  const [cart, setCart] = useState<{ [itemId: string]: number }>({});
  
  // Navigation & Search State
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'refrigeration' | 'cooking' | 'prep' | 'warewashing' | 'smallwares'>('all');
  const [selectedIndustryId, setSelectedIndustryId] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Smooth scroll helper anchors
  const scrollToIdHandler = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset a bit for sticky header
      const headerOffset = 140;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // Cart operations
  const handleAddToCart = (item: EquipmentItem, qty: number) => {
    setCart((prevCart) => {
      const currentQty = prevCart[item.id] || 0;
      const updatedQty = currentQty + qty;
      return {
        ...prevCart,
        [item.id]: updatedQty
      };
    });
    // Open cart drawer so user sees tactile verification of entry
    setIsCartOpen(true);
  };

  const handleUpdateQty = (itemId: string, change: number) => {
    setCart((prevCart) => {
      const currentQty = prevCart[itemId] || 0;
      const nextQty = currentQty + change;
      if (nextQty <= 0) {
        const copy = { ...prevCart };
        delete copy[itemId];
        return copy;
      }
      return {
        ...prevCart,
        [itemId]: nextQty
      };
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prevCart) => {
      const copy = { ...prevCart };
      delete copy[itemId];
      return copy;
    });
  };

  const handleClearCart = () => {
    setCart({});
  };

  // Convert cart object to detailed list format for drawer/form attachment
  const cartItemsList = Object.entries(cart).map(([itemId, quantity]) => {
    const item = EQUIPMENT_ITEMS.find(x => x.id === itemId);
    return {
      item: item!,
      quantity: Number(quantity)
    };
  }).filter(c => c.item !== undefined) as { item: EquipmentItem; quantity: number }[];

  const totalCartCount = cartItemsList.reduce((sum, current) => sum + current.quantity, 0);

  return (
    <div className="min-h-screen bg-white relative font-sans flex flex-col justify-between">
      
      {/* 1. Dual Layer Sticky B2B Header */}
      <Header
        cartCount={totalCartCount}
        onCartClick={() => setIsCartOpen(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onCategorySelect={setSelectedCategory}
        activeCategory={selectedCategory}
        onScrollToQuote={() => scrollToIdHandler('quote-engine')}
        onScrollToInventory={() => scrollToIdHandler('inventory-grid')}
      />

      {/* Main Page Sections content flow */}
      <main className="flex-1">
        
        {/* 2. Hero banner above fold */}
        <Hero
          onScrollToInventory={() => scrollToIdHandler('inventory-grid')}
          onScrollToQuote={() => scrollToIdHandler('quote-engine')}
        />

        {/* 3. Segmented search filtration cards */}
        <IndustrySelector
          selectedIndustryId={selectedIndustryId}
          onSelectIndustry={(id) => {
            setSelectedIndustryId(id);
            // Auto scroll to inventory after selecting kitchen type so users see filtered hardware
            setTimeout(() => scrollToIdHandler('inventory-grid'), 150);
          }}
        />

        {/* 4. Product Category grids and item listings */}
        <CategoryGrid
          searchTerm={searchTerm}
          selectedCategory={selectedCategory}
          selectedIndustryId={selectedIndustryId}
          onSelectCategory={setSelectedCategory}
          onAddToCart={handleAddToCart}
          cartItems={cart}
        />

        {/* 5. Institutional trust builders */}
        <ValueProps />

        {/* 6. High yield corporate Lead Inquiry questionnaire */}
        <QuoteEngine
          cartItemsList={cartItemsList}
          onClearCart={handleClearCart}
        />

      </main>

      {/* Sliding quote drawer container */}
      <QuoteCartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItemsList={cartItemsList}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onScrollToQuote={() => {
          setTimeout(() => scrollToIdHandler('quote-engine'), 150);
        }}
      />

      {/* 7. Pro Footer layout */}
      <Footer
        onCategorySelect={setSelectedCategory}
        onScrollToQuote={() => scrollToIdHandler('quote-engine')}
        onScrollToInventory={() => scrollToIdHandler('inventory-grid')}
      />

    </div>
  );
}
