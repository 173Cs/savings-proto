const QuickTransfer = () => (
  <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 flex-grow">
    <h3 className="text-gray-700 font-semibold mb-4">Quick Transfer</h3>
    <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 mb-4">
      <button className="flex-1 bg-blue-500/10 text-blue-700 font-medium py-2 px-4 rounded-lg">
        VIA MOBILE NO.
      </button>
      <button className="flex-1 bg-gray-100 text-gray-700 font-medium py-2 px-4 rounded-lg">
        VIA ACCOUNT NO.
      </button>
    </div>
    <div className="flex items-center space-x-2 bg-gray-100 p-3 rounded-xl mb-4">
      <span className="text-sm">+91</span>
      <div className="relative w-full">
        <svg className="w-6 h-6 text-gray-400 absolute left-2 top-1/2 -translate-y-1/2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.777-2.2-2.5-2.2-.977 0-1.285.498-1.5 1.25.1 0 .2.2.3.4s.2.4.3.6a.2.2 0 01-.2.2h-.4c-.1.2-.2.4-.3.6s-.3.5-.6.8-.5.7-.6 1.1-.3.8-.4 1.2-.2.8-.2 1.4-.1 1.2-.1 1.7-.1 1-.1 1.3-.1.6-.1 1.1c0 .2.1.4.2.6a.2.2 0 01.2.2h.4c.1-.2.2-.4.3-.6s.2-.4.3-.6a.2.2 0 01.2-.2h.4c.1-.2.2-.4.3-.6s.3-.5.6-.8.5-.7.6-1.1.3-.8.4-1.2.2-.8.2-1.4.1-1.2.1-1.7.1-1.3.1-.6.1-.2.1-.1.2-.1.2-.1a.2.2 0 01.2.2z" />
        </svg>
        <input type="text" placeholder="92934929331" className="bg-transparent pl-8 w-full border-none focus:ring-0 text-sm placeholder-gray-500" />
      </div>
      <img src="https://placehold.co/40x40/E5E7EB/4B5563?text=user" alt="User avatar" className="w-8 h-8 rounded-full ml-auto" />
    </div>
    <div className="flex items-center mb-6">
      <span className="text-gray-500 text-sm">₹</span>
      <input type="text" placeholder="30,550.00" className="flex-1 bg-transparent border-none text-xl font-semibold placeholder-gray-700 focus:ring-0" />
      <span className="text-sm font-semibold text-gray-500">INR</span>
    </div>
    <button className="w-full bg-cyan-400 text-white font-bold py-3 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
      SEND TO JOHN
    </button>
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