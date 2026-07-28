export type LessonStatus = "not-started" | "in-progress" | "completed";

export type LessonChapter = {
  id: string;
  title: string;
  summary: string;
  minutes: number;
  sections: { heading: string; body: string }[];
  practice: string[];
  reflection: string;
};

export type LessonBook = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: string;
  color: string;
  chapters: LessonChapter[];
};

export const lessonBooks: LessonBook[] = [
  {
    id: "understand",
    title: "Understand the Pattern",
    subtitle: "See urges and habits clearly, without shame.",
    category: "Understanding Addiction",
    icon: "◎",
    color: "violet",
    chapters: [
      {
        id: "habit-loop",
        title: "The Habit Loop",
        summary: "Learn how cues, actions, and rewards reinforce a repeated behavior.",
        minutes: 6,
        sections: [
          { heading: "A pattern, not a verdict", body: "A repeated behavior often follows a loop. Something happens inside or around you, an urge appears, an action follows, and the brain learns from the immediate result. Seeing this sequence is useful because a sequence can be interrupted. It does not define your character." },
          { heading: "Find the cue", body: "Cues may be emotional, such as loneliness or frustration. They may be environmental, such as being alone with a phone late at night. They may also be routine based. The goal is not to fear every cue. The goal is to notice it early enough to choose a different response." },
          { heading: "Change one link", body: "Trying to remove every difficult feeling is unrealistic. Instead, change one link in the chain. Leave the room, place the device out of reach, contact someone, or begin a short physical activity. A small interruption creates time for deliberate choice." },
        ],
        practice: ["Write down one common situation that comes before an urge.", "Name the immediate reward the old behavior seems to promise.", "Choose one replacement action that can begin in under two minutes."],
        reflection: "Which link in your current habit loop is easiest to change today?",
      },
      {
        id: "triggers",
        title: "Recognizing Triggers",
        summary: "Identify emotional, environmental, and routine triggers before they gain momentum.",
        minutes: 7,
        sections: [
          { heading: "Look for conditions", body: "A trigger is not a command. It is a condition that increases the likelihood of an urge. Common conditions include tiredness, isolation, unstructured time, conflict, boredom, easy device access, and familiar locations." },
          { heading: "Use neutral language", body: "Describe what happened like an observer. Instead of saying that you have no control, record the time, place, emotion, device, and action that came first. Neutral descriptions reveal patterns without adding shame." },
          { heading: "Prepare before pressure", body: "A plan made during a calm moment is easier to follow under pressure. Decide where devices will stay at night, what you will do during unstructured time, and who or what can help when isolation grows." },
        ],
        practice: ["Review your last three difficult moments.", "Circle any repeated time, place, emotion, or device.", "Write an if-then plan for the strongest pattern."],
        reflection: "What trigger can you reduce through a change in your environment?",
      },
      {
        id: "urge-wave",
        title: "Urges Behave Like Waves",
        summary: "Observe an urge as a changing experience rather than an instruction.",
        minutes: 6,
        sections: [
          { heading: "An urge changes", body: "An urge can begin quietly, rise in intensity, and later decrease. Fighting it with panic may make every sensation feel more threatening. Urge surfing is a mindfulness exercise that involves observing the experience while allowing it to change." },
          { heading: "Notice the body", body: "Place both feet on the floor and breathe slowly. Notice where the urge appears in the body. It may feel like tension, warmth, restlessness, pressure, or rapid thoughts. Describe the sensations without judging them." },
          { heading: "Stay with the next minute", body: "You do not need to solve the rest of your life. Attend to one minute, then the next. The purpose is not to force the urge away. It is to learn that you can experience discomfort without automatically acting on it." },
        ],
        practice: ["Set a three-minute timer.", "Name three physical sensations without judging them.", "Notice whether their location or intensity changes."],
        reflection: "What did the urge do when you observed it instead of obeying it?",
      },
      {
        id: "progress-data",
        title: "Progress Is More Than a Streak",
        summary: "Use your full recovery history as information, not a pass or fail score.",
        minutes: 5,
        sections: [
          { heading: "Keep the whole picture", body: "A current streak shows one useful fact, but it does not show every successful day, lesson, interruption, or healthier decision. Your calendar provides a wider view of change." },
          { heading: "Setbacks contain information", body: "A setback does not remove skills already practiced. Review what happened before it, what made the situation harder, and where a different response could begin next time. This turns regret into preparation." },
          { heading: "Measure direction", body: "Look at clean-day percentage, frequency of setbacks, recovery speed, and willingness to return. Sustainable change is often uneven. Direction over time matters more than a perfect line." },
        ],
        practice: ["Review one complete month in your calendar.", "List three successful choices that a streak number does not show.", "Write one adjustment for the next difficult moment."],
        reflection: "What evidence shows that you are learning, even if progress is uneven?",
      },
    ],
  },
  {
    id: "respond",
    title: "Respond to Difficult Moments",
    subtitle: "Build a practical plan for urges and setbacks.",
    category: "Managing Urges",
    icon: "◈",
    color: "coral",
    chapters: [
      {
        id: "ten-minute",
        title: "The Ten Minute Pause",
        summary: "Create distance between an impulse and a decision.",
        minutes: 5,
        sections: [
          { heading: "Delay is an active skill", body: "A pause is not passive waiting. It gives the thinking part of the mind time to rejoin the decision. During the pause, change your breathing, body position, location, and access to the trigger." },
          { heading: "Make the pause concrete", body: "Start the urge timer, stand up, and move somewhere safer. Drink water slowly. Name five things you see, four you feel, and three you hear. Simple actions anchor attention in the present." },
          { heading: "Decide after the timer", body: "At the end, assess the urge again. If it remains strong, begin another safe activity or seek human support. You are allowed to repeat the pause. Success is choosing the next protective action." },
        ],
        practice: ["Choose the safest room available to you.", "List three actions you can complete during ten minutes.", "Place the urge button where it is easy to reach."],
        reflection: "Which part of your ten-minute plan can begin immediately?",
      },
      {
        id: "replacement",
        title: "Replace, Do Not Only Remove",
        summary: "Fill the space left by an old behavior with accessible alternatives.",
        minutes: 7,
        sections: [
          { heading: "Empty space invites old routines", body: "Removing a behavior can leave time, emotion, and energy without direction. A replacement works best when it meets part of the same need in a safer way, such as stimulation, comfort, connection, rest, or accomplishment." },
          { heading: "Match the alternative", body: "For restlessness, use movement. For isolation, use contact. For boredom, use a prepared task. For stress, use breathing, writing, prayer, music, or a walk. The alternative should be available in the real situation, not only ideal conditions." },
          { heading: "Lower the starting effort", body: "Prepare shoes, a book, a playlist, a task list, or a contact before the urge arrives. A two-minute beginning is often more useful than an ambitious plan that is difficult to start." },
        ],
        practice: ["Choose one alternative for stress, boredom, and isolation.", "Make each alternative possible in under two minutes.", "Prepare one physical item that supports the new response."],
        reflection: "What need are you trying to meet, and what safer action can meet part of it?",
      },
      {
        id: "setback",
        title: "Responding After a Setback",
        summary: "Stop one setback from becoming an extended return to the old pattern.",
        minutes: 6,
        sections: [
          { heading: "End the all-or-nothing story", body: "The thought that everything is ruined can turn one event into many. A setback is a specific event. It does not change the successful days that came before it or remove your ability to make the next decision." },
          { heading: "Stabilize first", body: "Close the source, change location, and take care of basic needs. Avoid dramatic promises while emotions are intense. Record the day honestly, then return to a normal protective routine." },
          { heading: "Review with curiosity", body: "Later, examine the cue, emotional state, access, and missing safeguard. Choose one repair. The most useful review ends with a concrete adjustment, not punishment." },
        ],
        practice: ["Write a three-step reset plan for immediately after a setback.", "Name one person or safe place that can interrupt isolation.", "Choose one environmental repair for the next 24 hours."],
        reflection: "What would a calm, respectful return to your plan look like?",
      },
      {
        id: "support",
        title: "Connection, Purpose, and Support",
        summary: "Strengthen recovery through meaningful activity and safe relationships.",
        minutes: 6,
        sections: [
          { heading: "Recovery is broader than avoidance", body: "Recovery can include health, a safe environment, meaningful activity, and supportive relationships. A life with structure and purpose leaves fewer vulnerable gaps and provides reasons to continue through difficult days." },
          { heading: "Use appropriate support", body: "Support may come from a trusted friend, counselor, clinician, faith leader, peer group, or family member. You choose what is safe and suitable. Asking for help is a practical recovery action." },
          { heading: "Build regular contact", body: "Connection is easier to use during difficulty when it already exists in ordinary life. Schedule shared activities, work sessions, exercise, volunteering, or check-ins before isolation becomes severe." },
        ],
        practice: ["List two people or communities that feel safe.", "Choose one meaningful weekly activity.", "Write a simple sentence you could use to ask for support."],
        reflection: "What kind of connection makes healthy choices easier for you?",
      },
    ],
  },
  {
    id: "foundation",
    title: "Build a Strong Foundation",
    subtitle: "Support recovery through sleep, environment, and daily direction.",
    category: "Healthy Habits",
    icon: "✦",
    color: "cyan",
    chapters: [
      {
        id: "sleep",
        title: "Sleep Protects Good Decisions",
        summary: "Create a repeatable evening routine that reduces vulnerable late-night moments.",
        minutes: 7,
        sections: [
          { heading: "Rest supports regulation", body: "Good quality sleep supports attention, mood, memory, and decision making. Tiredness can also weaken plans and increase unstructured late-night device use. Improving sleep is not a complete recovery plan, but it strengthens the plan." },
          { heading: "Use a consistent rhythm", body: "Keep a reasonably consistent sleep and wake time. Make the room quiet, comfortable, and dark. Begin a calmer routine before bed instead of waiting until exhaustion." },
          { heading: "Separate sleep from screens", body: "Turn off electronic devices before bedtime and keep triggering devices away from the bed when possible. Use an alarm clock, charge the phone across the room, or leave it in another safe location." },
        ],
        practice: ["Choose a regular time to begin winding down.", "Select a charging location away from the bed.", "Prepare one screen-free activity for the final part of the evening."],
        reflection: "What one evening change would reduce both tiredness and temptation?",
      },
      {
        id: "digital-boundaries",
        title: "Design Digital Boundaries",
        summary: "Make the healthier action easier through deliberate device settings and locations.",
        minutes: 7,
        sections: [
          { heading: "Environment influences action", body: "Willpower is only one layer of protection. Device location, private browsing opportunities, unstructured use, and repeated visual cues can all shape behavior. Boundaries reduce the number of decisions required." },
          { heading: "Add useful friction", body: "Remove saved material, unfollow triggering feeds, use content restrictions where appropriate, and avoid taking devices into vulnerable locations. Friction does not replace personal choice. It gives personal choice more time." },
          { heading: "Use devices with a purpose", body: "Before opening a device, name the task. When the task is finished, close it or move away. Planned use is easier to evaluate than endless browsing." },
        ],
        practice: ["Identify your most vulnerable device and location.", "Add one restriction or location rule today.", "Write the purpose of your next three device sessions."],
        reflection: "Which digital boundary would protect you without disrupting necessary work?",
      },
      {
        id: "daily-structure",
        title: "Create a Day With Direction",
        summary: "Use small planned actions to reduce boredom and decision fatigue.",
        minutes: 6,
        sections: [
          { heading: "Structure creates fewer gaps", body: "A useful day does not need to be packed. A few anchors can reduce long periods of uncertainty. Consider a morning start, meaningful work, movement, connection, recreation, and an evening close." },
          { heading: "Use minimum versions", body: "On difficult days, use the smallest version of a habit. Walk for five minutes, read one page, tidy one surface, or send one message. Minimum versions preserve identity and momentum." },
          { heading: "Plan recreation too", body: "Recovery is not endless restriction. Include enjoyable activities that are safe, restorative, and consistent with the person you want to become." },
        ],
        practice: ["Choose three anchors for tomorrow.", "Create a five-minute version of each.", "Schedule one healthy activity purely for enjoyment."],
        reflection: "Where does your day need more direction, rest, or connection?",
      },
      {
        id: "identity",
        title: "Build Identity Through Repetition",
        summary: "Let small consistent choices become evidence of the person you are becoming.",
        minutes: 5,
        sections: [
          { heading: "Actions provide evidence", body: "Large promises can feel powerful, but identity grows through repeated actions. Every honest check-in, protected evening, completed pause, and journal reflection is evidence that you can act according to your values." },
          { heading: "Use compassionate standards", body: "Compassion is not permission to ignore harm. It is a way to respond honestly without making shame the center of change. Clear standards and self-respect can exist together." },
          { heading: "Return quickly", body: "The ability to return is a skill. When a routine breaks, restart at the next reasonable opportunity. You do not need a special date or a perfect mood." },
        ],
        practice: ["Complete this sentence: I am becoming someone who...", "Choose one two-minute action that supports that identity.", "Record it tonight whether the day felt perfect or not."],
        reflection: "What small action would provide evidence of your preferred identity today?",
      },
    ],
  },
  {
    id: "self-control",
    title: "Practice Self Control",
    subtitle: "Train practical skills for deliberate choices.",
    category: "Building Self Control",
    icon: "◇",
    color: "violet",
    chapters: [
      {
        id: "pause-name-choose",
        title: "Pause, Name, Choose",
        summary: "Use a three-step response when thoughts and emotions accelerate.",
        minutes: 5,
        sections: [
          { heading: "Pause the automatic sequence", body: "A short pause creates room between what you feel and what you do. Stop moving toward the trigger, place the device down, and take one slow breath. The pause does not need to feel calm to be useful." },
          { heading: "Name what is happening", body: "Use a simple sentence such as: I notice an urge, I feel lonely, or I am looking for escape. Naming the experience turns a vague pressure into information. Then choose one action that protects the next ten minutes." },
        ],
        practice: ["Rehearse the words pause, name, choose.", "Name your current emotion without explaining it.", "Choose one protective action that takes less than a minute."],
        reflection: "Which of the three steps is most difficult for you?",
      },
      {
        id: "decision-distance",
        title: "Create Decision Distance",
        summary: "Add time and physical space between yourself and an impulsive action.",
        minutes: 6,
        sections: [
          { heading: "Distance reduces immediacy", body: "An urge becomes harder to follow when the next action is not instantly available. Standing up, locking a screen, leaving a private room, or placing a device out of reach changes the decision environment." },
          { heading: "Prepare distance in advance", body: "Decide where devices belong during vulnerable hours. Use shared spaces when possible. Keep replacement activities nearby. These arrangements support choice without requiring a perfect emotional state." },
        ],
        practice: ["Move one triggering device to a safer location.", "Choose a place where you can go during an urge.", "Remove one shortcut that makes the old behavior immediate."],
        reflection: "What form of distance would give you the most useful thinking time?",
      },
      {
        id: "small-promises",
        title: "Keep Small Promises",
        summary: "Build trust in yourself through realistic commitments you can repeat.",
        minutes: 5,
        sections: [
          { heading: "Reliability grows gradually", body: "Very large promises may feel motivating for a moment, but small completed commitments provide stronger evidence. A promise might be one honest check-in, one device-free meal, or one protected bedtime." },
          { heading: "Make success observable", body: "Define exactly what completion looks like and when it will happen. Record it afterward. If the promise was too large, reduce its size rather than abandoning the practice." },
        ],
        practice: ["Choose one promise that can be completed today.", "Write when and where you will do it.", "Mark it complete without adding extra requirements."],
        reflection: "What small promise would help you trust yourself tomorrow?",
      },
      {
        id: "values-choice",
        title: "Choose From Your Values",
        summary: "Use personal values as a direction when motivation changes.",
        minutes: 6,
        sections: [
          { heading: "Values provide direction", body: "Motivation rises and falls. Values describe qualities you want to express, such as honesty, care, discipline, faithfulness, courage, or presence. They can guide one decision even when an urge remains." },
          { heading: "Translate values into behavior", body: "A value becomes useful when connected to a visible action. Presence may mean putting the phone away during a conversation. Care may mean protecting sleep. Courage may mean leaving a risky situation early." },
        ],
        practice: ["Select three values that matter to you.", "Write one visible action for each.", "Use one value to guide your next difficult decision."],
        reflection: "Which value do you most want your next action to express?",
      },
    ],
  },
  {
    id: "healthy-life",
    title: "Create Healthy Momentum",
    subtitle: "Use body, routine, and environment to support change.",
    category: "Developing Healthy Habits",
    icon: "△",
    color: "cyan",
    chapters: [
      {
        id: "movement",
        title: "Movement Changes the Moment",
        summary: "Use accessible physical activity to interrupt restlessness and isolation.",
        minutes: 5,
        sections: [
          { heading: "Change your physical state", body: "Movement shifts attention, location, and body sensations at the same time. It does not need to be a complete workout. Walking, stretching, cleaning, or climbing stairs can interrupt a fixed pattern." },
          { heading: "Use the minimum useful dose", body: "Choose an activity that is safe for your health and easy to begin. Start with two to five minutes. The purpose during an urge is to change direction, not to achieve an athletic goal." },
        ],
        practice: ["Choose a two-minute movement option.", "Place shoes or clothing where they are easy to reach.", "Use movement once today before you feel highly motivated."],
        reflection: "Which movement feels easiest to begin during a difficult moment?",
      },
      {
        id: "food-energy",
        title: "Notice Hunger and Energy",
        summary: "Reduce avoidable vulnerability by attending to regular basic needs.",
        minutes: 5,
        sections: [
          { heading: "Basic needs affect choices", body: "Hunger, dehydration, exhaustion, and long periods without movement can make discomfort harder to manage. They do not cause every urge, but attending to them removes avoidable pressure." },
          { heading: "Use regular care", body: "Aim for consistent meals, water, and appropriate movement based on your circumstances. Avoid turning healthy routines into punishment. Their role is to support attention and well-being." },
        ],
        practice: ["Check whether you need water, food, rest, or movement.", "Prepare one simple nourishing option.", "Add basic-needs checks to your urge plan."],
        reflection: "Which basic need do you most often overlook?",
      },
      {
        id: "environment-reset",
        title: "Reset Your Environment",
        summary: "Shape rooms and routines so safer decisions require less effort.",
        minutes: 6,
        sections: [
          { heading: "Spaces carry cues", body: "Locations can become connected with repeated routines. Changing lighting, seating, device placement, or the activity performed in a room can weaken an old sequence and strengthen a new one." },
          { heading: "Create visible alternatives", body: "Place books, exercise items, task lists, or creative materials where they can be seen. Keep triggering devices less visible during vulnerable periods. Environment design is a support, not a substitute for reflection." },
        ],
        practice: ["Choose one vulnerable room.", "Remove one cue and add one healthy alternative.", "Decide what activity this room should support."],
        reflection: "What does your environment currently make easy?",
      },
      {
        id: "weekly-review",
        title: "The Weekly Recovery Review",
        summary: "Learn from the week without turning reflection into self-criticism.",
        minutes: 7,
        sections: [
          { heading: "Review facts first", body: "Look at calendar outcomes, journal entries, sleep, difficult times, and successful responses. Describe patterns before judging them. A review should improve the coming week, not retry the past." },
          { heading: "Choose one adjustment", body: "Identify what helped, what increased risk, and one safeguard to strengthen. Too many changes can be difficult to maintain. A focused weekly experiment creates clearer learning." },
        ],
        practice: ["List three things that went well.", "Identify one repeated vulnerable situation.", "Choose one adjustment for the next seven days."],
        reflection: "What is the most useful lesson from this week?",
      },
    ],
  },
  {
    id: "digital-wellness",
    title: "Use Technology Deliberately",
    subtitle: "Turn devices from automatic environments into purposeful tools.",
    category: "Digital Wellness",
    icon: "▣",
    color: "violet",
    chapters: [
      {
        id: "intentional-screen",
        title: "Open With an Intention",
        summary: "Define the purpose of a screen session before entering it.",
        minutes: 5,
        sections: [
          { heading: "Unplanned use expands", body: "A device can move quickly from one useful task into endless browsing. Before unlocking it, state the task and how you will know it is finished. This brief intention makes drift easier to notice." },
          { heading: "Close the session", body: "When the task is complete, close the app, lock the screen, or move away. A clear ending prevents one activity from blending into another without a conscious decision." },
        ],
        practice: ["State the purpose of your next screen session.", "Choose an approximate stopping point.", "Lock the device when the task is finished."],
        reflection: "Which screen activity most often continues beyond its purpose?",
      },
      {
        id: "feeds-cues",
        title: "Clean Up Repeated Cues",
        summary: "Reduce unwanted visual prompts in feeds, recommendations, and saved content.",
        minutes: 6,
        sections: [
          { heading: "Repeated cues shape attention", body: "Feeds and recommendations can repeatedly present material that leads toward old patterns. Remove saved content, unfollow risky accounts, clear recommendations where possible, and choose subscriptions deliberately." },
          { heading: "Replace the feed", body: "A cleaned feed still needs useful direction. Follow educational, creative, professional, spiritual, or community content that supports your actual goals. Periodically review what the feed is teaching your attention to seek." },
        ],
        practice: ["Remove five sources that regularly create risk.", "Add three sources aligned with your values.", "Review saved folders and downloads."],
        reflection: "What is your current feed training you to notice?",
      },
      {
        id: "private-browsing-plan",
        title: "Plan for Private Device Time",
        summary: "Create safeguards for times when nobody else is present.",
        minutes: 6,
        sections: [
          { heading: "Predictable risk deserves a plan", body: "Privacy is sometimes necessary for work and life, but it can also remove helpful social friction. Identify when private device use becomes most vulnerable, including time, place, mood, and type of access." },
          { heading: "Use layered safeguards", body: "Work in an open location, keep doors open where appropriate, use restrictions, schedule the task, and finish with a planned offline action. Layers are more reliable than depending on a single rule." },
        ],
        practice: ["Name your highest-risk private screen period.", "Add two practical safeguards.", "Plan the activity that will follow the screen session."],
        reflection: "Which safeguard would be realistic enough to use consistently?",
      },
    ],
  },
  {
    id: "mindset",
    title: "Strengthen Recovery Mindset",
    subtitle: "Replace shame and perfectionism with honest, useful thinking.",
    category: "Motivation and Mindset",
    icon: "✧",
    color: "coral",
    chapters: [
      {
        id: "motivation-follows",
        title: "Action Can Come Before Motivation",
        summary: "Use small beginnings when you do not feel ready.",
        minutes: 5,
        sections: [
          { heading: "Readiness is not required", body: "Waiting to feel completely motivated can delay useful action. Often motivation grows after movement begins. Start the timer, stand up, open the journal, or walk to a safer room before debating the entire plan." },
          { heading: "Lower the entry point", body: "Make the first action almost too easy. Once it is complete, decide whether to continue. Even when you stop after the minimum step, you practiced acting according to a plan." },
        ],
        practice: ["Choose one action that takes thirty seconds.", "Complete it before evaluating your motivation.", "Record how you felt before and after."],
        reflection: "What useful action are you postponing until you feel ready?",
      },
      {
        id: "shame-responsibility",
        title: "Responsibility Without Shame",
        summary: "Be honest about harm while preserving dignity and the ability to change.",
        minutes: 7,
        sections: [
          { heading: "Shame attacks identity", body: "Shame says that a person is the problem. Responsibility identifies a behavior, its effects, and the next repair. Honest responsibility supports change because it keeps attention on choices that can be made now." },
          { heading: "Use respectful language", body: "Describe the event accurately, acknowledge consequences, and choose a repair. Avoid labels that present change as impossible. You can take behavior seriously without treating yourself as beyond help." },
        ],
        practice: ["Describe one setback using only observable facts.", "Name one consequence without exaggeration.", "Choose one respectful repair action."],
        reflection: "What changes when you separate your identity from one behavior?",
      },
      {
        id: "hope-evidence",
        title: "Build Hope From Evidence",
        summary: "Ground encouragement in actions and skills you have already demonstrated.",
        minutes: 5,
        sections: [
          { heading: "Hope can be practical", body: "Hope is not pretending that recovery is easy. It can be based on evidence: times you delayed, returned after a setback, told the truth, changed an environment, or completed a healthy routine." },
          { heading: "Keep an evidence list", body: "Write down successful responses, even when they seem small. Review the list during discouragement. It reminds you that the current feeling is not the complete history." },
        ],
        practice: ["List five recovery actions you have already taken.", "Add one skill you understand better now.", "Keep the list where you can reach it offline."],
        reflection: "Which past action is evidence that you can choose differently?",
      },
    ],
  },
  {
    id: "recovery-after-relapse",
    title: "Return After a Setback",
    subtitle: "Recover quickly, learn clearly, and protect the next decision.",
    category: "Relapse Recovery",
    icon: "↟",
    color: "cyan",
    chapters: [
      {
        id: "first-hour",
        title: "Protect the First Hour",
        summary: "Use a simple stabilization sequence immediately after a setback.",
        minutes: 5,
        sections: [
          { heading: "Interrupt continuation", body: "Close the material, disconnect from the source, stand up, and move. The first goal is to prevent one event from becoming an extended period of the same behavior." },
          { heading: "Return to basic stability", body: "Drink water, wash, eat if needed, and go to a safer environment. Record the outcome when you are ready. Avoid using intense emotion to make unrealistic promises." },
        ],
        practice: ["Write your first three actions after a setback.", "Choose the safest room available to you.", "Identify one person or activity that reduces isolation."],
        reflection: "What would help you return to safety within five minutes?",
      },
      {
        id: "setback-review",
        title: "Conduct a Useful Setback Review",
        summary: "Turn the event into a specific adjustment rather than a general judgment.",
        minutes: 7,
        sections: [
          { heading: "Reconstruct the sequence", body: "Later, review the hours before the event. Note sleep, mood, conflict, isolation, device access, browsing, and the first moment you moved toward the old pattern. Look for decision points rather than a single cause." },
          { heading: "Finish with a repair", body: "A review is incomplete until it identifies one practical change. The repair may involve environment, schedule, support, device settings, or an earlier urge response." },
        ],
        practice: ["Write the sequence in five factual steps.", "Circle the earliest changeable decision.", "Add one safeguard at that point."],
        reflection: "Where could the sequence have changed with the least effort?",
      },
      {
        id: "restart-today",
        title: "Restart Today",
        summary: "Avoid waiting for a perfect date, mood, or new week.",
        minutes: 5,
        sections: [
          { heading: "The next action is available", body: "A setback may create the belief that the day no longer matters. But the next hour still contains choices about devices, sleep, food, movement, honesty, work, and connection." },
          { heading: "Use a modest restart", body: "Choose one stabilizing action and one normal responsibility. A quiet return is often more sustainable than a dramatic restart. Mark the day honestly and continue building from the next decision." },
        ],
        practice: ["Complete one stabilizing action now.", "Return to one normal responsibility.", "Plan a safe ending for the current day."],
        reflection: "What is the smallest honest restart available right now?",
      },
    ],
  },
];

export const lessonSources = [
  { label: "SAMHSA: About Recovery", url: "https://www.samhsa.gov/substance-use/recovery/about" },
  { label: "SAMHSA: Treatment Options", url: "https://www.samhsa.gov/substance-use/treatment/options" },
  { label: "NIAAA: Treatment for Alcohol Problems", url: "https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/treatment-alcohol-problems-finding-and-getting-help" },
  { label: "WHO: Preventing and Treating Self-harm", url: "https://iris.who.int/bitstream/handle/10665/333478/WHOEMMNH224E-eng.pdf?sequence=1" },
  { label: "VA: Urge Surfing", url: "https://www.mirecc.va.gov/MIRECC/visn5/EBT/CBT-SUD/Urge-Surfing.asp" },
  { label: "CDC: About Sleep", url: "https://www.cdc.gov/sleep/about/index.html" },
  { label: "CDC: Emotional Well-Being", url: "https://www.cdc.gov/emotional-well-being/improve-your-emotional-well-being/index.html" },
];
