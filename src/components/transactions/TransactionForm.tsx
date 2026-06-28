import React, { useState, useEffect } from 'react';
import { Plus, X } from 'lucide-react';
import { useFinance } from '../../contexts/FinanceContext';
import { Transaction } from '../../types';

interface TransactionFormProps {
  onClose: () => void;
  editTransaction?: Transaction;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ onClose, editTransaction }) => {
  const { addTransaction, updateTransaction, categories } = useFinance();
  
  const [formData, setFormData] = useState({
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense' as 'expense' | 'income'
  });
  
  const [errors, setErrors] = useState({
    amount: '',
    category: '',
    description: '',
    date: ''
  });
  
  // If editing, populate form with transaction data
  useEffect(() => {
    if (editTransaction) {
      setFormData({
        amount: String(editTransaction.amount),
        category: editTransaction.category,
        description: editTransaction.description,
        date: new Date(editTransaction.date).toISOString().split('T')[0],
        type: editTransaction.type
      });
    }
  }, [editTransaction]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when field is edited
    if (errors[name as keyof typeof errors]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };
  
  const handleTypeChange = (type: 'expense' | 'income') => {
    setFormData(prev => ({ ...prev, type }));
  };
  
  const validate = () => {
    const newErrors = {
      amount: '',
      category: '',
      description: '',
      date: ''
    };
    
    let isValid = true;
    
    if (!formData.amount || isNaN(Number(formData.amount)) || Number(formData.amount) <= 0) {
      newErrors.amount = 'Please enter a valid amount';
      isValid = false;
    }
    
    if (!formData.category) {
      newErrors.category = 'Please select a category';
      isValid = false;
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Please enter a description';
      isValid = false;
    }
    
    if (!formData.date) {
      newErrors.date = 'Please select a date';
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
    
    const transactionData = {
      amount: Number(formData.amount),
      category: formData.category,
      description: formData.description,
      date: new Date(formData.date).toISOString(),
      type: formData.type
    };
    
    if (editTransaction) {
      updateTransaction(editTransaction.id, transactionData);
    } else {
      addTransaction(transactionData);
    }
    
    onClose();
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-black rounded-xl shadow-[8px_8px_0_0_#000] dark:shadow-[8px_8px_0_0_#fff] border-4 border-black dark:border-white max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center p-4 border-b-4 border-black dark:border-white">
          <h3 className="text-xl font-bold text-black dark:text-white">
            {editTransaction ? 'Edit Transaction' : 'Add Transaction'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4">
          {/* Transaction Type */}
          <div className="mb-4">
            <label className="block text-sm font-bold text-black dark:text-white mb-2">
              Transaction Type
            </label>
            <div className="flex space-x-2">
              <button
                type="button"
                onClick={() => handleTypeChange('expense')}
                className={`flex-1 py-2 px-4 rounded-lg font-bold border-2 transition-colors ${
                  formData.type === 'expense'
                    ? 'bg-red-500 text-black dark:bg-white dark:text-black border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]'
                    : 'bg-white text-black dark:bg-black dark:text-white border-black dark:border-white hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Expense
              </button>
              <button
                type="button"
                onClick={() => handleTypeChange('income')}
                className={`flex-1 py-2 px-4 rounded-lg font-bold border-2 transition-colors ${
                  formData.type === 'income'
                    ? 'bg-emerald-500 text-black dark:bg-white dark:text-black border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]'
                    : 'bg-white text-black dark:bg-black dark:text-white border-black dark:border-white hover:bg-gray-100 dark:hover:bg-gray-800'
                }`}
              >
                Income
              </button>
            </div>
          </div>
          
          {/* Amount */}
          <div className="mb-4">
            <label htmlFor="amount" className="block text-sm font-bold text-black dark:text-white mb-2">
              Amount
            </label>
            <input
              type="number"
              id="amount"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              className={`w-full p-2 border-2 rounded-lg focus:ring-0 dark:bg-black dark:text-white ${
                errors.amount ? 'border-red-500 dark:border-red-500 shadow-[2px_2px_0_0_#ef4444]' : 'border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]'
              }`}
            />
            {errors.amount && <p className="mt-1 text-sm font-bold text-red-500">{errors.amount}</p>}
          </div>
          
          {/* Category */}
          <div className="mb-4">
            <label htmlFor="category" className="block text-sm font-bold text-black dark:text-white mb-2">
              Category
            </label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className={`w-full p-2 border-2 rounded-lg focus:ring-0 dark:bg-black dark:text-white ${
                errors.category ? 'border-red-500 dark:border-red-500 shadow-[2px_2px_0_0_#ef4444]' : 'border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]'
              }`}
            >
              <option value="">Select a category</option>
              {categories
                .filter(c => 
                  formData.type === 'expense' 
                    ? c.id !== 'cat-income' 
                    : c.id === 'cat-income'
                )
                .map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))
              }
            </select>
            {errors.category && <p className="mt-1 text-sm font-bold text-red-500">{errors.category}</p>}
          </div>
          
          {/* Description */}
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-bold text-black dark:text-white mb-2">
              Description
            </label>
            <input
              type="text"
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="What was this for?"
              className={`w-full p-2 border-2 rounded-lg focus:ring-0 dark:bg-black dark:text-white ${
                errors.description ? 'border-red-500 dark:border-red-500 shadow-[2px_2px_0_0_#ef4444]' : 'border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]'
              }`}
            />
            {errors.description && <p className="mt-1 text-sm font-bold text-red-500">{errors.description}</p>}
          </div>
          
          {/* Date */}
          <div className="mb-6">
            <label htmlFor="date" className="block text-sm font-bold text-black dark:text-white mb-2">
              Date
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className={`w-full p-2 border-2 rounded-lg focus:ring-0 dark:bg-black dark:text-white ${
                errors.date ? 'border-red-500 dark:border-red-500 shadow-[2px_2px_0_0_#ef4444]' : 'border-black dark:border-white shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff]'
              }`}
            />
            {errors.date && <p className="mt-1 text-sm font-bold text-red-500">{errors.date}</p>}
          </div>
          
          {/* Submit Button */}
          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-white dark:bg-black text-black dark:text-white font-bold border-2 border-black dark:border-white rounded-lg shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-500 dark:bg-white text-black font-bold border-2 border-black dark:border-white rounded-lg shadow-[2px_2px_0_0_#000] dark:shadow-[2px_2px_0_0_#fff] flex items-center transition-colors"
            >
              <Plus size={16} className="mr-1" />
              {editTransaction ? 'Update' : 'Add'} Transaction
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TransactionForm;