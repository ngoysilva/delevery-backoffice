'use client';

const statsData = [
  { value: '-0.99', label: 'Reach', color: 'text-red-500' },
  { value: '+0.78', label: 'Realty', color: 'text-green-500' },
  { value: '-0.99', label: 'Telcom', color: 'text-red-500' },
  { value: '+3.52', label: 'CPRS', color: 'text-green-500' },
  { value: '+5.78', label: 'Infra', color: 'text-green-500' },
  { value: '-7.66', label: '', color: 'text-red-500' },
];

export default function StatsLine() {
  return (
    <div className="bg-white py-2 px-4 border-gray-100 border">
      <div className="flex items-center justify-around">
        {statsData.map((stat, index) => (
          <div key={index} className="text-center">
            <p className={`text-xs font-bold ${stat.color}`}>{stat.value}</p>
            {stat.label && (
              <p className="text-[9px] text-gray-400 uppercase">{stat.label}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
