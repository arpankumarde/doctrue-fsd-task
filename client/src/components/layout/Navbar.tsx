import { Button } from "@/components/ui/button";
import navMenu from "@/data/navmenu.json";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [expanded, setExpanded] = useState(false);

  const handleLinkClick = () => {
    setExpanded(false);
  };

  return (
    <nav className="flex justify-between items-center max-sm:px-4 px-6 py-4 mx-auto max-w-6xl text-xl">
      <div>
        <a href="/" className="font-bold text-2xl">
          {navMenu.brand}
        </a>
      </div>

      <div className="hidden md:flex items-center gap-4">
        {navMenu.items.map((item, key) => (
          <Button variant="ghost" key={key} onClick={handleLinkClick}>
            {item.label}
          </Button>
        ))}
        <Button>Get Started</Button>
      </div>

      <Button
        variant="secondary"
        size="icon"
        className="md:hidden text-3xl"
        onClick={() => setExpanded(!expanded)}
      >
        {expanded ? <X /> : <Menu />}
      </Button>

      {expanded && (
        <div className="fixed inset-0 bg-white z-50 flex flex-col items-center justify-center md:hidden">
          <Button
            variant="secondary"
            size="icon"
            className="absolute top-4 right-4 text-3xl"
            onClick={() => setExpanded(false)}
          >
            <X />
          </Button>
          <div className="flex flex-col items-center gap-8 text-2xl">
            {navMenu.items.map((item, key) => (
              <a
                href={"#"}
                key={key}
                className="hover:text-blue-500 transition-colors"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            ))}
            <Button className="mt-4">Get Started</Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
