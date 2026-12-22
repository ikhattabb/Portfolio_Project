import { motion } from "motion/react";

const Btn = () => {
  return (
    <div className="flex justify-center items-center">
      <motion.button
        initial="initial"
        whileHover="hover"
        whileTap={{ scale: 0.95 }}
        className="bg-black text-white rounded-xl px-5 py-3 cursor-pointer shadow-2xl"
      >
        <div className="relative overflow-hidden">
          <motion.span
            className="block"
            variants={{
              initial: { y: 0 },
              hover: { y: "-100%" },
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            Contact me
          </motion.span>

          <motion.span
            aria-hidden="true"
            className="absolute inset-0 block"
            variants={{
              initial: { y: "100%" },
              hover: { y: 0 },
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            Contact me
          </motion.span>
        </div>
      </motion.button>
    </div>
  );
};

export default Btn;