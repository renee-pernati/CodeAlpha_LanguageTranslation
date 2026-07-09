import { motion } from "framer-motion";
import { ArrowLeftRight } from "lucide-react";

interface SwapButtonProps {
  onSwap: () => void;
  disabled?: boolean;
}

export function SwapButton({ onSwap, disabled = false }: SwapButtonProps) {
  return (
    <motion.button
      type="button"
      onClick={onSwap}
      disabled={disabled}
      title="Swap languages (Ctrl+Shift+X)"
      aria-label="Swap source and target languages"
      whileTap={{ rotate: 180 }}
      transition={{ duration: 0.3 }}
      className="icon-btn focus-ring h-10 w-10 shrink-0 rounded-full border-flow-violet/20 bg-flow-gradient-soft hover:border-flow-violet/40 disabled:opacity-40"
    >
      <ArrowLeftRight size={16} className="text-text" />
    </motion.button>
  );
}
