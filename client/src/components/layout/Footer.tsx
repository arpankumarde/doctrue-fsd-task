import { Button } from "@/components/ui/button";
import footerMenu from "@/data/footermenu.json";

const Footer = () => {
  return (
    <footer className="text-sm flex flex-col justify-between items-center gap-2 py-6 mx-auto max-w-7xl text-gray-500">
      <div className="flex justify-around items-center gap-4 w-full">
        {footerMenu.items.map((item, key) => (
          <Button variant="ghost" key={key}>
            {item.label}
          </Button>
        ))}
      </div>
      <div>
        <a href="/">{footerMenu.signature}</a>
      </div>
    </footer>
  );
};

export default Footer;
