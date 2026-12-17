import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  RefreshCw,
  Camera,
  Dumbbell,
  Shirt,
  Scissors,
  Sparkles,
  Target,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
} from 'lucide-react';
import { Container } from '../components/ui/Container';
import { ButtonLink, Button } from '../components/ui/Button';
import { useAudit } from '../context/AuditContext';
import type { PlanModule } from '../types';

function scoreTone(score: number) {
  if (score >= 78) return { label: 'Strong', color: '#6F8A7A', bg: '#EDF3EF' };
  if (score >= 60) return { label: 'Solid base', color: '#A07C52', bg: '#F7F1EA' };
  return { label: 'High upside', color: '#B96B5E', bg: '#F8EEEC' };
}

function priorityTone(priority: 'high' | 'medium' | 'low') {
  if (priority === 'high') return { label: 'High priority', className: 'bg-[#F8EEEC] text-[#A85D52] border-[#ECDDD9]' };
  if (priority === 'medium') return { label: 'Medium priority', className: 'bg-[#F7F1EA] text-[#8A6848] border-[#EAE0D4]' };
  return { label: 'Looking good', className: 'bg-[#EDF3EF] text-[#5F7D6C] border-[#DCE8E1]' };
}

function ScoreRing({ score, size = 132 }: { score: number; size?: number }) {
  const stroke = 8;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (score / 100) * c;
  const tone = scoreTone(score);
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E8E4DE" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={tone.color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-serif text-[44px] leading-none tracking-[-0.03em] text-[#1C1917]">{score}</span>
        <span className="mt-1 text-[11px] tracking-[0.12em] uppercase text-[#7A7673]">/ 100</span>
      </div>
    </div>
  );
}

function ModuleIcon({ id }: { id: string }) {
  const props = { size: 20, strokeWidth: 1.6 } as const;
  if (id === 'profile') return <Camera {...props} />;
  if (id === 'fitness') return <Dumbbell {...props} />;
  if (id === 'style') return <Shirt {...props} />;
  if (id === 'grooming') return <Scissors {...props} />;
  return <Sparkles {...props} />;
}

function ModuleCard({ module }: { module: PlanModule }) {
  const tone = scoreTone(module.score);
  const pr = priorityTone(module.priority);
  return (
    <div className="rounded-[18px] border border-[#DDD9D3] bg-[#FCFCFA] p-6 md:p-7">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-4">
          <div className="h-11 w-11 rounded-[10px] bg-[#F2EFEB] border border-[#E6E2DC] flex items-center justify-center text-[#4D4A47] flex-shrink-0">
            <ModuleIcon id={module.id} />
          </div>
          <div>
            <h3 className="text-[22px] md:text-[24px] font-medium tracking-[-0.01em] text-[#1C1917] leading-tight">{module.title}</h3>
            <p className="mt-2 text-[14px] leading-7 text-[#5C5856] max-w-[560px]">{module.summary}</p>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="font-serif text-[30px] leading-none tracking-[-0.02em]" style={{ color: tone.color }}>{module.score}</p>
          <p className="mt-1 text-[11px] text-[#7A7673]">score</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <span className={`inline-flex items-center px-3 py-1.5 rounded-full border text-[11px] tracking-[0.04em] ${pr.className}`}>
          {pr.label}
        </span>
        <span className="inline-flex items-center gap-2 text-[12px] text-[#6A6663]">
          <Clock size={13} />
          Weekly focus: <span className="text-[#3D3A38]">{module.weeklyFocus}</span>
        </span>
      </div>

      <div className="space-y-3">
        {module.actions.map((action, i) => (
          <div key={action.title} className="flex gap-4 p-4 rounded-[12px] bg-[#F7F6F3] border border-[#EBE8E2]">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white border border-[#DDD9D3] text-[11px] font-medium text-[#5C5856] flex-shrink-0 mt-0.5">
              {i + 1}
            </span>
            <div>
              <p className="text-[14px] font-medium text-[#1C1917] mb-1">{action.title}</p>
              <p className="text-[13px] leading-6 text-[#5C5856]">{action.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Dashboard() {
  const { data, result, resetAudit, loadSampleAudit } = useAudit();
  const navigate = useNavigate();

  if (!result) {
    return (
      <div className="bg-[#F7F6F3] min-h-[calc(100vh-72px)]">
        <Container className="py-16 md:py-24">
          <div className="max-w-[720px] mx-auto text-center">
            <p className="section-label justify-center mb-6">Your plan</p>
            <h1 className="font-serif text-[48px] md:text-[72px] leading-[0.95] tracking-[-0.04em] text-[#1C1917] mb-6">
              Your plan starts
              <span className="block text-[#6A6663] italic">with an honest audit.</span>
            </h1>
            <p className="text-[18px] leading-8 text-[#5C5856] max-w-[520px] mx-auto mb-10">
              Take 10 minutes to answer a few questions. We&apos;ll flag your blind spots and build a tailored plan across fitness, style, grooming, hobbies, and growth.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <ButtonLink to="/audit" size="lg" variant="primary">
                Start your audit
                <ArrowRight size={16} />
              </ButtonLink>
              <Button
                size="lg"
                variant="outline"
                onClick={() => {
                  loadSampleAudit();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                View a sample plan
              </Button>
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3 max-w-[980px] mx-auto">
            {[
              { icon: Target, title: 'Spot blind spots', text: 'See the things that are quietly holding you back.' },
              { icon: TrendingUp, title: 'Get a real plan', text: 'Tailored actions across the areas that matter most.' },
              { icon: CheckCircle2, title: 'Take the next step', text: 'A simple weekly focus so you know what to do first.' },
            ].map((item) => (
              <div key={item.title} className="rounded-[16px] border border-[#DDD9D3] bg-[#FCFCFA] p-6">
                <item.icon size={22} strokeWidth={1.5} className="text-[#6F8A7A] mb-4" />
                <p className="text-[18px] font-medium text-[#1C1917] mb-2">{item.title}</p>
                <p className="text-[14px] leading-7 text-[#5C5856]">{item.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </div>
    );
  }

  const overallTone = scoreTone(result.overallScore);
  const topModules = [...result.modules].sort((a, b) => a.score - b.score).slice(0, 2);

  return (
    <div className="bg-[#F7F6F3] min-h-[calc(100vh-72px)]">
      <Container className="py-8 md:py-12">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-10">
          <div>
            <p className="section-label mb-5">Your personal plan</p>
            <h1 className="font-serif text-[42px] sm:text-[56px] md:text-[68px] leading-[0.96] tracking-[-0.04em] text-[#1C1917] max-w-[820px]">
              {result.headline}
            </h1>
            <p className="mt-5 max-w-[680px] text-[17px] leading-8 text-[#5C5856]">
              {result.summary}
            </p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Button variant="outline" size="md" onClick={() => navigate('/audit')}>
              <RefreshCw size={15} />
              Retake audit
            </Button>
          </div>
        </div>

        {/* Overview grid */}
        <div className="grid gap-5 lg:grid-cols-[340px_1fr] mb-5">
          <div className="rounded-[20px] border border-[#DDD9D3] bg-[#FCFCFA] p-7 flex flex-col items-center text-center">
            <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A7673] mb-6">Overall signal</p>
            <ScoreRing score={result.overallScore} />
            <div className="mt-5 inline-flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ backgroundColor: overallTone.bg }}>
              <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: overallTone.color }} />
              <span className="text-[13px] font-medium" style={{ color: overallTone.color }}>{overallTone.label}</span>
            </div>
            <p className="mt-5 text-[14px] leading-7 text-[#5C5856] max-w-[260px]">
              Based on your profile, appearance, and lifestyle answers.
            </p>
          </div>

          <div className="rounded-[20px] border border-[#DDD9D3] bg-[#FCFCFA] p-7">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A7673] mb-2">Score breakdown</p>
                <h2 className="text-[24px] font-medium tracking-[-0.01em] text-[#1C1917]">Where you stand</h2>
              </div>
              <p className="text-[13px] text-[#7A7673]">Updated {new Date(data.completedAt || Date.now()).toLocaleDateString()}</p>
            </div>
            <div className="space-y-6">
              {[
                { label: 'Dating profile', score: result.profileScore, note: 'Photos, bio, and first-impression signals', icon: Camera },
                { label: 'Appearance & style', score: result.appearanceScore, note: 'Fitness, grooming, hair, and clothing', icon: Shirt },
                { label: 'Lifestyle & growth', score: result.lifestyleScore, note: 'Confidence, hobbies, and personal direction', icon: Sparkles },
              ].map((row) => {
                const tone = scoreTone(row.score);
                return (
                  <div key={row.label}>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <div className="flex items-center gap-3">
                        <row.icon size={16} strokeWidth={1.6} className="text-[#6A6663]" />
                        <span className="text-[15px] text-[#1C1917]">{row.label}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[12px]" style={{ color: tone.color }}>{tone.label}</span>
                        <span className="text-[14px] font-medium text-[#1C1917] tabular-nums w-8 text-right">{row.score}</span>
                      </div>
                    </div>
                    <div className="h-[6px] rounded-full bg-[#EBE8E2] overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${row.score}%`, backgroundColor: tone.color }} />
                    </div>
                    <p className="mt-2 text-[12px] text-[#7A7673]">{row.note}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Blind spots + weekly focus */}
        <div className="grid gap-5 lg:grid-cols-[1fr_1fr] mb-10">
          <div className="rounded-[20px] border border-[#DDD9D3] bg-[#FCFCFA] p-7">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-[8px] bg-[#F8EEEC] text-[#B96B5E] flex items-center justify-center">
                <AlertTriangle size={17} />
              </div>
              <div>
                <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A7673]">Blind spots</p>
                <h2 className="text-[24px] font-medium tracking-[-0.01em] text-[#1C1917]">What to fix first</h2>
              </div>
            </div>
            <p className="text-[14px] leading-7 text-[#5C5856] mb-6 mt-3">
              These are the highest-leverage things holding you back right now.
            </p>
            <div className="space-y-4">
              {result.blindSpots.map((spot, i) => {
                const pr = priorityTone(spot.priority);
                return (
                  <div key={spot.id} className="p-4 rounded-[12px] border border-[#EBE8E2] bg-[#FAFAF8]">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-start gap-3">
                        <span className="text-[12px] font-medium text-[#A7A29B] mt-0.5 tabular-nums">0{i + 1}</span>
                        <div>
                          <p className="text-[15px] font-medium text-[#1C1917] leading-snug">{spot.title}</p>
                          <p className="text-[12px] text-[#7A7673] mt-0.5">{spot.area}</p>
                        </div>
                      </div>
                      <span className={`hidden sm:inline-flex px-2.5 py-1 rounded-full border text-[10px] tracking-[0.04em] whitespace-nowrap ${pr.className}`}>
                        {spot.priority === 'high' ? 'High' : spot.priority === 'medium' ? 'Medium' : 'Low'}
                      </span>
                    </div>
                    <p className="text-[13px] leading-6 text-[#5C5856] pl-7">{spot.detail}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-[20px] border border-[#DDD9D3] bg-[#FCFCFA] p-7">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-[8px] bg-[#EDF3EF] text-[#6F8A7A] flex items-center justify-center">
                <Target size={17} />
              </div>
              <div>
                <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A7673]">This week</p>
                <h2 className="text-[24px] font-medium tracking-[-0.01em] text-[#1C1917]">Your next best moves</h2>
              </div>
            </div>
            <p className="text-[14px] leading-7 text-[#5C5856] mb-6 mt-3">
              Don&apos;t do everything at once. Start with these two areas for the biggest return.
            </p>

            <div className="space-y-4 mb-8">
              {topModules.map((m, idx) => (
                <div key={m.id} className="p-5 rounded-[14px] bg-[#F7F6F3] border border-[#E7E4DE]">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C1917] text-[#F7F6F3] text-[12px] font-medium">
                      {idx + 1}
                    </span>
                    <p className="text-[14px] font-medium text-[#1C1917]">{m.title}</p>
                    <span className="ml-auto text-[12px] text-[#7A7673]">Score {m.score}</span>
                  </div>
                  <p className="text-[14px] leading-7 text-[#5C5856] pl-10">
                    <span className="text-[#1C1917] font-medium">Focus: </span>
                    {m.weeklyFocus}
                  </p>
                </div>
              ))}
            </div>

            {data.lifestyle.biggestBlocker.trim() && (
              <div className="p-5 rounded-[14px] border border-[#E8E3DC] bg-[#FCFAF7] mb-4">
                <p className="text-[13px] font-medium text-[#1C1917] mb-1">What you said is holding you back</p>
                <p className="text-[14px] leading-7 text-[#5C5856]">"{data.lifestyle.biggestBlocker.trim()}"</p>
              </div>
            )}

            <div className="p-5 rounded-[14px] border border-[#DCE6E0] bg-[#F3F7F4]">
              <p className="text-[14px] font-medium text-[#1C1917] mb-2">The rule of thumb</p>
              <p className="text-[14px] leading-7 text-[#5C5856]">
                Pick <span className="text-[#1C1917]">one action</span> from each priority area and do it this week. Consistency beats intensity.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E7E4DE]">
              <p className="text-[12px] tracking-[0.14em] uppercase text-[#7A7673] mb-4">Your focus areas</p>
              <div className="flex flex-wrap gap-2">
                {(data.basics.focusAreas.length ? data.basics.focusAreas : ['Dating profile', 'Fitness', 'Style', 'Personal growth']).map((area) => (
                  <span key={area} className="px-3 py-1.5 rounded-full bg-[#F2EFEB] border border-[#E5E2DC] text-[12px] text-[#5C5856]">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Plan modules */}
        <div className="mb-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <p className="section-label mb-5">Your tailored plan</p>
              <h2 className="font-serif text-[38px] md:text-[52px] leading-[1.05] tracking-[-0.03em] text-[#1C1917]">
                Your plan, area by area.
              </h2>
            </div>
            <p className="text-[15px] leading-7 text-[#5C5856] max-w-[420px]">
              Built from your answers. Start with the highest-priority areas and work down.
            </p>
          </div>

          <div className="grid gap-5 xl:grid-cols-2">
            {result.modules.map((module) => (
              <ModuleCard key={module.id} module={module} />
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="rounded-[20px] border border-[#D8D4CD] bg-[#F2EFEB] p-8 md:p-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-serif text-[30px] md:text-[38px] leading-[1.1] tracking-[-0.02em] text-[#1C1917] mb-2">
              Your plan evolves with you.
            </h3>
            <p className="text-[15px] leading-7 text-[#5C5856] max-w-[560px]">
              As you make changes, retake the audit to see what improved and what to focus on next.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary" size="lg" onClick={() => navigate('/audit')}>
              Retake the audit
              <ArrowRight size={16} />
            </Button>
            <Button
              variant="ghost"
              size="lg"
              onClick={() => {
                if (window.confirm('Reset your audit and plan? This will clear your saved answers.')) {
                  resetAudit();
                  navigate('/');
                }
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
}
