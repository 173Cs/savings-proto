import { CreatePlanModal } from "./Plans";

export const DepositModal = ({
  showDepositModal,
  setShowDepositModal,
  handleDeposit,
  selectedPlan,
  depositAmount,
  setDepositAmount,
  depositSource,
  setDepositSource,
  balance,
  formatCurrency
}) => (
  <div className={`fixed inset-0 bg-gray-600 bg-opacity-50 flex justify-center items-center z-50 ${showDepositModal ? '' : 'hidden'}`}>
    <div className="bg-white rounded-xl shadow-lg p-6 w-11/12 md:w-96 max-h-[90vh] overflow-y-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Deposit to {selectedPlan?.name}</h3>
        <button onClick={() => setShowDepositModal(false)} className="text-gray-500 hover:text-gray-800">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>
      <form onSubmit={handleDeposit}>
        <div className="mb-4">
          <label htmlFor="depositAmount" className="block text-sm font-medium text-gray-700">Deposit Amount</label>
          <input
            type="number"
            id="depositAmount"
            name="depositAmount"
            value={depositAmount}
            onChange={(e) => setDepositAmount(e.target.value)}
            className="mt-1 block w-full h-12 px-4 py-2 text-lg rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-800"
            required
          />
        </div>
        <div className="mb-4">
          <label htmlFor="depositSource" className="block text-sm font-medium text-gray-700">Source</label>
          <select
            id="depositSource"
            name="depositSource"
            value={depositSource}
            onChange={(e) => setDepositSource(e.target.value)}
            className="mt-1 block w-full h-12 px-4 py-2 text-lg rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 text-gray-800"
          >
            <option value="main_balance">Main Balance ({formatCurrency(balance)})</option>
            <option value="external">External Source</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-blue-500 text-white font-bold py-2 px-4 rounded-xl shadow-lg">
          Deposit
        </button>
      </form>
    </div>
  </div>
);

export const Modals = (props) => (
  <>
    <CreatePlanModal {...props} />
    <DepositModal {...props} />
  </>
);