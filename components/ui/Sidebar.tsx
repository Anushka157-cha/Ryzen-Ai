// Fixed Component Library - DO NOT MODIFY

export interface SidebarItem {
  label: string;
  icon?: string;
  onClick?: () => void;
  active?: boolean;
}

export interface SidebarProps {
  items?: SidebarItem[];
  header?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  items = [],
  header,
  footer,
  className = '',
}) => {
  return (
    <div className={`h-full bg-gray-800 text-white flex flex-col ${className}`}>
      {header && (
        <div className="p-4 border-b border-gray-700">
          {header}
        </div>
      )}
      
      <nav className="flex-1 overflow-y-auto py-4">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className={`w-full text-left px-4 py-3 hover:bg-gray-700 transition-colors ${
              item.active ? 'bg-gray-700 border-l-4 border-blue-500' : ''
            }`}
          >
            <div className="flex items-center space-x-3">
              {item.icon && <span className="text-xl">{item.icon}</span>}
              <span className="text-sm font-medium">{item.label}</span>
            </div>
          </button>
        ))}
      </nav>
      
      {footer && (
        <div className="p-4 border-t border-gray-700">
          {footer}
        </div>
      )}
    </div>
  );
};
