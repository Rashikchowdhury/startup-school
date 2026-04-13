/* Achievements — ported from startup-v3.html */
/* eslint-disable */
import type { Achievement, ProgressState } from '@/types/content';

type S = ProgressState;

export const ACHIEVEMENTS: Achievement[] = [
  { id: "first_step",     icon: "&#127919;", title: "First Step",        desc: "Completed your first module",            condition: (s: S) => s.completedModules.length >= 1 },
  { id: "curious_mind",   icon: "&#128270;", title: "Curious Mind",      desc: "Opened the Glossary",                    condition: (s: S) => s.openedGlossary === true },
  { id: "note_taker",     icon: "&#128221;", title: "Note Taker",        desc: "Wrote your first notes",                 condition: (s: S) => (s.notes||"").trim().length >= 20 },
  { id: "deep_thinker",   icon: "&#128218;", title: "Deep Thinker",      desc: "Wrote 200+ words in your notes",         condition: (s: S) => (s.notes||"").trim().split(/\s+/).filter(Boolean).length >= 200 },
  { id: "decision_maker", icon: "&#127914;", title: "Decision Maker",    desc: "Completed a simulation",                 condition: (s: S) => Object.keys(s.scenarioChoices||{}).length >= 1 },
  { id: "strategist",     icon: "&#9881;&#65039;", title: "Strategist",  desc: "Completed 5 simulations",               condition: (s: S) => Object.keys(s.scenarioChoices||{}).length >= 5 },
  { id: "action_taker",   icon: "&#9989;",   title: "Action Taker",      desc: "Checked off 3 checklist items",          condition: (s: S) => Object.values(s.checklistDone||{}).filter(Boolean).length >= 3 },
  { id: "doer",           icon: "&#128170;", title: "Doer",              desc: "Checked off 10 checklist items",         condition: (s: S) => Object.values(s.checklistDone||{}).filter(Boolean).length >= 10 },
  { id: "quiz_ace",       icon: "&#9889;",   title: "Quiz Ace",          desc: "Got your first quiz question right",     condition: (s: S) => (s.quizCorrect||0) >= 1 },
  { id: "quiz_master",    icon: "&#129351;", title: "Quiz Master",       desc: "Got 20+ quiz questions correct",         condition: (s: S) => (s.quizCorrect||0) >= 20 },
  { id: "halfway",        icon: "&#127939;", title: "Halfway There",     desc: "Completed 8 modules",                    condition: (s: S) => s.completedModules.length >= 8 },
  { id: "graduate",       icon: "&#127891;", title: "Startup Graduate",  desc: "Completed all 16 modules",              condition: (s: S) => s.completedModules.length >= 16 }
];
