import { motion } from 'framer-motion';

export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-[18px] p-4 shadow-md border border-gray-100 dark:border-gray-700">
      <div className="flex items-center gap-4">
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-[14px]"
        />
        <div className="flex-1 space-y-2">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"
          />
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-1/2"
          />
        </div>
      </div>
    </div>
  );
}

export function ListSkeleton({ count = 3 }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <CardSkeleton key={i} />
      ))}
    </div>
  );
}
