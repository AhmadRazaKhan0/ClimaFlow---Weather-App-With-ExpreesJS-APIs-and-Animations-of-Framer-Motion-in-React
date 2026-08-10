import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import "./SearchBar.scss";

interface SearchBarProps {
  onSearch: (city: string) => void;
  defaultValue?: string;
}

export default function SearchBar({ onSearch, defaultValue = "" }: SearchBarProps) {
  const [value, setValue] = useState(defaultValue);

  // Keeps the field in sync if the saved city changes from outside this
  // component (e.g. restored from localStorage, or updated in another tab).
  useEffect(() => {
    setValue(defaultValue);
  }, [defaultValue]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmed = value.trim();
    if (trimmed) onSearch(trimmed);
  }

  return (
    <motion.form
      className="search-bar"
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search city or country..."
        aria-label="Search city or country"
        data-magnetic
      />
      <motion.button type="submit" whileTap={{ scale: 0.94 }} whileHover={{ scale: 1.03 }} data-magnetic>
        Search
      </motion.button>
    </motion.form>
  );
}
