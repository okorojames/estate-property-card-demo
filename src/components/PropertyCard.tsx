import { BookMarkOutlineIcon, BookMarkSolidIcon, LocationIcon } from "@/icons";
import type { PropertyProps } from "@/types/PropertyProps";
import { cn } from "@/utils/cn";

export const PropertyCard = ({
  property,
  isSaved,
  saveProperty,
}: {
  property: PropertyProps;
  isSaved: boolean;
  saveProperty: (property: PropertyProps) => void;
}) => {
  const status = property.status.toLowerCase();
  return (
    <div className="max-w-75 w-full mx-auto rounded-lg shadow">
      <div className="h-42.5 overflow-hidden rounded-lg relative">
        <img
          src={property.images[0].url}
          alt={property.title}
          loading="lazy"
          srcSet={`${property.images[0].url} 1x, ${property.images[0].url} 2x`}
          className="w-full h-full object-cover object-center rounded-lg"
        />
        <div
          className={cn(
            "absolute top-2 left-2 px-1.5 py-px rounded-full text-white bg-black bg-opacity-50 text-xs font-medium capitalize",
            status === "sold"
              ? "bg-red-100 text-red-500"
              : status === "under-review"
                ? "bg-yellow-100 text-yellow-500"
                : "bg-green-100 text-green-500",
          )}
        >
          {status?.replaceAll("-", " ")}
        </div>
        {property?.status === "sold" ? (
          ""
        ) : (
          <div
            className="absolute bottom-2 right-2 size-6.5 rounded-full bg-light-500 flex items-center justify-center cursor-pointer"
            onClick={() => saveProperty(property)}
          >
            {isSaved ? (
              <BookMarkSolidIcon className="text-primary" />
            ) : (
              <BookMarkOutlineIcon className="text-primary" />
            )}
          </div>
        )}
      </div>
      <div className="flex flex-col gap-2 my-2">
        <div className="flex justify-between items-center gap-10 p-2.5">
          <div className="flex flex-col gap-1">
            <h4 className="text-xs sm:text-sm font-semibold text-gray-600">
              {property.title}
            </h4>
            <p className="flex items-center gap-px text-xs text-gray-500">
              <LocationIcon /> {property.location}
            </p>
          </div>
          <p className="text-xs font-semibold text-gray-300">
            {property.price}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 px-2.5">
          {property?.features?.map((feature, index) => (
            <div
              key={index}
              className="h-4 w-fit p-3 bg-gray-100 text-gray-500 text-xs rounded-md mx-2 mb-2 flex justify-center items-center"
            >
              {feature}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
