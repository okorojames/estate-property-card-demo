import { PropertyCard } from "@/components/PropertyCard";
import { useGetSavedProperties } from "@/hooks/useGetSavedProperties";

const SavedPropertiesPage = () => {
  const { savedProperties, saveProperty } = useGetSavedProperties();
  return (
    <main className="section-space my-8">
      <div className="max-w-360 mx-auto">
        <div className="w-full md:max-w-[78%] lg:max-w-full mx-auto grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-6 mt-8">
          {savedProperties?.length === 0
            ? "No saved properties!"
            : savedProperties?.map((property) => (
                <PropertyCard
                  key={property.id}
                  property={property}
                  isSaved={true}
                  saveProperty={saveProperty}
                />
              ))}
        </div>
      </div>
    </main>
  );
};

export default SavedPropertiesPage;
