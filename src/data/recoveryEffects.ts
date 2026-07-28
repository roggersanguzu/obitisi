export type RecoveryEffect = {
  symbol: string;
  accent: string;
  soft: string;
  harms: [string, string, string];
};

export const recoveryEffects: Record<string, RecoveryEffect> = {
  pornography: { symbol:"◫", accent:"#8b6ca8", soft:"#eadff1", harms:["Less connection","Lost focus","Secrecy"] },
  masturbation: { symbol:"◌", accent:"#bd7184", soft:"#f5dfe5", harms:["Compulsion","Low energy","Lost time"] },
  "doom-scrolling": { symbol:"▤", accent:"#6b7ea8", soft:"#e0e6f2", harms:["Hours disappear","Poor sleep","Anxious mind"] },
  gambling: { symbol:"◇", accent:"#b38344", soft:"#f4e7d2", harms:["Money lost","Debt pressure","Broken trust"] },
  alcohol: { symbol:"∿", accent:"#856ca5", soft:"#e9e1f0", harms:["Clouded choices","Health strain","Lost mornings"] },
  smoking: { symbol:"≈", accent:"#667d82", soft:"#dfe8e9", harms:["Breath affected","Money spent","Dependence"] },
  "nicotine-vaping": { symbol:"≋", accent:"#64899b", soft:"#dcebf0", harms:["Craving cycle","Health risk","Constant reach"] },
  "drug-use": { symbol:"⬡", accent:"#9b685f", soft:"#f0dfdc", harms:["Health danger","Relationships hurt","Control lost"] },
  "social-media": { symbol:"◎", accent:"#687da9", soft:"#e0e6f3", harms:["Comparison","Attention drained","Less presence"] },
  gaming: { symbol:"✣", accent:"#706caf", soft:"#e4e2f4", harms:["Sleep delayed","Duties missed","Isolation"] },
  "emotional-eating": { symbol:"◒", accent:"#aa765a", soft:"#f2e2d9", harms:["Feelings avoided","Energy swings","Shame cycle"] },
  "sex-addiction": { symbol:"∞", accent:"#b7687d", soft:"#f3dfe4", harms:["Trust damaged","Risky choices","Disconnection"] },
  cannabis: { symbol:"⌁", accent:"#668a70", soft:"#dceadf", harms:["Motivation fades","Memory affected","Days blur"] },
  cocaine: { symbol:"↯", accent:"#9c685d", soft:"#efdfdb", harms:["Heart at risk","Crash cycle","Money lost"] },
  opioids: { symbol:"⊘", accent:"#826b92", soft:"#e8e0ec", harms:["Overdose risk","Dependence","Life narrows"] },
  "self-harm": { symbol:"♡", accent:"#718e9e", soft:"#dfeaf0", harms:["Safety at risk","Pain deepens","Isolation grows"] },
};

export const effectFor = (id: string): RecoveryEffect => recoveryEffects[id] ?? {
  symbol:"◌", accent:"#668a7e", soft:"#dcebe5", harms:["Time taken","Wellbeing affected","Goals delayed"],
};
