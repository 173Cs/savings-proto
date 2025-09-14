export const CreatePlanModal = ({ showCreatePlanModal, setShowCreatePlanModal, handleCreatePlan }) => (
  <div className={`fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50 ${showCreatePlanModal ? '' : 'hidden'}`}>
    <div className="bg-white rounded-xl shadow-lg p-6 w-11/12 md:w-96 max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Create New Plan</h3>
        <button onClick={() => setShowCreatePlanModal(false)} className="text-gray-500 hover:text-gray-800">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <form onSubmit={handleCreatePlan}>
        <div className="mb-4">
          <label htmlFor="planName" className="block text-sm font-medium text-gray-700">Plan Name</label>
          <input type="text" id="planName" name="planName" className="mt-1 block w-full h-12 px-4 py-2 text-lg rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-800" required />
        </div>
        <div className="mb-4">
          <label htmlFor="goalAmount" className="block text-sm font-medium text-gray-700">Goal Amount</label>
          <input type="number" id="goalAmount" name="goalAmount" className="mt-1 block w-full h-12 px-4 py-2 text-lg rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-800" required />
        </div>
        <button type="submit" className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-xl shadow-lg">
          Create
        </button>
      </form>
    </div>
  </div>
);


export const PlanSummary = ({ plan, formatCurrency, setCurrentView, setSelectedPlan }) => {
  const progress = (plan.currentAmount / plan.goalAmount) * 100;
  return (
    <div
      onClick={() => {
        setSelectedPlan(plan);
        setCurrentView('plan-detail');
      }}
      className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
    >
      <div>
        <h4 className="font-medium text-gray-800">{plan.name}</h4>
        <p className="text-sm text-gray-500">{formatCurrency(plan.currentAmount)} / {formatCurrency(plan.goalAmount)}</p>
      </div>
      <div className="w-full sm:w-1/3 mt-2 sm:mt-0">
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${Math.min(progress, 100)}%` }}></div>
        </div>
        <span className="text-xs text-gray-500 mt-1 block text-right">{progress.toFixed(0)}%</span>
      </div>
    </div>
  );
};

export const PlansContent = ({
  plans,
  currentView,
  setCurrentView,
  selectedPlan,
  setSelectedPlan,
  setShowCreatePlanModal,
  setShowDepositModal,
  formatCurrency,
  loading,
  error
}) => {
  const PlansList = () => (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mt-6">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
        <h3 className="text-gray-700 font-semibold">Your Plans</h3>
        <button onClick={() => setShowCreatePlanModal(true)} className="w-full sm:w-auto bg-blue-500 text-white font-medium py-2 px-4 rounded-xl shadow-md">
          Create New Plan
        </button>
      </div>
      {loading && <p className="text-gray-500 text-center py-10">Loading plans...</p>}
      {error && <p className="text-red-500 text-center py-10">Error loading plans: {error}</p>}
      {!loading && !error && plans.length === 0 ? (
        <p className="text-gray-500 text-center py-10">You have no active plans. Create one to get started!</p>
      ) : (
        <div className="space-y-4">
          {plans.map((plan) => {
            const progress = (plan.currentAmount / plan.goalAmount) * 100;
            return (
              <div
                key={plan.id}
                onClick={() => {
                  setSelectedPlan(plan);
                  setCurrentView('plan-detail');
                }}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div>
                  <h4 className="font-medium text-gray-800">{plan.name}</h4>
                  <p className="text-sm text-gray-500">{formatCurrency(plan.currentAmount)} / {formatCurrency(plan.goalAmount)}</p>
                </div>
                <div className="w-full sm:w-1/3 mt-2 sm:mt-0">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${Math.min(progress, 100)}%` }}></div>
                  </div>
                  <span className="text-xs text-gray-500 mt-1 block text-right">{progress.toFixed(0)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  const PlanDetail = () => (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 mt-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
        <button onClick={() => setCurrentView('plans')} className="text-blue-500 font-medium flex items-center space-x-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          <span>Back to Plans</span>
        </button>
        <button onClick={() => setShowDepositModal(true)} className="w-full sm:w-auto bg-blue-500 text-white font-medium py-2 px-4 rounded-xl shadow-md">
          Deposit
        </button>
      </div>
      <div className="mb-6">
        <h4 className="text-lg font-bold text-gray-800">{selectedPlan?.name}</h4>
        <p className="text-sm text-gray-500">{formatCurrency(selectedPlan?.currentAmount)} / {formatCurrency(selectedPlan?.goalAmount)}</p>
        <div className="h-2 bg-gray-200 rounded-full mt-2">
          <div className="h-full bg-green-500 transition-all duration-500" style={{ width: `${(selectedPlan?.currentAmount / selectedPlan?.goalAmount) * 100}%` }}></div>
        </div>
      </div>
      <h5 className="text-gray-700 font-semibold mb-4">Transactions</h5>
      {selectedPlan?.transactions.length === 0 ? (
        <p className="text-gray-500 text-center py-10">No transactions for this plan yet.</p>
      ) : (
        <div className="space-y-2">
          {selectedPlan?.transactions.map(tx => (
            <div key={tx.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div>
                <span className="font-medium">{tx.type}</span>
                <p className="text-xs text-gray-500">Source: {tx.source}</p>
                <p className="text-xs text-gray-500">Date: {tx.date}</p>
              </div>
              <span className="font-bold text-green-600 mt-2 sm:mt-0">{formatCurrency(tx.amount)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <>
      {currentView === 'plans' && <PlansList />}
      {currentView === 'plan-detail' && selectedPlan && <PlanDetail />}
    </>
  )
};
