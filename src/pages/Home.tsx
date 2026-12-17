import { ArrowRight, CheckCircle2, Sparkles, Camera, Dumbbell, Shirt, Scissors, Heart, LineChart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { ButtonLink } from '../components/ui/Button';
import { Button } from '../components/ui/Button';
import { LogoMark } from '../components/ui/Logo';
import { Reveal } from '../components/ui/Reveal';
import { useAudit } from '../context/AuditContext';

const easeOut = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: easeOut } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

function HeroVisual() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-[#EAE7E1]/60 rounded-[28px] blur-0" />
      <div className="relative rounded-[20px] border border-[#DCD8D1] bg-[#FCFCFA] shadow-[0_20px_70px_rgba(28,25,23,0.08)] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E7E4DE] bg-[#F8F7F4]">
          <div className="flex items-center gap-2.5">
            <LogoMark size={22} color="#1C1917" />
            <span className="text-[13px] font-medium text-[#1C1917]">Your audit snapshot</span>
          </div>
          <span className="text-[11px] tracking-[0.14em] uppercase text-[#7A7673]">Sample report</span>
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="text-[12px] tracking-[0.16em] uppercase text-[#7A7673] mb-2">Overall signal</p>
              <div className="flex items-end gap-3">
                <span className="font-serif text-[64px] leading-[0.9] tracking-[-0.04em] text-[#1C1917]">68</span>
                <span className="pb-2 text-[14px] text-[#7A7673]">/ 100</span>
              </div>
              <p className="mt-3 text-[14px] leading-7 text-[#5C5856] max-w-[260px]">
                Strong base. A few high-leverage blind spots are holding you back.
              </p>
            </div>
            <div className="min-w-[140px] sm:min-w-[170px] pt-2">
              {[
                { label: 'Profile', value: 54, color: '#D9A89A' },
                { label: 'Appearance', value: 71, color: '#6F8A7A' },
                { label: 'Lifestyle', value: 76, color: '#C9B28A' },
              ].map((row) => (
                <div key={row.label} className="mb-4 last:mb-0">
                  <div className="flex items-baseline justify-between mb-2">
                    <span className="text-[12px] text-[#5C5856]">{row.label}</span>
                    <span className="text-[12px] text-[#1C1917] tabular-nums">{row.value}</span>
                  </div>
                  <div className="h-[3px] rounded-full bg-[#E9E6E0]">
                    <div className="h-full rounded-full" style={{ width: `${row.value}%`, backgroundColor: row.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[#EAE7E1]">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#7A7673] mb-4">Top blind spots flagged</p>
            <div className="space-y-3">
              {[
                { icon: Camera, title: 'Your photo lineup is thin', tag: 'High impact' },
                { icon: Shirt, title: 'No clear style direction', tag: 'High impact' },
                { icon: Sparkles, title: 'Grooming basics leaving points on the table', tag: 'Quick win' },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3 rounded-[10px] border border-[#EBE8E2] bg-white px-3.5 py-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#F5F3EF] text-[#5C5856] flex-shrink-0">
                    <item.icon size={16} strokeWidth={1.6} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] text-[#1C1917] leading-5">{item.title}</p>
                  </div>
                  <span className="hidden sm:inline-flex text-[10px] tracking-[0.08em] uppercase px-2.5 py-1 rounded-full bg-[#F5EEE8] text-[#8A6A56] whitespace-nowrap">
                    {item.tag}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="px-5 sm:px-6 py-4 bg-[#F6F4F0] border-t border-[#E7E4DE] flex items-center justify-between gap-4">
          <p className="text-[13px] text-[#5C5856]">Your plan is ready. <span className="text-[#1C1917]">5 focus areas, 15 actions.</span></p>
          <span className="text-[13px] text-[#1C1917] inline-flex items-center gap-1.5 whitespace-nowrap">
            View plan <ArrowRight size={14} />
          </span>
        </div>
      </div>
    </div>
  );
}

export function Home() {
  const { result, loadSampleAudit } = useAudit();
  const navigate = useNavigate();
  const primaryCta = result ? { to: '/dashboard', label: 'View your plan' } : { to: '/audit', label: 'Start your audit' };

  const handleSamplePlan = () => {
    loadSampleAudit();
    navigate('/dashboard');
  };

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F7F6F3]">
        <div className="absolute inset-0 grid-bg opacity-70" />
        <div className="absolute top-0 right-0 w-[55%] h-full bg-[radial-gradient(ellipse_at_top_right,rgba(217,208,196,0.45),transparent_70%)] pointer-events-none" />
        <Container className="relative pt-10 pb-16 md:pt-20 md:pb-24 lg:pt-24 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-16 items-end">
            <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-[660px]">
              <motion.p variants={fadeUp} className="section-label mb-8">
                The honest self-improvement platform
              </motion.p>
              <motion.h1 variants={fadeUp} className="display-title text-[52px] sm:text-[68px] md:text-[84px] lg:text-[92px] xl:text-[100px]">
                <span className="block">See what&apos;s</span>
                <span className="block">holding you back.</span>
                <span className="block text-[#6F8A7A] italic mt-1">Build what moves you forward.</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-8 max-w-[540px] text-[18px] md:text-[20px] leading-[1.8] text-[#5C5856]">
                Improve-it audits your dating profile and appearance, flags the blind spots you can&apos;t see, and builds a tailored plan across fitness, style, grooming, hobbies, and personal growth.
              </motion.p>
              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-4">
                <ButtonLink to={primaryCta.to} size="lg" variant="primary">
                  {primaryCta.label}
                  <ArrowRight size={16} />
                </ButtonLink>
                <a href="#how-it-works" className="inline-flex items-center gap-2 px-2 py-2 text-[15px] text-[#1C1917] hover:text-[#5C5856] transition-colors">
                  See how it works
                </a>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] text-[#6A6663]">
                <span className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-[#6F8A7A]" /> Takes about 10 minutes</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-[#6F8A7A]" /> Private, saved in your browser</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 size={15} className="text-[#6F8A7A]" /> Built for real life</span>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="lg:pb-4"
            >
              <HeroVisual />
            </motion.div>
          </div>
        </Container>
      </section>      {/* METRICS / TRUST BAR */}
      <section className="border-y border-[#E4E1DB] bg-[#F2EFEB]">
        <Container className="py-10 md:py-12">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="section-label mb-5">Built for honest progress</p>
              <h2 className="font-serif text-[32px] md:text-[42px] leading-[1.1] tracking-[-0.02em] text-[#1C1917] max-w-[720px]">
                Most advice is generic. <span className="text-[#6A6663]">Your plan shouldn&apos;t be.</span>
              </h2>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-px bg-[#DCD8D2] border border-[#DCD8D2] rounded-[6px] overflow-hidden lg:grid-cols-4">
            {[
              { value: '5', label: 'Focus areas', note: 'Profile, fitness, style, grooming, growth' },
              { value: '10 min', label: 'To complete the audit', note: 'A clear picture, without the guesswork' },
              { value: '1', label: 'Tailored plan', note: 'Built around your goals and blind spots' },
              { value: '100%', label: 'Private', note: 'Your answers stay in your browser' },
            ].map((stat) => (
              <div key={stat.label} className="bg-[#F7F6F3] p-6 md:p-8">
                <p className="font-serif text-[42px] md:text-[52px] leading-none tracking-[-0.03em] text-[#1C1917]">{stat.value}</p>
                <p className="mt-4 text-[14px] font-medium text-[#1C1917]">{stat.label}</p>
                <p className="mt-2 text-[13px] leading-6 text-[#6A6663]">{stat.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* PROBLEM / STORY */}
      <section className="py-20 md:py-28 bg-[#F7F6F3]" id="what-you-get">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-start">
            <Reveal>
              <p className="section-label mb-6">The real problem</p>
              <h2 className="display-title text-[42px] sm:text-[56px] md:text-[64px] max-w-[620px]">
                You don&apos;t need more tips.
                <span className="block text-[#6A6663]">You need the right mirror.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:pt-14">
              <p className="body-large mb-6">
                Most people work hard on the wrong things. They hit the gym but use photos that undersell them. They upgrade their wardrobe but ignore the bio that gets no replies. They chase confidence without knowing where it leaks.
              </p>
              <p className="body-large mb-8">
                Improve-it gives you an honest, structured audit of how you show up â‚¬" and a plan that tells you exactly what to do next, in the order that matters.
              </p>
              <div className="space-y-4">
                {[
                  'Spot the blind spots you\'ve normalized',
                  'Get a plan tailored to your goals and starting point',
                  'Know what to fix first for the biggest return',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#6F8A7A] flex-shrink-0" />
                    <p className="text-[16px] leading-7 text-[#3D3A38]">{item}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* FEATURE MODULES (Duna-style 3 cards) */}
      <section className="pb-20 md:pb-28 bg-[#F7F6F3]">
        <Container>
          <div className="mb-10 md:mb-14 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="section-label mb-6">What you get</p>
              <h2 className="display-title text-[40px] sm:text-[52px] md:text-[60px] max-w-[700px]">
                One platform.
                <span className="block text-[#6A6663]">Every lever that matters.</span>
              </h2>
            </div>
            <p className="max-w-[360px] text-[16px] leading-7 text-[#5C5856] md:pb-2">
              From first impression to daily habits - Improve-it connects the dots so your effort actually compounds.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {[
              {
                kicker: 'Audit',
                title: 'A clear, honest snapshot',
                description: 'Answer a few real questions about your profile, appearance, and lifestyle. We flag the blind spots that are quietly costing you.',
                points: ['Dating profile & photo review', 'Appearance & style signals', 'Lifestyle & confidence gaps'],
                icon: Camera,
                tint: '#F3F1ED',
                accent: '#C9A88A',
              },
              {
                kicker: 'Plan',
                title: 'A plan built around you',
                description: 'No generic advice. Get tailored actions across fitness, body composition, hair, style, hobbies, and growth â‚¬" in the right order.',
                points: ['Fat loss or muscle gain tracks', 'Hair & clothing style direction', 'Hobbies & personal growth moves'],
                icon: LineChart,
                tint: '#EEF2EF',
                accent: '#6F8A7A',
              },
              {
                kicker: 'Grow',
                title: 'Small moves, real change',
                description: 'Your dashboard keeps the plan simple and actionable. Focus on the next best step, not a hundred things at once.',
                points: ['Priority-ranked actions', 'Weekly focus to stay consistent', 'Progress you can actually feel'],
                icon: Sparkles,
                tint: '#F5F1EC',
                accent: '#B8A88F',
              },
            ].map((card) => (
              <div key={card.kicker} className="group rounded-[18px] border border-[#DDD9D2] bg-[#FBFAF8] p-7 md:p-8 flex flex-col min-h-[420px] transition-shadow duration-300 hover:shadow-[0_12px_40px_rgba(28,25,23,0.05)]">
                <div className="flex items-center justify-between mb-10">
                  <span className="text-[12px] tracking-[0.16em] uppercase text-[#6A6663]">{card.kicker}</span>
                  <div className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: card.tint, color: '#3D3A38' }}>
                    <card.icon size={18} strokeWidth={1.6} />
                  </div>
                </div>
                <h3 className="font-serif text-[34px] leading-[1.1] tracking-[-0.02em] text-[#1C1917] mb-4">
                  {card.title}
                </h3>
                <p className="text-[15px] leading-7 text-[#5C5856] mb-8">
                  {card.description}
                </p>
                <div className="mt-auto space-y-3 pt-6 border-t border-[#E7E4DE]">
                  {card.points.map((point) => (
                    <div key={point} className="flex items-center gap-3 text-[14px] text-[#3D3A38]">
                      <span className="h-1.5 w-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: card.accent }} />
                      {point}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>      {/* HOW IT WORKS */}
      <section className="py-20 md:py-28 bg-[#F2EFEB] border-y border-[#E4E1DB]" id="how-it-works">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 items-start">
            <Reveal className="lg:sticky lg:top-28">
              <p className="section-label mb-6">How it works</p>
              <h2 className="display-title text-[42px] sm:text-[56px] md:text-[64px] max-w-[520px]">
                Honest in.
                <span className="block text-[#6A6663]">Clear out.</span>
              </h2>
              <p className="mt-7 max-w-[420px] text-[17px] leading-8 text-[#5C5856]">
                No vague motivation. Just a simple process that shows you where you stand and what to do next.
              </p>
              <div className="mt-10">
                <ButtonLink to={primaryCta.to} size="lg" variant="primary">
                  {primaryCta.label}
                  <ArrowRight size={16} />
                </ButtonLink>
              </div>
            </Reveal>

            <div className="space-y-0 border-t border-[#D8D4CD]">
              {[
                {
                  num: '01',
                  title: 'Tell us where you are',
                  text: 'Answer a few honest questions about your dating profile, appearance, lifestyle, and goals. It takes about 10 minutes.',
                },
                {
                  num: '02',
                  title: 'See your blind spots',
                  text: 'We flag the things that are quietly working against you â‚¬" the photo mistakes, style gaps, fitness levers, and confidence blockers you might have normalized.',
                },
                {
                  num: '03',
                  title: 'Get your tailored plan',
                  text: 'Receive a clear, prioritized plan across fitness, fat loss or muscle gain, hairstyles, clothing style, hobbies, and personal growth.',
                },
                {
                  num: '04',
                  title: 'Take the next best step',
                  text: 'Your dashboard keeps it simple: one focus at a time, small actions that compound into visible change.',
                },
              ].map((step) => (
                <div key={step.num} className="grid grid-cols-[72px_1fr] gap-4 md:gap-6 py-8 border-b border-[#D8D4CD]">
                  <span className="font-serif text-[28px] md:text-[34px] leading-none tracking-[-0.02em] text-[#A7A29B]">{step.num}</span>
                  <div>
                    <h3 className="text-[22px] md:text-[26px] font-medium tracking-[-0.01em] text-[#1C1917] mb-3">{step.title}</h3>
                    <p className="text-[16px] leading-8 text-[#5C5856] max-w-[560px]">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* FOCUS AREAS DETAIL */}
      <section className="py-20 md:py-28 bg-[#F7F6F3]">
        <Container>
          <div className="max-w-[760px] mb-14">
            <p className="section-label mb-6">Built for the whole picture</p>
            <h2 className="display-title text-[42px] sm:text-[56px] md:text-[64px]">
              Every area that shapes
              <span className="block text-[#6A6663]">how you show up.</span>
            </h2>
          </div>

          <div className="grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: Camera, title: 'Dating profile audit', text: 'Photo lineup, bio, prompts, and first-impression signals â‚¬" with concrete fixes that make people stop scrolling.' },
              { icon: Dumbbell, title: 'Fitness & body composition', text: 'A realistic plan for fat loss, muscle gain, or recomposition based on where you are now.' },
              { icon: Scissors, title: 'Hair & grooming', text: 'Haircut direction, grooming basics, and small details that frame your face and lift your confidence.' },
              { icon: Shirt, title: 'Clothing & style', text: 'A clear style direction, fit fundamentals, and outfits that feel like you â‚¬" just sharper.' },
              { icon: Heart, title: 'Hobbies & social life', text: 'Build a life with texture. Better hobbies make you more interesting and give you more to share.' },
              { icon: Sparkles, title: 'Personal growth', text: 'Communication, mindset, and confidence habits that carry into dating, work, and everyday life.' },
            ].map((area) => (
              <div key={area.title} className="border-t border-[#D8D4CD] pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <area.icon size={20} strokeWidth={1.5} className="text-[#6F8A7A]" />
                  <h3 className="text-[20px] font-medium tracking-[-0.01em] text-[#1C1917]">{area.title}</h3>
                </div>
                <p className="text-[15px] leading-7 text-[#5C5856] max-w-[340px]">{area.text}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* QUOTE / PROOF */}
      <section className="py-20 md:py-24 bg-[#1C1917] text-[#F7F6F3]">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 items-end">
            <div>
              <p className="text-[12px] tracking-[0.18em] uppercase text-[#A8A39D] mb-6">Why it works</p>
              <p className="font-serif text-[36px] sm:text-[46px] md:text-[54px] leading-[1.12] tracking-[-0.02em] text-[#F2EFEB] max-w-[560px]">
                &ldquo;The biggest glow-up isn&apos;t one thing. It&apos;s fixing the few small things that were quietly working against you.&rdquo;
              </p>
            </div>
            <div className="lg:pb-3">
              <p className="text-[17px] leading-8 text-[#CFCBC6] max-w-[520px] mb-8">
                Improve-it is built on a simple idea: most people don&apos;t need a total reinvention. They need honest feedback, a clear order of operations, and a plan they can actually stick to.
              </p>
              <div className="grid grid-cols-2 gap-6 max-w-[420px]">
                <div className="border-t border-[#4A4643] pt-4">
                  <p className="text-[28px] font-serif text-[#F2EFEB] mb-1">Honest</p>
                  <p className="text-[14px] leading-6 text-[#A8A39D]">Kind, but direct. No fluff.</p>
                </div>
                <div className="border-t border-[#4A4643] pt-4">
                  <p className="text-[28px] font-serif text-[#F2EFEB] mb-1">Practical</p>
                  <p className="text-[14px] leading-6 text-[#A8A39D]">Actions you can take this week.</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 bg-[#F7F6F3] relative overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-50" />
        <Container className="relative">
          <div className="max-w-[820px] mx-auto text-center">
            <p className="section-label justify-center mb-6">Ready when you are</p>
            <h2 className="display-title text-[44px] sm:text-[60px] md:text-[76px]">
              Stop guessing.
              <span className="block text-[#6A6663]">Start improving.</span>
            </h2>
            <p className="mt-8 mx-auto max-w-[560px] text-[18px] leading-8 text-[#5C5856]">
              Get your honest audit, see your blind spots, and walk away with a plan built for you. It takes 10 minutes.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <ButtonLink to={primaryCta.to} size="lg" variant="primary">
                {primaryCta.label}
                <ArrowRight size={16} />
              </ButtonLink>
              <Button onClick={handleSamplePlan} size="lg" variant="outline">
                See a sample plan
              </Button>
            </div>
            <p className="mt-6 text-[13px] text-[#7A7673]">No account needed. Your data stays in your browser.</p>
          </div>
        </Container>
      </section>
    </div>
  );
}