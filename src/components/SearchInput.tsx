import { SearchIcon } from "@/icons";

export const SearchInput = ({
  search,
  setSearch,
}: {
  search: string;
  setSearch: (value: string) => void;
}) => {
  return (
    <div className="flex-1 flex items-center gap-1.5 border border-gray-300 rounded-lg pl-2.5">
      <SearchIcon />
      <input
        type="text"
        placeholder="Search Property..."
        className="outline-none py-2.5 pr-2.5 w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};
