// Fixed Component Library - DO NOT MODIFY

export interface ChartDataPoint {
  label: string;
  value: number;
}

export interface ChartProps {
  data?: ChartDataPoint[];
  type?: 'bar' | 'line' | 'pie';
  title?: string;
  className?: string;
}

export const Chart: React.FC<ChartProps> = ({
  data = [],
  type = 'bar',
  title,
  className = '',
}) => {
  const maxValue = Math.max(...data.map(d => d.value), 1);
  
  const renderBarChart = () => (
    <div className="space-y-2">
      {data.map((point, index) => (
        <div key={index} className="flex items-center space-x-2">
          <span className="w-24 text-sm text-gray-700">{point.label}</span>
          <div className="flex-1 bg-gray-200 rounded-full h-6">
            <div
              className="bg-blue-600 h-6 rounded-full flex items-center justify-end px-2"
              style={{ width: `${(point.value / maxValue) * 100}%` }}
            >
              <span className="text-xs text-white font-medium">{point.value}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
  
  const renderLineChart = () => (
    <div className="flex items-end space-x-2 h-48">
      {data.map((point, index) => (
        <div key={index} className="flex-1 flex flex-col items-center">
          <div className="flex-1 w-full flex items-end justify-center">
            <div
              className="w-full bg-blue-600 rounded-t"
              style={{ height: `${(point.value / maxValue) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-700 mt-2">{point.label}</span>
        </div>
      ))}
    </div>
  );
  
  const renderPieChart = () => {
    const total = data.reduce((sum, d) => sum + d.value, 0);
    return (
      <div className="space-y-2">
        {data.map((point, index) => {
          const percentage = ((point.value / total) * 100).toFixed(1);
          return (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className={`w-4 h-4 rounded-full bg-blue-${(index + 3) * 100}`} />
                <span className="text-sm text-gray-700">{point.label}</span>
              </div>
              <span className="text-sm font-medium text-gray-900">{percentage}%</span>
            </div>
          );
        })}
      </div>
    );
  };
  
  return (
    <div className={`p-4 bg-white border border-gray-200 rounded-lg ${className}`}>
      {title && <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>}
      {type === 'bar' && renderBarChart()}
      {type === 'line' && renderLineChart()}
      {type === 'pie' && renderPieChart()}
    </div>
  );
};
