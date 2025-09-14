"use client"
import React, { useState, useEffect } from 'react';
import { Modals } from './components/Modals';
import { CreatePlanModal, PlansContent } from './components/Plans';
import { DashboardContent } from './components/Dashboard';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { Login } from './components/Login';
import { Signup } from './components/Signup';
import { MessageBox } from './components/Sweetalert';

// API URL here
const API_URL = process.env.NEXT_PUBLIC_API_URL || '';

// Main App component
const App = () => {
  const [balance, setBalance] = useState(500.00);
  const [plans, setPlans] = useState([]);
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showCreatePlanModal, setShowCreatePlanModal] = useState(false);
  const [showDepositModal, setShowDepositModal] = useState(false);
  const [depositAmount, setDepositAmount] = useState('');
  const [depositSource, setDepositSource] = useState('main_balance');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [signupError, setSignupError] = useState('');
  const [isLoginView, setIsLoginView] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Helper function to format currency
  const formatCurrency = (amount) => {
    return `USD ${Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  // Fetch plans from the API on component load
  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      setError(null);
      try {
        if (!API_URL) {
          console.log("API_URL is empty, skipping fetch.");
          return;
        }
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setPlans(data);
      } catch (e) {
        console.error("Failed to fetch plans:", e);
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };
    if (isLoggedIn) {
      fetchPlans();
    }
  }, [isLoggedIn]);

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    const form = e.target;
    const newPlan = {
      id: crypto.randomUUID(),
      name: form.planName.value,
      goalAmount: parseFloat(form.goalAmount.value),
      currentAmount: 0,
      transactions: [],
    };

    try {
      if (!API_URL) {
        setPlans([...plans, newPlan]);
        console.log("API_URL is empty, adding plan to local state only.");
      } else {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newPlan)
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const createdPlan = await response.json();
        setPlans([...plans, createdPlan]);
      }
      setShowCreatePlanModal(false);
    } catch (e) {
      console.error("Failed to create plan:", e);
      setError("Failed to create plan.");
    }
  };

  const handleDeposit = async (e) => {
    e.preventDefault();
    const amount = parseFloat(depositAmount);
    if (isNaN(amount) || amount <= 0) return;

    if (depositSource === 'main_balance') {
      if (balance < amount) {
        console.error("Insufficient funds in main balance.");
        return;
      }
      setBalance(balance - amount);
    }

    const updatedPlans = plans.map(plan => {
      if (plan.id === selectedPlan.id) {
        const newTransaction = {
          id: crypto.randomUUID(),
          type: 'Deposit',
          date: new Date().toLocaleDateString(),
          amount: amount,
          source: depositSource,
        };
        return {
          ...plan,
          currentAmount: plan.currentAmount + amount,
          transactions: [...plan.transactions, newTransaction],
        };
      }
      return plan;
    });

    try {
      if (!API_URL) {
        setPlans(updatedPlans);
        setSelectedPlan(updatedPlans.find(p => p.id === selectedPlan.id));
        console.log("API_URL is empty, updating plan in local state only.");
      } else {
        const response = await fetch(`${API_URL}/${selectedPlan.id}`, {
          method: 'POST', 
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedPlans.find(p => p.id === selectedPlan.id))
        });
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const updatedPlan = await response.json();
        setPlans(plans.map(p => p.id === updatedPlan.id ? updatedPlan : p));
        setSelectedPlan(updatedPlan);
      }
      setShowDepositModal(false);
      setDepositAmount('');
    } catch (e) {
      console.error("Failed to deposit:", e);
      setError("Failed to deposit to plan.");
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const username = form.username.value;
    const password = form.password.value;
    if (username === 'admin' && password === 'admin') {
      setIsLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Invalid username or password.');
    }
  };
  
  const handleSignup = (e) => {
    e.preventDefault();
    const form = e.target;
    const username = form.username.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form.confirmPassword.value;

    if (password !== confirmPassword) {
      setSignupError('Passwords do not match.');
      return;
    }

  
    console.log('New user signed up:', { username, email, password });
    
    // Clear any previous errors and switch to the login view
    setSignupError('');
    setIsLoginView(true);
  };

  if (!isLoggedIn) {
    if (isLoginView) {
      return <Login handleLogin={handleLogin} onSwitchToSignup={() => setIsLoginView(false)} errorMessage={loginError} />;
    } else {
      return <Signup handleSignup={handleSignup} onSwitchToLogin={() => setIsLoginView(true)} errorMessage={signupError} />;
    }
  }

  return (
    <div className="font-sans flex bg-gray-50 text-gray-800 min-h-screen">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        body {
          font-family: 'Inter', sans-serif;
        }
      `}</style>

      <Sidebar
        currentView={currentView}
        setCurrentView={setCurrentView}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      {isSidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={() => setIsSidebarOpen(false)}></div>}
      <div className="flex-1 flex flex-col p-4 md:p-6">
        <Header
          currentView={currentView}
          selectedPlan={selectedPlan}
          setIsSidebarOpen={setIsSidebarOpen}
        />
        {currentView === 'dashboard' && (
          <DashboardContent
            balance={balance}
            formatCurrency={formatCurrency}
          />
        )}
        {(currentView === 'plans' || currentView === 'plan-detail') && (
          <PlansContent
            plans={plans}
            currentView={currentView}
            setCurrentView={setCurrentView}
            selectedPlan={selectedPlan}
            setSelectedPlan={setSelectedPlan}
            setShowCreatePlanModal={setShowCreatePlanModal}
            setShowDepositModal={setShowDepositModal}
            formatCurrency={formatCurrency}
            loading={loading}
            error={error}
          />
        )}
      </div>
      <Modals
        showCreatePlanModal={showCreatePlanModal}
        setShowCreatePlanModal={setShowCreatePlanModal}
        handleCreatePlan={handleCreatePlan}
        showDepositModal={showDepositModal}
        setShowDepositModal={setShowDepositModal}
        handleDeposit={handleDeposit}
        selectedPlan={selectedPlan}
        depositAmount={depositAmount}
        setDepositAmount={setDepositAmount}
        depositSource={depositSource}
        setDepositSource={setDepositSource}
        balance={balance}
        formatCurrency={formatCurrency}
      />
    </div>
  );
};

export default App;
