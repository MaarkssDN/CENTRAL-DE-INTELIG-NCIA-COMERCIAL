import { motion } from 'framer-motion';

export const AtlasOrb = ({ size = 40, isActive = false }: { size?: number; isActive?: boolean }) => {
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <motion.div
        animate={{
          scale: isActive ? [1, 1.3, 1] : [1, 1.1, 1],
          opacity: isActive ? [0.45, 0.85, 0.45] : [0.25, 0.45, 0.25],
        }}
        transition={{ duration: isActive ? 1.5 : 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-0 rounded-full blur-md"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 212, 255, 0.55) 0%, rgba(255, 45, 155, 0.35) 60%, transparent 100%)',
        }}
      />

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: isActive ? 3 : 8, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-0.5 rounded-full border border-dashed border-[#00D4FF]/65"
      />

      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: isActive ? 4 : 12, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-1.5 rounded-full border border-[#FFC107]/45"
      />

      <motion.div
        animate={{ scale: isActive ? [0.92, 1.08, 0.92] : 1 }}
        transition={{ duration: 1, repeat: Infinity }}
        className="relative w-1/2 h-1/2 rounded-full bg-gradient-to-tr from-[#00D4FF] via-[#8B7DFF] to-[#FF2D9B] shadow-inner flex items-center justify-center overflow-hidden"
      >
        <div className="w-full h-full bg-[radial-gradient(circle_at_30%_30%,rgba(248,249,255,0.8),transparent)]" />
      </motion.div>
    </div>
  );
};
