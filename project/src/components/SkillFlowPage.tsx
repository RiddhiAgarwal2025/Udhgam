import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

type FlowStep = {
  id: number;
  layer: number;
  label: string;
  description: string;
};

const flowSteps: FlowStep[] = [
  { id: 0, layer: 1, label: '1.1 Project / Repo Upload', description: 'Upload your project repository or codebase to begin the skill assessment process.' },
  { id: 1, layer: 1, label: '1.2 Contribution Evidence', description: 'Provide evidence of your contributions, commits, and work history.' },
  { id: 2, layer: 2, label: '2.1 Skill & Task Trigger', description: 'System identifies relevant skills and triggers appropriate assessment tasks.' },
  { id: 3, layer: 2, label: '2.2 Live Task Submission', description: 'Complete and submit live coding or practical tasks in real-time.' },
  { id: 4, layer: 2, label: '2.3 Auto + Rubric Evaluation', description: 'Automated evaluation combined with rubric-based assessment of your work.' },
  { id: 5, layer: 3, label: '3.1 Anonymous Peer Review', description: 'Your work is reviewed anonymously by qualified peers in the field.' },
  { id: 6, layer: 3, label: '3.2 Quality & Skill Rating', description: 'Receive detailed quality metrics and skill-specific ratings.' },
  { id: 7, layer: 3, label: '3.3 Reviewer Credibility Weighting', description: 'Reviews are weighted based on reviewer expertise and credibility.' },
  { id: 8, layer: 4, label: '4.1 Performance Tracking', description: 'Track your performance metrics and improvement over time.' },
  { id: 9, layer: 4, label: '4.2 Reliability', description: 'Build your reliability score through consistent quality work.' },
  { id: 10, layer: 4, label: '4.3 Collaboration Signals', description: 'Demonstrate collaboration skills through team interactions and feedback.' },
];

export default function SkillFlowPage() {
  const { selectedSkill, currentFlowStep, setCurrentFlowStep } = useApp();
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  const currentStep = flowSteps[currentFlowStep];

  const handleNext = () => {
    if (currentFlowStep < flowSteps.length - 1) {
      setCurrentFlowStep(currentFlowStep + 1);
    }
  };

  const getLayerSteps = (layer: number) => flowSteps.filter(step => step.layer === layer);

  return (
    <div className="flex h-screen bg-[#0f0f0f]">
      <div className="w-80 bg-[#1a1a1a] border-r border-[#2a2a2a] overflow-y-auto custom-scrollbar">
        <div className="p-6 border-b border-[#2a2a2a]">
          <h2 className="text-xl font-bold text-[#e5e5e5] mb-2">{selectedSkill?.name}</h2>
          <p className="text-sm text-[#888]">Skill Journey</p>
        </div>

        <div className="p-6">
          {[1, 2, 3, 4].map((layer) => (
            <div key={layer} className="mb-6">
              <h3 className="text-sm font-semibold text-[#00a8ff] mb-3 uppercase tracking-wide">
                Layer {layer}
              </h3>
              <div className="space-y-2">
                {getLayerSteps(layer).map((step) => (
                  <div
                    key={step.id}
                    onClick={() => setCurrentFlowStep(step.id)}
                    onMouseEnter={() => setHoveredStep(step.id)}
                    onMouseLeave={() => setHoveredStep(null)}
                    className={`relative px-4 py-3 rounded-lg cursor-pointer transition-all duration-300 ${
                      currentFlowStep === step.id
                        ? 'bg-[#00a8ff]/10 text-[#00a8ff] border-l-2 border-[#00a8ff]'
                        : 'text-[#e5e5e5] hover:bg-[#252525]'
                    }`}
                  >
                    <p className={`text-sm font-medium transition-all duration-300 ${
                      hoveredStep === step.id ? 'text-[#00a8ff]' : ''
                    }`}>
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex-1 p-12 overflow-y-auto">
          <div className="max-w-3xl mx-auto">
            <div className="mb-8">
              <div className="inline-block px-3 py-1 bg-[#00a8ff]/10 rounded-full mb-4">
                <span className="text-sm text-[#00a8ff] font-medium">
                  Layer {currentStep.layer} • Step {currentFlowStep + 1} of {flowSteps.length}
                </span>
              </div>
              <h1 className="text-4xl font-bold text-[#e5e5e5] mb-4">{currentStep.label}</h1>
              <p className="text-lg text-[#888] leading-relaxed">{currentStep.description}</p>
            </div>

            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-xl p-8 space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-[#e5e5e5] mb-3">What to do:</h3>
                <ul className="space-y-2 text-[#888]">
                  <li className="flex items-start gap-3">
                    <span className="text-[#00a8ff] mt-1">•</span>
                    <span>Follow the instructions specific to this step</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00a8ff] mt-1">•</span>
                    <span>Complete all required actions before proceeding</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#00a8ff] mt-1">•</span>
                    <span>Ensure all information is accurate and complete</span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[#2a2a2a]">
                <p className="text-sm text-[#666]">
                  Progress through each layer systematically to build and validate your skill profile.
                </p>
              </div>
            </div>
          </div>
        </div>

        {currentFlowStep < flowSteps.length - 1 && (
          <div className="p-6 border-t border-[#2a2a2a] flex justify-end">
            <button
              onClick={handleNext}
              className="group flex items-center gap-2 px-8 py-3 bg-[#00a8ff] text-white rounded-lg font-medium transition-all duration-300 hover:bg-[#0088dd] hover:shadow-[0_0_30px_rgba(0,168,255,0.5)] hover:scale-105"
            >
              <span>Next</span>
              <ChevronRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
