import type { AuditData, AuditResult, BlindSpot, PlanModule } from '../types';

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

function labelPriority(score: number): 'high' | 'medium' | 'low' {
  if (score < 60) return 'high';
  if (score < 78) return 'medium';
  return 'low';
}

export function generateAuditResult(data: AuditData): AuditResult {
  const { basics, profile, appearance, lifestyle } = data;
  const blindSpots: BlindSpot[] = [];

  // Profile score
  let profileScore = 72;
  if (profile.photoCount === '0-1') { profileScore -= 22; blindSpots.push({ id: 'photos-few', area: 'Dating profile', title: 'Too few photos to build trust', detail: 'Profiles with 1 photo read as low-effort or incomplete. People can’t get a sense of you, so they swipe past even if you’re a great match.', priority: 'high' }); }
  else if (profile.photoCount === '2-3') { profileScore -= 10; blindSpots.push({ id: 'photos-mid', area: 'Dating profile', title: 'Your photo lineup is thin', detail: 'You have a start, but 2–3 photos leave gaps. A strong profile shows range: a clear face, a full-body shot, and a real-life moment.', priority: 'medium' }); }
  else if (profile.photoCount === '6+') { profileScore += 8; }

  if (profile.photoConfidence <= 2) { profileScore -= 12; blindSpots.push({ id: 'photo-confidence', area: 'Dating profile', title: 'Low-confidence photos are costing you matches', detail: 'When you don’t feel good about your photos, it shows. The fix usually isn’t “be more photogenic” — it’s better lighting, context, and styling.', priority: 'high' }); }
  else if (profile.photoConfidence === 3) { profileScore -= 4; }
  else { profileScore += 8; }

  if (!profile.bio || profile.bio.trim().length < 20) { profileScore -= 12; blindSpots.push({ id: 'bio-weak', area: 'Dating profile', title: 'Your bio isn’t doing any work', detail: 'A blank or generic bio forces others to guess. A good bio gives an easy hook for a first message and signals personality.', priority: 'high' }); }
  else if (profile.bio.trim().length < 60) { profileScore -= 5; blindSpots.push({ id: 'bio-short', area: 'Dating profile', title: 'Your bio could say more with less', detail: 'You have something there, but it’s too short to create a hook. A few specific details make you memorable.', priority: 'medium' }); }
  else { profileScore += 6; }

  if (profile.datingApps.length === 0) { profileScore -= 6; }
  if (profile.profileFrustration.toLowerCase().includes('match')) { profileScore -= 3; }

  // Appearance score
  let appearanceScore = 68;
  if (appearance.fitnessLevel === 'starter') { appearanceScore -= 8; }
  if (appearance.fitnessLevel === 'consistent') { appearanceScore += 8; }
  if (appearance.fitnessLevel === 'advanced') { appearanceScore += 14; }

  if (appearance.bodyGoal === 'lose-fat') {
    blindSpots.push({ id: 'body-fat', area: 'Appearance', title: 'Body composition is a high-leverage lever', detail: 'Losing fat is one of the fastest ways to sharpen your face, posture, and how clothes fit. The key is a sustainable plan, not a brutal one.', priority: appearance.fitnessLevel === 'starter' ? 'high' : 'medium' });
    if (appearance.fitnessLevel === 'starter') appearanceScore -= 6;
  }
  if (appearance.bodyGoal === 'build-muscle') {
    blindSpots.push({ id: 'body-muscle', area: 'Appearance', title: 'Muscle will change your silhouette more than clothes', detail: 'Building muscle improves proportions and presence. A simple progressive plan beats random workouts.', priority: appearance.fitnessLevel === 'starter' ? 'high' : 'medium' });
    if (appearance.fitnessLevel === 'starter') appearanceScore -= 6;
  }
  if (appearance.bodyGoal === 'recomp') {
    blindSpots.push({ id: 'body-recomp', area: 'Appearance', title: 'Recomposition needs structure, not guesswork', detail: 'Losing fat while gaining muscle is doable with the right training and protein target. Without structure, progress stalls.', priority: 'medium' });
  }

  if (appearance.styleVibe === 'unsure') { appearanceScore -= 10; blindSpots.push({ id: 'style-unsure', area: 'Style', title: 'No clear style direction', detail: 'When your style is undefined, you default to “safe” outfits that don’t say anything. A simple direction makes getting dressed easier and more attractive.', priority: 'high' }); }
  else { appearanceScore += 6; }

  if (appearance.hairSituation === 'want-change' || appearance.hairSituation === 'unsure' || appearance.hairSituation === 'thinning') {
    appearanceScore -= 6;
    blindSpots.push({ id: 'hair', area: 'Grooming', title: 'Your hair is an underused upgrade', detail: appearance.hairSituation === 'thinning' ? 'Thinning hair is common and manageable. The right cut and a proactive routine can make a big difference in confidence.' : 'Hair frames your face more than almost any other detail. A cut matched to your face shape and texture is a quick, high-impact win.', priority: 'medium' });
  } else {
    appearanceScore += 6;
  }

  if (appearance.groomingRoutine === 'minimal' || appearance.groomingRoutine === '') {
    appearanceScore -= 6;
    blindSpots.push({ id: 'grooming', area: 'Grooming', title: 'Grooming basics are leaving points on the table', detail: 'Small grooming habits (skin, facial hair, nails, scent) compound. They signal self-respect without looking like you’re trying too hard.', priority: 'medium' });
  } else if (appearance.groomingRoutine === 'solid') {
    appearanceScore += 5;
  }

  // Lifestyle score
  let lifestyleScore = 70;
  if (lifestyle.socialConfidence === 'low') { lifestyleScore -= 14; blindSpots.push({ id: 'social', area: 'Personal growth', title: 'Social confidence is the bottleneck', detail: 'Looks and profiles open doors, but confidence carries the conversation. This is trainable with small, repeatable reps.', priority: 'high' }); }
  else if (lifestyle.socialConfidence === 'medium') { lifestyleScore -= 4; }
  else { lifestyleScore += 12; }

  if (lifestyle.hobbies.length === 0) { lifestyleScore -= 10; blindSpots.push({ id: 'hobbies-none', area: 'Lifestyle', title: 'Your life doesn’t show enough texture', detail: 'Hobbies make you interesting to others and happier on your own. They also give you better photos and conversation hooks.', priority: 'high' }); }
  else if (lifestyle.hobbies.length < 2) { lifestyleScore -= 4; blindSpots.push({ id: 'hobbies-few', area: 'Lifestyle', title: 'Add one more real-world interest', detail: 'One hobby is a start. A second one adds range and makes your profile and conversations feel fuller.', priority: 'medium' }); }
  else { lifestyleScore += 8; }

  if (lifestyle.growthAreas.length === 0) { lifestyleScore -= 5; }
  else { lifestyleScore += Math.min(8, lifestyle.growthAreas.length * 2); }

  if (lifestyle.biggestBlocker.trim().length > 10) {
    blindSpots.push({ id: 'blocker', area: 'Mindset', title: 'A clear blocker you named: tackle it first', detail: `You called out “${lifestyle.biggestBlocker.trim().slice(0, 80)}${lifestyle.biggestBlocker.trim().length > 80 ? '…' : ''}”. Naming it is good — the plan below turns it into a small weekly action instead of a vague weight.`, priority: 'medium' });
  }

  profileScore = clamp(profileScore, 28, 96);
  appearanceScore = clamp(appearanceScore, 30, 96);
  lifestyleScore = clamp(lifestyleScore, 28, 96);

  // Weight overall based on goal
  let overallScore = Math.round(profileScore * 0.34 + appearanceScore * 0.36 + lifestyleScore * 0.30);
  if (basics.goal === 'dating') overallScore = Math.round(profileScore * 0.42 + appearanceScore * 0.34 + lifestyleScore * 0.24);
  if (basics.goal === 'confidence') overallScore = Math.round(profileScore * 0.20 + appearanceScore * 0.38 + lifestyleScore * 0.42);
  overallScore = clamp(overallScore, 25, 95);

  // Build modules
  const modules: PlanModule[] = [];

  // Fitness module
  const fitnessActions = [] as { title: string; detail: string }[];
  if (appearance.bodyGoal === 'lose-fat') {
    fitnessActions.push({ title: 'Set a gentle calorie deficit', detail: 'Aim for ~300–500 kcal below maintenance. Enough to see change, small enough to stick with.' });
    fitnessActions.push({ title: 'Walk 7–8k steps daily', detail: 'Low-effort movement that burns fat without killing recovery. Make it a non-negotiable baseline.' });
    fitnessActions.push({ title: 'Strength train 3x/week', detail: 'Keep muscle while you lean out. Full-body sessions: squat, hinge, push, pull, carry.' });
  } else if (appearance.bodyGoal === 'build-muscle') {
    fitnessActions.push({ title: 'Run a simple progressive program', detail: '3–4 full-body sessions/week. Add a little weight or reps each week — that’s the whole game.' });
    fitnessActions.push({ title: 'Eat at a small surplus', detail: '~200–300 kcal above maintenance with high protein. Slow gain = mostly muscle, not fat.' });
    fitnessActions.push({ title: 'Prioritize sleep & recovery', detail: '7–8 hours. Muscle is built between sessions, not during them.' });
  } else if (appearance.bodyGoal === 'recomp') {
    fitnessActions.push({ title: 'Lift 3x/week with progressive overload', detail: 'Compound movements, track your lifts. Consistency beats intensity.' });
    fitnessActions.push({ title: 'Hit a protein target', detail: 'Roughly 1.6–2.0g per kg bodyweight. Protein is the lever for recomposition.' });
    fitnessActions.push({ title: 'Keep calories around maintenance', detail: 'Slight deficit on rest days, slight surplus on training days if you want to get fancy — but consistency first.' });
  } else {
    fitnessActions.push({ title: 'Lock in a 3x/week movement routine', detail: 'Mix strength and cardio you actually enjoy. The best plan is the one you repeat.' });
    fitnessActions.push({ title: 'Set one measurable performance goal', detail: 'A stronger lift, a faster 5k, 10 pull-ups — something concrete to train toward.' });
    fitnessActions.push({ title: 'Protect sleep and hydration', detail: 'The boring basics that make everything else work.' });
  }
  const fitnessScore = clamp(appearanceScore + (appearance.fitnessLevel === 'advanced' ? 6 : appearance.fitnessLevel === 'starter' ? -4 : 2), 25, 96);
  modules.push({
    id: 'fitness',
    icon: 'dumbbell',
    title: appearance.bodyGoal === 'lose-fat' ? 'Fat loss & fitness' : appearance.bodyGoal === 'build-muscle' ? 'Muscle & strength' : 'Fitness & body composition',
    summary: appearance.bodyGoal === 'lose-fat'
      ? 'A sustainable cut that sharpens your look without burning you out.'
      : appearance.bodyGoal === 'build-muscle'
      ? 'A simple strength plan to build a more confident, capable frame.'
      : 'A structured plan to look and feel noticeably better in 8–12 weeks.',
    score: fitnessScore,
    priority: labelPriority(fitnessScore),
    actions: fitnessActions,
    weeklyFocus: fitnessActions[0].title,
  });

  // Style module
  const styleMap: Record<string, { title: string; detail: string }[]> = {
    'clean-minimal': [
      { title: 'Build a tight neutral core', detail: 'Well-fitted tees, an overshirt, dark denim, clean white sneakers. Fewer pieces, all interchangeable.' },
      { title: 'Nail the fit on shoulders and trousers', detail: 'Fit beats brand. A $40 shirt that fits beats a $200 one that doesn’t.' },
      { title: 'Add one signature detail', detail: 'A watch, a textured jacket, or quality shoes — one thing people remember.' },
    ],
    'smart-casual': [
      { title: 'Lock in two go-to outfits', detail: 'One for dates, one for daytime. Remove decision fatigue so you always show up sharp.' },
      { title: 'Upgrade your shoes and outer layer', detail: 'These are the two pieces people notice first. A clean loafer/boot and a structured jacket go far.' },
      { title: 'Use color sparingly', detail: 'Neutral base, one muted color accent. Easy, intentional, not loud.' },
    ],
    'streetwear': [
      { title: 'Focus on silhouette and proportion', detail: 'Balance oversized and fitted pieces. Intentional streetwear looks styled, not sloppy.' },
      { title: 'Invest in sneakers and one statement piece', detail: 'A strong sneaker rotation and one standout jacket/hoodie anchor the look.' },
      { title: 'Keep it clean', detail: 'Crisp pieces, good condition. The difference between “styled” and “messy” is maintenance.' },
    ],
    'classic': [
      { title: 'Get the basics tailored', detail: 'A tailored chino and a shirt that fits the shoulders changes everything.' },
      { title: 'Build a simple palette', detail: 'Navy, white, olive, tan. Timeless, easy to combine, always appropriate.' },
      { title: 'Choose quality over quantity', detail: 'Fewer, better pieces that age well. Classic style rewards restraint.' },
    ],
    'rugged': [
      { title: 'Lean into texture and sturdy fabrics', detail: 'Denim, boots, flannel, leather. Rugged works when it feels authentic, not costumey.' },
      { title: 'Fit still matters', detail: 'Rugged doesn’t mean baggy. Keep shoulders and waist clean.' },
      { title: 'Add one refined contrast', detail: 'A clean tee or simple watch balances the rougher pieces.' },
    ],
    'unsure': [
      { title: 'Pick a direction: clean-minimal', detail: 'The easiest high-win style. Neutrals, good fit, no loud logos. You can evolve from here.' },
      { title: 'Purge what doesn’t fit', detail: 'Anything worn out, ill-fitting, or “meh” goes. A smaller, better wardrobe is easier to use.' },
      { title: 'Take 3 outfit photos', detail: 'See yourself the way others do. Keep what works, note what feels off.' },
    ],
  };
  const styleScore = clamp(appearanceScore + (appearance.styleVibe === 'unsure' ? -8 : 6), 25, 96);
  modules.push({
    id: 'style',
    icon: 'shirt',
    title: 'Clothing & style',
    summary: appearance.styleVibe === 'unsure'
      ? 'A simple style direction that makes you look put-together without overthinking.'
      : `A sharper take on your ${appearance.styleVibe.replace('-', ' ')} direction — built around fit and ease.`,
    score: styleScore,
    priority: labelPriority(styleScore),
    actions: styleMap[appearance.styleVibe] || styleMap['unsure'],
    weeklyFocus: (styleMap[appearance.styleVibe] || styleMap['unsure'])[0].title,
  });

  // Hair & grooming
  const hairActions = [] as { title: string; detail: string }[];
  if (appearance.hairSituation === 'thinning') {
    hairActions.push({ title: 'Get a cut that works with thinning', detail: 'Shorter sides, textured top. A good barber can make thinning look intentional.' });
    hairActions.push({ title: 'Consider a proactive routine', detail: 'If it bothers you, talk to a professional about options. Doing nothing is also a choice — make it a conscious one.' });
  } else if (appearance.hairSituation === 'want-change' || appearance.hairSituation === 'unsure') {
    hairActions.push({ title: 'Book a barber and bring references', detail: 'Show 2–3 photos of cuts you like on similar hair texture. Ask what suits your face shape.' });
    hairActions.push({ title: 'Learn a 2-minute styling routine', detail: 'A small amount of the right product (matte clay/paste) makes a cut look finished.' });
  } else {
    hairActions.push({ title: 'Dial in maintenance', detail: 'Book your next cut before you leave the chair. Consistency keeps a good cut looking good.' });
    hairActions.push({ title: 'Upgrade your product', detail: 'One quality styling product matched to your hair type beats three random ones.' });
  }
  hairActions.push({ title: 'Lock grooming basics', detail: 'Skincare (cleanse + moisturize + SPF), tidy brows/facial hair, nails, a signature scent. 5 minutes, big return.' });
  const groomingScore = clamp(appearanceScore + (appearance.groomingRoutine === 'solid' ? 6 : -4), 28, 96);
  modules.push({
    id: 'grooming',
    icon: 'scissors',
    title: 'Hair & grooming',
    summary: 'High-impact details that frame your face and signal you take care of yourself.',
    score: groomingScore,
    priority: labelPriority(groomingScore),
    actions: hairActions,
    weeklyFocus: hairActions[0].title,
  });

  // Profile module
  const profileActions: { title: string; detail: string }[] = [
    { title: 'Lead with a clear, well-lit face photo', detail: 'Natural light, neutral background, relaxed expression. No sunglasses, no group shot first.' },
    { title: 'Show range in 4–6 photos', detail: 'Face, full-body, social moment, hobby/doing-something. Each photo should add new information.' },
    { title: 'Write a hook-first bio', detail: 'One specific detail + one playful hook. Give someone an easy reason to message you.' },
  ];
  if (profile.photoConfidence <= 2) {
    profileActions[0] = { title: 'Retake your main photo this week', detail: 'Golden-hour light, phone on a timer, clean background. Take 30 shots, pick 1. It’s a numbers game.' };
  }
  modules.push({
    id: 'profile',
    icon: 'camera',
    title: 'Dating profile',
    summary: 'Turn your profile into an honest, attractive signal — not a guessing game.',
    score: profileScore,
    priority: labelPriority(profileScore),
    actions: profileActions,
    weeklyFocus: profileActions[0].title,
  });

  // Hobbies & growth module
  const hobbyActions: { title: string; detail: string }[] = [];
  if (lifestyle.hobbies.length === 0) {
    hobbyActions.push({ title: 'Pick one social hobby this week', detail: 'Climbing, a run club, a cooking class, volleyball — something that gets you around people naturally.' });
    hobbyActions.push({ title: 'Pick one solo craft', detail: 'Something you genuinely enjoy. It builds identity and gives you something to talk about (and photograph).' });
  } else {
    hobbyActions.push({ title: 'Double down on your best hobby', detail: `You mentioned ${lifestyle.hobbies.slice(0, 2).join(' & ')}. Go deeper — join a group, set a small milestone, make it visible.` });
    hobbyActions.push({ title: 'Add one adjacent social activity', detail: 'A hobby that puts you in rooms with people is a cheat code for both dating and confidence.' });
  }
  const growthPick = lifestyle.growthAreas[0] || 'communication';
  const growthMap: Record<string, string> = {
    communication: 'Practice one small social rep daily: a genuine compliment, a question to a stranger, or speaking up once in a group.',
    confidence: 'Build confidence through evidence: keep one small promise to yourself every day for two weeks.',
    mindset: 'Write a 3-line journal nightly: what went well, what you learned, one thing you’ll do tomorrow.',
    career: 'Set one visible career move this month: ship something, ask for feedback, or learn one high-leverage skill.',
    'social-skills': 'Put yourself in one social situation weekly where you’re a beginner. Discomfort is the training.',
    style: 'Use your style plan as a daily practice: lay out tomorrow’s outfit the night before.',
  };
  hobbyActions.push({ title: 'Work your growth edge', detail: growthMap[growthPick] || growthMap['confidence'] });

  const growthScore = clamp(lifestyleScore, 28, 96);
  modules.push({
    id: 'growth',
    icon: 'spark',
    title: 'Hobbies & personal growth',
    summary: 'Build a life that’s interesting to live — the most attractive thing there is.',
    score: growthScore,
    priority: labelPriority(growthScore),
    actions: hobbyActions,
    weeklyFocus: hobbyActions[0].title,
  });

  // Sort blind spots by priority
  const order = { high: 0, medium: 1, low: 2 };
  blindSpots.sort((a, b) => order[a.priority] - order[b.priority]);
  const topBlindSpots = blindSpots.slice(0, 5);

  // Headline
  const name = basics.name.trim() || 'You';
  let headline = `${name}, here’s your honest edge.`;
  if (overallScore >= 78) headline = `${name}, you’ve got a strong base — now sharpen it.`;
  else if (overallScore < 55) headline = `${name}, a few focused changes will go a long way.`;

  const summary = overallScore >= 78
    ? 'You’re already doing a lot right. Your plan focuses on the small, high-leverage tweaks that separate “good” from “standout.”'
    : overallScore >= 60
    ? 'You have solid foundations with a few clear blind spots. Focus on the top priorities below and you’ll see real change within weeks.'
    : 'There’s meaningful upside here. The good news: the biggest improvements are also the most straightforward. Start with the high-priority moves below.';

  return {
    overallScore,
    profileScore,
    appearanceScore,
    lifestyleScore,
    blindSpots: topBlindSpots,
    modules,
    headline,
    summary,
  };
}