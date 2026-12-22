import Label from "./label";
import { motion } from "motion/react";
const info = [
  {
    id: 1,
    name: "Name The Project",
    description: "description",
    image: "src/assets/14.jpg",
    date: "Dec 2026",
    link: "",
  },
  {
    id: 2,
    name: "Name The Project",
    description: "description",
    image: "src/assets/15.jpg",
    date: "Dec 2025",
    link: "",
  },
  {
    id: 3,
    name: "Name The Project",
    description: "description",
    image: "src/assets/13.jpg",
    date: "Dec 2024",
    link: "",
  },
];

const Projects = () => {
  return (
    <section className="text-neutral-700 flex-col flex gap-8" id="projects">
      <div className="flex justify-between items-center">
        <h1 className="font-bold">Projects</h1>
        <Label
          title="Working on"
          light={false}
          bg="bg-[tomato]"
          text="text-white"
        />
      </div>

      <div className="gap-12 flex flex-col">
        {info.map((item) => (
          <div key={item.id} className="flex items-center gap-6">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 200, damping: 30 }}
            >
              <img
                src={item.image}
                className="size-40 rounded-2xl object-cover shadow-xl"
              />
            </motion.div>

            <div className="flex-1 flex flex-col justify-center items-center text-center">
              <p className="font-bold text-xl text-black">{item.name}</p>
              <p>{item.description}</p>
              <p className="text-xs">{item.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
