import { createContext, useContext, useState } from 'react';
import { plantsData } from '../data/plants';

const PlantContext = createContext();

export function PlantProvider({ children }) {
  const [selectedPlant, setSelectedPlant] = useState(plantsData[0]);

  return (
    <PlantContext.Provider value={{ selectedPlant, setSelectedPlant }}>
      {children}
    </PlantContext.Provider>
  );
}

export function usePlant() {
  return useContext(PlantContext);
}
