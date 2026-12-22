import { Folder, BriefcaseBusiness } from "lucide-react";
import { useState } from "react";

const Nav = [
  { id: 1, icon: Folder, name: "Project", href: "#hero" },
  { id: 2, icon: BriefcaseBusiness, name: "Call", href: "#projects" },
];

const Navbar = () => {
  const [active, setActive] = useState("Project");

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 flex justify-center p-3 md:p-6">
        <nav
          className="flex items-center gap-2 md:gap-6 bg-[#F5F5F6] rounded-full py-1 px-2 md:px-6 scale-80">
          {Nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-label={item.name}
              className={`group relative  p-3 transition-colors duration-200 rounded-full ${active === item.name ? "bg-white" : "bg-transparent"}`}
              onClick={() => setActive(item.name)}
            >
              <item.icon
                className={`size-5 transition-colors duration-200 ${active === item.name ? "text-black" : "text-gray-400 group-hover:text-black"}`}
              />
            </a>
          ))}
        </nav>
      </header>
    </>
  );
};

export default Navbar;
