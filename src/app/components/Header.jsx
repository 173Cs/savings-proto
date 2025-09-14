export const Header = ({ currentView, selectedPlan, setIsSidebarOpen }) => (
  <header className="flex items-center justify-between p-4 md:p-6 w-full">
    <div className="flex items-center space-x-4">
      <button onClick={() => setIsSidebarOpen(true)} className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
      </button>
      <h1 className="text-xl md:text-3xl font-semibold text-gray-800">
        {currentView === 'dashboard' ? 'Overview' : currentView === 'plans' ? 'My Savings Plans' : selectedPlan?.name}
      </h1>
    </div>
    <div className="flex items-center space-x-2 md:space-x-4">
      <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6 text-gray-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 0 0 5.485-3.197m0 0a23.85 23.85 0 0 0-5.485-3.197m0 0a23.848 23.848 0 0 0-5.485 3.197m0 0a23.85 23.85 0 0 0 5.485-3.197" />
        </svg>
      </button>
      <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 md:w-6 md:h-6 text-gray-600">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5a.75.75 0 0 1 .75-.75h.25a.75.75 0 0 1 .75.75v.25a.75.75 0 0 1-.75.75h-.25a.75.75 0 0 1-.75-.75v-.25ZM12 4.5a.75.75 0 0 1 .75-.75h.25a.75.75 0 0 1 .75.75v.25a.75.75 0 0 1-.75.75h-.25a.75.75 0 0 1-.75-.75V4.5ZM12 9.5a.75.75 0 0 1 .75-.75h.25a.75.75 0 0 1 .75.75v.25a.75.75 0 0 1-.75.75h-.25a.75.75 0 0 1-.75-.75V9.5ZM12 14.5a.75.75 0 0 1 .75-.75h.25a.75.75 0 0 1 .75.75v.25a.75.75 0 0 1-.75.75h-.25a.75.75 0 0 1-.75-.75V14.5ZM12 19.5a.75.75 0 0 1 .75-.75h.25a.75.75 0 0 1 .75.75v.25a.75.75 0 0 1-.75.75h-.25a.75.75 0 0 1-.75-.75v-.25ZM12 4.5a.75.75 0 0 1 .75-.75h.25a.75.75 0 0 1 .75.75v.25a.75.75 0 0 1-.75.75h-.25a.75.75 0 0 1-.75-.75V4.5Z" />
        </svg>
      </button>
      <img src="https://placehold.co/40x40/E5E7EB/4B5563?text=user" alt="User avatar" className="w-8 h-8 md:w-10 md:h-10 rounded-full" />
    </div>
  </header>
);
