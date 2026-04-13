/* Modules — ported from startup-v3.html */
/* eslint-disable */
import { C } from './lessons';
import type { Module } from '@/types/content';

export const MODULES: Module[] = [
  {
    id: 1, icon: "&#128187;",
    title: "What is IT?",
    tag: "Module 1", readTime: { beginner: "5 min", advanced: "5 min" },
    summary: "Understand Information Technology and why it powers every modern business.",
    content: C[1],
    quizzes: [
      {
        question: "What does IT stand for?",
        options: ["Intelligent Tools", "Information Technology", "Internet Tasks", "Integrated Testing"],
        correct: 1,
        explanation: "IT stands for Information Technology — the use of computers, software, and the internet to store and process information."
      },
      {
        question: "Which of these is an example of hardware?",
        options: ["WhatsApp", "Google Chrome", "A laptop keyboard", "An Instagram post"],
        correct: 2,
        explanation: "Hardware is anything physical you can touch. A keyboard is hardware. WhatsApp and Chrome are software."
      },
      {
        question: "What is software?",
        options: ["Programs and apps that run on devices", "The physical parts of a computer", "The internet connection", "A type of computer chip"],
        correct: 0,
        explanation: "Software is the set of instructions (programs, apps) that run on hardware. You cannot touch it."
      },
      {
        question: "What does 'the cloud' mean in IT?",
        options: ["Weather-related technology", "A type of processor", "Storing and running things on remote servers over the internet", "A software company name"],
        correct: 2,
        explanation: "The cloud means using powerful remote servers over the internet to store files and run software — instead of only using your own device."
      },
      {
        question: "Why should a startup founder understand IT?",
        options: ["To write all the code themselves", "To make smart decisions about tools and technology", "To become a software engineer", "To avoid hiring anyone technical"],
        correct: 1,
        explanation: "Founders need to understand IT well enough to choose the right tools, communicate with developers, and understand costs and feasibility — not necessarily to build everything."
      }
    ],
    checklist: [
      { key: "m1_c1", label: "List 3 apps you use every day and write what problem each one solves" },
      { key: "m1_c2", label: "Look up what a 'server' is and explain it in your own words in one sentence" },
      { key: "m1_c3", label: "Find out what operating system your phone or laptop uses (e.g. Android, iOS, Windows)" },
      { key: "m1_c4", label: "Name one way IT could help solve a real problem you see in your area" }
    ],
    scenarioId: null,
    tags: ["IT", "technology", "computers", "internet", "software", "hardware", "cloud", "server"],
    xp: 100
  },
  {
    id: 2, icon: "&#128188;",
    title: "What is a Business?",
    tag: "Module 2", readTime: { beginner: "5 min", advanced: "5 min" },
    summary: "Learn the core building blocks of any business and how value and profit are created.",
    content: C[2],
    quizzes: [
      {
        question: "What is the core formula for any business?",
        options: ["Big team + big office + big budget", "Idea + website + social media", "Problem + Solution + People willing to pay", "Product + logo + marketing campaign"],
        correct: 2,
        explanation: "Every business, from a street stall to Google, works on the same formula: find a real problem, create a solution, and find people willing to pay for it."
      },
      {
        question: "A tiffin service earns ₹6,000/day and spends ₹4,000/day. What is the daily profit?",
        options: ["₹6,000", "₹10,000", "₹2,000", "₹4,000"],
        correct: 2,
        explanation: "Profit = Revenue − Cost. ₹6,000 − ₹4,000 = ₹2,000 per day."
      },
      {
        question: "Netflix is best described as which type of offering?",
        options: ["A physical product — you receive a DVD", "A service — you pay monthly for access to content", "A hardware company", "A free app"],
        correct: 1,
        explanation: "Netflix is a service — you pay a recurring fee for access to streaming content. You don't own anything physical."
      },
      {
        question: "What is 'revenue'?",
        options: ["The profit after paying all costs", "Total money a business earns before paying costs", "The cost of raw materials only", "The money invested by founders"],
        correct: 1,
        explanation: "Revenue is the total money earned from sales, before subtracting costs. Revenue − Costs = Profit."
      },
      {
        question: "Which of these is most critical for a business to survive long-term?",
        options: ["Having a famous brand name", "Having 50+ employees", "Earning more money than it spends (profit)", "Having an office in a metro city"],
        correct: 2,
        explanation: "Without profit (or a clear path to it), a business cannot survive. Even great brands collapse if costs exceed revenue consistently."
      }
    ],
    checklist: [
      { key: "m2_c1", label: "Think of a local business you admire — write what problem it solves and who pays" },
      { key: "m2_c2", label: "Calculate a simple example: if you sold 20 items at ₹80 each, and each cost ₹50 to make, what is the profit?" },
      { key: "m2_c3", label: "Name one product and one service you use regularly" },
      { key: "m2_c4", label: "Write down an idea for a very simple business you could theoretically start today" }
    ],
    scenarioId: null,
    tags: ["business", "value", "customers", "revenue", "cost", "profit", "product", "service"],
    xp: 100
  },
  {
    id: 3, icon: "&#128640;",
    title: "What is a Startup?",
    tag: "Module 3", readTime: { beginner: "6 min", advanced: "6 min" },
    summary: "Discover what makes a startup different from a regular business and why they matter.",
    content: C[3],
    quizzes: [
      {
        question: "What mainly makes a startup different from a regular small business?",
        options: ["It has more employees", "It is designed to grow very fast using technology", "It only operates online", "It is always funded by investors"],
        correct: 1,
        explanation: "The defining feature of a startup is the intent and design to grow very fast — usually using technology to scale beyond geographic limits."
      },
      {
        question: "Which of these best fits the definition of a startup?",
        options: ["A family restaurant serving the same street for 30 years", "A freelance graphic designer", "Zepto — grocery delivery app scaling to 100+ cities using technology", "A government IT department"],
        correct: 2,
        explanation: "Zepto fits the startup definition: new company + technology + designed for fast, large-scale growth."
      },
      {
        question: "What does 'disruption' mean in the business world?",
        options: ["Interrupting a competitor's website", "Using a new approach to completely change or replace an existing market", "Firing employees suddenly", "Breaking government rules"],
        correct: 1,
        explanation: "Disruption means using a better, technology-driven approach to change how an entire industry works — like Ola disrupting taxis, or Paytm disrupting cash payments."
      },
      {
        question: "What is the most common reason startups fail?",
        options: ["They build something people do not actually want", "The founders are too young", "They spend too much on marketing", "They do not have a fancy office"],
        correct: 0,
        explanation: "CB Insights research shows 'no market need' (building something nobody wants) is the #1 startup failure reason, cited in 42% of post-mortems."
      },
      {
        question: "What age did Ritesh Agarwal start OYO Rooms?",
        options: ["25", "30", "18", "22"],
        correct: 2,
        explanation: "Ritesh Agarwal founded OYO at 18 years old. Age is not a barrier to starting a startup."
      }
    ],
    checklist: [
      { key: "m3_c1", label: "Name one Indian startup you admire — write why in 2 sentences" },
      { key: "m3_c2", label: "Find out when that startup was founded and approximately how many users it has now" },
      { key: "m3_c3", label: "Write your own startup idea in one sentence: 'I want to build [product] for [who] so they can [benefit]'" },
      { key: "m3_c4", label: "Write the main problem your idea solves and who experiences that problem" }
    ],
    scenarioId: 1,
    tags: ["startup", "growth", "scale", "disruption", "technology", "failure", "India"],
    xp: 120
  },
  {
    id: 4, icon: "&#128273;",
    title: "How to Start a Startup",
    tag: "Module 4", readTime: { beginner: "7 min", advanced: "7 min" },
    summary: "A step-by-step guide from idea to first users: validate, build MVP, and launch.",
    content: C[4],
    quizzes: [
      {
        question: "What should you do FIRST after getting a startup idea?",
        options: ["Register a company immediately", "Talk to potential users to see if the problem is real", "Build the full product", "Create a logo and brand identity"],
        correct: 1,
        explanation: "Always validate before building. Talk to 10–20 real potential users to confirm the problem exists and people would pay to solve it."
      },
      {
        question: "What is an MVP?",
        options: ["Most Valuable Player — the best person on your team", "Most Valuable Product — your premium tier", "The simplest version of your product that tests your core idea with real users", "A detailed business plan"],
        correct: 2,
        explanation: "MVP = Minimum Viable Product. It is the smallest, simplest version of your product that lets you test your assumption with real users."
      },
      {
        question: "What does 'validation' mean in a startup context?",
        options: ["Getting government approval for your app", "Proving people actually want your idea before you spend months building it", "Testing if your code has no bugs", "Getting likes on a social media post"],
        correct: 1,
        explanation: "Validation is about confirming that a real problem exists AND that real people would pay for your solution — before you invest time and money in building."
      },
      {
        question: "Dropbox tested their idea before writing any code by doing what?",
        options: ["Running paid ads on Google", "Making a 3-minute demo video — and collected 75,000 signups", "Launching a beta app to 1,000 users", "Pitching to venture capital firms"],
        correct: 1,
        explanation: "Dropbox made a simple explainer video showing how the product would work. This validated demand before a single line of actual product code was written."
      },
      {
        question: "The Build-Measure-Learn loop is from which famous book?",
        options: ["Zero to One by Peter Thiel", "The Hard Thing About Hard Things by Ben Horowitz", "The Lean Startup by Eric Ries", "Good to Great by Jim Collins"],
        correct: 2,
        explanation: "Eric Ries introduced the Build-Measure-Learn loop in 'The Lean Startup'. It describes how startups should iterate rapidly based on user feedback."
      }
    ],
    checklist: [
      { key: "m4_c1", label: "Write your startup idea in one sentence" },
      { key: "m4_c2", label: "Write the main problem it solves and who faces it" },
      { key: "m4_c3", label: "List 3 different types of people who would benefit from your solution" },
      { key: "m4_c4", label: "Sketch your MVP on paper — what is the single core thing it must do?" },
      { key: "m4_c5", label: "Ask 5 real people if they face the problem you are solving and write down their answers" }
    ],
    scenarioId: 2,
    tags: ["starting", "idea", "validation", "MVP", "lean startup", "launch", "build measure learn"],
    xp: 150
  },
  {
    id: 5, icon: "&#129504;",
    title: "Founder Skills",
    tag: "Module 5", readTime: { beginner: "6 min", advanced: "6 min" },
    summary: "The 7 core skills every great founder builds — and none of them require a special degree.",
    content: C[5],
    quizzes: [
      {
        question: "Which skill helps a founder understand what users truly feel and need?",
        options: ["Advanced coding", "Fundraising ability", "Empathy", "Public speaking only"],
        correct: 2,
        explanation: "Empathy — truly understanding the user's feelings and needs — is what separates founders who build products people love from those who build products nobody uses."
      },
      {
        question: "What does 'resilience' mean for a founder?",
        options: ["Being physically very strong", "The ability to keep going after failure and setbacks", "Knowing how to code under pressure", "Raising money quickly when needed"],
        correct: 1,
        explanation: "Resilience is the mental ability to keep going despite rejection, failure, and setbacks. Every successful founder has faced major setbacks — what separated them was getting back up."
      },
      {
        question: "A founder spent 8 months building a product. Users say they do not want it. The founder ignores the feedback and keeps building. Which skill are they missing?",
        options: ["Adaptability — the willingness to change direction based on real feedback", "Communication skills", "Technical coding skills", "Financial management"],
        correct: 0,
        explanation: "Adaptability (or willingness to pivot) is crucial. Ignoring user feedback and persisting with a rejected idea wastes time and money."
      },
      {
        question: "What does effective communication mean for a startup founder?",
        options: ["Making impressive PowerPoint slides", "Being loud and extroverted at networking events", "Clearly explaining your idea to users, team members, and investors", "Posting on LinkedIn every day"],
        correct: 2,
        explanation: "Communication for a founder is the ability to make people clearly understand your idea — whether they are a potential user, a team member you want to recruit, or an investor you want to convince."
      },
      {
        question: "Which of these shows a growth mindset?",
        options: ["'I am simply not talented enough for this'", "'I failed — what can I learn from this and do differently?'", "'Some people are just born to succeed and I am not one of them'", "'I should only try things I already know I am good at'"],
        correct: 1,
        explanation: "A growth mindset treats failure as feedback and a learning opportunity — not as proof of inability. Carol Dweck's research shows growth mindset is a key predictor of long-term success."
      }
    ],
    checklist: [
      { key: "m5_c1", label: "Write down your top 2 natural strengths (what do people say you are good at?)" },
      { key: "m5_c2", label: "Write down the 1 skill from this module you most need to improve" },
      { key: "m5_c3", label: "Read or watch a 5-minute story about one founder you admire" },
      { key: "m5_c4", label: "Write one sentence: What is the hardest part of becoming a founder for YOU personally?" }
    ],
    scenarioId: 3,
    tags: ["skills", "mindset", "founder", "resilience", "empathy", "communication", "learning", "decision making"],
    xp: 120
  },
  /* ---- Modules 6–10: full content ---- */
  {
    id: 6, icon: "&#129309;",
    title: "Co-Founder Guide",
    tag: "Module 6", readTime: { beginner: "6 min", advanced: "6 min" },
    summary: "How to find, choose, split equity with, and legally protect yourself from a co-founder.",
    content: C[6],
    quizzes: [
      { question: "What does 'complementary skills' mean in a co-founder relationship?",
        options: ["Both founders know the same things so there are no gaps","The co-founder compliments your work a lot","Each founder covers the other's weakest areas so together you are stronger","Both founders have the same background and education"],
        correct: 2, explanation: "Complementary means different but fitting together. If you are strong in business, find someone strong in building the product — together you cover more ground." },
      { question: "What is a vesting schedule?",
        options: ["A payment plan for investor funding","A system where equity is earned gradually over time, protecting the company if a co-founder leaves early","A list of the company's clothing and uniform policy","A schedule for when the company will launch new products"],
        correct: 1, explanation: "Vesting means equity is earned over time (e.g. 25% per year over 4 years). If a co-founder leaves after year 1, they only keep 25% — protecting the company and remaining founders." },
      { question: "What should you do BEFORE starting to build a product with a co-founder?",
        options: ["Nothing — a handshake is enough between friends","Start building first and sort out legal stuff later","Sign a co-founder agreement covering equity, roles, vesting, and exit terms","Raise funding first so there is money to pay lawyers later"],
        correct: 2, explanation: "A co-founder agreement protects both parties. It feels unnecessary when everything is good — and becomes critical when disagreements arise. Do it before you start." },
      { question: "You are business-focused. What type of co-founder skill would complement you best?",
        options: ["Another business-focused person who is also great at sales","Someone with technical skills who can build the product","A friend who is supportive and easy to work with","Someone with a lot of connections in the industry"],
        correct: 1, explanation: "Complementary means covering what you lack. A technical co-founder who can build the product covers the gap a business-focused founder has." },
      { question: "Why is a 50/50 equity split often problematic?",
        options: ["It means both founders get too little money","It creates deadlock — when both have equal say, disagreements cannot be broken without one person overriding the other","Investors never fund companies with equal splits","It is illegal in most countries"],
        correct: 1, explanation: "With 50/50, every major disagreement can lead to a deadlock. Many experienced founders recommend a slight imbalance (e.g. 51/49) so one person has final decision-making power." }
    ],
    checklist: [
      { key: "m6_c1", label: "Write down the 3 skills you most need in a co-founder (be honest about your own gaps)" },
      { key: "m6_c2", label: "List 2–3 people you know who have complementary skills — would any make a good co-founder?" },
      { key: "m6_c3", label: "Research what an equity vesting schedule looks like (4-year vest, 1-year cliff is standard)" },
      { key: "m6_c4", label: "Look up a co-founder agreement template and read what it covers" }
    ],
    scenarioId: 4,
    tags: ["co-founder","equity","vesting","partnership","agreement","complementary"],
    xp: 120
  },
  {
    id: 7, icon: "&#128736;",
    title: "Technical Knowledge Roadmap",
    tag: "Module 7", readTime: { beginner: "7 min", advanced: "7 min" },
    summary: "What every non-technical founder needs to understand about tech to make smart decisions.",
    content: C[7],
    quizzes: [
      { question: "A user sees a button, a form, and a colourful screen on an app. Which part of the tech is this?",
        options: ["Backend","Database","Frontend","API"],
        correct: 2, explanation: "Frontend is everything the user sees and interacts with — the visual interface, buttons, forms, and layout." },
      { question: "What is a database in simple terms?",
        options: ["A type of programming language","An organised system for storing all your app's data — like users, orders, and messages","The visual design layer of your app","A cloud computing service"],
        correct: 1, explanation: "A database stores and organises all your app's data. Without a database, your app cannot remember anything between sessions." },
      { question: "When you pay inside an app using Razorpay, your app is using Razorpay's...",
        options: ["Frontend template","Database","API","Cloud server"],
        correct: 2, explanation: "Razorpay's API allows your app to call their payment processing system without building payment infrastructure from scratch." },
      { question: "Which of these is a no-code tool that lets founders build apps without programming?",
        options: ["Python","Bubble","MySQL","Git"],
        correct: 1, explanation: "Bubble is a no-code platform for building web apps visually. Python, MySQL, and Git are developer tools that require coding." },
      { question: "What is 'technical debt'?",
        options: ["Money borrowed to hire developers","Shortcuts in code that make it faster to build now but harder and costlier to maintain later","The total cost of your app's cloud infrastructure","A type of developer loan scheme"],
        correct: 1, explanation: "Technical debt = taking shortcuts now that slow you down later. Like borrowing money — fast in the short term, expensive long term if left unpaid." }
    ],
    checklist: [
      { key: "m7_c1", label: "Sign up for a free account on Bubble or Glide and explore what is possible without code" },
      { key: "m7_c2", label: "Look up what 'frontend' and 'backend' mean and explain each in one sentence in your own words" },
      { key: "m7_c3", label: "Find one API your startup idea might use (e.g. payments, maps, SMS) — look up if it has a free tier" },
      { key: "m7_c4", label: "Write a one-paragraph spec for one feature of your product — practice being clear and specific" }
    ],
    scenarioId: null,
    tags: ["tech","frontend","backend","database","API","no-code","technical debt","developer"],
    xp: 150
  },
  {
    id: 8, icon: "&#128202;",
    title: "Product Management",
    tag: "Module 8", readTime: { beginner: "6 min", advanced: "6 min" },
    summary: "How to decide what to build, prioritise ruthlessly, and know when you have product-market fit.",
    content: C[8],
    quizzes: [
      { question: "What is a product roadmap?",
        options: ["A map of your office layout","A legal document filed when you launch","A plan showing what you are building now, next, and in the future — updated as you learn","A list of all the features your app will ever have"],
        correct: 2, explanation: "A product roadmap is a living plan — not a fixed schedule. It shows priorities across Now, Next, and Later, and it changes as you learn from users." },
      { question: "Which feature should you prioritise first?",
        options: ["The most technically impressive feature","The feature with the highest impact and the lowest effort to build","The feature that the CEO personally likes most","The feature that takes the longest to build"],
        correct: 1, explanation: "High impact + Low effort = highest priority. This gives you the most value for the least cost." },
      { question: "Which of these is a sign that a startup has NOT yet found product-market fit?",
        options: ["Users return every day without any push notifications","People recommend the product to friends without incentive","Users sign up once but never come back","Word-of-mouth is the main source of new users"],
        correct: 2, explanation: "Low retention (signing up but not coming back) is a clear signal of missing product-market fit. Users who love a product return repeatedly." },
      { question: "A user story is written from whose perspective?",
        options: ["The developer's","The investor's","The founder's","The user's"],
        correct: 3, explanation: "User stories are always written from the user's point of view — 'As a [user], I want to [do X] so that [I get Y].' This keeps the team focused on real user needs." },
      { question: "What is the best source for making product decisions?",
        options: ["Internal team meetings and debates","What competitors are building","Regular conversations with real users","What looks best on the app store listing"],
        correct: 2, explanation: "The best product decisions come from real user conversations — not internal debates, competitor copying, or gut feelings." }
    ],
    checklist: [
      { key: "m8_c1", label: "Write 3 user stories for your startup idea using the format: 'As a [user], I want to [X] so that [Y]'" },
      { key: "m8_c2", label: "Create a simple 3-column roadmap (Now / Next / Later) for your product idea" },
      { key: "m8_c3", label: "List 5 potential features — then rank them by impact vs effort" },
      { key: "m8_c4", label: "Write down: how will you know when you have product-market fit for YOUR idea?" }
    ],
    scenarioId: 5,
    tags: ["product","roadmap","user story","PMF","prioritisation","product-market fit","feedback"],
    xp: 150
  },
  {
    id: 9, icon: "&#128101;",
    title: "Team Building",
    tag: "Module 9", readTime: { beginner: "6 min", advanced: "6 min" },
    summary: "When to hire, who to hire first, and how to attract great people without a big budget.",
    content: C[9],
    quizzes: [
      { question: "When should an early-stage startup make its first hire?",
        options: ["As soon as you have the idea","Only when a specific role is clearly slowing the company down and cannot be outsourced cheaply","Immediately after raising funding","When the team has at least 5 people already"],
        correct: 1, explanation: "Hire when a specific function is genuinely blocking progress — not just because it feels like you 'should' have more people. Premature hiring burns cash." },
      { question: "What are ESOPs?",
        options: ["Extra Salary On Probation","A type of government startup grant","Employee Stock Options — the right to buy company shares at a low price in the future","A performance review system"],
        correct: 2, explanation: "ESOPs (Employee Stock Options) give employees the right to buy company shares at a fixed price. If the company grows, those shares become valuable — a powerful way to attract talent without paying full market salary." },
      { question: "For a non-technical founder building a tech product with no technical co-founder, what is typically the most critical first hire?",
        options: ["A marketing manager","A developer","An operations manager","An HR specialist"],
        correct: 1, explanation: "Without technical capability, you cannot build the product. A developer is usually the most critical first hire for a non-technical founder." },
      { question: "Which of these is a RED FLAG when interviewing a potential early hire?",
        options: ["They ask detailed questions about the problem you are solving","They can clearly walk you through a project they built from start to finish","They blame their previous manager and teammates for every past failure","They want to learn things outside their current expertise"],
        correct: 2, explanation: "Constant blame of others signals low personal accountability — a serious red flag in an early-stage team where everyone needs to own their results and be honest about mistakes." },
      { question: "What does 'culture' really mean in a startup?",
        options: ["The company's logo, colours, and design language","How the team actually behaves day to day — what is rewarded, tolerated, and expected","The company values poster on the office wall","The number of team events and offsites per year"],
        correct: 1, explanation: "Culture is not what you say — it is what you do. It is shaped by who you hire, what you reward, and what you tolerate. Your first 5 hires define the culture for the next 50." }
    ],
    checklist: [
      { key: "m9_c1", label: "Write the one role that, if hired well, would most accelerate your startup right now" },
      { key: "m9_c2", label: "Draft a short job description for that role — include what they will build, not just what title they hold" },
      { key: "m9_c3", label: "List 3 non-salary things that would make someone excited to join your startup at an early stage" },
      { key: "m9_c4", label: "Write down 3 values you want your company culture to be known for — and one behaviour that proves each value" }
    ],
    scenarioId: 6,
    tags: ["hiring","team","culture","ESOP","first hire","red flags","talent"],
    xp: 120
  },
  {
    id: 10, icon: "&#127775;",
    title: "Team Management",
    tag: "Module 10", readTime: { beginner: "6 min", advanced: "6 min" },
    summary: "How to lead, motivate, and get the best from your team using practical tools and honest conversations.",
    content: C[10],
    quizzes: [
      { question: "What is the main purpose of a 1:1 meeting?",
        options: ["To update the team member on company announcements","To give the manager a chance to assign new tasks","A regular private conversation to understand what is going well, what is blocking them, and what they need","A performance review replacing the annual evaluation"],
        correct: 2, explanation: "A 1:1 is primarily for the team member, not the manager. It creates space for honest conversation about blockers, growth, and wellbeing — things that rarely come up in group meetings." },
      { question: "OKR stands for...",
        options: ["Operations and Key Roles","Objectives and Key Results","Output and Key Requirements","Ongoing Key Reviews"],
        correct: 1, explanation: "OKR = Objectives and Key Results. Objectives are inspiring goals; Key Results are measurable outcomes that prove the goal was achieved." },
      { question: "What is the best way to give feedback to a team member?",
        options: ["Wait until the annual performance review to give all feedback at once","Give feedback vaguely so as not to hurt their feelings","Give specific, timely feedback soon after the event with clear suggestions for improvement","Only give positive feedback — critical feedback should be avoided"],
        correct: 2, explanation: "Good feedback is specific (says exactly what happened), timely (given soon after the event), and constructive (offers a path forward). Vague or delayed feedback is not useful." },
      { question: "A team member's output has dropped significantly over the past month. What should you do first?",
        options: ["Fire them immediately","Ignore it — everyone has off months","Have a private, honest conversation to understand what is happening and set clear expectations","Reduce their responsibilities without telling them why"],
        correct: 2, explanation: "The first step is always a direct, honest, private conversation. Understand the root cause before making decisions. Performance issues often have fixable causes — workload, unclear expectations, personal issues." },
      { question: "Which of these is a sign of BURNOUT in a team member?",
        options: ["They ask for more challenging projects","They submit work ahead of deadlines","Their output slows down despite putting in more and more hours","They give frequent feedback in team meetings"],
        correct: 2, explanation: "Burnout often shows as declining output despite increasing effort, growing cynicism, and emotional withdrawal. Catching it early allows intervention before you lose the person." }
    ],
    checklist: [
      { key: "m10_c1", label: "Schedule a weekly 30-minute 1:1 with each person you manage (or plan to manage)" },
      { key: "m10_c2", label: "Write one OKR for your startup for the next 3 months — one Objective and 3 Key Results" },
      { key: "m10_c3", label: "Think of one piece of honest feedback you have been avoiding giving — write it down clearly and specifically" },
      { key: "m10_c4", label: "Write down: what would burnout look like in your team — and what 1 thing would you do to prevent it?" }
    ],
    scenarioId: 7,
    tags: ["management","leadership","1:1","OKR","feedback","burnout","team","culture"],
    xp: 120
  },
  {
    id: 11, icon: "&#128200;",
    title: "Sales & Marketing",
    tag: "Module 11", readTime: { beginner: "7 min", advanced: "7 min" },
    summary: "Get your first customers and grow without a big budget.",
    content: C[11],
    quizzes: [
      { question: "What does CAC stand for?",
        options: ["Customer Account Credit","Cost of Acquiring Customers","Customer Acquisition Cost","Content Advertising Channel"],
        correct: 2,
        explanation: "CAC = Customer Acquisition Cost — the total amount spent (ads, sales time, tools) divided by the number of new customers gained. If LTV > CAC, your business model is healthy." },
      { question: "The golden rule of unit economics is:",
        options: ["CAC must equal LTV","CAC must be greater than LTV","LTV must be greater than CAC","LTV and CAC are not related"],
        correct: 2,
        explanation: "LTV (Lifetime Value) must exceed CAC. If you spend ₹1,000 to acquire a customer who only pays ₹500 total, you lose money with every customer — an unsustainable model." },
      { question: "What is the best way to get your first 10 customers?",
        options: ["Run Instagram and Google ads immediately","Post about your product on Reddit and wait","Reach out personally and directly to people who likely have the problem you solve","Hire a sales team and give them targets"],
        correct: 2,
        explanation: "Direct personal outreach is the right approach for early customers. Ads are for scaling something that already works — not for discovering whether it works at all." },
      { question: "In the sales funnel, what stage comes AFTER a customer makes a purchase?",
        options: ["Awareness","Consideration","Interest","Retention"],
        correct: 3,
        explanation: "The funnel goes: Awareness → Interest → Consideration → Purchase → Retention. Retention — keeping customers coming back — is often the most important and most neglected stage." },
      { question: "A referral programme is effective because:",
        options: ["It is expensive but generates high-quality leads","It brings in users who already have some trust in your product — reducing CAC","It replaces the need for content marketing entirely","It works best for B2B SaaS companies only"],
        correct: 1,
        explanation: "Referred users arrive with a base level of trust — a friend vouched for the product. This typically produces higher conversion rates and lower CAC than cold advertising." }
    ],
    checklist: [
      { key: "m11_c1", label: "Write the problem your product solves in one sentence — use this as your opening line in every sales conversation" },
      { key: "m11_c2", label: "Identify 5 real people who likely have the problem you solve — draft a short personal message to each" },
      { key: "m11_c3", label: "Calculate your target CAC and LTV — write down whether the numbers make your business model viable" },
      { key: "m11_c4", label: "Create one piece of useful content (blog post, short video, or guide) that your ideal customer would genuinely find helpful" }
    ],
    scenarioId: 8,
    tags: ["sales","marketing","customers","growth","CAC","LTV","content marketing","referrals"],
    xp: 150
  },
  {
    id: 12, icon: "&#128181;",
    title: "Finance & Survival",
    tag: "Module 12", readTime: { beginner: "7 min", advanced: "7 min" },
    summary: "Manage money, runway, and funding so your startup stays alive.",
    content: C[12],
    quizzes: [
      { question: "Your startup has ₹18 lakh in the bank and spends ₹3 lakh each month. What is your runway?",
        options: ["3 months","9 months","6 months","18 months"],
        correct: 2,
        explanation: "Runway = Cash ÷ Monthly burn rate. ₹18 lakh ÷ ₹3 lakh/month = 6 months. When runway drops below 6 months, act immediately." },
      { question: "What is MRR?",
        options: ["Monthly Revenue Report","Maximum Revenue Rate","Monthly Recurring Revenue — total subscription revenue earned every month","Minimum Required Revenue"],
        correct: 2,
        explanation: "MRR = Monthly Recurring Revenue. If 200 customers each pay ₹500/month, MRR = ₹1,00,000. It is the key health metric for any subscription-based business." },
      { question: "What does 'bootstrapping' mean?",
        options: ["Raising money from venture capital funds","Building a startup using only your own money without outside investors","Taking a bank loan to fund operations","Getting grants from the government"],
        correct: 1,
        explanation: "Bootstrapping = building entirely with your own funds. No dilution, full control, but limited by your personal resources. Many great companies (Mailchimp, Zerodha) were built entirely this way." },
      { question: "When does 'dilution' happen?",
        options: ["When your product has too many features","When your team grows too fast","When you give equity to an investor in exchange for funding","When a key employee leaves"],
        correct: 2,
        explanation: "Dilution = your ownership percentage shrinking when you issue new shares to investors. If you owned 100% and give 20% to an investor, you now own 80%. This is acceptable if the company's value grows more than proportionally." },
      { question: "What should you do when your runway drops below 6 months?",
        options: ["Keep operating normally and wait for revenue to pick up","Spend more on marketing to accelerate growth","Act immediately — cut costs, raise money, or accelerate revenue generation","Shut down and return money to investors"],
        correct: 2,
        explanation: "Six months is the warning threshold. Below that, you need a clear plan: reduce burn, raise a bridge round, close new revenue deals, or some combination. Waiting passively is dangerous." }
    ],
    checklist: [
      { key: "m12_c1", label: "Calculate your current (or projected) monthly burn rate — list every expense category" },
      { key: "m12_c2", label: "Calculate your runway: Cash in bank ÷ Monthly burn rate — if below 6 months, make a plan today" },
      { key: "m12_c3", label: "Choose your primary revenue model (subscription, transaction fee, one-time, freemium) and explain in 2 sentences why it fits your business" },
      { key: "m12_c4", label: "Research one funding option relevant to your stage (angel investor, Startup India grant, or bootstrapping approach) and write 3 action steps to pursue it" }
    ],
    scenarioId: 9,
    tags: ["finance","runway","burn rate","funding","MRR","ARR","bootstrapping","dilution","unit economics"],
    xp: 150
  },
  {
    id: 13, icon: "&#127757;",
    title: "Scaling to a Large Company",
    tag: "Module 13", readTime: { beginner: "7 min", advanced: "7 min" },
    summary: "What changes when you go from 10 to 1,000 employees.",
    content: C[13],
    quizzes: [
      { question: "What is the most important thing to achieve BEFORE scaling aggressively?",
        options: ["Raise a large funding round","Build a large team","Achieve product-market fit — have users who genuinely love the product","Launch a big marketing campaign"],
        correct: 2,
        explanation: "Scaling before product-market fit is one of the most common and expensive startup mistakes. Growing a broken product faster only makes it fail bigger. Fix the product first — then scale." },
      { question: "What is 'churn rate'?",
        options: ["The speed at which new users sign up each month","The percentage of customers who cancel or stop using your product each month","The cost of acquiring new customers","The rate at which employees leave the company"],
        correct: 1,
        explanation: "Churn rate = % of customers lost in a given period. If you have 1,000 customers and 50 cancel in a month, churn = 5%. High churn tells you the product is not valuable enough to retain — fixing this matters more than acquiring new users." },
      { question: "Which of these is a classic and dangerous scaling mistake?",
        options: ["Hiring senior leaders before you need them","Documenting processes before they exist","Scaling headcount much faster than revenue grows","Investing in automation and systems early"],
        correct: 2,
        explanation: "Hiring faster than revenue grows means fixed costs (salaries) outpace income. Even well-funded startups have gone bankrupt this way. Great scaling means revenue grows faster than costs." },
      { question: "What happens at the 0–10 person stage of a startup that no longer works at 50+ people?",
        options: ["Everyone using the same programming language","Informal direct communication where everyone talks to everyone","Having a company mission statement","Using a project management tool"],
        correct: 1,
        explanation: "At 5–10 people, informal communication works fine. At 50+, you cannot have everyone talking to everyone — information gets lost, decisions stall, and people work at cross-purposes. Structured processes and teams become essential." }
    ],
    checklist: [
      { key: "m13_c1", label: "Identify one key process in your startup that is NOT written down — document it clearly this week" },
      { key: "m13_c2", label: "List 3 decisions only you can make right now, and 3 decisions you could hand to a trusted team member" },
      { key: "m13_c3", label: "Calculate your churn rate (if you have users) — and set a specific target to reduce it in the next 3 months" },
      { key: "m13_c4", label: "Write your company values — then describe one real, observable behaviour that proves each value is genuine" }
    ],
    scenarioId: null,
    tags: ["scaling","growth","operations","systems","churn","NPS","org structure"],
    xp: 150
  },
  {
    id: 14, icon: "&#129302;",
    title: "AI-Era Startup Advantage",
    tag: "Module 14", readTime: { beginner: "7 min", advanced: "8 min" },
    summary: "How AI changes what a small team can build and compete with.",
    content: C[14],
    quizzes: [
      { question: "What does LLM stand for?",
        options: ["Large Learning Module","Low-Level Machine","Large Language Model","Linear Logic Method"],
        correct: 2,
        explanation: "LLM = Large Language Model. Models like ChatGPT, Claude, and Gemini are LLMs — they are trained on massive amounts of text to understand and generate human language, code, and analysis." },
      { question: "What is 'hallucination' in the context of AI?",
        options: ["When an AI model generates slow or laggy responses","When AI confidently produces incorrect or fabricated information","When an AI model refuses to answer a question","When AI creates images that look unrealistic"],
        correct: 1,
        explanation: "AI hallucination = the model confidently states something that is factually wrong or completely made up. Always verify AI-generated facts, especially for anything legal, medical, or financial — never ship AI output directly without human review." },
      { question: "Which of these represents a GENUINE competitive moat in an AI-era startup?",
        options: ["Using GPT-4 as your core AI model","Building a chatbot with a nice UI on top of an existing AI API","Having proprietary data and deep domain expertise that competitors cannot easily replicate","Launching before other AI startups in the same space"],
        correct: 2,
        explanation: "Wrapping an existing AI API is easily copied. True moats in the AI era come from unique proprietary data, strong distribution, or such deep domain expertise that the product cannot be easily replicated by someone simply calling the same API." },
      { question: "A 2-person startup today can accomplish what previously required a much larger team. What makes this possible?",
        options: ["Cheaper salaries in emerging markets","Better project management software","AI tools that multiply individual productivity across writing, coding, design, and research","Faster internet speeds globally"],
        correct: 2,
        explanation: "AI tools like Cursor (coding), Claude (writing/analysis), Midjourney (design), and Perplexity (research) each multiply individual productivity dramatically — enabling tiny teams to build, market, and support products that previously required departments." },
      { question: "What is the most important thing to check before sending customer data to a third-party AI service?",
        options: ["Whether the AI service has a good user interface","The company's data privacy and retention policies","Whether the AI model is trained on English or multiple languages","The monthly pricing of the AI service"],
        correct: 1,
        explanation: "Data privacy policies matter critically. Some AI services train on data you send them. For customer data — especially in regulated industries — you need to understand exactly how the provider handles, stores, and uses your data." }
    ],
    checklist: [
      { key: "m14_c1", label: "Spend 30 minutes using an AI tool (ChatGPT, Claude, or Gemini) to research your target market — write 3 insights you found" },
      { key: "m14_c2", label: "Identify one repetitive task in your startup workflow that AI could automate (support replies, content drafts, research summaries)" },
      { key: "m14_c3", label: "Write a specific prompt asking an AI to help you draft a landing page headline for your product — test 3 variations" },
      { key: "m14_c4", label: "Identify your potential AI moat: what unique data, distribution, or domain expertise do you have that competitors cannot copy easily?" }
    ],
    scenarioId: 10,
    tags: ["AI","artificial intelligence","LLM","automation","hallucination","prompt engineering","Cursor","ChatGPT"],
    xp: 150
  },
  {
    id: 15, icon: "&#128165;",
    title: "Billion-Dollar Thinking",
    tag: "Module 15", readTime: { beginner: "6 min", advanced: "6 min" },
    summary: "The mindset, market sizing, and vision behind big companies.",
    content: C[15],
    quizzes: [
      { question: "What does TAM stand for?",
        options: ["Total Annual Marketing","Technology and Management","Total Addressable Market","Team and Mission"],
        correct: 2,
        explanation: "TAM = Total Addressable Market. It represents the full revenue opportunity if your product captured every potential customer in the market. Investors use TAM to evaluate whether a startup can become very large." },
      { question: "A 'network effect' means:",
        options: ["Your product works better on a faster internet connection","Your product becomes more valuable as more people use it","Your startup grows when you expand your personal network","A type of viral marketing campaign"],
        correct: 1,
        explanation: "Network effects = each new user makes the product more valuable for all existing users. WhatsApp, LinkedIn, and Swiggy all benefit from this. Products with strong network effects become extremely hard to displace once they reach critical mass." },
      { question: "Billion-dollar companies tend to think in terms of:",
        options: ["10% improvement over existing solutions","2x better than competitors","10x better — transforming the experience so dramatically that the old way seems inadequate","Being the first mover in any market regardless of quality"],
        correct: 2,
        explanation: "10x thinking is the key insight. Google was not 10% better than AltaVista — it was orders of magnitude more relevant. WhatsApp did not reduce SMS costs by 10% — it made messaging essentially free. Incremental improvements rarely create massive companies." },
      { question: "What does a powerful vision do for a startup? (pick the MOST complete answer)",
        options: ["It creates a nice section in your pitch deck for investors","It attracts top talent, sustains the team through hard times, and guides major decisions","It guarantees investor funding at a higher valuation","It allows you to avoid setting short-term goals or OKRs"],
        correct: 1,
        explanation: "Vision is operational, not decorative. It attracts people who want to work on meaningful problems, gives the team direction when everything seems to go wrong, and provides a decision-making filter for every major trade-off." }
    ],
    checklist: [
      { key: "m15_c1", label: "Research and write a real number for the TAM of your startup idea — cite a credible source" },
      { key: "m15_c2", label: "Identify whether your product has potential network effects — describe exactly how they would work" },
      { key: "m15_c3", label: "Honestly assess: is your product 10x better than the current alternative? If not, what would '10x better' look like?" },
      { key: "m15_c4", label: "Write a 2-sentence company vision for where you want to be in 10 years — make it ambitious enough to attract great people" }
    ],
    scenarioId: null,
    tags: ["vision","TAM","SAM","SOM","network effects","thinking big","billion dollar","market size"],
    xp: 150
  },
  {
    id: 16, icon: "&#128336;",
    title: "Your Action Roadmap",
    tag: "Module 16", readTime: { beginner: "5 min", advanced: "5 min" },
    summary: "Your personal 90-day plan to go from student to first-time founder.",
    content: C[16],
    quizzes: [
      { question: "What is the main goal of Days 1–30 in the 90-day roadmap?",
        options: ["Build a complete product and launch it","Validate one real problem through honest conversations with 10+ real potential users","Write a business plan and financial model","Register your company and open a business bank account"],
        correct: 1,
        explanation: "Days 1–30 are about validation — confirming that a real, painful problem exists before investing time in building anything. Talking to 10+ real potential users (not friends and family) is the minimum threshold." },
      { question: "What is the clearest proof that your solution has real value?",
        options: ["100 people following your Instagram account","Positive feedback from friends and family","A paying customer — even one person paying even ₹100","1,000 sign-ups on a waitlist"],
        correct: 2,
        explanation: "Payment is the strongest signal. Anyone can say they like your idea. Someone paying — even a small amount — proves they value it enough to give up money. It is a fundamentally different level of validation." },
      { question: "Which book specifically teaches the Build-Measure-Learn approach to startups?",
        options: ["Zero to One by Peter Thiel","The Mom Test by Rob Fitzpatrick","Good to Great by Jim Collins","The Lean Startup by Eric Ries"],
        correct: 3,
        explanation: "The Lean Startup by Eric Ries is the definitive guide to Build-Measure-Learn — the idea that startups succeed by launching fast, measuring real user behavior, and learning quickly rather than executing a long, fixed plan." }
    ],
    checklist: [
      { key: "m16_c1", label: "Write your top 3 priorities for the next 30 days — be specific enough that you can measure completion" },
      { key: "m16_c2", label: "List 10 real potential users you will have honest conversations with this month — write their names or how you will reach them" },
      { key: "m16_c3", label: "Spend 1 hour with a no-code or low-code tool (Bubble, Webflow, or Glide) — build something tiny just to understand what is possible" },
      { key: "m16_c4", label: "Set a calendar reminder for Day 30, Day 60, and Day 90 to review your progress on this roadmap" }
    ],
    scenarioId: null,
    tags: ["roadmap","action plan","90 days","next steps","validation","MVP","habits","books"],
    xp: 200
  },
];
