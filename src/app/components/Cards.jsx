export const YourCards = () => (
  <div className="bg-white rounded-xl shadow-lg p-4 md:p-6">
    <h3 className="text-gray-700 font-semibold mb-4">Your Cards</h3>
    <div className="flex items-center justify-between mb-4">
      <div className="w-full h-32 rounded-xl p-4 flex flex-col justify-end text-white relative overflow-hidden bg-gradient-to-r from-teal-500 to-cyan-500">
        <svg className="absolute top-4 left-4 w-8 h-8 text-white opacity-20" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2A10 10 0 1 0 12 22A10 10 0 1 0 12 2ZM8.625 10.5a.75.75 0 0 1 .75-.75h5.25a.75.75 0 0 1 0 1.5H9.375a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h5.25a.75.75 0 0 1 0 1.5H9.375a.75.75 0 0 1-.75-.75Zm0 3a.75.75 0 0 1 .75-.75h5.25a.75.75 0 0 1 0 1.5H9.375a.75.75 0 0 1-.75-.75Z"/></svg>
        <div className="flex justify-between items-end">
          <span className="font-mono text-lg tracking-widest">3827 2233 3324 1212</span>
          <img src="https://placehold.co/60x30/FFFFFF/4B5563?text=amazon" alt="Amazon logo" className="h-4" />
        </div>
      </div>
    </div>
    <div className="flex items-center justify-between mb-4">
      <span className="text-gray-500 text-sm">See all cards</span>
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-500">
        <path fillRule="evenodd" d="M3.75 12a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H4.5a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
      </svg>
    </div>
  </div>
);

export const BalanceCard = ({ balance, formatCurrency }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
    <h3 className="text-gray-700 font-semibold mb-2">YOUR BALANCE</h3>
    <p className="text-3xl md:text-4xl font-bold mb-2">{formatCurrency(balance)}</p>
    <div className="flex items-center space-x-2 text-gray-500">
      <span className="text-sm">Saving A/C: xxxxxx1234</span>
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM12 12a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM12 17.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z" />
      </svg>
    </div>
  </div>
);