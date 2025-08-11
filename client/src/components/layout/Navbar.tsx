import { Button } from "@/components/ui/button";
import navMenu from "@/data/navmenu.json";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-4 mx-auto max-w-7xl text-xl">
      <div>
        <a href="/" className="font-bold">
          {navMenu.brand}
        </a>
      </div>
      <div className="flex items-center gap-4">
        {navMenu.items.map((item, key) => (
          <Button variant="ghost" key={key}>
            {item.label}
          </Button>
        ))}
        <Button>Get Started</Button>
      </div>
    </nav>
  );
};

export default Navbar;
