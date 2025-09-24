import React, { createContext, useContext, useState } from 'react';

const BusContext = createContext();

export const BusProvider = ({ children }) => {
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [activeBuses, setActiveBuses] = useState([]);

  const updateBusLocation = (busId, location) => {
    setBuses((prev) => prev.map((b) => (b.id === busId ? { ...b, currentLocation: location } : b)));
  };

  return (
    <BusContext.Provider value={{ buses, routes, activeBuses, setBuses, setRoutes, setActiveBuses, updateBusLocation }}>
      {children}
    </BusContext.Provider>
  );
};

export const useBusContext = () => {
  const context = useContext(BusContext);
  if (!context) throw new Error('useBusContext must be used within BusProvider');
  return context;
};
