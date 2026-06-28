import React from 'react';
import { ArrowUpRight, ArrowDownRight, Calendar } from 'lucide-react';
import { useFinance } from '../../contexts/FinanceContext';
import { formatCurrency, calculateBudgetPercentage } from '../../utils/helpers';

const MonthSelector: React.FC = () => {
  const { currentMonth, setCurrentMonth } = useFinance();
  
  const handleMonthChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCurrentMonth(e.target.value);
  };
  
  // Generate month options for the current year and previous year
  const getMonthOptions = () => {
    const options = [];
    const currentDate = new Date();
    const currentYear = currentDate.getFullYear();
    
    // Add months for current year
    for (let month = 0; month < 12; month++) {
      const date = new Date(currentYear, month, 1);
      const monthStr = `${currentYear}-${String(month + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleString('default', { month: 'long' });
      options.push({ value: monthStr, label: `${monthName} ${currentYear}` });
    }
    
    // Add months for previous year
    const prevYear = currentYear - 1;
    for (let month = 0; month < 12; month++) {
      const date = new Date(prevYear, month, 1);
      const monthStr = `${prevYear}-${String(month + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleString('default', { month: 'long' });
      options.push({ value: monthStr, label: `${monthName} ${prevYear}` });
    }
    
    return options;
  };
  
  const monthOptions = getMonthOptions();
  
  return (
    <div className="flex items-center space-x-2 bg-white dark:bg-black rounded-lg shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] p-2 border-2 border-black dark:border-white">
      <Calendar size={18} className="text-black dark:text-white" />
      <select
        value={currentMonth}
        onChange={handleMonthChange}
        className="bg-transparent border-none text-black dark:text-white focus:ring-0 font-bold pr-8"
      >
        {monthOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

const DashboardHeader: React.FC = () => {
  const { monthlyData, preferences } = useFinance();
  const { totalExpenses, totalIncome } = monthlyData;
  const budgetPercentage = calculateBudgetPercentage(preferences.monthlyBudget, totalExpenses);
  const budgetRemaining = Math.max(0, preferences.monthlyBudget - totalExpenses);
  
  return (
    <div className="mb-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-3xl font-black text-black dark:text-white mb-2 md:mb-0">
          Monthly Overview
        </h2>
        <MonthSelector />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Income Card */}
        <div className="bg-white dark:bg-black rounded-xl shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] p-4 border-2 border-black dark:border-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-black dark:text-gray-300">Total Income</p>
              <p className="text-2xl font-bold text-black dark:text-white mt-1">
                {formatCurrency(totalIncome, preferences.currency)}
              </p>
            </div>
            <div className="p-1 bg-emerald-100 dark:bg-white rounded">
              <ArrowUpRight className="text-emerald-500 dark:text-black" size={16} />
            </div>
          </div>
        </div>
        
        {/* Expenses Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] p-4 border-2 border-black dark:border-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-medium text-black dark:text-gray-300">Total Expenses</p>
              <p className="text-2xl font-bold text-black dark:text-white mt-1">
                {formatCurrency(totalExpenses, preferences.currency)}
              </p>
            </div>
            <div className="p-1 bg-red-100 dark:bg-white rounded">
              <ArrowDownRight className="text-red-500 dark:text-black" size={16} />
            </div>
          </div>
        </div>
        
        {/* Budget Card */}
        <div className="bg-white dark:bg-black rounded-xl shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] p-4 border-2 border-black dark:border-white">
          <div>
            <div className="flex justify-between items-center mb-1">
              <p className="text-sm font-bold text-black dark:text-white">Budget</p>
              <p className="text-sm font-bold text-black dark:text-white">
                {formatCurrency(budgetRemaining, preferences.currency)} left
              </p>
            </div>
            <div className="w-full bg-white dark:bg-black border-2 border-black dark:border-white h-4 rounded-full overflow-hidden my-2">
              <div 
                className={`h-full border-r-2 border-black dark:border-white ${
                  budgetPercentage > 90 ? 'bg-red-500 dark:bg-white' : 
                  budgetPercentage > 75 ? 'bg-amber-500 dark:bg-white' : 'bg-emerald-500 dark:bg-white'
                }`}
                style={{ width: `${budgetPercentage}%` }}
              />
            </div>
            <div className="flex justify-between text-xs font-medium text-black dark:text-gray-300 mt-1">
              <span>{budgetPercentage}% used</span>
              <span>{formatCurrency(preferences.monthlyBudget, preferences.currency)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHeader;