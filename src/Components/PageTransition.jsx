import { motion } from 'framer-motion';
import { MOTION_DURATION } from '../config/contants';

export default function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: MOTION_DURATION.normal, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}
