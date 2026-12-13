import { useEffect, useState } from 'react';
import { BsCart4, BsPersonCircle } from 'react-icons/bs';
import { NavLink } from 'react-router';
import { userAuthService } from '~/features/auth/user/services/userAuthService';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Button } from './ui/button';

function ProfileButton(props: React.ComponentProps<'button'>) {
  return (
    <Button
      {...props}
      className="px-3 py-2 rounded-lg bg-transparent hover:bg-primary hover:text-white"
    >
      <BsPersonCircle className="w-6 h-6" />
    </Button>
  );
}

function DropDownButton() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<ProfileButton />} />
      <DropdownMenuContent className="w-40" align="end">
        <DropdownMenuItem>
          <NavLink to="/profile">Profile</NavLink>
        </DropdownMenuItem>
        <DropdownMenuItem>
          <NavLink to="/logout">Logout</NavLink>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [token, setToken] = useState<string | null>(null);

  const handleScroll = () => {
    if (window.scrollY > 90) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  };

  useEffect(() => {
    const savedToken = userAuthService.getToken();
    setToken(savedToken);
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed bg-surface  px-6 py-3 z-50 transition-all ${isScrolled ? 'top-0 inset-x-0 rounded-none' : 'top-2 inset-x-5 rounded-xl'}`}
    >
      <div className="flex justify-between items-center gap-6">
        <div className="flex flex-1 items-center gap-5">
          <div className="logo hidden md:block shrink-0 whitespace-nowrap">
            UCUP<span className="text-primary font-semibold"> STORE</span>
          </div>
          <input
            type="text"
            placeholder="Find Products..."
            className="w-full bg-canvas px-2 py-1 rounded-lg"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="border-r border-gray-400 pr-2">
            <BsCart4 />
          </button>
          {token !== null ? (
            <DropDownButton />
          ) : (
            <NavLink
              to="/login"
              className="px-3 py-2 rounded-lg hover:bg-primary hover:text-white"
            >
              Sign In
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
