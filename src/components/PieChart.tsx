interface PieChartProps {
  data: { label: string; value: number; color?: string }[];
  colors?: string[];
}

const defaultColors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ef4444'];

export default function PieChart({ data, colors = defaultColors }: PieChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex items-center gap-8">
      <div className="relative w-48 h-48">
        <svg viewBox="0 0 100 100" className="transform -rotate-90">
          {data.reduce((acc, item, index) => {
            const percentage = (item.value / total) * 100;
            const color = item.color || colors[index % colors.length];
            const prevPercentage = acc.percentage;
            const strokeDasharray = `${percentage} ${100 - percentage}`;
            const strokeDashoffset = -prevPercentage;

            return {
              elements: [
                ...acc.elements,
                <circle
                  key={index}
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={color}
                  strokeWidth="20"
                  strokeDasharray={strokeDasharray}
                  strokeDashoffset={strokeDashoffset}
                  className="transition-all duration-300"
                />,
              ],
              percentage: prevPercentage + percentage,
            };
          }, { elements: [] as JSX.Element[], percentage: 0 }).elements}
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-2xl font-bold text-slate-800">{total}</p>
            <p className="text-xs text-slate-600">Total</p>
          </div>
        </div>
      </div>

      <div className="flex-1 space-y-3">
        {data.map((item, index) => {
          const percentage = ((item.value / total) * 100).toFixed(1);
          const color = item.color || colors[index % colors.length];

          return (
            <div key={index} className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded-sm"
                style={{ backgroundColor: color }}
              />
              <div className="flex-1 flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">
                  {item.label}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-800">
                    {item.value}
                  </span>
                  <span className="text-xs text-slate-500">
                    ({percentage}%)
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
