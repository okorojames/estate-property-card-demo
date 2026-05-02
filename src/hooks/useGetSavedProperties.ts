import { useState } from "react";
import type { PropertyProps } from "@/types/PropertyProps";
import toast from "react-hot-toast";

export const useGetSavedProperties = () => {
  const [savedProperties, setSavedProperties] = useState<PropertyProps[]>(
    JSON.parse(localStorage.getItem("savedProperties") || "[]"),
  );

  const saveProperty = (property: PropertyProps) => {
    if (savedProperties.some((saved) => saved.id === property.id)) {
      const updatedSavedProperties = savedProperties.filter(
        (saved) => saved.id !== property.id,
      );
      setSavedProperties(updatedSavedProperties);
      localStorage.setItem(
        "savedProperties",
        JSON.stringify(updatedSavedProperties),
      );
      toast.success("Property removed from saved list!", {
        position: "bottom-right",
      });
      return;
    }
    const updatedSavedProperties = [...savedProperties, property];
    setSavedProperties(updatedSavedProperties);
    localStorage.setItem(
      "savedProperties",
      JSON.stringify(updatedSavedProperties),
    );
    toast.success("Property saved successfully!", { position: "bottom-right" });
  };

  return { savedProperties, saveProperty };
};
