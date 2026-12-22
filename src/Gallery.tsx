import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";

const images = [
  {
    id: 1,
    image: "src/assets/10.jpg",
    title: "My cat",
    description: "",
    rotate: -6,
  },
  {
    id: 2,
    image: "src/assets/11.jpg",
    title: "LOCKED IN",
    description: "",
    rotate: 3,
  },
  {
    id: 3,
    image: "src/assets/12.jpg",
    title: "Searching for ideas",
    description: "",
    rotate: -2,
  },
  {
    id: 4,
    image: "src/assets/13.jpg",
    title: "sleep",
    description: "",
    rotate: 5,
  },
  {
    id: 5,
    image: "src/assets/14.jpg",
    title: "working",
    description: "",
    rotate: -4,
  },
];

const Gallery = () => {
  const [selected, setSelected] = useState<(typeof images)[number] | null>(
    null,
  );

  const dialogRef = useRef<HTMLDialogElement>(null);

  const openImage = (item: (typeof images)[number]) => {
    setSelected(item);
    dialogRef.current?.showModal();
  };

  const closeImage = () => {
    setSelected(null);
  };

  return (
    <section className="mx-auto mt-32 max-w-5xl px-6">
      <div className="flex flex-wrap items-center justify-center gap-4">
        {images.map((item) => (
          <motion.button
            key={item.id}
            type="button"
            className="group relative shrink-0 cursor-pointer rounded-2xl hover:z-10"
            animate={{ rotate: item.rotate }}
            whileHover={{ rotate: 0, scale: 1.1, y: -10 }}
            transition={{
              type: "spring",
              stiffness: 200,
              damping: 30,
            }}
            transformTemplate={(_, transform) =>
              transform.replace("translateZ(0px)", "").trim() || "none"
            }
            onClick={() => openImage(item)}
          >
            <motion.img
              layoutId={`image-${item.id}`}
              src={item.image}
              alt={item.title}
              className="w-36 aspect-3/4 rounded-2xl
                         object-cover border-4 border-white shadow-md"
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
              }}
            />

            <span
              className="absolute top-full left-1/2 -translate-x-1/2
                         mt-3 text-sm text-neutral-700 whitespace-nowrap
                         opacity-0 group-hover:opacity-100
                         transition-opacity duration-200
                         pointer-events-none"
            >
              {item.title}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Image Modal */}
      <dialog
        ref={dialogRef}
        aria-label="Image preview"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full
                   max-w-none border-none bg-transparent p-0
                   backdrop:bg-transparent"
        onCancel={(event) => {
          event.preventDefault();
          closeImage();
        }}
      >
        <AnimatePresence onExitComplete={() => dialogRef.current?.close()}>
          {selected && (
            <motion.div
              key={selected.id}
              layoutRoot
              className="fixed inset-0 flex flex-col items-center
                         justify-center overflow-y-auto px-6 py-8"
              onClick={closeImage}
            >
              {/* Background */}
              <motion.div
                className="absolute inset-0 bg-white/95"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Selected Image */}
              <div
                className="relative flex flex-col items-center"
                onClick={(event) => event.stopPropagation()}
              >
                <motion.img
                  layoutId={`image-${selected.id}`}
                  src={selected.image}
                  alt={selected.title}
                  className="w-90 max-w-[85vw] aspect-4/5
                             max-h-[65dvh] object-cover rounded-[38px]
                             border-8 border-white shadow-xl
                             ring-1 ring-neutral-200"
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 30,
                  }}
                />

                {/* Title and Description */}
                <motion.div
                  className="mt-7 max-w-xs text-center"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25 }}
                >
                  <h3 className="text-base font-semibold text-black">
                    {selected.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                    {selected.description}
                  </p>
                </motion.div>
              </div>

              <button
                type="button"
                aria-label="Close image"
                onClick={closeImage}
                className="absolute top-6 right-6 flex size-9
                           cursor-pointer items-center justify-center
                           rounded-full bg-neutral-100 text-xl
                           transition-colors hover:bg-neutral-200"
              >
                ×
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </dialog>
    </section>
  );
};

export default Gallery;
