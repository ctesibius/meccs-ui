import { Moon, Sun, Monitor } from "lucide-react";
import { Button } from "@ctesibius/meccs-ui";
import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  const toggleTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else if (theme === "dark") {
      setTheme("system");
    } else {
      setTheme("light");
    }
  };

  return (
    <Button
      variant="outline"
      size="icon"
      className="glass-effect rounded-full"
      onClick={toggleTheme}
    >
      <Sun className={`h-[1.2rem] w-[1.2rem] transition-all ${
        theme === "light"
          ? "rotate-0 scale-100"
          : "rotate-90 scale-0"
      }`} />
      <Moon className={`absolute h-[1.2rem] w-[1.2rem] transition-all ${
        theme === "dark"
          ? "rotate-0 scale-100"
          : "rotate-90 scale-0"
      }`} />
      <Monitor className={`absolute h-[1.2rem] w-[1.2rem] transition-all ${
        theme === "system"
          ? "rotate-0 scale-100"
          : "rotate-90 scale-0"
      }`} />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
