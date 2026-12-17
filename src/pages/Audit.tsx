import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Camera, User, Sparkles, Heart, ClipboardCheck } from 'lucide-react';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { useAudit } from '../context/AuditContext';
import type { AuditData } from '../types';

type StepId = 'basics' | 'profile' | 'appearance' | 'lifestyle' | 'review';

const STEPS: { id: StepId; label: string; title: string; description: string; icon: typeof User }[] = [
  { id: 'basics', label: 'Basics', title: 'Start with the basics', description: 'A little context helps us tailor the plan to you.', icon: User },
  { id: 'profile', label: 'Dating profile', title: 'Your dating profile', description: "Let's look at how you're showing up online.", icon: Camera },
  { id: 'appearance', label: 'Appearance', title: 'Appearance & style', description: 'The signals people notice before you say a word.', icon: Sparkles },
  { id: 'lifestyle', label: 'Lifestyle', title: 'Lifestyle & growth', description: 'The habits and interests that make you magnetic.', icon: Heart },
  { id: 'review', label: 'Review', title: 'Review your audit', description: 'Make sure everything feels right before we build your plan.', icon: ClipboardCheck },
];

function ProgressBar({ current, total }: { current: number; total: number }) {
  const pct = Math.round(((current + 1) / total) * 100);
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[12px] tracking-[0.12em] uppercase text-[#7A7673]">Step {current + 1} of {total}</span>
        <span className="text-[12px] text-[#7A7673] tabular-nums">{pct}%</span>
      </div>
      <div className="h-[3px] rounded-full bg-[#E6E2DC] overflow-hidden">
        <div className="h-full rounded-full bg-[#6F8A7A] transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function Chip({
  selected,
  onClick,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-4 py-2.5 rounded-[4px] border text-[14px] transition-all duration-150 ${
        selected
          ? 'border-[#6F8A7A] bg-[#EDF3EF] text-[#1C1917]'
          : 'border-[#D9D5CF] bg-[#FCFCFA] text-[#5C5856] hover:border-[#B8B4AE] hover:text-[#1C1917]'
      }`}
    >
      {children}
    </button>
  );
}

function OptionCard({
  selected,
  onClick,
  title,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  description?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full text-left p-4 rounded-[10px] border transition-all duration-150 ${
        selected
          ? 'border-[#6F8A7A] bg-[#F3F7F4] shadow-[0_0_0_1px_#6F8A7A]'
          : 'border-[#DDD9D3] bg-[#FCFCFA] hover:border-[#B8B4AE]'
      }`}
    >
      <div className="flex items-start gap-3">
        <span
          className={`mt-0.5 flex h-5 w-5 items-center justify-center rounded-full border flex-shrink-0 ${
            selected ? 'border-[#6F8A7A] bg-[#6F8A7A] text-white' : 'border-[#C9C5BF] bg-white'
          }`}
        >
          {selected && <Check size={12} strokeWidth={2.4} />}
        </span>
        <span className="block">
          <span className="block text-[15px] text-[#1C1917] font-medium">{title}</span>
          {description && <span className="block mt-1 text-[13px] leading-6 text-[#6A6663]">{description}</span>}
        </span>
      </div>
    </button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="field-label">{label}</label>
      {children}
      {hint && <p className="field-hint">{hint}</p>}
    </div>
  );
}

function toggleItem(list: string[], item: string): string[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

const STEP_KEY = 'improve-it-audit-step-v1';

export function Audit() {
  const navigate = useNavigate();
  const { data, updateBasics, updateProfile, updateAppearance, updateLifestyle, completeAudit, result } = useAudit();
  const [stepIndex, setStepIndex] = useState(() => {
    if (typeof window === 'undefined') return 0;
    const raw = window.localStorage.getItem(STEP_KEY);
    const n = raw ? Number(raw) : 0;
    return Number.isFinite(n) && n >= 0 && n < STEPS.length ? n : 0;
  });
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    window.localStorage.setItem(STEP_KEY, String(stepIndex));
  }, [stepIndex]);

  const step = STEPS[stepIndex];

  const canContinue = useMemo(() => {
    if (step.id === 'basics') return data.basics.name.trim().length > 0 && data.basics.ageRange !== '';
    if (step.id === 'profile') return data.profile.photoCount !== '';
    if (step.id === 'appearance') return data.appearance.groomingRoutine !== '';
    if (step.id === 'lifestyle') return data.lifestyle.weeklyHours !== '';
    return true;
  }, [step.id, data]);

  const goNext = () => {
    if (!canContinue) {
      setTouched(true);
      return;
    }
    setTouched(false);
    if (stepIndex < STEPS.length - 1) {
      setStepIndex((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goBack = () => {
    setTouched(false);
    if (stepIndex > 0) {
      setStepIndex((i) => i - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleComplete = () => {
    completeAudit();
    window.localStorage.setItem(STEP_KEY, '0');
    navigate('/dashboard');
  };

  const ageRanges = ['18-24', '25-29', '30-34', '35-39', '40+'];
  const focusOptions = ['Dating profile', 'Fitness', 'Fat loss / muscle gain', 'Hairstyle', 'Clothing style', 'Hobbies', 'Personal growth'];

  return (
    <div className="bg-[#F7F6F3] min-h-[calc(100vh-72px)]">
      <Container className="py-8 md:py-12">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr] lg:gap-12 items-start">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24">
            <p className="section-label mb-5">The audit</p>
            <h1 className="font-serif text-[36px] md:text-[44px] leading-[1.05] tracking-[-0.03em] text-[#1C1917] mb-4">
              Let&apos;s get honest.
            </h1>
            <p className="text-[15px] leading-7 text-[#5C5856] mb-8 max-w-[320px]">
              Answer a few questions and we&apos;ll build a plan that actually fits you.
            </p>

            <div className="hidden lg:block space-y-1">
              {STEPS.map((s, i) => {
                const done = i < stepIndex;
                const active = i === stepIndex;
                const Icon = s.icon;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => { if (i <= stepIndex) { setTouched(false); setStepIndex(i); } }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-[8px] text-left transition-colors ${
                      active ? 'bg-[#ECEAE5]' : 'hover:bg-[#F0EEEA]'
                    } ${i > stepIndex ? 'opacity-60 cursor-default' : 'cursor-pointer'}`}
                  >
                    <span className={`flex h-8 w-8 items-center justify-center rounded-full border text-[12px] flex-shrink-0 ${
                      done ? 'bg-[#6F8A7A] border-[#6F8A7A] text-white' : active ? 'border-[#1C1917] text-[#1C1917] bg-white' : 'border-[#D5D1CB] text-[#7A7673] bg-transparent'
                    }`}>
                      {done ? <Check size={14} /> : <Icon size={14} />}
                    </span>
                    <span>
                      <span className={`block text-[14px] ${active ? 'text-[#1C1917] font-medium' : 'text-[#5C5856]'}`}>{s.label}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {result && (
              <div className="mt-8 p-4 rounded-[10px] border border-[#DDD9D3] bg-[#FCFCFA] hidden lg:block">
                <p className="text-[13px] text-[#5C5856] leading-6">
                  You already have a plan.{' '}
                  <button type="button" onClick={() => navigate('/dashboard')} className="text-[#1C1917] underline underline-offset-4">
                    View it
                  </button>
                </p>
              </div>
            )}
          </aside>

          {/* Main */}
          <div className="min-w-0">
            <div className="mb-6 lg:mb-8">
              <ProgressBar current={stepIndex} total={STEPS.length} />
            </div>

            <div className="bg-[#FCFCFA] border border-[#DDD9D3] rounded-[18px] p-6 sm:p-8 md:p-10 shadow-[0_8px_30px_rgba(28,25,23,0.03)]">
              <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A7673] mb-3">{step.label}</p>
              <h2 className="font-serif text-[36px] md:text-[48px] leading-[1.08] tracking-[-0.03em] text-[#1C1917] mb-3">
                {step.title}
              </h2>
              <p className="text-[16px] leading-7 text-[#5C5856] max-w-[600px] mb-10">
                {step.description}
              </p>

              {/* STEP: BASICS */}
              {step.id === 'basics' && (
                <div className="space-y-8">
                  <Field label="What should we call you?" hint="Just your first name is fine.">
                    <input
                      className="input-base max-w-[420px]"
                      placeholder="Your name"
                      value={data.basics.name}
                      onChange={(e) => updateBasics({ name: e.target.value })}
                    />
                    {touched && !data.basics.name.trim() && <p className="mt-2 text-[13px] text-[#B96B5E]">Please enter your name.</p>}
                  </Field>

                  <Field label="How old are you?">
                    <div className="flex flex-wrap gap-3">
                      {ageRanges.map((age) => (
                        <Chip key={age} selected={data.basics.ageRange === age} onClick={() => updateBasics({ ageRange: age })}>
                          {age}
                        </Chip>
                      ))}
                    </div>
                    {touched && !data.basics.ageRange && <p className="mt-2 text-[13px] text-[#B96B5E]">Please select an age range.</p>}
                  </Field>

                  <Field label="What's your main goal?" hint="This helps us weight your plan.">
                    <div className="grid gap-3 sm:grid-cols-3">
                      {([
                        { value: 'dating', title: 'Better dating results', description: 'Improve matches, profile, and first impressions.' },
                        { value: 'confidence', title: 'More confidence', description: 'Feel sharper in how you look and show up.' },
                        { value: 'both', title: 'Both', description: 'The full picture " inside and out.' },
                      ] as const).map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.basics.goal === opt.value}
                          onClick={() => updateBasics({ goal: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                  </Field>

                  <Field label="Which areas do you want to focus on?" hint="Pick all that apply.">
                    <div className="flex flex-wrap gap-3">
                      {focusOptions.map((area) => (
                        <Chip
                          key={area}
                          selected={data.basics.focusAreas.includes(area)}
                          onClick={() => updateBasics({ focusAreas: toggleItem(data.basics.focusAreas, area) })}
                        >
                          {area}
                        </Chip>
                      ))}
                    </div>
                  </Field>
                </div>
              )}

              {/* STEP: PROFILE */}
              {step.id === 'profile' && (
                <div className="space-y-8">
                  <Field label="Which dating apps do you use?" hint="Select any that apply.">
                    <div className="flex flex-wrap gap-3">
                      {['Hinge', 'Tinder', 'Bumble', 'Raya', 'Other', 'None right now'].map((app) => (
                        <Chip
                          key={app}
                          selected={data.profile.datingApps.includes(app)}
                          onClick={() => updateProfile({ datingApps: toggleItem(data.profile.datingApps, app) })}
                        >
                          {app}
                        </Chip>
                      ))}
                    </div>
                  </Field>

                  <Field label="How many photos are on your profile?">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { value: '0-1', title: '0-1 photos', description: 'Barely any visuals.' },
                        { value: '2-3', title: '2-3 photos', description: 'A few, but limited range.' },
                        { value: '4-5', title: '4-5 photos', description: 'A decent lineup.' },
                        { value: '6+', title: '6+ photos', description: 'A full, varied set.' },
                      ].map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.profile.photoCount === opt.value}
                          onClick={() => updateProfile({ photoCount: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                    {touched && !data.profile.photoCount && <p className="mt-2 text-[13px] text-[#B96B5E]">Please select an option.</p>}
                  </Field>

                  <Field label="How confident do you feel about your photos?" hint="1 = not confident at all, 5 = very confident.">
                    <div className="flex items-center gap-3">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => updateProfile({ photoConfidence: n })}
                          className={`h-12 w-12 rounded-[8px] border text-[15px] font-medium transition-all ${
                            data.profile.photoConfidence === n
                              ? 'border-[#6F8A7A] bg-[#6F8A7A] text-white'
                              : 'border-[#D9D5CF] bg-[#FCFCFA] text-[#5C5856] hover:border-[#B8B4AE]'
                          }`}
                        >
                          {n}
                        </button>
                      ))}
                      <span className="ml-2 text-[13px] text-[#7A7673]">
                        {data.profile.photoConfidence <= 2 ? 'Needs work' : data.profile.photoConfidence === 3 ? 'Okay' : 'Feeling good'}
                      </span>
                    </div>
                  </Field>

                  <Field label="Paste your current bio or prompt answer (optional)" hint="This helps us flag what's working and what's not.">
                    <textarea
                      className="input-base"
                      placeholder="e.g. I like travel, food, and good vibes..."
                      value={data.profile.bio}
                      onChange={(e) => updateProfile({ bio: e.target.value })}
                    />
                  </Field>

                  <Field label="What's your biggest frustration with dating apps? (optional)">
                    <input
                      className="input-base"
                      placeholder="e.g. Not getting matches, conversations die out..."
                      value={data.profile.profileFrustration}
                      onChange={(e) => updateProfile({ profileFrustration: e.target.value })}
                    />
                  </Field>
                </div>
              )}
              {/* STEP: APPEARANCE */}
              {step.id === 'appearance' && (
                <div className="space-y-8">
                  <Field label="What's your main body goal?">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {([
                        { value: 'lose-fat', title: 'Lose fat', description: 'Lean out and sharpen your look.' },
                        { value: 'build-muscle', title: 'Build muscle', description: 'Add size, strength, and presence.' },
                        { value: 'recomp', title: 'Recomposition', description: 'Lose fat and build muscle together.' },
                        { value: 'maintain', title: 'Maintain & feel better', description: 'Stay where you are, but get healthier and sharper.' },
                      ] as const).map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.appearance.bodyGoal === opt.value}
                          onClick={() => updateAppearance({ bodyGoal: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                  </Field>

                  <Field label="Where are you with fitness right now?">
                    <div className="grid gap-3 sm:grid-cols-3">
                      {([
                        { value: 'starter', title: 'Just starting', description: 'Not consistent yet.' },
                        { value: 'consistent', title: 'Fairly consistent', description: 'I train somewhat regularly.' },
                        { value: 'advanced', title: 'Very consistent', description: 'Training is a solid habit.' },
                      ] as const).map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.appearance.fitnessLevel === opt.value}
                          onClick={() => updateAppearance({ fitnessLevel: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                  </Field>

                  <Field label="Which style direction feels closest to you?">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {([
                        { value: 'clean-minimal', title: 'Clean / minimal', description: 'Simple, neutral, sharp.' },
                        { value: 'smart-casual', title: 'Smart casual', description: 'Put-together but relaxed.' },
                        { value: 'streetwear', title: 'Streetwear', description: 'Modern, expressive, culture-led.' },
                        { value: 'classic', title: 'Classic', description: 'Timeless, structured, refined.' },
                        { value: 'rugged', title: 'Rugged', description: 'Textured, masculine, practical.' },
                        { value: 'unsure', title: "I'm not sure", description: "That's what I need help with." },
                      ] as const).map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.appearance.styleVibe === opt.value}
                          onClick={() => updateAppearance({ styleVibe: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                  </Field>

                  <Field label="How would you describe your grooming routine?">
                    <div className="grid gap-3 sm:grid-cols-3">
                      {[
                        { value: 'minimal', title: 'Minimal', description: 'The bare basics.' },
                        { value: 'basic', title: 'Basic but consistent', description: 'I do a few things regularly.' },
                        { value: 'solid', title: 'Solid routine', description: 'I take care of the details.' },
                      ].map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.appearance.groomingRoutine === opt.value}
                          onClick={() => updateAppearance({ groomingRoutine: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                    {touched && !data.appearance.groomingRoutine && <p className="mt-2 text-[13px] text-[#B96B5E]">Please select an option.</p>}
                  </Field>

                  <Field label="How do you feel about your hair right now?">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {([
                        { value: 'happy', title: 'Happy with it', description: 'It works for me.' },
                        { value: 'want-change', title: 'I want a change', description: 'Ready for something new.' },
                        { value: 'thinning', title: 'Dealing with thinning', description: 'I want to handle it well.' },
                        { value: 'unsure', title: 'Not sure what suits me', description: 'I could use guidance.' },
                      ] as const).map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.appearance.hairSituation === opt.value}
                          onClick={() => updateAppearance({ hairSituation: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                  </Field>

                  <Field label="Anything about your appearance you'd like to improve? (optional)">
                    <input
                      className="input-base"
                      placeholder="e.g. My style feels boring, I don't know what haircut suits me..."
                      value={data.appearance.appearanceFrustration}
                      onChange={(e) => updateAppearance({ appearanceFrustration: e.target.value })}
                    />
                  </Field>
                </div>
              )}

              {/* STEP: LIFESTYLE */}
              {step.id === 'lifestyle' && (
                <div className="space-y-8">
                  <Field label="How confident do you feel socially?">
                    <div className="grid gap-3 sm:grid-cols-3">
                      {([
                        { value: 'low', title: 'A bit shaky', description: 'I often hold back or overthink.' },
                        { value: 'medium', title: 'Decent', description: 'Depends on the situation.' },
                        { value: 'high', title: 'Pretty confident', description: 'I feel comfortable around people.' },
                      ] as const).map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.lifestyle.socialConfidence === opt.value}
                          onClick={() => updateLifestyle({ socialConfidence: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                  </Field>

                  <Field label="Which hobbies or interests do you actually have?" hint="Pick any that apply.">
                    <div className="flex flex-wrap gap-3">
                      {['Gym / fitness', 'Cooking', 'Music', 'Photography', 'Reading', 'Gaming', 'Hiking / outdoors', 'Sports', 'Art / design', 'Tech / building', 'Travel', 'None I stick with'].map((hobby) => (
                        <Chip
                          key={hobby}
                          selected={data.lifestyle.hobbies.includes(hobby)}
                          onClick={() => updateLifestyle({ hobbies: toggleItem(data.lifestyle.hobbies, hobby) })}
                        >
                          {hobby}
                        </Chip>
                      ))}
                    </div>
                  </Field>

                  <Field label="Where do you want to grow personally?" hint="Pick a few.">
                    <div className="flex flex-wrap gap-3">
                      {[
                        { value: 'communication', label: 'Communication' },
                        { value: 'confidence', label: 'Confidence' },
                        { value: 'mindset', label: 'Mindset' },
                        { value: 'career', label: 'Career / ambition' },
                        { value: 'social-skills', label: 'Social skills' },
                        { value: 'discipline', label: 'Discipline' },
                      ].map((item) => (
                        <Chip
                          key={item.value}
                          selected={data.lifestyle.growthAreas.includes(item.value)}
                          onClick={() => updateLifestyle({ growthAreas: toggleItem(data.lifestyle.growthAreas, item.value) })}
                        >
                          {item.label}
                        </Chip>
                      ))}
                    </div>
                  </Field>

                  <Field label="How much time can you realistically invest per week?">
                    <div className="grid gap-3 sm:grid-cols-2">
                      {[
                        { value: '2-3', title: '2-3 hours', description: 'Small but consistent.' },
                        { value: '4-6', title: '4-6 hours', description: 'A solid weekly commitment.' },
                        { value: '7-10', title: '7-10 hours', description: 'Ready to make this a priority.' },
                        { value: '10+', title: '10+ hours', description: 'All in.' },
                      ].map((opt) => (
                        <OptionCard
                          key={opt.value}
                          selected={data.lifestyle.weeklyHours === opt.value}
                          onClick={() => updateLifestyle({ weeklyHours: opt.value })}
                          title={opt.title}
                          description={opt.description}
                        />
                      ))}
                    </div>
                    {touched && !data.lifestyle.weeklyHours && <p className="mt-2 text-[13px] text-[#B96B5E]">Please select an option.</p>}
                  </Field>

                  <Field label="What's the biggest thing holding you back right now?" hint="Be honest - this is just for you.">
                    <textarea
                      className="input-base"
                      placeholder="e.g. I overthink everything, I don't know where to start, I'm inconsistent..."
                      value={data.lifestyle.biggestBlocker}
                      onChange={(e) => updateLifestyle({ biggestBlocker: e.target.value })}
                    />
                  </Field>
                </div>
              )}
              {/* STEP: REVIEW */}
              {step.id === 'review' && (
                <div className="space-y-8">
                  <div className="grid gap-5 md:grid-cols-2">
                    <ReviewBlock title="Basics" onEdit={() => setStepIndex(0)}>
                      <ReviewRow label="Name" value={data.basics.name} />
                      <ReviewRow label="Age range" value={data.basics.ageRange} />
                      <ReviewRow label="Goal" value={formatGoal(data.basics.goal)} />
                      <ReviewRow label="Focus areas" value={data.basics.focusAreas.length ? data.basics.focusAreas.join(', ') : 'None selected'} />
                    </ReviewBlock>
                    <ReviewBlock title="Dating profile" onEdit={() => setStepIndex(1)}>
                      <ReviewRow label="Apps" value={data.profile.datingApps.length ? data.profile.datingApps.join(', ') : 'None selected'} />
                      <ReviewRow label="Photo count" value={data.profile.photoCount || 'Not set'} />
                      <ReviewRow label="Photo confidence" value={`${data.profile.photoConfidence}/5`} />
                      <ReviewRow label="Bio" value={data.profile.bio ? (data.profile.bio.length > 60 ? data.profile.bio.slice(0, 60) + '...' : data.profile.bio) : 'No bio added'} />
                    </ReviewBlock>
                    <ReviewBlock title="Appearance & style" onEdit={() => setStepIndex(2)}>
                      <ReviewRow label="Body goal" value={formatBodyGoal(data.appearance.bodyGoal)} />
                      <ReviewRow label="Fitness level" value={formatFitness(data.appearance.fitnessLevel)} />
                      <ReviewRow label="Style vibe" value={formatStyle(data.appearance.styleVibe)} />
                      <ReviewRow label="Grooming" value={formatGrooming(data.appearance.groomingRoutine)} />
                      <ReviewRow label="Hair" value={formatHair(data.appearance.hairSituation)} />
                    </ReviewBlock>
                    <ReviewBlock title="Lifestyle & growth" onEdit={() => setStepIndex(3)}>
                      <ReviewRow label="Social confidence" value={formatConfidence(data.lifestyle.socialConfidence)} />
                      <ReviewRow label="Hobbies" value={data.lifestyle.hobbies.length ? data.lifestyle.hobbies.slice(0, 3).join(', ') + (data.lifestyle.hobbies.length > 3 ? ` +${data.lifestyle.hobbies.length - 3}` : '') : 'None selected'} />
                      <ReviewRow label="Growth areas" value={data.lifestyle.growthAreas.length ? data.lifestyle.growthAreas.join(', ') : 'None selected'} />
                      <ReviewRow label="Weekly time" value={data.lifestyle.weeklyHours ? `${data.lifestyle.weeklyHours} hrs/week` : 'Not set'} />
                    </ReviewBlock>
                  </div>

                  <div className="rounded-[14px] border border-[#DCE6E0] bg-[#F3F7F4] p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-[#E6EFE9] text-[#5F7D6C] flex items-center justify-center flex-shrink-0">
                        <Sparkles size={18} />
                      </div>
                      <div>
                        <p className="text-[16px] font-medium text-[#1C1917] mb-1">Ready to generate your plan</p>
                        <p className="text-[14px] leading-7 text-[#5C5856]">
                          We&apos;ll analyze your answers, flag your top blind spots, and build a tailored plan across the areas that matter most to you.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* NAV */}
              <div className="mt-10 pt-6 border-t border-[#E7E4DE] flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={goBack}
                  className={`inline-flex items-center gap-2 text-[14px] text-[#5C5856] hover:text-[#1C1917] transition-colors ${stepIndex === 0 ? 'invisible' : ''}`}
                >
                  <ArrowLeft size={16} />
                  Back
                </button>

                {step.id === 'review' ? (
                  <Button variant="primary" size="lg" onClick={handleComplete}>
                    Generate my plan
                    <ArrowRight size={16} />
                  </Button>
                ) : (
                  <Button variant="primary" size="lg" onClick={goNext}>
                    Continue
                    <ArrowRight size={16} />
                  </Button>
                )}
              </div>
            </div>

            <p className="mt-4 text-[12px] text-[#8A8682]">
              Your answers are saved automatically in this browser.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
}

function ReviewBlock({ title, onEdit, children }: { title: string; onEdit: () => void; children: React.ReactNode }) {
  return (
    <div className="rounded-[12px] border border-[#E3E0DA] bg-[#FAFAF8] p-5">
      <div className="flex items-center justify-between gap-4 mb-4">
        <p className="text-[14px] font-medium text-[#1C1917]">{title}</p>
        <button type="button" onClick={onEdit} className="text-[12px] text-[#6F8A7A] hover:text-[#1C1917] underline underline-offset-4">
          Edit
        </button>
      </div>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-[13px]">
      <span className="text-[#7A7673] flex-shrink-0">{label}</span>
      <span className="text-[#1C1917] text-right">{value}</span>
    </div>
  );
}

function formatGoal(goal: AuditData['basics']['goal']) {
  return { dating: 'Better dating results', confidence: 'More confidence', both: 'Both' }[goal];
}
function formatBodyGoal(v: AuditData['appearance']['bodyGoal']) {
  return { 'lose-fat': 'Lose fat', 'build-muscle': 'Build muscle', recomp: 'Recomposition', maintain: 'Maintain & feel better' }[v];
}
function formatFitness(v: AuditData['appearance']['fitnessLevel']) {
  return { starter: 'Just starting', consistent: 'Fairly consistent', advanced: 'Very consistent' }[v];
}
function formatStyle(v: AuditData['appearance']['styleVibe']) {
  return { 'clean-minimal': 'Clean / minimal', 'smart-casual': 'Smart casual', streetwear: 'Streetwear', classic: 'Classic', rugged: 'Rugged', unsure: 'Not sure' }[v];
}
function formatGrooming(v: string) {
  return { minimal: 'Minimal', basic: 'Basic but consistent', solid: 'Solid routine' }[v] || 'Not set';
}
function formatHair(v: AuditData['appearance']['hairSituation']) {
  return { happy: 'Happy with it', 'want-change': 'Want a change', thinning: 'Dealing with thinning', unsure: 'Not sure' }[v];
}
function formatConfidence(v: AuditData['lifestyle']['socialConfidence']) {
  return { low: 'A bit shaky', medium: 'Decent', high: 'Pretty confident' }[v];
}