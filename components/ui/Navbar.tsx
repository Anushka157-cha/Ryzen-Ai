// Fixed Component Library - DO NOT MODIFY

export interface NavbarProps {
  logo?: React.ReactNode;
  items?: { label: string; onClick?: () => void }[];
  actions?: React.ReactNode;
  className?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  logo,
  items = [],
  actions,
  className = '',
}) => {
  return (
    <nav className={`bg-white border-b border-gray-200 ${className}`}>
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            {logo && <div className="text-xl font-bold text-gray-900">{logo}</div>}
            
            <div className="hidden sm:flex sm:space-x-8">
              {items.map((item, index) => (
                <button
                  key={index}
                  onClick={item.onClick}
                  className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 hover:text-gray-700"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          
          {actions && (
            <div className="flex items-center">
              {actions}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
