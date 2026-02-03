import { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import OnboardingFlow from './components/FlowChart/OnboardingFlow';
import DependencyPanel from './components/DependencyPanel/DependencyPanel';
import { DirectoryTitle, DirectoryItem } from './components/Directory/Directory';

function App() {
  const [activeSection, setActiveSection] = useState(null);

  const handleSectionClick = (section) => {
    setActiveSection(activeSection === section ? null : section);
  };

  return (
    <AppProvider>
      <div className="flex flex-col h-screen overflow-hidden bg-white">
        <main className="flex-1 overflow-y-auto">
          {/* Directory Title */}
          <DirectoryTitle isMinimized={activeSection !== null} />
          
          {/* Magic Transit Directory Item */}
          <DirectoryItem 
            number="/0.1"
            name="Magic Transit"
            description="Protect on-premises, cloud, and hybrid networks from DDoS attacks and route traffic efficiently"
            onClick={() => handleSectionClick('magic-transit')}
            isActive={activeSection === 'magic-transit'}
          />
          
          {/* Magic Transit Flow - shown when active */}
          {activeSection === 'magic-transit' && (
            <div className="h-screen relative">
              <OnboardingFlow />
              <DependencyPanel />
            </div>
          )}
          
          {/* Magic WAN Directory Item */}
          <DirectoryItem 
            number="/0.2"
            name="Magic WAN"
            description="Connect and secure your entire network infrastructure with software-defined WAN"
            onClick={() => handleSectionClick('magic-wan')}
            isActive={activeSection === 'magic-wan'}
          />
          
          {/* Magic WAN Flow - shown when active */}
          {activeSection === 'magic-wan' && (
            <div className="h-screen relative bg-white flex items-center justify-center px-16">
              <div className="text-center">
                <h3 className="text-2xl font-display font-semibold text-cf-gray-900 mb-4">
                  Magic WAN Onboarding
                </h3>
                <p className="text-lg text-cf-gray-600 font-light">
                  Coming soon
                </p>
              </div>
            </div>
          )}
        </main>
      </div>
    </AppProvider>
  );
}

export default App;
