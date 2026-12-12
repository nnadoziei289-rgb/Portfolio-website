import React, { useEffect, useState } from 'react';
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  FileCheck2,
  KeyRound,
  Lock,
  Menu,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { FUNNELMINT_IMAGES } from '../data/portfolio';

interface FunnelMintPageProps {
  onToast: (message: string) => void;
  onOverlayChange: (open: boolean) => void;
}

type UseCaseKey = 'growth' | 'revops' | 'engineering';
type BillingMode = 'monthly' | 'annual';
type ModalMode = 'trial' | 'demo' | 'signin';

const USE_CASES: Record<
  UseCaseKey,
  {
    label: string;
    heading: string;
    body: string;
    metricValue: string;
    metricLabel: string;
    highlights: string[];
  }
> = {
  growth: {
    label: 'Growth',
    heading: 'Pinpoint activation drop-offs in real time',
    body: 'Correlate onboarding friction directly with 90-day net dollar retention—no SQL bottleneck required.',
    metricValue: '+28%',
    metricLabel: 'Median trial-to-paid lift in 60 days',
    highlights: [
      'Instant cohort funnels filtered by acquisition channel and plan',
      'Experiment lift tracking tied directly to billed Stripe revenue',
      'Automated anomaly alerts before campaign spend leaks',
    ],
  },
  revops: {
    label: 'RevOps',
    heading: 'Unify product usage with expansion revenue',
    body: 'Trigger automated PQL alerts in Salesforce and Slack the moment an account crosses seat or API thresholds.',
    metricValue: '3.4×',
    metricLabel: 'Faster enterprise expansion outreach',
    highlights: [
      'Bi-directional CRM identity stitching across workspaces and domains',
      'Multi-touch attribution spanning marketing, docs, and in-app upgrades',
      'Forecast-ready consumption scoring refreshed every minute',
    ],
  },
  engineering: {
    label: 'Engineering',
    heading: 'Typed schemas with zero pipeline maintenance',
    body: 'Generate TypeScript SDKs directly from your event contract and catch breaking payload changes in CI.',
    metricValue: '12.4ms',
    metricLabel: 'Global p99 edge ingestion overhead',
    highlights: [
      'Zero-dependency 3.1 KB browser beacon with automatic retry queuing',
      'Idempotent webhook replay and deterministic schema validation',
      'Direct Parquet delivery to Snowflake, BigQuery, and S3 Iceberg',
    ],
  },
};

export function FunnelMintPage({ onToast, onOverlayChange }: FunnelMintPageProps) {
  const [useCase, setUseCase] = useState<UseCaseKey>('growth');
  const [billing, setBilling] = useState<BillingMode>('annual');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('trial');
  const [selectedTier, setSelectedTier] = useState('Scale');
  const [workEmail, setWorkEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const hasOverlay = modalOpen || mobileMenuOpen;

  useEffect(() => {
    onOverlayChange(hasOverlay);
    return () => onOverlayChange(false);
  }, [hasOverlay, onOverlayChange]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (modalOpen) {
        e.stopPropagation();
        setModalOpen(false);
      } else if (mobileMenuOpen) {
        e.stopPropagation();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [modalOpen, mobileMenuOpen]);

  const openModal = (mode: ModalMode, tier = 'Scale') => {
    setModalMode(mode);
    setSelectedTier(tier);
    setSubmitted(false);
    setMobileMenuOpen(false);
    setModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const toastText =
      modalMode === 'demo'
        ? `Architecture demo requested for ${workEmail}.`
        : modalMode === 'signin'
          ? `Magic sign-in link dispatched to ${workEmail}.`
          : `${selectedTier} trial workspace provisioned for ${workEmail}.`;
    onToast(toastText);
  };

  const activeCase = USE_CASES[useCase];
  const isAnnual = billing === 'annual';

  const modalTitle =
    modalMode === 'demo'
      ? 'Book a Live Demo'
      : modalMode === 'signin'
        ? 'Sign in to FunnelMint'
        : 'Start your 14-day FunnelMint trial';

  const modalButtonLabel =
    modalMode === 'demo'
      ? 'Request Live Demo'
      : modalMode === 'signin'
        ? 'Send Sign-In Link'
        : 'Create Workspace';

  return (
    <div
      data-theme="funnelmint"
      className="min-h-screen w-full overflow-x-clip bg-[#0D1513] text-[#DCE4E1] selection:bg-[#49FCDE] selection:text-[#00382F] flex flex-col pb-24"
    >
      {/* Sticky Navigation */}
      <header className="sticky top-0 z-40 w-full bg-[#0D1513]/90 backdrop-blur-md border-b border-[#3B4A46]">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <a href="#fm-top" className="inline-flex items-center gap-2 rounded shrink-0">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect
                x="2"
                y="2"
                width="24"
                height="24"
                rx="6"
                fill="#151D1B"
                stroke="#49FCDE"
                strokeWidth="1.5"
              />
              <path d="M7 9H21L16 15V20L12 18.5V15L7 9Z" fill="#49FCDE" />
            </svg>
            <span className="t-headline text-[20px] font-semibold text-[#DCE4E1] tracking-tight whitespace-nowrap">
              FunnelMint
            </span>
          </a>

          <nav aria-label="FunnelMint navigation" className="hidden lg:flex items-center gap-2">
            <a
              href="#architecture"
              className="px-3.5 py-2 min-h-[40px] inline-flex items-center rounded-full t-label text-[14px] font-semibold text-[#E8F0ED] hover:text-[#49FCDE] hover:bg-white/8 transition-colors whitespace-nowrap"
            >
              Architecture
            </a>
            <a
              href="#security"
              className="px-3.5 py-2 min-h-[40px] inline-flex items-center rounded-full t-label text-[14px] font-semibold text-[#E8F0ED] hover:text-[#49FCDE] hover:bg-white/8 transition-colors whitespace-nowrap"
            >
              Security
            </a>
            <a
              href="#use-cases"
              className="px-3.5 py-2 min-h-[40px] inline-flex items-center rounded-full t-label text-[14px] font-semibold text-[#E8F0ED] hover:text-[#49FCDE] hover:bg-white/8 transition-colors whitespace-nowrap"
            >
              Use Cases
            </a>
            <a
              href="#compare"
              className="px-3.5 py-2 min-h-[40px] inline-flex items-center rounded-full t-label text-[14px] font-semibold text-[#E8F0ED] hover:text-[#49FCDE] hover:bg-white/8 transition-colors whitespace-nowrap"
            >
              Pricing
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => openModal('signin')}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-full bg-[#151D1B] border border-[#49FCDE]/40 text-[#E8F0ED] hover:border-[#49FCDE] hover:text-white t-label text-[14px] font-semibold transition-colors whitespace-nowrap"
            >
              <Lock className="w-4 h-4 shrink-0 text-[#49FCDE]" aria-hidden="true" />
              <span>Sign In</span>
            </button>
            <button
              type="button"
              onClick={() => openModal('trial', 'Scale')}
              className="inline-flex items-center justify-center px-5 py-2 min-h-[40px] rounded-full bg-[#49FCDE] text-[#00382F] t-label text-[14px] font-semibold hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap shadow-sm"
            >
              Start Trial
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#151D1B] border border-[#3B4A46] text-[#DCE4E1]"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#3B4A46] bg-[#151D1B]/98 px-6 py-3 flex flex-col gap-1 panel-fade-up">
            {[
              { href: '#architecture', label: 'Architecture' },
              { href: '#security', label: 'Security' },
              { href: '#use-cases', label: 'Use Cases' },
              { href: '#compare', label: 'Pricing' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3.5 py-2.5 min-h-[42px] flex items-center rounded-lg t-label text-[14px] font-semibold text-[#E8F0ED] hover:text-[#49FCDE] hover:bg-[#19211F]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => openModal('signin')}
              className="text-left px-3.5 py-2.5 min-h-[42px] rounded-lg t-label text-[14px] font-semibold text-[#49FCDE] hover:bg-[#19211F]"
            >
              Sign In
            </button>
          </div>
        )}
      </header>

      <main id="fm-top" className="flex-1 page-enter">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-12 lg:py-20 border-b border-[#3B4A46]">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#151D1B] border border-[#3B4A46] w-fit">
                  <span className="w-2 h-2 rounded-full bg-[#2EE59D]" aria-hidden="true" />
                  <span className="t-mono text-[12px] text-[#BACAC5]">
                    v4.2 Edge Engine · &lt;14ms p99 Ingest
                  </span>
                </div>

                <h1 className="t-display text-[36px] leading-[42px] md:text-[56px] md:leading-[62px] font-bold tracking-[-0.025em] text-[#DCE4E1] text-balance">
                  Revenue intelligence built for{' '}
                  <span className="text-[#49FCDE]">sub-second</span> scale.
                </h1>

                <p className="t-body text-[17px] md:text-[18px] leading-[28px] text-[#BACAC5] max-w-prose text-pretty">
                  FunnelMint captures every product event, attribution hop, and billing signal
                  across 38 edge PoPs—without adding blocking scripts or warehouse lag.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openModal('trial', 'Scale')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] rounded-full bg-[#49FCDE] text-[#00382F] t-label text-[14px] font-semibold hover:opacity-95 active:scale-[0.98] transition-all whitespace-nowrap"
                  >
                    <Zap className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Start Free Trial</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => openModal('demo', 'Enterprise')}
                    className="inline-flex items-center justify-center px-6 py-3 min-h-[46px] rounded-full bg-[#242C29] text-white border border-[#566C65] hover:border-[#49FCDE] t-label text-[14px] font-semibold hover:bg-[#2E3634] transition-colors whitespace-nowrap"
                  >
                    Book a Demo
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-3xl overflow-hidden border border-[#3B4A46] bg-[#08100E]">
                  <div className="aspect-[4/3] w-full overflow-hidden">
                    <MediaImage
                      src={FUNNELMINT_IMAGES.hero}
                      alt="FunnelMint 3D dark-glass telemetry layers and event stream prism"
                      fallbackTitle="Live Edge Stream"
                      fallbackTone="mint"
                      priority
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="m-4 p-4 rounded-2xl bg-[#19211F]/92 border border-[#3B4A46] flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BadgeCheck className="w-5 h-5 text-[#2EE59D] shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="t-label text-[14px] font-semibold text-[#DCE4E1]">
                          Live Edge Stream
                        </p>
                        <p className="t-mono text-[12px] text-[#BACAC5] truncate">
                          US-East · EU-Central · AP-South
                        </p>
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="t-mono text-[14px] text-[#49FCDE]">12.4ms</p>
                      <p className="t-label text-[11px] text-[#BACAC5]">p99 Latency</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Proof Metrics Strip */}
            <div className="mt-12 pt-8 border-t border-[#3B4A46] grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-1 md:border-r md:border-[#3B4A46] md:pr-6">
                <span className="t-headline text-[32px] md:text-[40px] font-bold text-[#DCE4E1] tabular-nums">
                  14.2B+
                </span>
                <span className="t-label text-[14px] font-semibold text-[#49FCDE]">
                  Monthly Events Processed
                </span>
              </div>
              <div className="flex flex-col gap-1 md:border-r md:border-[#3B4A46] md:pr-6">
                <span className="t-headline text-[32px] md:text-[40px] font-bold text-[#DCE4E1] tabular-nums">
                  99.99%
                </span>
                <span className="t-label text-[14px] font-semibold text-[#49FCDE]">
                  Verified Uptime SLA
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="t-headline text-[32px] md:text-[40px] font-bold text-[#DCE4E1] tabular-nums">
                  420+
                </span>
                <span className="t-label text-[14px] font-semibold text-[#49FCDE]">
                  Enterprise Engineering Teams
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Scalability & Architecture Section */}
        <section
          id="architecture"
          className="py-12 lg:py-20 border-b border-[#3B4A46] scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="max-w-2xl mb-8">
              <h2 className="t-headline text-[28px] md:text-[40px] leading-[1.15] font-bold text-[#DCE4E1] text-balance mb-2">
                Engineered for high-throughput attribution.
              </h2>
              <p className="t-body text-[17px] leading-[27px] text-[#BACAC5] text-pretty">
                Inspect how FunnelMint ingests, deduplicates, and syncs millions of concurrent
                funnel events without dropping a single conversion.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#3B4A46] bg-[#08100E]">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <MediaImage
                    src={FUNNELMINT_IMAGES.pipeline}
                    alt="FunnelMint distributed edge pipeline architecture diagram"
                    fallbackTitle="Distributed Edge Pipeline"
                    fallbackTone="mint"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="p-6 rounded-2xl bg-[#19211F] border border-[#3B4A46]">
                  <p className="t-mono text-[12px] text-[#49FCDE] mb-1">01 · ZERO-COPY INGEST</p>
                  <h3 className="t-headline text-[20px] font-semibold text-[#DCE4E1] mb-1.5">
                    Deterministic Event Deduplication
                  </h3>
                  <p className="t-body text-[15px] leading-[24px] text-[#BACAC5]">
                    Idempotency keys resolve at the edge in under 4ms, guaranteeing exact revenue
                    attribution across client and webhook streams.
                  </p>
                </div>
                <div className="p-6 rounded-2xl bg-[#19211F] border border-[#3B4A46]">
                  <p className="t-mono text-[12px] text-[#49FCDE] mb-1">
                    02 · STREAMING WAREHOUSE SYNC
                  </p>
                  <h3 className="t-headline text-[20px] font-semibold text-[#DCE4E1] mb-1.5">
                    Sub-Minute Snowflake &amp; BigQuery
                  </h3>
                  <p className="t-body text-[15px] leading-[24px] text-[#BACAC5]">
                    Micro-batched Parquet partitions stream directly to your warehouse with
                    automatic schema evolution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Security & Governance Section */}
        <section
          id="security"
          className="py-12 lg:py-20 border-b border-[#3B4A46] bg-[#08100E]/45 scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="t-headline text-[28px] md:text-[40px] leading-[1.15] font-bold text-[#DCE4E1] mb-8">
              Enterprise security built into every hop.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <article className="p-6 rounded-2xl bg-[#19211F] border border-[#3B4A46] flex flex-col gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#49FCDE]" aria-hidden="true" />
                <h3 className="t-headline text-[19px] font-semibold text-[#DCE4E1]">
                  SOC 2 Type II &amp; ISO 27001
                </h3>
                <p className="t-body text-[13px] leading-[20px] text-[#BACAC5]">
                  Continuous third-party audits and automated compliance posture checks.
                </p>
              </article>
              <article className="p-6 rounded-2xl bg-[#19211F] border border-[#3B4A46] flex flex-col gap-2.5">
                <Lock className="w-6 h-6 text-[#49FCDE]" aria-hidden="true" />
                <h3 className="t-headline text-[19px] font-semibold text-[#DCE4E1]">
                  TLS 1.3 &amp; AES-256
                </h3>
                <p className="t-body text-[13px] leading-[20px] text-[#BACAC5]">
                  Customer-managed KMS keys with strict regional data residency.
                </p>
              </article>
              <article className="p-6 rounded-2xl bg-[#19211F] border border-[#3B4A46] flex flex-col gap-2.5">
                <KeyRound className="w-6 h-6 text-[#49FCDE]" aria-hidden="true" />
                <h3 className="t-headline text-[19px] font-semibold text-[#DCE4E1]">
                  SAML 2.0 SSO &amp; RBAC
                </h3>
                <p className="t-body text-[13px] leading-[20px] text-[#BACAC5]">
                  Okta, Azure AD, and granular row-level revenue permissions.
                </p>
              </article>
              <article className="p-6 rounded-2xl bg-[#19211F] border border-[#3B4A46] flex flex-col gap-2.5">
                <FileCheck2 className="w-6 h-6 text-[#49FCDE]" aria-hidden="true" />
                <h3 className="t-headline text-[19px] font-semibold text-[#DCE4E1]">
                  Edge PII Redaction
                </h3>
                <p className="t-body text-[13px] leading-[20px] text-[#BACAC5]">
                  Automatic hashing and stripping of sensitive fields before storage.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* Interactive Use Cases Tabs */}
        <section id="use-cases" className="py-12 lg:py-20 border-b border-[#3B4A46] scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <h2 className="t-headline text-[28px] md:text-[40px] leading-[1.15] font-bold text-[#DCE4E1] mb-6">
              Built for every revenue team.
            </h2>

            <div
              role="tablist"
              aria-label="FunnelMint use cases"
              className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-full bg-[#19211F] border border-[#3B4A46] mb-6"
            >
              {(['growth', 'revops', 'engineering'] as UseCaseKey[]).map((key) => {
                const active = useCase === key;
                return (
                  <button
                    key={key}
                    id={`tab-${key}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls={`panel-${key}`}
                    onClick={() => setUseCase(key)}
                    className={`px-5 py-2 min-h-[38px] rounded-full t-label text-[14px] font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#49FCDE] text-[#00382F]'
                        : 'text-[#BACAC5] hover:text-[#DCE4E1]'
                    }`}
                  >
                    {USE_CASES[key].label}
                  </button>
                );
              })}
            </div>

            <div
              key={useCase}
              id={`panel-${useCase}`}
              role="tabpanel"
              aria-labelledby={`tab-${useCase}`}
              className="panel-fade-up p-6 md:p-8 rounded-3xl bg-[#19211F] border border-[#3B4A46] grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 flex flex-col gap-3">
                <h3 className="t-headline text-[24px] font-semibold text-[#DCE4E1]">
                  {activeCase.heading}
                </h3>
                <p className="t-body text-[17px] leading-[27px] text-[#BACAC5] max-w-prose">
                  {activeCase.body}
                </p>
                <ul className="mt-2 flex flex-col gap-2">
                  {activeCase.highlights.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 t-body text-[14px] text-[#DCE4E1]/90"
                    >
                      <Check
                        className="w-4 h-4 text-[#49FCDE] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-4 p-6 rounded-2xl bg-[#151D1B] border border-[#3B4A46] flex flex-col gap-1">
                <span className="t-mono text-[38px] font-semibold text-[#49FCDE] leading-none">
                  {activeCase.metricValue}
                </span>
                <span className="t-body text-[14px] text-[#BACAC5] mt-2">
                  {activeCase.metricLabel}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Plan & Feature Comparison */}
        <section id="compare" className="py-12 lg:py-20 scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <h2 className="t-headline text-[28px] md:text-[40px] leading-[1.15] font-bold text-[#DCE4E1]">
                  Transparent scale pricing.
                </h2>
                <p className="t-body text-[17px] text-[#BACAC5] mt-1">
                  Predictable volume tiers with full enterprise security.
                </p>
              </div>
              <div
                role="group"
                aria-label="Billing interval"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-[#19211F] border border-[#3B4A46] w-fit"
              >
                <button
                  type="button"
                  aria-pressed={!isAnnual}
                  onClick={() => setBilling('monthly')}
                  className={`px-4 py-1.5 min-h-[36px] rounded-full t-label text-[12px] font-semibold transition-colors whitespace-nowrap ${
                    !isAnnual ? 'bg-[#49FCDE] text-[#00382F]' : 'text-[#BACAC5] hover:text-[#DCE4E1]'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  aria-pressed={isAnnual}
                  onClick={() => setBilling('annual')}
                  className={`px-4 py-1.5 min-h-[36px] rounded-full t-label text-[12px] font-semibold transition-colors whitespace-nowrap ${
                    isAnnual ? 'bg-[#49FCDE] text-[#00382F]' : 'text-[#BACAC5] hover:text-[#DCE4E1]'
                  }`}
                >
                  Annual (Save 20%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
              <article className="p-7 rounded-3xl bg-[#19211F] border border-[#3B4A46] flex flex-col justify-between gap-6">
                <div>
                  <h3 className="t-headline text-[20px] font-semibold text-[#DCE4E1]">Starter</h3>
                  <p className="t-headline text-[40px] font-bold text-[#DCE4E1] tabular-nums my-2">
                    {isAnnual ? '$190' : '$240'}
                    <span className="text-[15px] font-normal text-[#BACAC5]">/mo</span>
                  </p>
                  <p className="t-mono text-[12px] text-[#98D2C4] mb-4">
                    {isAnnual ? 'Billed $2,280 annually' : 'Billed monthly, cancel anytime'}
                  </p>
                  <ul className="flex flex-col gap-2 t-body text-[15px] text-[#BACAC5]">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>Up to 5M monthly events</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>30-day live funnel replay</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>Typed TypeScript &amp; React SDKs</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('trial', 'Starter')}
                  className="w-full py-2.5 min-h-[44px] px-4 rounded-full bg-[#242C29] text-[#DCE4E1] border border-[#3B4A46] t-label text-[14px] font-semibold hover:border-[#49FCDE] transition-colors"
                >
                  Start Starter Trial
                </button>
              </article>

              <article className="p-7 rounded-3xl bg-[#242C29] border-2 border-[#49FCDE] flex flex-col justify-between gap-6">
                <div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#49FCDE] text-[#00382F] t-label text-[12px] font-semibold mb-2">
                    Most Popular
                  </span>
                  <h3 className="t-headline text-[20px] font-semibold text-[#49FCDE]">Scale</h3>
                  <p className="t-headline text-[40px] font-bold text-[#DCE4E1] tabular-nums my-2">
                    {isAnnual ? '$590' : '$740'}
                    <span className="text-[15px] font-normal text-[#BACAC5]">/mo</span>
                  </p>
                  <p className="t-mono text-[12px] text-[#98D2C4] mb-4">
                    {isAnnual ? 'Billed $7,080 annually' : 'Billed monthly, cancel anytime'}
                  </p>
                  <ul className="flex flex-col gap-2 t-body text-[15px] text-[#BACAC5]">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>Up to 50M monthly events</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>Sub-minute Snowflake &amp; BigQuery sync</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>Multi-touch attribution &amp; PQL alerts</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('trial', 'Scale')}
                  className="w-full py-2.5 min-h-[44px] px-4 rounded-full bg-[#49FCDE] text-[#00382F] t-label text-[14px] font-semibold hover:opacity-90 transition-opacity"
                >
                  Start Scale Trial
                </button>
              </article>

              <article className="p-7 rounded-3xl bg-[#19211F] border border-[#3B4A46] flex flex-col justify-between gap-6">
                <div>
                  <h3 className="t-headline text-[20px] font-semibold text-[#DCE4E1]">Enterprise</h3>
                  <p className="t-headline text-[40px] font-bold text-[#DCE4E1] my-2">Custom</p>
                  <p className="t-mono text-[12px] text-[#98D2C4] mb-4">
                    Volume commitments &amp; dedicated cluster
                  </p>
                  <ul className="flex flex-col gap-2 t-body text-[15px] text-[#BACAC5]">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>Unlimited edge ingest &amp; 99.99% SLA</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>SAML 2.0 SSO, RBAC &amp; BYO KMS</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#49FCDE] shrink-0" aria-hidden="true" />
                      <span>Dedicated solutions architect</span>
                    </li>
                  </ul>
                </div>
                <button
                  type="button"
                  onClick={() => openModal('demo', 'Enterprise')}
                  className="w-full py-2.5 min-h-[44px] px-4 rounded-full bg-[#242C29] text-white border border-[#566C65] t-label text-[14px] font-semibold hover:border-[#49FCDE] transition-colors"
                >
                  Book a Demo
                </button>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#3B4A46] py-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="t-body text-[14px] text-[#BACAC5]">
            <span className="t-headline font-semibold text-[#DCE4E1]">FunnelMint</span> · San
            Francisco &amp; Dublin · security@funnelmint.io
          </p>
          <div className="flex flex-wrap items-center gap-5 t-label text-[13px] font-semibold text-[#BACAC5]">
            <a href="#architecture" className="hover:text-[#49FCDE]">
              Architecture
            </a>
            <a href="#security" className="hover:text-[#49FCDE]">
              Security
            </a>
            <button type="button" onClick={() => openModal('demo', 'Enterprise')} className="hover:text-[#49FCDE]">
              Contact Sales
            </button>
          </div>
        </div>
      </footer>

      {/* Trial / Demo / Sign In Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="trial-modal-title"
          onClick={() => setModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#08100E]/85 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-[#19211F] border border-[#3B4A46] shadow-2xl overflow-hidden panel-fade-up"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#3B4A46]">
              <h2
                id="trial-modal-title"
                className="t-headline text-[20px] font-semibold text-[#DCE4E1]"
              >
                {modalTitle}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-full bg-[#242C29] text-[#DCE4E1] flex items-center justify-center hover:bg-[#2E3634]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center flex flex-col items-center gap-4">
                <CheckCircle2 className="w-11 h-11 text-[#2EE59D]" aria-hidden="true" />
                <p className="t-headline text-[20px] font-semibold text-[#DCE4E1]">
                  {modalMode === 'demo'
                    ? 'Demo Request Received'
                    : modalMode === 'signin'
                      ? 'Check Your Inbox'
                      : 'Workspace Provisioned'}
                </p>
                <p className="t-body text-[14px] text-[#BACAC5]">
                  {modalMode === 'demo'
                    ? `An architecture lead will propose times for ${workEmail} within one business day.`
                    : modalMode === 'signin'
                      ? `We sent a single-use SSO verification link to ${workEmail}.`
                      : `Your ${selectedTier} edge ingest key and onboarding checklist have been sent to ${workEmail}.`}
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2 min-h-[40px] rounded-full bg-[#49FCDE] text-[#00382F] t-label text-[13px] font-semibold"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="t-label text-[12px] font-semibold text-[#BACAC5]">
                    Work Email
                  </span>
                  <input
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="rounded-lg bg-[#151D1B] border border-[#3B4A46] text-[#DCE4E1] placeholder:text-[#84948F] px-3.5 py-2.5 text-[14px] focus:border-[#49FCDE] focus:outline-none"
                  />
                </label>

                {modalMode !== 'signin' && (
                  <>
                    <label className="flex flex-col gap-1.5">
                      <span className="t-label text-[12px] font-semibold text-[#BACAC5]">
                        Company
                      </span>
                      <input
                        type="text"
                        required
                        value={companyName}
                        onChange={(e) => setCompanyName(e.target.value)}
                        placeholder="Northstar Labs"
                        className="rounded-lg bg-[#151D1B] border border-[#3B4A46] text-[#DCE4E1] placeholder:text-[#84948F] px-3.5 py-2.5 text-[14px] focus:border-[#49FCDE] focus:outline-none"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="t-label text-[12px] font-semibold text-[#BACAC5]">
                        Selected Plan
                      </span>
                      <select
                        value={selectedTier}
                        onChange={(e) => setSelectedTier(e.target.value)}
                        className="rounded-lg bg-[#151D1B] border border-[#3B4A46] text-[#49FCDE] px-3.5 py-2.5 text-[14px] focus:border-[#49FCDE] focus:outline-none"
                      >
                        <option value="Starter">Starter ({isAnnual ? '$190/mo' : '$240/mo'})</option>
                        <option value="Scale">Scale ({isAnnual ? '$590/mo' : '$740/mo'})</option>
                        <option value="Enterprise">Enterprise (Custom SLA)</option>
                      </select>
                    </label>
                  </>
                )}

                <button
                  type="submit"
                  className="w-full py-2.5 min-h-[44px] rounded-full bg-[#49FCDE] text-[#00382F] t-label text-[14px] font-semibold hover:opacity-90 transition-opacity"
                >
                  {modalButtonLabel}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
