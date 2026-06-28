import React, { useState } from "react";
import { Menu, X, Moon, Sun, DollarSign } from "lucide-react";
import { useFinance } from "../../contexts/FinanceContext";
import { View } from "../../types";

const Header: React.FC = () => {
  const { currentView, setCurrentView, preferences, updatePreferences } =
    useFinance();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: View; label: string }[] = [
    { id: "dashboard", label: "Dashboard" },
    { id: "transactions", label: "Transactions" },
    { id: "analytics", label: "Analytics" },
    { id: "categories", label: "Categories" },
    { id: "settings", label: "Settings" },
  ];

  const toggleDarkMode = () => {
    updatePreferences({ darkMode: !preferences.darkMode });
  };

  return (
    <header className="bg-white dark:bg-black border-b-4 border-black dark:border-white mb-6">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo and title */}
          <div className="flex items-center space-x-3">
            <img
              src="/logo.jpg"
              alt="BudgetBuddy Logo"
              className="h-10 w-10 object-contain border-2 border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] rounded-lg bg-white"
            />
            <h1 className="text-xl font-bold text-black dark:text-white">
              BudgetBuddy
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id)}
                className={`px-4 py-1 rounded-full font-bold transition-colors ${currentView === item.id
                  ? "bg-black text-white dark:bg-white dark:text-black"
                  : "text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                  }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Dark mode toggle and mobile menu button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              aria-label="Toggle dark mode"
            >
              {preferences.darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile navigation */}
        {mobileMenuOpen && (
          <nav className="mt-4 md:hidden">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-2 rounded-full font-bold transition-colors ${currentView === item.id
                    ? "bg-black text-white dark:bg-white dark:text-black"
                    : "text-black dark:text-white hover:bg-gray-100 dark:hover:bg-gray-700"
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
