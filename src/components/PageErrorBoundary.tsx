import React from 'react';
import { AlertTriangle, Home, RotateCcw } from 'lucide-react';

interface PageErrorBoundaryProps {
  children: React.ReactNode;
  pageLabel?: string;
  onResetToHome?: () => void;
}

interface PageErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class PageErrorBoundary extends React.Component<
  PageErrorBoundaryProps,
  PageErrorBoundaryState
> {
  constructor(props: PageErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): PageErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    console.error('PageErrorBoundary caught an error:', error);
  }

  handleRetry = () => {
    this.setState({ hasError: false, message: '' });
  };

  handleGoHome = () => {
    this.setState({ hasError: false, message: '' });
    if (this.props.onResetToHome) {
      this.props.onResetToHome();
    } else if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen w-full bg-[#0E1225] text-[#DEE1FB] flex items-center justify-center p-6 portfolio-chrome">
          <div className="w-full max-w-md rounded-3xl bg-[#161B2D] border border-[#464555] p-8 text-center shadow-2xl flex flex-col items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-[#FFB4AB]/15 border border-[#FFB4AB]/40 flex items-center justify-center text-[#FFB4AB]">
              <AlertTriangle className="w-6 h-6" aria-hidden="true" />
            </div>
            <div className="flex flex-col gap-2">
              <h1 className="portfolio-chrome-headline text-2xl font-semibold text-[#DEE1FB]">
                {this.props.pageLabel ? `${this.props.pageLabel} hit a snag` : 'View unavailable'}
              </h1>
              <p className="text-sm text-[#C7C4D8] leading-relaxed">
                {this.state.message}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 w-full pt-1">
              <button
                type="button"
                onClick={this.handleRetry}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#C3C0FF] text-[#1D00A5] text-sm font-medium hover:opacity-90 transition-opacity"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Reload View</span>
              </button>
              <button
                type="button"
                onClick={this.handleGoHome}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#25293C] text-[#DEE1FB] border border-[#464555] text-sm hover:border-[#6CD3F7] transition-colors"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Return to Lobby</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
