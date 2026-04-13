/* Scenarios — ported from startup-v3.html */
/* eslint-disable */
import type { Scenario } from '@/types/content';

export const SCENARIOS: Scenario[] = [
  {
    id: 1, moduleId: 3,
    title: "Build First or Validate First?",
    prompt: "You have an idea for a food-ordering app for your college campus. A friend says you should spend 3 months building a polished app before showing anyone. What do you do?",
    choices: [
      { text: "Spend 3 months building a complete, polished app before launching.",
        quality: "bad",
        outcome: "You launched but only 5 people used it. Without early feedback you built features users did not want and missed the ones they did. This is the #1 startup mistake — building first, learning last." },
      { text: "Create a simple WhatsApp group and manually take orders for 1 week to test if demand exists.",
        quality: "good",
        outcome: "Brilliant. You validated demand in 7 days with ₹0 cost. 40 people ordered through the WhatsApp group. Now you know it works before writing a single line of app code. This is exactly how many great startups began." },
      { text: "Show it only to close friends and family to get feedback.",
        quality: "ok",
        outcome: "Better than building blindly, but friends and family tend to be too positive. You need honest feedback from real strangers who have no reason to be nice to you." },
      { text: "File a patent to protect the idea before showing anyone.",
        quality: "bad",
        outcome: "Ideas alone cannot be patented, and even if they could, spending time and money on patents before you have a single user is almost always a waste at this stage. Execution beats ideas every time." }
    ]
  },
  {
    id: 2, moduleId: 4,
    title: "Launch or Keep Improving?",
    prompt: "You have built a working MVP. It does the core thing well but has some rough edges and missing features. Your mentor says 'ship it now'. Your friend says 'fix everything first'. What do you do?",
    choices: [
      { text: "Wait 2 more months to fix all bugs and add 5 more features before launching.",
        quality: "bad",
        outcome: "By the time you launch, a competitor has already entered the market with a simpler product and has 500 users. The 5 features you added? Users don't care about 4 of them." },
      { text: "Launch to a small group of 20–50 real users immediately and collect their feedback.",
        quality: "good",
        outcome: "Within 2 weeks you have real data. Users loved 2 features and ignored 3 others. The bug that worried you most? Nobody noticed. You now know exactly what to build next. This is the Lean Startup approach." },
      { text: "Show it only to friends and family to test it more.",
        quality: "ok",
        outcome: "Safe, but not sufficient. Friends give biased, overly positive feedback. You need strangers — real target users — to give you honest reactions." },
      { text: "Write a detailed spec document first, then rebuild it from scratch properly.",
        quality: "bad",
        outcome: "This is a classic startup trap. Rebuilding from scratch because your MVP is 'not clean enough' wastes months. Your MVP's job is to generate learning, not to be perfect." }
    ]
  },
  {
    id: 3, moduleId: 5,
    title: "The First Rejection",
    prompt: "You pitched your startup idea to 10 potential users. 8 out of 10 said 'No, I would not use this.' How do you respond?",
    choices: [
      { text: "Give up — 8 out of 10 rejections means the idea clearly does not work.",
        quality: "bad",
        outcome: "Quitting after the first round of feedback is premature. Almost every successful startup faced early rejection. The question is not 'did people say no?' but 'why did they say no?' — that is where the insight lives." },
      { text: "Ignore the feedback and keep building what you originally planned.",
        quality: "bad",
        outcome: "Ignoring 80% of your potential customers is a recipe for building something nobody wants. This is one of the most common and expensive startup mistakes." },
      { text: "Ask each of the 8 people exactly WHY they said no, and look for patterns in their answers.",
        quality: "good",
        outcome: "This is the right move. You discover 6 of the 8 people said no because of one specific problem with your approach — not the core idea. You adjust your approach and the next 10 people respond 7 out of 10 positively. Feedback is data." },
      { text: "Focus only on the 2 people who said yes and build specifically for them.",
        quality: "ok",
        outcome: "Reasonable — 2 real users who want your product is actually a valid start. But without understanding why the other 8 said no, you may be building a product with a very limited addressable market." }
    ]
  },
  {
    id: 4, moduleId: 6,
    title: "The 50/50 Dilemma",
    prompt: "Your best friend wants to co-found a startup with you. You have been working on the idea alone for 3 months. They just joined last week. They say '50/50 equity or I am not joining'. What do you do?",
    choices: [
      { text: "Agree to 50/50 — they are your best friend and you do not want to damage the relationship.",
        quality: "bad",
        outcome: "You agree, but 18 months later they leave to take a job offer — and they take 50% of the company equity with them. Your investor calls it a 'fatal cap table problem'. The 50/50 split without a vesting schedule was a serious mistake." },
      { text: "Propose 60/40 in your favour with a 4-year vesting schedule for both — and explain your 3 months of prior work.",
        quality: "good",
        outcome: "They push back briefly, but respect the logic. You both sign a proper co-founder agreement with vesting. Two years later, when they want to leave, their unvested shares return to the pool. The company stays healthy." },
      { text: "Reject the offer entirely — anyone who demands 50/50 before contributing is showing a red flag.",
        quality: "ok",
        outcome: "This could be right. Insisting on equal equity without equal contribution is often a warning sign about how someone values fairness. You look for a co-founder who understands equity reflects contribution." },
      { text: "Agree to 50/50 but add a clause that equity can be revised after 6 months based on actual contribution.",
        quality: "ok",
        outcome: "Creative, but difficult to enforce fairly — 'contribution' is hard to measure objectively and this kind of clause often leads to disputes. A cleaner vesting schedule from the start is a better approach." }
    ]
  },
  {
    id: 5, moduleId: 8,
    title: "Feature Overload",
    prompt: "Your app has 40 feature requests from users. Your developer says you can only build 3 things this month. Your co-founder wants to build the most technically impressive features. What do you do?",
    choices: [
      { text: "Let the developer choose — they know what is easiest to build.",
        quality: "bad",
        outcome: "Developers optimise for technical interest, not user value. A month later you have 3 technically impressive features that only 5% of users care about." },
      { text: "Build the 3 features that the most users requested AND that solve a core retention problem.",
        quality: "good",
        outcome: "You focus on features that keep users coming back. Retention improves from 20% to 35% week-2. This is product-market fit work — solving the most painful problems for the most people." },
      { text: "Build all 40 features quickly at lower quality to satisfy more users.",
        quality: "bad",
        outcome: "You ship 40 half-finished features. The app becomes slow, confusing, and buggy. Users churn faster than before. This is one of the most common early-stage product mistakes." },
      { text: "Talk to 10 users this week and ask them which of the 40 features would most change their behaviour.",
        quality: "good",
        outcome: "You discover that 8 out of 10 users care about only 2 specific features. You build those first and one other quick win. Retention improves significantly." }
    ]
  },
  {
    id: 6, moduleId: 9,
    title: "Friend or Expert?",
    prompt: "You need your first developer. Option A: your college friend who knows basic coding and will work for ₹15,000/month. Option B: an experienced developer who has built similar products and costs ₹60,000/month. What do you do?",
    choices: [
      { text: "Hire the college friend — trust matters and it saves ₹45,000 every month.",
        quality: "bad",
        outcome: "Three months later your app has fundamental architecture problems that will cost 4x more time and money to fix than if it had been built correctly from the start. Early technical decisions compound — bad foundations are expensive." },
      { text: "Hire the experienced developer for the first 3 months to build the right foundation, then reassess.",
        quality: "good",
        outcome: "The experienced developer builds a clean, scalable codebase. In month 4, you can hand parts of it to a more junior person. The higher upfront cost saves significantly in technical debt and rework later." },
      { text: "Give the college friend a paid test project first — ask them to build a small feature in 1 week.",
        quality: "ok",
        outcome: "Smart shortcut. You evaluate real output before committing. If they deliver clean, working code, great. If not, you have your answer before signing anyone on full-time." },
      { text: "Use a no-code tool to build the MVP yourself and avoid hiring anyone for now.",
        quality: "ok",
        outcome: "Excellent if your product can be validated with no-code tools. This keeps your burn rate low and gives you real user data before committing to expensive technical hires." }
    ]
  },
  {
    id: 7, moduleId: 10,
    title: "The Underperformer",
    prompt: "One of your earliest team members has been missing deadlines and delivering low-quality work for 6 weeks. The rest of the team has noticed. They are a good person and a friend. What do you do?",
    choices: [
      { text: "Say nothing — they will probably improve on their own and bringing it up will be awkward.",
        quality: "bad",
        outcome: "Another 6 weeks pass. Nothing improves. Two of your best team members privately mention that they are frustrated — low standards are being tolerated. One starts considering leaving." },
      { text: "Let them go immediately without any prior conversation.",
        quality: "bad",
        outcome: "Firing without a prior conversation is unfair and often avoidable. In some jurisdictions it may also create legal risk. Give people a clear chance to improve before making a final decision." },
      { text: "Have an honest private conversation: explain specifically what the gap is, what good looks like, and give a clear timeline to improve.",
        quality: "good",
        outcome: "They appreciate the directness. It turns out they were dealing with a personal issue and had been afraid to say anything. You adjust their workload for 4 weeks. Performance recovers significantly. The team sees that you handle problems with honesty and care." },
      { text: "Move them to a lower-visibility role and hope they perform better there.",
        quality: "ok",
        outcome: "This avoids the direct conversation but does not address the root issue. If the problem is skill, this may help. If the problem is motivation or communication, it will likely reappear in the new role too." }
    ]
  },
  {
    id: 8, moduleId: 11,
    title: "Ads or Organic Growth?",
    prompt: "Your SaaS startup has 50 paying users and ₹1 lakh to invest in growth. Your co-founder wants to spend it all on Instagram and Google ads immediately. What do you do?",
    choices: [
      { text: "Spend all ₹1 lakh on paid ads immediately — more exposure = more users.",
        quality: "bad",
        outcome: "You spend ₹1 lakh and get 80 trial signups — but only 3 convert to paid users. Your CAC is over ₹33,000 per customer for a product that earns ₹500/month. You have burned your budget before understanding why most users do not convert. Paid ads before product-market fit is almost always money wasted." },
      { text: "Spend ₹0 on ads. Instead, personally reach out to 50 highly targeted potential customers this week with a specific, tailored message.",
        quality: "good",
        outcome: "In 2 weeks, 11 of 50 people respond positively and 4 become paying customers. You learned exactly why they bought and which message resonated. Now you have a repeatable sales pitch — and the knowledge of what to say in ads if you eventually run them. Zero budget, 4 new customers, and real insight." },
      { text: "Split the budget: ₹50k on ads, ₹50k on a freelance writer to create content that attracts organic traffic.",
        quality: "ok",
        outcome: "A reasonable balance, but the organic content will take 3–6 months to show results. The ₹50k in ads with a product not yet optimised for conversion will still likely underperform. The insight you need right now comes from direct conversations, not advertising." },
      { text: "Ask your 50 existing users to refer friends in exchange for 1 month free — launch a referral programme.",
        quality: "good",
        outcome: "Smart. Referral programmes are one of the highest ROI growth mechanisms for SaaS products. Your existing users already trust the product. Within 6 weeks you gain 22 new users at essentially zero cost. You also learn which types of users refer most actively — revealing your most engaged customer segment." }
    ]
  },
  {
    id: 9, moduleId: 12,
    title: "The VC Offer",
    prompt: "A VC firm offers your early-stage startup ₹2 crore for 30% equity. You have 8 months of runway and 200 monthly active users but zero revenue yet. Your co-founder says accept immediately. What do you do?",
    choices: [
      { text: "Accept immediately — ₹2 crore in the bank is life-changing, whatever the terms.",
        quality: "bad",
        outcome: "You accept. But 30% at pre-revenue values your company at only ₹6.67 crore. When you reach revenue 6 months later, you realise you gave away 30% at a fraction of what it was worth. Founders who rushed this deal with better VCs describe it as one of their most expensive early mistakes." },
      { text: "Decline entirely — 30% is far too high a price. You will raise money only when the terms are better.",
        quality: "bad",
        outcome: "You decline, continue operating, but hit an unexpected technical setback. Your runway drops to 3 months and you are now fundraising under severe cash pressure — leading to even worse terms. Rejecting a reasonable offer to wait for perfect terms rarely works at the pre-revenue stage." },
      { text: "Counter-propose: ₹1 crore for 12–15% equity — explaining you need only a smaller round to reach first revenue, after which you will be worth significantly more.",
        quality: "good",
        outcome: "The VC agrees to ₹1 crore for 15%. Six months later you hit ₹5 lakh MRR and raise a much larger round at 4x the valuation. The founders who took the smaller early round on better terms end up with dramatically more ownership at exit." },
      { text: "Ask the VC for 3 months to reach your first paid customers before finalising terms — proposing to reconvene with revenue data in hand.",
        quality: "good",
        outcome: "The VC agrees — they respect the discipline. You spend 3 months focused on revenue. You land 15 paying customers at ₹3,000/month. Your MRR is now ₹45,000. You return to the conversation with a much stronger position and negotiate 20% equity for the same ₹2 crore. Traction is the best negotiating leverage." }
    ]
  },
  {
    id: 10, moduleId: 14,
    title: "Build AI or Use AI?",
    prompt: "You are building a creator tools startup — a video script writing assistant. Your developer wants to spend 3 months building your own custom AI model from scratch. An alternative is to integrate an existing AI API (Claude, GPT-4) in 2 weeks and use that time to build product features. What do you do?",
    choices: [
      { text: "Build a custom AI model from scratch — it will be more differentiated and defensible.",
        quality: "bad",
        outcome: "Three months and ₹8 lakh later, your custom model underperforms GPT-4 significantly. Training data, compute costs, and engineering complexity all exceeded estimates. Meanwhile, a competitor launched using an existing API and already has 500 users. Building custom AI without massive data and resources is almost never the right early-stage move." },
      { text: "Integrate an existing AI API immediately — use the 3 months to build features, test with real users, and learn what creators actually need.",
        quality: "good",
        outcome: "In 2 weeks you have a working product. Over 3 months you talk to 80 creators and build 6 specific features they love — tones optimised for YouTube vs. Instagram, hook generators, repurposing tools. Your product is genuinely useful despite using the same underlying AI as everyone else. Your moat is your understanding of creators, not the AI model itself." },
      { text: "Hire an AI researcher to build a custom model while the rest of the team builds features using existing APIs.",
        quality: "ok",
        outcome: "Ambitious, and possibly viable if well-funded. But splitting a small team's resources this early often means you do both poorly. The AI researcher's work will take 6–12 months to deliver anything useful. Most early-stage teams are better off going deep on the product and user understanding first." },
      { text: "Use existing AI APIs for now, but collect all user interaction data carefully — building toward a fine-tuned model in 12 months once you understand the exact use cases.",
        quality: "good",
        outcome: "This is the intelligent long-term play. You launch fast, collect real usage data, and identify exactly what users need AI to do better. In 12 months you fine-tune an existing base model on your proprietary data — which is much cheaper and faster than training from scratch and produces dramatically better results for your specific use case." }
    ]
  }
];
