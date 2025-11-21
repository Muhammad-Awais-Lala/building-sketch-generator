export interface BlueprintConfig {
  projectName?: string;
  width: number;
  length: number;
  bedrooms: number;
  bathrooms: number;
  kitchenStyle: 'Standard' | 'Open Concept' | 'Galley' | 'Island';
  livingArea: boolean;
  garage: boolean;
  additionalNotes: string;
  theme: 'Technical CAD' | 'Modern Blue' | 'Architectural Sketch';
}

export interface GeneratedImage {
  imageUrl: string;
  promptUsed: string;
  timestamp: number;
  dimensions: {
    width: number;
    length: number;
  }
}