import { PropertyCard } from "@/components/PropertyCard";
import { SearchInput } from "@/components/SearchInput";
import { useGetProperties } from "@/hooks/useGetProperties";
import { useGetSavedProperties } from "@/hooks/useGetSavedProperties";
import { useSearch } from "@/hooks/useSearch";
import { BookMarkSolidIcon } from "@/icons";
import { useMemo } from "react";
import { Link } from "react-router";

const HomePage = () => {
  const { properties, loading } = useGetProperties();
  const { savedProperties, saveProperty } = useGetSavedProperties();
  const { search, setSearch } = useSearch();

  const sortedProperties = useMemo(() => {
    if (!properties) return [];
    return properties.properties.filter(
      (property) =>
        property.title.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase()),
    );
  }, [search, properties]);

  return (
    <main className="section-space my-8">
      <div className="max-w-360 mx-auto">
        <div className="sticky top-0 left-0 bg-light-500 w-full z-10">
          <div className="flex items-center gap-4 w-full 576:w-125 mx-auto py-3.5">
            <SearchInput search={search} setSearch={setSearch} />
            <Link
              to="/saved-properties"
              className="flex flex-col gap-px items-center"
            >
              <BookMarkSolidIcon className="size-6 cursor-pointer" />
              <span className="text-sm font-medium text-gray-300">Saved</span>
            </Link>
          </div>
        </div>

        <div className="w-full md:max-w-[78%] lg:max-w-full mx-auto grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6 mt-8">
          {loading
            ? Array.from({ length: 10 }).map((_, index) => (
                <div
                  key={index}
                  className="max-w-75 w-full mx-auto animate-pulse bg-gray-200 h-75 rounded-lg"
                />
              ))
            : sortedProperties.length === 0
              ? "No properties found!"
              : sortedProperties?.map((property) => {
                  const isSaved = savedProperties.some(
                    (saved) => saved.id === property.id,
                  );
                  return (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      isSaved={isSaved}
                      saveProperty={saveProperty}
                    />
                  );
                })}
        </div>
      </div>
    </main>
  );
};

export default HomePage;
