import { useSelector, useDispatch } from 'react-redux';
import { removeToast } from '../../store/uiSlice';
import { useEffect } from 'react';
import { HiCheckCircle, HiExclamation, HiInformationCircle, HiXCircle, HiX } from 'react-icons/hi';

export default function Toast() {
  const { toasts } = useSelector(s => s.ui);
  const dispatch = useDispatch();

  return (
    <div className="fixed top-20 right-4 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map(toast => (
        <ToastItem key={toast.id} toast={toast} onClose={() => dispatch(removeToast(toast.id))} />
      ))}
    </div>
  );
}

function ToastItem({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <HiCheckCircle className="text-emerald-400" size={20} />,
    error: <HiXCircle className="text-red-400" size={20} />,
    warning: <HiExclamation className="text-amber-400" size={20} />,
    info: <HiInformationCircle className="text-sky-400" size={20} />,
  };

  const borders = {
    success: 'border-emerald-500/30',
    error: 'border-red-500/30',
    warning: 'border-amber-500/30',
    info: 'border-sky-500/30',
  };

  return (
    <div className={`pointer-events-auto toast-enter glass-card flex items-start gap-3 p-4 border ${borders[toast.type] || borders.info}`}>
      {icons[toast.type] || icons.info}
      <div className="flex-1 min-w-0">
        {toast.title && <p className="text-sm font-semibold text-white">{toast.title}</p>}
        <p className="text-sm text-gray-400">{toast.message}</p>
      </div>
      <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors flex-shrink-0">
        <HiX size={16} />
      </button>
    </div>
  );
}
