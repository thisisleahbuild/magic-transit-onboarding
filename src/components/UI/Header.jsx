import { HelpCircle } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence} from 'framer-motion';

const Header = () => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <header className="bg-cf-gray-100 text-cf-gray-900 border-b border-cf-gray-200">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div>
                <h1 className="text-3xl font-display font-bold tracking-tight">
                  Magic Transit Onboarding
                </h1>
                <p className="text-sm text-cf-gray-600 mt-1 font-light">
                  Interactive guide to deploying Magic Transit
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setShowHelp(!showHelp)}
              className="flex items-center gap-2 px-4 py-2 border border-cf-gray-300 hover:border-cf-gray-500 transition-all text-sm"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="font-light">Help</span>
            </button>
          </div>
        </div>

      </header>

      {/* Help Modal */}
      <AnimatePresence>
        {showHelp && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowHelp(false)}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-cf-gray-100 border border-cf-gray-300 max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col"
              >
                {/* Modal Header */}
                <div className="bg-cf-gray-100 p-6 border-b border-cf-gray-300">
                  <div className="flex items-center justify-between">
                    <h2 className="text-2xl font-display font-bold text-cf-gray-900">
                      How to Use This Guide
                    </h2>
                    <button
                      onClick={() => setShowHelp(false)}
                      className="w-8 h-8 flex items-center justify-center border border-cf-gray-300 hover:border-cf-gray-500 transition-all text-cf-gray-700"
                    >
                      <span className="text-xl">✕</span>
                    </button>
                  </div>
                </div>
                
                {/* Modal Content */}
                <div className="flex-1 overflow-y-auto p-8 bg-cf-gray-50">

                  <div className="space-y-6 text-cf-gray-700">
                    <section className="bg-cf-gray-100 p-5 border border-cf-gray-300">
                      <h3 className="font-display font-semibold text-base mb-3 text-cf-gray-900">
                        Getting Started
                      </h3>
                      <p className="text-sm leading-relaxed font-light">
                        This interactive map shows all the steps needed to onboard Magic Transit.
                        Follow the flow from top to bottom to understand the complete process.
                      </p>
                    </section>

                    <section className="bg-cf-gray-100 p-5 border border-cf-gray-300">
                      <h3 className="font-display font-semibold text-base mb-3 text-cf-gray-900">Exploring Steps</h3>
                      <ul className="space-y-3 text-sm font-light">
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Click on any step to expand and see more details</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Each step shows a description and estimated time</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Dependencies are listed as clickable buttons</span>
                        </li>
                      </ul>
                    </section>

                    <section className="bg-cf-gray-100 p-5 border border-cf-gray-300">
                      <h3 className="font-display font-semibold text-base mb-3 text-cf-gray-900">Understanding Dependencies</h3>
                      <ul className="space-y-3 text-sm font-light">
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Click on any dependency to open detailed information</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>See definitions, sub-steps, and related documentation</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Visual connections show how dependencies relate to other steps</span>
                        </li>
                      </ul>
                    </section>

                    <section className="bg-cf-gray-100 p-5 border border-cf-gray-300">
                      <h3 className="font-display font-semibold text-base mb-4 text-cf-gray-900">Visual Legend</h3>
                      <div className="grid grid-cols-2 gap-4 text-sm font-light">
                        <div className="flex items-center gap-3 p-3 border border-cf-gray-300">
                          <div className="w-6 h-6 bg-cf-gray-900" />
                          <div>
                            <div className="font-medium text-cf-gray-900">Start</div>
                            <div className="text-xs text-cf-gray-600">Begin journey</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 border border-cf-gray-300">
                          <div className="w-6 h-6 bg-cf-gray-900" />
                          <div>
                            <div className="font-medium text-cf-gray-900">End</div>
                            <div className="text-xs text-cf-gray-600">Go live</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 border border-cf-gray-300">
                          <div className="w-6 h-6 border border-cf-gray-900" />
                          <div>
                            <div className="font-medium text-cf-gray-900">Selected</div>
                            <div className="text-xs text-cf-gray-600">Current step</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 border border-cf-gray-300">
                          <div className="w-6 h-6 border border-cf-gray-600" />
                          <div>
                            <div className="font-medium text-cf-gray-900">Highlighted</div>
                            <div className="text-xs text-cf-gray-600">Related step</div>
                          </div>
                        </div>
                      </div>
                    </section>

                    <section className="bg-cf-gray-100 p-5 border border-cf-gray-300">
                      <h3 className="font-display font-semibold text-base mb-3 text-cf-gray-900">Navigation Tips</h3>
                      <ul className="space-y-3 text-sm font-light">
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Use mouse wheel to zoom in/out</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Click and drag to pan around the map</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Use the minimap (bottom-right) for quick navigation</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <div className="w-1 h-1 bg-cf-gray-900 mt-2" />
                          <span>Click controls (bottom-left) to fit view or zoom</span>
                        </li>
                      </ul>
                    </section>

                    <section className="bg-cf-gray-100 p-5 border border-cf-gray-300">
                      <div className="flex items-start gap-4">
                        <div>
                          <h3 className="font-display font-semibold text-base mb-2 text-cf-gray-900">Note</h3>
                          <p className="text-sm leading-relaxed font-light">
                            All definitions and explanations come directly from Cloudflare's
                            official developer documentation, ensuring accuracy and reliability.
                            Click "View docs" links to read more on the Cloudflare website.
                          </p>
                        </div>
                      </div>
                    </section>
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="bg-cf-gray-100 px-8 py-5 border-t border-cf-gray-300">
                  <div className="flex justify-end">
                    <button
                      onClick={() => setShowHelp(false)}
                      className="px-6 py-2 bg-cf-gray-900 text-white hover:bg-cf-gray-800 transition-all font-light text-sm"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
