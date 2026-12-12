import { ArrowRight } from 'lucide-react';
export {
  Code2,
  Compass,
  Gauge,
  Globe,
  Handshake,
  Lightbulb,
  Moon,
  Pause,
  PenLine,
  Play,
  PlayCircle,
  Rocket,
  Sparkles,
  Terminal,
  TrendingUp,
} from 'lucide-react';

export function ArrowForwardIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return <ArrowRight className={className} aria-hidden="true" />;
}
