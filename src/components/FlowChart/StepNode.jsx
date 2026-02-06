import { memo } from 'react';
import { Handle, Position } from 'reactflow';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../../contexts/AppContext';

const StepNode = ({ data, isConnectable }) => {
  const { expandedSteps, toggleStep, highlightedSteps } = useApp();
  const isExpanded = expandedSteps.includes(data.id);
  const isHighlighted = highlightedSteps.includes(data.id);

  const handleClick = () => {
    toggleStep(data.id);
  };

  const getNodeStyles = () => {
    if (data.type === 'start') {
      return 'bg-cf-gray-900 border-cf-gray-900';
    }
    if (data.type === 'end') {
      return 'bg-cf-gray-900 border-cf-gray-900';
    }
    if (isHighlighted) {
      return 'bg-cf-gray-100 border-cf-gray-600';
    }
    if (isExpanded) {
      return 'bg-cf-gray-100 border-cf-gray-900';
    }
    return 'bg-white border-cf-gray-500 hover:border-cf-gray-800';
  };

  return (
    <div className="relative">
      <Handle
        type="target"
        position={Position.Left}
        isConnectable={isConnectable}
        style={{ top: '32px', opacity: 0 }}
        className="!w-2 !h-2 !bg-cf-gray-900 !border !border-cf-gray-300"
      />
      
      <Handle
        type="target"
        position={Position.Top}
        id="top"
        isConnectable={isConnectable}
        style={{ opacity: 0 }}
        className="!w-2 !h-2 !bg-cf-gray-900 !border !border-cf-gray-300"
      />
      
      <Handle
        type="target"
        position={Position.Bottom}
        id="bottom"
        isConnectable={isConnectable}
        style={{ opacity: 0 }}
        className="!w-2 !h-2 !bg-cf-gray-900 !border !border-cf-gray-300"
      />
      
      <div
        onClick={handleClick}
        className={`
          w-[380px] border cursor-pointer rounded-xl
          transition-all duration-200 ease-out
          ${getNodeStyles()}
        `}
      >
        {/* Collapsed State */}
        <div className="p-5">
          <div className="flex items-start gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-4 mb-2">
                {data.docLink ? (
                  <a
                    href={data.docLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className={`
                      font-display font-semibold text-lg tracking-tight flex items-center gap-2 underline decoration-dotted hover:decoration-solid
                      ${data.type === 'start' || data.type === 'end' ? 'text-white' : 'text-cf-gray-900'}
                    `}
                  >
                    {data.title}
                  </a>
                ) : (
                  <h3 className={`
                    font-display font-semibold text-lg tracking-tight flex items-center gap-2
                    ${data.type === 'start' || data.type === 'end' ? 'text-white' : 'text-cf-gray-900'}
                  `}>
                    {data.title}
                  </h3>
                )}
                
                {data.timeEstimate && (
                  <div className={`
                    flex items-center gap-1 text-sm font-light
                    ${data.type === 'start' || data.type === 'end' ? 'text-white/80' : 'text-cf-gray-600'}
                  `}>
                    <span>{data.timeEstimate}</span>
                  </div>
                )}
              </div>
              
              {data.shortDescription && data.type === 'step' && (
                <p className="text-sm text-cf-gray-800 leading-relaxed font-light">
                  {data.shortDescription}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Expanded State */}
        {isExpanded && data.type === 'step' && (
          <div className="border-t border-cf-gray-300 p-5 bg-white rounded-b-xl">
            {data.fullDescription && (
              <div className="mb-4">
                <p className="text-sm text-cf-gray-800 leading-relaxed font-light mb-3">
                  {data.fullDescription}
                </p>
              </div>
            )}

            {data.dependencies && data.dependencies.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-display font-semibold text-cf-gray-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                  <div className="h-px flex-1 bg-cf-gray-300" />
                  Dependencies
                  <div className="h-px flex-1 bg-cf-gray-300" />
                </h4>
                
                {data.dependencies.map((dep, index) => {
                  if (dep.type === 'group') {
                    return (
                      <DependencyGroup
                        key={`group-${index}`}
                        group={dep}
                        stepId={data.id}
                      />
                    );
                  }
                  return (
                    <DependencyButton
                      key={dep.id}
                      dependency={dep}
                      stepId={data.id}
                    />
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      <Handle
        type="source"
        position={Position.Right}
        id="right"
        isConnectable={isConnectable}
        style={{ top: '32px', opacity: 0 }}
        className="!w-2 !h-2 !bg-cf-gray-900 !border !border-cf-gray-300"
      />
      
      <Handle
        type="source"
        position={Position.Top}
        id="top"
        isConnectable={isConnectable}
        style={{ opacity: 0 }}
        className="!w-2 !h-2 !bg-cf-gray-900 !border !border-cf-gray-300"
      />
      
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        isConnectable={isConnectable}
        style={{ opacity: 0 }}
        className="!w-2 !h-2 !bg-cf-gray-900 !border !border-cf-gray-300"
      />
    </div>
  );
};

const DependencyGroup = ({ group, stepId }) => {
  return (
    <div className="border border-cf-gray-300 p-3 bg-cf-gray-50 rounded-lg">
      <div className="text-xs font-semibold text-cf-gray-700 mb-2 uppercase tracking-wide">
        {group.groupTitle}
      </div>
      <div className="space-y-2">
        {group.items.map((item) => (
          <DependencyButton
            key={item.id}
            dependency={item}
            stepId={stepId}
            isGrouped={true}
          />
        ))}
      </div>
    </div>
  );
};

const DependencyButton = ({ dependency, stepId, isGrouped = false }) => {
  const { selectDependency } = useApp();

  const handleClick = (e) => {
    e.stopPropagation();
    selectDependency(dependency.id, [stepId]);
  };

  const getTypeColor = () => {
    switch (dependency.type) {
      case 'prerequisite':
        return 'border-cf-gray-600 bg-cf-gray-100 hover:bg-cf-gray-200 hover:border-cf-gray-800';
      case 'alternative':
        return 'border-cf-gray-400 bg-white hover:bg-cf-gray-100 hover:border-cf-gray-600';
      default:
        return 'border-cf-gray-300 bg-white hover:bg-cf-gray-100 hover:border-cf-gray-500';
    }
  };

  return (
    <button
      onClick={handleClick}
      className={`
        w-full flex items-center gap-3 border rounded-lg
        transition-all duration-200
        text-left text-sm text-cf-gray-900 font-light
        group
        ${isGrouped ? 'p-2 text-xs' : 'p-3'}
        ${getTypeColor()}
      `}
    >
      <span className="flex-1">{dependency.label}</span>
      <ChevronRight className="flex-shrink-0 w-4 h-4 text-cf-gray-600" />
    </button>
  );
};

export default memo(StepNode);
