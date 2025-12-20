import React, { createContext, useState } from "react";

export const CaptainDataContext = createContext();

function CaptainContext({ children }) {
    const [captain,setCaptain] = useState(null)
    const [Loading,setLoading] = useState(false)
    const [error,setError] = useState(null)

    const value = {
        captain,
        setCaptain,
        Loading,
        setLoading,
        error,
        setError
    }

  return (
    <div>
      <CaptainDataContext.Provider value={value}>
        {children}
      </CaptainDataContext.Provider>
    </div>
  );
}

export default CaptainContext;
