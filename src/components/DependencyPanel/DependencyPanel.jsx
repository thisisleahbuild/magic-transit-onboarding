import { AnimatePresence, motion } from 'framer-motion';
import { X, ArrowLeft, ExternalLink, Calendar, ArrowUpRight, Dot, MonitorCheck, CodeXml } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useApp } from '../../contexts/AppContext';
import { dependencyDefinitions as magicTransitDeps } from '../../data/dependency-definitions';
import { magicWanDependencies as magicWanDeps } from '../../data/magic-wan-dependencies';
import { onboardingSteps as magicTransitSteps } from '../../data/onboarding-steps';
import { onboardingSteps as magicWanSteps } from '../../data/magic-wan-steps';

const DependencyPanel = ({ product = 'magic-transit' }) => {
  const { selectedDependency, selectDependency, highlightedSteps, expandedSteps, toggleStep } = useApp();
  
  // Select data based on product
  const dependencyDefinitions = product === 'magic-wan' ? magicWanDeps : magicTransitDeps;
  const onboardingSteps = product === 'magic-wan' ? magicWanSteps : magicTransitSteps;
  
  const isOpen = !!selectedDependency;
  const dependency = isOpen ? dependencyDefinitions[selectedDependency] : null;

  const handleClose = () => {
    selectDependency(null, []);
  };

  const handleStepClick = (stepId) => {
    // Toggle the step (expand if collapsed, collapse if expanded)
    toggleStep(stepId);
    handleClose();
  };

  const getRelatedStepInfo = (stepId) => {
    return onboardingSteps.find(s => s.id === stepId);
  };

  // Get the current step title from highlightedSteps
  const currentStep = highlightedSteps.length > 0 ? getRelatedStepInfo(highlightedSteps[0]) : null;
  const stepTitle = currentStep ? currentStep.title : 'Step';

  // Find if this dependency belongs to a group
  const findDependencyGroup = () => {
    if (!currentStep || !dependency) return null;
    
    for (const dep of currentStep.dependencies || []) {
      if (dep.type === 'group' && dep.items) {
        const foundInGroup = dep.items.find(item => item.id === dependency.id);
        if (foundInGroup) {
          return dep.groupTitle;
        }
      }
    }
    return null;
  };

  const groupTitle = findDependencyGroup();

  const IconComponent = dependency?.icon ? Icons[dependency.icon] : Icons.FileText;

  return (
    <AnimatePresence>
      {isOpen && dependency && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
          />

          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full lg:w-[520px] bg-cf-gray-100 border-l border-cf-gray-300 z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex-shrink-0 bg-cf-gray-100 p-6 border-b border-cf-gray-300">
              <div className="flex items-center justify-between mb-2">
                <button
                  onClick={handleClose}
                  className="p-2 -ml-2 hover:bg-cf-gray-200 transition-all"
                >
                  <ArrowLeft className="w-5 h-5 text-cf-gray-700" />
                </button>
                
                <button
                  onClick={handleClose}
                  className="p-2 -mr-2 hover:bg-cf-gray-200 transition-all"
                >
                  <X className="w-5 h-5 text-cf-gray-700" />
                </button>
              </div>

              <div>
                <div className="inline-flex items-center px-2 py-0.5 border rounded-sm border-cf-gray-300 text-xs font-semibold tracking-wider mb-3 text-cf-gray-700">
                  {stepTitle}
                  {groupTitle && (
                    <>
                      <Dot className="w-4 h-4 mx-0.5" />
                      {groupTitle}
                    </>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {dependency.definition?.source ? (
                    <a
                      href={dependency.definition.source}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xl font-display font-bold leading-tight text-cf-gray-900 hover:text-cf-gray-700 underline decoration-dotted hover:decoration-solid transition-colors inline-block"
                    >
                      {dependency.title}
                    </a>
                  ) : (
                    <h2 className="text-xl font-display font-bold leading-tight text-cf-gray-900">
                      {dependency.title}
                    </h2>
                  )}
                  {dependency.accessMethod === 'dashboard' && dependency.dashboardUrl && (
                    <a
                      href={dependency.dashboardUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cf-gray-700 hover:text-cf-gray-900 transition-colors"
                      title="Access via Dashboard"
                    >
                      <MonitorCheck className="w-4 h-4" />
                    </a>
                  )}
                  {dependency.accessMethod === 'api' && (
                    <CodeXml className="w-4 h-4 text-cf-gray-700" title="API Only" />
                  )}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto bg-cf-gray-50">
              <div className="p-8 space-y-8">
                {/* Definition */}
                {dependency.definition?.content && (
                  <section>
                    <div className="prose prose-sm max-w-none text-cf-gray-800 whitespace-pre-line leading-relaxed font-light break-words">
                      {dependency.definition.content.split('\n').map((line, idx) => {
                        // Convert **text** to <strong>text</strong> and URLs to clickable links
                        const parts = line.split(/(\*\*.*?\*\*|https?:\/\/[^\s]+)/g);
                        return (
                          <span key={idx}>
                            {parts.map((part, i) => {
                              if (part.startsWith('**') && part.endsWith('**')) {
                                return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
                              }
                              if (part.match(/^https?:\/\//)) {
                                return (
                                  <a 
                                    key={i} 
                                    href={part} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-cf-orange-500 underline hover:text-cf-orange-600"
                                  >
                                    {part}
                                  </a>
                                );
                              }
                              return part;
                            })}
                            {idx < dependency.definition.content.split('\n').length - 1 && '\n'}
                          </span>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Related Steps */}
                {dependency.relatedSteps && dependency.relatedSteps.length > 0 && (
                  <section>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="h-px w-12 bg-cf-gray-400" />
                      <h3 className="text-sm font-display font-semibold text-cf-gray-700 uppercase tracking-wider">
                        Related Steps
                      </h3>
                    </div>
                    <div className="space-y-3">
                      {dependency.relatedSteps.map((stepId) => {
                        const step = getRelatedStepInfo(stepId);
                        if (!step) return null;
                        
                        const isCurrentStep = expandedSteps.includes(stepId);
                        
                        return (
                          <button
                            key={stepId}
                            onClick={() => handleStepClick(stepId)}
                            className={`
                              w-full text-left p-4 border transition-all
                              group
                              ${isCurrentStep 
                                ? 'border-cf-gray-900 bg-cf-gray-100' 
                                : 'border-cf-gray-300 bg-cf-gray-100 hover:border-cf-gray-600'
                              }
                            `}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`
                                w-2 h-2
                                ${isCurrentStep ? 'bg-cf-gray-900' : 'bg-cf-gray-600'}
                              `} />
                              <span className="font-medium text-sm text-cf-gray-900 flex-1">
                                {step.title}
                              </span>
                              {isCurrentStep && (
                                <span className="px-3 py-1 bg-cf-gray-900 text-white text-xs font-light">
                                  Current
                                </span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* Sub-steps */}
                {dependency.subSteps && dependency.subSteps.length > 0 && (
                  <section>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-1 h-5 bg-cf-gray-500 rounded-full" />
                      <h3 className="text-sm font-display font-semibold text-cf-gray-700 uppercase tracking-wider">
                        How to Configure
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {dependency.subSteps.map((subStep) => (
                        <div
                          key={subStep.order}
                          className="bg-cf-white p-5 border rounded-lg border-cf-gray-300 transition-all"
                        >
                          <div className="flex items-start gap-4">
                            
                            
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-display font-semibold text-base text-cf-gray-900">
                                  {subStep.order ? `${subStep.order}. ` : ''}{subStep.title}
                                </h4>
                                {subStep.links && subStep.links.length > 0 && (
                                  <a
                                    href={subStep.links[0]}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-cf-gray-700 hover:text-cf-gray-900 transition-colors"
                                  >
                                    <ExternalLink className="w-4 h-4" />
                                  </a>
                                )}
                              </div>
                              <p className="text-sm text-cf-gray-700 leading-relaxed font-light">
                                {subStep.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default DependencyPanel;
