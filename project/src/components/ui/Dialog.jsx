export default function Dialog({ open, onOpenChange, children }) {
    if (!open) return null;
  
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50">
        <div className="bg-white p-6 rounded-lg shadow-lg">
          {children}
          <button className="mt-4 bg-gray-500 text-white px-4 py-2 rounded" onClick={onOpenChange}>
            סגור
          </button>
        </div>
      </div>
    );
  }
  
  export function DialogContent({ children }) {
    return <div className="p-4">{children}</div>;
  }
  
  export function DialogTitle({ children }) {
    return <h2 className="text-xl font-bold mb-2">{children}</h2>;
  }
  