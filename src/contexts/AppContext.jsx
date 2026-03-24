import React, { createContext, useContext, useReducer } from 'react';

// App Context for global state
const AppContext = createContext();

// App Reducer
const appReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isAuthenticated: false,
      };
    default:
      return state;
  }
};

// Initial State
const initialState = {
  user: null,
  isAuthenticated: false,
};

// App Provider Component
export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ ...state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom Hook to use App Context
export const useGlobalState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useGlobalState must be used within an AppProvider');
  }
  return context;
};