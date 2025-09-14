export const KPI = ({ title, value, icon, formatCurrency }) => (
  <div className="bg-white rounded-xl shadow-lg p-6 flex items-center space-x-4">
    <div className="p-3 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
      {icon}
    </div>
    <div>
      <h4 className="text-gray-500 font-medium text-sm">{title}</h4>
      <p className="text-2xl font-bold">{formatCurrency(value)}</p>
    </div>
  </div>
);