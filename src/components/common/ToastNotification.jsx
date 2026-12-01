import { CheckCircle2, Info } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from '../../context/StoreContext';

export default function ToastNotification() {
  const { toast } = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#231917] text-[#FDFBF7] px-4 py-3 rounded-2xl shadow-2xl border border-[#B68938]/40 flex items-center gap-3"
        >
          {toast.type === 'info' ? (
            <Info className="w-5 h-5 text-[#D4AF63] shrink-0" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-[#D4AF63] shrink-0" />
          )}
          <span className="text-sm font-medium">{toast.message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
