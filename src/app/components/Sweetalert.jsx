export const MessageBox = ({ message, onClose }) => (
  <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-50">
    <div className="flex items-center space-x-2 bg-green-500 text-white rounded-lg p-3 shadow-lg">
      <p className="text-sm font-medium">{message}</p>
      <button onClick={onClose} className="text-white hover:text-gray-200">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  </div>
);