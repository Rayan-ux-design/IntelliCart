import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import PsychologyRounded from '@mui/icons-material/PsychologyRounded';
import TrendingUpRounded from '@mui/icons-material/TrendingUpRounded';
import VerifiedUserRounded from '@mui/icons-material/VerifiedUserRounded';

const onboardingData = [
  {
    icon: PsychologyRounded,
    title: 'Meet Your AI Shopping Copilot',
    description: 'Get personalized recommendations powered by advanced AI that understands your unique shopping preferences and needs.'
  },
  {
    icon: TrendingUpRounded,
    title: 'Build Your IntelliSense',
    description: 'We analyze your preferences, budget, and lifestyle to create a unique shopping profile that gets smarter with every purchase.'
  },
  {
    icon: VerifiedUserRounded,
    title: 'Buy With Confidence',
    description: 'Make informed decisions with AI-powered insights, confidence scores, and return risk predictions for every product.'
  }
];

export function OnboardingScreen() {
  const [currentStep, setCurrentStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      navigate('/genome-setup');
    }
  };

  const handleSkip = () => {
    navigate('/genome-setup');
  };

  const step = onboardingData[currentStep];
  const Icon = step.icon;

  return (
    <div className="h-screen flex flex-col bg-background px-6 py-12">
      <div className="flex justify-end mb-8">
        <button onClick={handleSkip} className="text-text-secondary text-sm hover:text-primary">
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="text-center"
        >
          <div className="mb-12 flex justify-center">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center">
              <Icon sx={{ fontSize: 64, color: '#6c47ff' }} />
            </div>
          </div>

          <h2 className="mb-4 px-4">{step.title}</h2>
          <p className="text-text-secondary text-lg leading-relaxed max-w-sm mx-auto px-4">
            {step.description}
          </p>
        </motion.div>
      </div>

      <div className="space-y-6">
        <div className="flex justify-center gap-2">
          {onboardingData.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentStep ? 'w-8 bg-primary' : 'w-2 bg-muted'
              }`}
            />
          ))}
        </div>

        <Button onClick={handleNext} size="lg" className="w-full">
          {currentStep < onboardingData.length - 1 ? 'Continue' : 'Get Started'}
        </Button>
      </div>
    </div>
  );
}
