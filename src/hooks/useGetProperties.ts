import type { PropertyResponse } from "@/types/PropertyProps";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export const useGetProperties = () => {
  const [loading, setLoading] = useState<boolean>(true);
  const [properties, setProperties] = useState<PropertyResponse | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/properties.json");
        const data = await response.json();
        await new Promise((resolve) => setTimeout(resolve, 1000));
        setProperties(data);
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        } else {
          toast.error("An unknown error occurred");
        }
        setProperties(null);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { loading, properties };
};
