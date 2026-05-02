import { useState } from "react";

export const useSearch = () => {
  const [search, setSearch] = useState<string>("");
  return { search, setSearch };
};
