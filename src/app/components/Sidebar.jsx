import { PromotionalBanner } from "./Banner";

export const Sidebar = ({ currentView, setCurrentView, isSidebarOpen, setIsSidebarOpen }) => (
  <div className={`fixed inset-y-0 left-0 z-50 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 transition-transform duration-300 ease-in-out bg-gray-100 w-64 p-6 flex flex-col items-start min-h-screen md:min-h-0 md:border-r border-gray-200`}>
    <div className="flex items-center justify-between w-full mb-12">
      <span className="text-3xl font-bold text-gray-800">NISSMART</span>
      <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-gray-600 hover:text-gray-800">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
    <ul className="space-y-4 w-full">
      <li
        onClick={() => { setCurrentView('dashboard'); setIsSidebarOpen(false); }}
        className={`flex items-center space-x-3 cursor-pointer py-3 px-4 rounded-xl transition-colors ${currentView === 'dashboard' ? 'text-blue-700 font-medium bg-blue-500/10' : 'text-gray-600 font-medium hover:text-blue-700'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5m-16.5-7.5h16.5M12 12a.75.75 0 1 1 0 1.5a.75.75 0 0 1 0-1.5Z" />
        </svg>
        <span>Overview</span>
      </li>
            <li
        onClick={() => { setCurrentView('plans'); setIsSidebarOpen(false); }}
        className={`flex items-center space-x-3 cursor-pointer py-3 px-4 rounded-xl transition-colors ${currentView === 'plans' ? 'text-blue-700 font-medium bg-blue-500/10' : 'text-gray-600 font-medium hover:text-blue-700'}`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.25a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 .75.75v.25a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75v-.25Z" />
        </svg>
        <span>Saving Plans</span>
      </li>
      <li className="flex items-center space-x-3 text-gray-600 font-medium hover:text-blue-700 transition-colors py-3 px-4 rounded-xl">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.125 3.75c-.258 0-.5.103-.68.28l-5.625 5.625c-.177.177-.28.419-.28.68v5.625c0 .258.103.5.28.68l5.625 5.625c.177.177.419.28.68.28h5.625c.258 0 .5-.103.68-.28l5.625-5.625c.177-.177.28-.419.28-.68V9.375c0-.258-.103-.5-.28-.68L16.88 3.93c-.177-.177-.419-.28-.68-.28h-5.625Z" />
        </svg>
        <span>Reports</span>
      </li>
    </ul>
    <div className="mt-auto w-full">
     
    </div>
  </div>
);