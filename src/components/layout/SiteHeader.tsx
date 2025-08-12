import { Link, NavLink } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function SiteHeader() {
  return (
    <header className="border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container h-16 flex items-center justify-between gap-4">
        <Link to="/generate" className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="text-primary">Mail Genie Express</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink
            to="/generate"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? "text-primary" : "text-foreground"}`
            }
          >
            Generate now
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `hover:text-primary transition-colors ${isActive ? "text-primary" : "text-foreground"}`
            }
          >
            About
          </NavLink>
          <Link to="/generate">
            <Button size="sm" variant="hero">Start</Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}
