import React, { useState } from 'react';
import { Save, RefreshCw, Download, Trash2, AlertTriangle } from 'lucide-react';
import { useFinance } from '../../contexts/FinanceContext';

const SettingsPanel: React.FC = () => {
  const { preferences, updatePreferences, transactions, categories } = useFinance();
  
  const [formData, setFormData] = useState({
    currency: preferences.currency,
    monthlyBudget: preferences.monthlyBudget.toString(),
    darkMode: preferences.darkMode
  });
  
  const [errors, setErrors] = useState({
    monthlyBudget: ''
  });
  
  const [saveSuccess, setSaveSuccess] = useState(false);
  
  const currencyOptions = [
    { value: 'NGN', label: 'Nigerian Naira (₦)' },
    { value: 'USD', label: 'US Dollar ($)' },
    { value: 'EUR', label: 'Euro (€)' },
    { value: 'GBP', label: 'British Pound (£)' },
    { value: 'JPY', label: 'Japanese Yen (¥)' },
    { value: 'CAD', label: 'Canadian Dollar (C$)' },
    { value: 'AUD', label: 'Australian Dollar (A$)' },
    { value: 'INR', label: 'Indian Rupee (₹)' },
    { value: 'CNY', label: 'Chinese Yuan (¥)' },
    { value: 'BRL', label: 'Brazilian Real (R$)' },
    { value: 'MXN', label: 'Mexican Peso (Mex$)' }
  ];
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }));
    
    // Clear error and success message when field is edited
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setSaveSuccess(false);
  };
  
  const validate = () => {
    const newErrors = {
      monthlyBudget: ''
    };
    
    let isValid = true;
    
    if (!formData.monthlyBudget || isNaN(Number(formData.monthlyBudget)) || Number(formData.monthlyBudget) < 0) {
      newErrors.monthlyBudget = 'Please enter a valid budget amount';
      isValid = false;
    }
    
    setErrors(newErrors);
    return isValid;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validate()) {
      return;
    }
    
    updatePreferences({
      currency: formData.currency,
      monthlyBudget: Number(formData.monthlyBudget),
      darkMode: formData.darkMode
    });
    
    setSaveSuccess(true);
    
    // Apply dark mode immediately
    if (formData.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };
  
  const handleExportData = () => {
    const exportData = {
      transactions,
      categories,
      preferences
    };
    
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `finance-data-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };
  
  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all your financial data? This action cannot be undone.')) {
      localStorage.clear();
      window.location.reload();
    }
  };
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black dark:text-white">Settings</h2>
      
      <div className="bg-white dark:bg-black rounded-xl shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] p-6 border-2 border-black dark:border-white">
        <form onSubmit={handleSubmit}>
          <h3 className="text-xl font-bold mb-4 text-black dark:text-white">General Settings</h3>
          
          {/* Currency */}
          <div className="mb-4">
            <label htmlFor="currency" className="block text-sm font-bold text-black dark:text-white mb-2">
              Currency
            </label>
            <select
              id="currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="w-full p-2 border-2 border-black dark:border-white rounded-lg focus:ring-0 shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] dark:bg-black dark:text-white"
            >
              {currencyOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
          
          {/* Monthly Budget */}
          <div className="mb-4">
            <label htmlFor="monthlyBudget" className="block text-sm font-bold text-black dark:text-white mb-2">
              Monthly Budget
            </label>
            <input
              type="number"
              id="monthlyBudget"
              name="monthlyBudget"
              value={formData.monthlyBudget}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`w-full p-2 border-2 rounded-lg focus:ring-0 dark:bg-black dark:text-white ${
                errors.monthlyBudget ? 'border-red-500 dark:border-red-500 shadow-[2px_2px_0_0_#ef4444]' : 'border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]'
              }`}
            />
            {errors.monthlyBudget && (
              <p className="mt-1 text-sm font-bold text-red-500">{errors.monthlyBudget}</p>
            )}
          </div>
          
          {/* Dark Mode */}
          <div className="mb-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="darkMode"
                name="darkMode"
                checked={formData.darkMode}
                onChange={handleChange}
                className="h-5 w-5 border-2 border-black dark:border-white text-black dark:text-white focus:ring-0 dark:bg-black"
              />
              <label htmlFor="darkMode" className="ml-2 block text-sm font-bold text-black dark:text-white">
                Dark Mode
              </label>
            </div>
          </div>
          
          {/* Save button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center px-4 py-2 bg-emerald-500 dark:bg-white text-black font-bold border-2 border-black dark:border-white rounded-lg shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] transition-colors"
            >
              <Save size={18} className="mr-2" />
              Save Settings
            </button>
          </div>
          
          {/* Success message */}
          {saveSuccess && (
            <div className="mt-4 p-3 bg-emerald-100 dark:bg-black border-2 border-emerald-500 text-black dark:text-white font-bold rounded-lg flex items-center shadow-[2px_2px_0_0_#10b981]">
              <RefreshCw size={16} className="mr-2" />
              Settings saved successfully!
            </div>
          )}
        </form>
      </div>
      
      {/* Data Management */}
      <div className="bg-white dark:bg-black rounded-xl shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] p-6 border-2 border-black dark:border-white">
        <h3 className="text-xl font-bold mb-4 text-black dark:text-white">Data Management</h3>
        
        <div className="space-y-4">
          <div>
            <button
              onClick={handleExportData}
              className="inline-flex items-center px-4 py-2 bg-indigo-500 dark:bg-white text-black font-bold border-2 border-black dark:border-white rounded-lg shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] transition-colors"
            >
              <Download size={18} className="mr-2" />
              Export Data
            </button>
            <p className="mt-2 text-sm font-medium text-black dark:text-white">
              Download all your financial data as a JSON file
            </p>
          </div>
          
          <div>
            <button
              onClick={handleClearData}
              className="inline-flex items-center px-4 py-2 bg-red-500 dark:bg-white text-black font-bold border-2 border-black dark:border-white rounded-lg shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] transition-colors"
            >
              <Trash2 size={18} className="mr-2" />
              Clear All Data
            </button>
            <p className="mt-2 text-sm font-medium text-black dark:text-white">
              Delete all your financial data from this device
            </p>
          </div>
          
          <div className="p-4 bg-amber-100 dark:bg-black border-2 border-amber-500 dark:border-amber-400 text-black dark:text-white font-bold rounded-lg flex items-start shadow-[2px_2px_0_0_#f59e0b] dark:shadow-[2px_2px_0_0_#fbbf24]">
            <AlertTriangle size={18} className="mr-2 mt-0.5 flex-shrink-0" />
            <p className="text-sm">
              Data is currently stored in your browser's local storage. For security,
              regularly export your data as a backup.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;