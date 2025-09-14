import { BalanceCard } from "./Cards";

const TransactionItem = ({ type, detail, amount, formatCurrency }) => (
  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg mb-2">
    <div className="flex items-center space-x-4">
      <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 3.75c-.258 0-.5.103-.68.28l-5.625 5.625c-.177.177-.28.419-.28.68v5.625c0 .258.103.5.28.68l5.625 5.625c.177.177.419.28.68.28h5.625c.258 0 .5-.103.68-.28l5.625-5.625c.177-.177.28-.419.28-.68V9.375c0-.258-.103-.5-.28-.68L16.88 3.93c-.177-.177-.419-.28-.68-.28h-5.625Z" />
        </svg>
      </div>
      <div>
        <h4 className="font-medium text-gray-800">{type}</h4>
        <p className="text-sm text-gray-500">{detail}</p>
      </div>
    </div>
    <span className="font-semibold text-gray-800">{formatCurrency(amount)}</span>
  </div>
);

const RecentTransactions = ({ formatCurrency }) => {
  const dashboardTransactions = [
    { type: 'Transfer to Zomato', detail: 'Online food order', amount: 1250.60 },
    { type: 'Received via paypal from Inueron', detail: 'Project payment', amount: 42840.00 },
    { type: 'Transfer to Amazon', detail: 'Shopping', amount: 3500.00 },
  ];
  return (
    <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 flex-grow">
      <div className="flex flex-col md:flex-row justify-between items-center mb-4">
        <h3 className="text-gray-700 font-semibold mb-2 md:mb-0">TODAY | 22ND JAN, 2020</h3>
        <button className="w-full md:w-auto bg-blue-500/10 text-blue-700 font-medium py-2 px-4 rounded-lg">
          RECENT TRANSACTIONS
        </button>
      </div>
      <div className="space-y-4">
        {dashboardTransactions.map((transaction, index) => (
          <TransactionItem key={index} {...transaction} formatCurrency={formatCurrency} />
        ))}
      </div>
    </div>
  );
};

export const DashboardContent = ({ balance, formatCurrency }) => (
  <>
    <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <div className="col-span-1 md:col-span-2 flex flex-col space-y-6">
        <div className="flex flex-col space-y-4 md:space-y-6">
          <BalanceCard balance={balance} formatCurrency={formatCurrency} />
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="flex-1 bg-blue-500/10 text-blue-700 font-medium py-3 px-4 rounded-xl">
              RECENT TRANSACTIONS
            </button>
            <button className="flex-1 bg-gray-100 text-gray-700 font-medium py-3 px-4 rounded-xl">
              SPEND ANALYSIS
            </button>
          </div>
        </div>
        <RecentTransactions formatCurrency={formatCurrency} />
      </div>
    </div>
  </>
);
