import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [expandedSteps, setExpandedSteps] = useState([]);
  const [selectedDependency, setSelectedDependency] = useState(null);
  const [highlightedSteps, setHighlightedSteps] = useState([]);

  const toggleStep = (stepId) => {
    setExpandedSteps(prev => {
      if (prev.includes(stepId)) {
        // Remove if already expanded
        return prev.filter(id => id !== stepId);
      } else {
        // Add to expanded list
        return [...prev, stepId];
      }
    });
  };

  const selectDependency = (dependencyId, relatedSteps = []) => {
    setSelectedDependency(dependencyId);
    setHighlightedSteps(relatedSteps);
  };

  const clearSelection = () => {
    setExpandedSteps([]);
    setSelectedDependency(null);
    setHighlightedSteps([]);
  };

  const value = {
    expandedSteps,
    selectedDependency,
    highlightedSteps,
    toggleStep,
    selectDependency,
    clearSelection,
    // Keep old names for backward compatibility
    selectedStep: expandedSteps[expandedSteps.length - 1] || null,
    selectStep: toggleStep,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
