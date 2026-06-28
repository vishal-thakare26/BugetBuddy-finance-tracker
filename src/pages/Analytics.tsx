import React from 'react';
import MonthlyTrendsChart from '../components/analytics/MonthlyTrendsChart';
import CategoryComparisonChart from '../components/analytics/CategoryComparisonChart';

const Analytics: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-black dark:text-white">Analytics</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyTrendsChart />
        <CategoryComparisonChart />
      </div>
      
      <div className="bg-white dark:bg-black rounded-xl shadow-[4px_4px_0_0_#000] dark:shadow-[4px_4px_0_0_#fff] p-6 border-2 border-black dark:border-white">
        <h3 className="text-xl font-bold mb-4 text-black dark:text-white">Insights</h3>
        
        <div className="space-y-4">
          <div className="p-4 bg-indigo-100 dark:bg-black border-2 border-indigo-500 dark:border-indigo-400 rounded-lg shadow-[2px_2px_0_0_#6366f1] dark:shadow-[2px_2px_0_0_#818cf8]">
            <h4 className="font-bold text-black dark:text-indigo-400 mb-2">Spending Patterns</h4>
            <p className="text-black dark:text-white text-sm font-medium">
              Your highest spending category is typically Food & Dining, accounting for about 30% of your monthly expenses.
            </p>
          </div>
          
          <div className="p-4 bg-emerald-100 dark:bg-black border-2 border-emerald-500 dark:border-emerald-400 rounded-lg shadow-[2px_2px_0_0_#10b981] dark:shadow-[2px_2px_0_0_#34d399]">
            <h4 className="font-bold text-black dark:text-emerald-400 mb-2">Savings Opportunities</h4>
            <p className="text-black dark:text-white text-sm font-medium">
              Reducing your Entertainment expenses by 15% could save you approximately $45 per month, or $540 annually.
            </p>
          </div>
          
          <div className="p-4 bg-amber-100 dark:bg-black border-2 border-amber-500 dark:border-amber-400 rounded-lg shadow-[2px_2px_0_0_#f59e0b] dark:shadow-[2px_2px_0_0_#fbbf24]">
            <h4 className="font-bold text-black dark:text-amber-400 mb-2">Budget Status</h4>
            <p className="text-black dark:text-white text-sm font-medium">
              You're currently on track with your monthly budget. Keep up the good work!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;