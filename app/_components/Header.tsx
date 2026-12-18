import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

const menuOptions = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Pricing",
    path: "/pricing",
  },
  {
    name: "Contact us",
    path: "/contact-us",
  },
];

const Header = () => {
  return (
    <div className="flex justify-between items-center p-4">
      {/* Logo */}
      <div className="flex gap-3 items-center cursor-pointer">
        <Image src={"/logo.svg"} alt="logo" width={30} height={30} />
        <h2 className="font-bold text-2xl">Raahi</h2>
      </div>
      {/* Menu Options */}
      <div className="flex gap-8 items-center">
        {menuOptions.map((menu) => (
          <Link key={menu.path} href={menu.path}>
            <h2 className="text-lg hover:scale-105 transition-all hover:text-primary">{menu.name}</h2>
          </Link>
        ))}
      </div>
      {/* Get Started Button */}
      <Button size={"lg"} className={'cursor-pointer'}>Get Started</Button>
    </div>
  );
};

export default Header;
