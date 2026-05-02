interface PropertyProps {
  id: number;
  title: string;
  price: string;
  location: string;
  status: "available" | "sold" | "under-review";
  images: {
    id: number;
    url: string;
  }[];
  features: string[];
}

interface PropertyResponse {
  message: string;
  properties: PropertyProps[];
}

export type { PropertyProps, PropertyResponse };
