import { Wallet, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { formatNaira } from "../../lib/utils";

export default function WalletCard({ balance, onFundWallet }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-gradient-primary-br rounded-[18px] p-6 shadow-lg text-white"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wallet className="w-5 h-5" />
          <span className="text-sm font-medium opacity-90">Wallet Balance</span>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onFundWallet}
          className="bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </div>

      <div className="mb-2">
        <span className="text-4xl font-bold">{formatNaira(balance)}</span>
      </div>

      <button
        onClick={onFundWallet}
        className="w-full bg-gold hover:bg-gold/90 text-gray-900 font-semibold py-3 rounded-[14px] transition-colors mt-4"
      >
        Fund Wallet
      </button>
    </motion.div>
  );
}
