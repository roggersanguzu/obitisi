export type GuidedJournal = {
  title: string;
  description: string;
  prompts: string[];
};

const shared: GuidedJournal[] = [
  {
    title: "Understand the moment",
    description: "Notice what happened before the urge without judging yourself.",
    prompts: ["What was happening just before the urge?", "What feeling or need was underneath it?", "What would support that need in a healthier way?"],
  },
  {
    title: "Strengthen tomorrow",
    description: "Turn what you learned today into one realistic safeguard.",
    prompts: ["What helped me stay aligned today?", "Where did I feel most vulnerable?", "What is one small change I will make tomorrow?"],
  },
];

const journal = (focus: GuidedJournal): GuidedJournal[] => [focus, ...shared];

export const guidedJournals: Record<string, GuidedJournal[]> = {
  pornography: journal({ title: "Choose connection over secrecy", description: "Explore the needs and situations behind private viewing.", prompts: ["When did I feel pulled toward secrecy today?", "Was I seeking comfort, novelty, escape, or connection?", "Who or what can help me move toward genuine connection?"] }),
  masturbation: journal({ title: "Respond to body and emotion", description: "Separate physical sensations from automatic action.", prompts: ["What sensations and emotions am I noticing?", "What story is my mind attaching to them?", "How can I care for my body without returning to an unwanted pattern?"] }),
  "doom-scrolling": journal({ title: "Reclaim my attention", description: "Notice where your time and attention went today.", prompts: ["What made me open my feed?", "How did I feel before and after scrolling?", "What meaningful activity deserves the next twenty minutes?"] }),
  gambling: journal({ title: "See beyond the next bet", description: "Slow down urges, losses, and thoughts about winning money back.", prompts: ["What promise is gambling making to me right now?", "What would another bet realistically cost me?", "What protective financial step can I take today?"] }),
  alcohol: journal({ title: "Plan for a clear evening", description: "Identify drinking cues and prepare support.", prompts: ["When and where did I most want a drink?", "What consequence do I want to avoid and what life do I want to protect?", "Which person, place, or routine can support me tonight?"] }),
  smoking: journal({ title: "Breathe through the cue", description: "Understand the routine surrounding a cigarette.", prompts: ["What cue made me want to smoke?", "What did I hope the cigarette would change?", "What two-minute replacement can meet that moment?"] }),
  "nicotine-vaping": journal({ title: "Interrupt the reach", description: "Notice automatic vaping patterns and regain choice.", prompts: ["When did my hand reach automatically today?", "Was the cue stress, boredom, social pressure, or routine?", "Where can I place my device to create more decision time?"] }),
  "drug-use": journal({ title: "Protect the next decision", description: "Recognize risk and move toward safe, human support.", prompts: ["What increased my risk today?", "What helped me create even a little distance from using?", "Which trusted person or professional support can I contact?"] }),
  "social-media": journal({ title: "Use social media on purpose", description: "Compare what you intended with how the session affected you.", prompts: ["Why did I open the app?", "Which content improved or worsened my mood?", "What boundary would make my next session intentional?"] }),
  gaming: journal({ title: "Play without losing the day", description: "Keep gaming in balance with sleep, work, health, and relationships.", prompts: ["What responsibility or feeling was I avoiding?", "Did gaming restore me or leave me depleted?", "What clear stopping point will I use next time?"] }),
  "emotional-eating": journal({ title: "Listen before eating", description: "Explore hunger and emotion without criticizing your body.", prompts: ["Am I physically hungry, emotionally activated, or both?", "What comfort or relief am I looking for?", "What kind response can accompany my next food choice?"] }),
  "sex-addiction": journal({ title: "Choose intimacy and integrity", description: "Reflect on consent, connection, values, and compulsive patterns.", prompts: ["What emotion or situation activated me?", "Would this choice reflect consent, honesty, and my values?", "What form of healthy connection can I choose now?"] }),
  cannabis: journal({ title: "Stay present with the day", description: "Notice what cannabis is being asked to change or conceal.", prompts: ["What do I want cannabis to help me avoid or feel?", "How would using affect tomorrow morning?", "What grounding action can help me remain present?"] }),
  cocaine: journal({ title: "Create immediate distance", description: "Identify risk early and choose concrete support.", prompts: ["What person, place, feeling, or access increased risk?", "What will continued use cost my health and relationships?", "What safe place or professional support can I move toward now?"] }),
  opioids: journal({ title: "Choose safety and support", description: "Focus on connection and professional recovery support.", prompts: ["What is making today difficult to carry?", "What has helped me stay safer before?", "Which treatment provider or trusted person can support my next step?"] }),
  "self-harm": journal({ title: "Stay with the next safe minute", description: "Focus on feelings, safety, and reaching another person—not details of harm.", prompts: ["What feeling needs care right now?", "What can I move away from or place out of reach to be safer?", "Which trusted person or professional can stay with me through this moment?"] }),
};

export const journalsFor = (id: string) => guidedJournals[id] ?? journal({
  title: "Reconnect with my reasons",
  description: "Return to the values behind your recovery goal.",
  prompts: ["Why does this recovery matter to me?", "What challenged that commitment today?", "What next action reflects the person I want to become?"],
});
