/*
 * Baho — content library
 * --------------------------------
 * Original writing (signed "Baho") was written for this app.
 * Poems marked `pd: true` are in the public domain.
 * Books and talks are recommendations only (title, author, why) — no text is reproduced.
 *
 * To add content, append an object to the right list. Topic ids must match TOPICS.
 */

const TOPICS = [
  {
    id: "abandoned",
    title: "Abandoned & left behind",
    icon: "🕊️",
    short: "When parents, a partner, friends or society walked away.",
    feels: [
      "You keep asking what you did wrong.",
      "You expect everyone you love to leave eventually.",
      "You feel invisible, even in a full room.",
      "You hold on too tightly, or you never let anyone close."
    ],
    truth:
      "Being left is something that happened to you. It is not a description of who you are. People leave because of their own wounds, fears and limits. Your worth did not walk out the door with them.",
    practice: {
      title: "Stop abandoning yourself",
      steps: [
        "Put a hand on your chest and say your own name, gently.",
        "Ask: what do I need right now — water, rest, food, a friend, a cry?",
        "Give yourself one of those things within the next hour.",
        "Write one sentence a loving parent would say to you today."
      ]
    },
    kinya: { phrase: "Urakundwa", meaning: "You are loved." }
  },
  {
    id: "fear-love",
    title: "Afraid to love or be loved",
    icon: "💗",
    short: "When closeness feels dangerous and love feels like a trap.",
    feels: [
      "You push people away when they get close.",
      "Kindness makes you suspicious: what do they want?",
      "You feel safer alone, but lonely.",
      "You choose people who cannot love you back."
    ],
    truth:
      "Fear of love usually means love once hurt you. Your heart learned to protect itself. You do not have to tear down every wall at once — you can open one small window, with safe people, slowly.",
    practice: {
      title: "Open one small window",
      steps: [
        "Name one person who has been consistently kind to you.",
        "Share one small true thing with them this week (a worry, a hope, a memory).",
        "Notice how it feels when they respond. Write it down.",
        "Remember: trust is built in small, repeated moments, not in one leap."
      ]
    },
    kinya: { phrase: "Urukundo ntirutinya", meaning: "Love is not afraid." }
  },
  {
    id: "unworthy",
    title: "\"I don't deserve love\"",
    icon: "🌱",
    short: "When you believe you are too broken, too much, or not enough.",
    feels: [
      "Compliments feel like lies.",
      "You apologise for existing, for needing anything.",
      "You give love easily but cannot receive it.",
      "You believe you must earn rest, food, care and kindness."
    ],
    truth:
      "Love is not a salary you earn by being perfect. Every human being — including you — is worthy of dignity and care simply because they exist. Nobody looks at a newborn baby and says, \"What has it done to deserve love?\" You were that baby. You still deserve it.",
    practice: {
      title: "Practise receiving",
      steps: [
        "The next time someone thanks or compliments you, say only: \"Thank you.\" No arguing.",
        "Write down three things you would admire if a friend did them. Notice that you did them.",
        "Do one kind thing for your body today without earning it first."
      ]
    },
    kinya: { phrase: "Ufite agaciro", meaning: "You have value." }
  },
  {
    id: "body",
    title: "Hating how I look",
    icon: "🪞",
    short: "When you hate your face, your skin, your body or how you were made.",
    feels: [
      "You avoid mirrors and photos.",
      "You compare yourself with everyone on social media.",
      "You hide parts of yourself, or wish you were someone else.",
      "Words people said about your looks still echo."
    ],
    truth:
      "Your body is not a decoration for other people to judge. It is the home that has carried you through every hard day. Beauty standards change every few years and were often made to sell things. Your body deserves respect today, not after it changes.",
    practice: {
      title: "A kinder mirror",
      steps: [
        "Look in the mirror for one minute without judging. Just look.",
        "Thank one part of your body for what it does (legs that walk, hands that help).",
        "Unfollow one account that makes you feel worse about yourself.",
        "Wear something that makes you feel comfortable, not hidden."
      ]
    },
    kinya: { phrase: "Uri mwiza uko uri", meaning: "You are beautiful as you are." }
  },
  {
    id: "firstborn",
    title: "Firstborn pressure",
    icon: "🏠",
    short: "When you carry the family, fight to impress, and still feel like nothing.",
    feels: [
      "You became a parent before you finished being a child.",
      "Your success feels like it belongs to everyone but you.",
      "No matter how much you give, it never feels enough.",
      "You feel guilty when you rest or spend on yourself."
    ],
    truth:
      "You are allowed to be a person, not only a provider. Helping your family is a beautiful gift — but a gift given from an empty cup turns into resentment and exhaustion. Your value is not measured by how much you carry.",
    practice: {
      title: "Put down one bag",
      steps: [
        "List everything you carry for your family. Seeing it written is powerful.",
        "Circle one thing someone else could help with, or that can wait.",
        "Have one honest conversation: \"I love you, and I also need help.\"",
        "Spend something small (time or money) on yourself without apology."
      ]
    },
    kinya: { phrase: "Nawe ukwiye kuruhuka", meaning: "You too deserve to rest." }
  },
  {
    id: "future",
    title: "Fear of the future",
    icon: "🌅",
    short: "When you believe you will never make it.",
    feels: [
      "You lie awake imagining everything that could go wrong.",
      "Others seem to be moving ahead while you stay stuck.",
      "You stop trying because failure feels certain.",
      "You feel too late, too old, or too far behind."
    ],
    truth:
      "Fear tells stories about tomorrow as if they were facts. They are not facts. Nobody — not you, not the people who doubted you — can see the whole of your future. What you can do is take the next small step today.",
    practice: {
      title: "Shrink the future to today",
      steps: [
        "Write the worry down exactly as it sounds in your head.",
        "Ask: is this happening now, or is it a story about later?",
        "Write one small action you can do today that moves you 1% forward.",
        "Do it. Then rest. Tomorrow will have its own step."
      ]
    },
    kinya: { phrase: "Nta joro ridacya", meaning: "There is no night that does not end in morning." }
  },
  {
    id: "poverty",
    title: "Growing up poor",
    icon: "🌾",
    short: "When you fear you will die in the same struggle you were born into.",
    feels: [
      "You feel ashamed of where you come from.",
      "You believe success is for other kinds of people.",
      "Money worries live in your body like a constant alarm.",
      "You carry your family's struggle as if it were your destiny."
    ],
    truth:
      "Where you started is not where you must end. Poverty is a situation, not an identity. Many people who changed their families' story started with less than they needed — what they had was one skill, one person who believed, and a refusal to give up.",
    practice: {
      title: "Plant one seed",
      steps: [
        "Write down one skill you already have, however small.",
        "Find one free way to grow it this week (library, YouTube, a mentor, a youth program).",
        "Save something — even 100 RWF — as a symbol that your future is real.",
        "Tell one trusted person your dream out loud."
      ]
    },
    kinya: { phrase: "Buhoro buhoro ni rwo rugendo", meaning: "Slowly, slowly is still a journey." }
  },
  {
    id: "words",
    title: "Hurtful words",
    icon: "🗣️",
    short: "When you were called stupid, useless, a mistake, or told you would never be anything.",
    feels: [
      "Old insults play in your head like a radio.",
      "You believe the worst things people said about you.",
      "You speak to yourself the way they spoke to you.",
      "You freeze or shrink when someone raises their voice."
    ],
    truth:
      "The words people throw at you say more about their pain than about your truth. You were a child or a person in a hard moment — you did not deserve to be named by someone else's anger. You can choose new words now.",
    practice: {
      title: "Rewrite the label",
      steps: [
        "Write down one hurtful thing that was said to you.",
        "Ask: whose voice is this? Was it ever fair?",
        "Cross it out and write the truth beside it (e.g. \"I am still learning\").",
        "Read the new sentence aloud every morning this week."
      ]
    },
    kinya: { phrase: "Amagambo yabo ntabwo ari wowe", meaning: "Their words are not who you are." }
  },
  {
    id: "addiction",
    title: "Addiction & escape",
    icon: "🔓",
    short: "Drugs, alcohol, gambling and peer pressure — often born from pain.",
    feels: [
      "You use something to stop feeling — then feel worse after.",
      "You promise yourself \"last time\" again and again.",
      "Friends pressure you, and saying no feels impossible.",
      "You hide it from family and feel deep shame."
    ],
    truth:
      "Addiction is very often a way of surviving pain, loneliness or trauma — not a sign that you are a bad person. The opposite of addiction is connection. Help exists, recovery is real, and starting again is never too late. Ongera ubeho — live again.",
    practice: {
      title: "Surf the urge",
      steps: [
        "When a craving comes, set a timer for 15 minutes before you act.",
        "Notice where the urge lives in your body. Breathe into it.",
        "Imagine it as a wave: it rises, peaks and falls. You can ride it.",
        "Call or message one person, or move your body (walk, stretch) until it passes.",
        "Every wave you ride makes the next one smaller."
      ]
    },
    kinya: { phrase: "Ongera ubeho", meaning: "Live again — choose life." }
  },
  {
    id: "family",
    title: "Family breakdown",
    icon: "🤝",
    short: "When parents and children no longer understand each other.",
    feels: [
      "Every conversation at home turns into a fight or silence.",
      "You feel unseen by your parents, or by your children.",
      "There are things nobody in the family talks about.",
      "You want to reconnect but do not know how to start."
    ],
    truth:
      "Most families who stop talking still love each other — they have just lost the words. Communication is a skill that can be learned at any age. One honest, calm sentence can open a door that has been closed for years.",
    practice: {
      title: "One calm sentence",
      steps: [
        "Choose a calm moment, not the middle of a fight.",
        "Start with \"I\" not \"you\": \"I feel… when… I need…\"",
        "Listen to the reply without interrupting. Repeat back what you heard.",
        "If it is too hard alone, ask a mentor or trusted elder to sit with you."
      ]
    },
    kinya: { phrase: "Umuryango ni wo shingiro", meaning: "Family is the foundation." }
  }
];

/* ---------------- WORD OF THE DAY ---------------- */
const WORDS = [
  {
    word: "Belonging",
    topic: "abandoned",
    meaning: "Having a place where you are accepted — a place that is not cancelled by the people who walked away.",
    reflection:
      "When someone you love leaves, it can feel like proof that you were never meant to belong anywhere. But their leaving tells the story of their limits, not your worth. Belonging begins the day you refuse to abandon yourself.",
    affirmation: "Even when people leave, I do not leave myself.",
    practice: "Write down three people, places or groups where you have felt even a little at home. Reach out to one of them today.",
    prompt: "Who made you feel you belonged, even for a moment? What did they do?"
  },
  {
    word: "Worthy",
    topic: "unworthy",
    meaning: "Deserving of love, respect and care — not because of what you do, but because of who you are.",
    reflection:
      "Somewhere you learned that love must be earned. So you work, you please, you perform — and still feel empty. Today, try a new idea: your worth was never up for negotiation. It was given to you the day you were born.",
    affirmation: "I do not have to earn the right to be loved.",
    practice: "Do one kind thing for yourself today without first \"earning\" it.",
    prompt: "When did you first feel you had to earn love? What would you tell that younger you?"
  },
  {
    word: "Tomorrow",
    topic: "future",
    meaning: "Ejo hazaza — the day that has not happened yet, and so is still open.",
    reflection:
      "Fear speaks about tomorrow as if it has already been written. It has not. Tomorrow is a blank page, and today you are holding the pen. You do not need to write the whole book — only the next sentence.",
    affirmation: "My future is not written by my fears.",
    practice: "Write one small thing you can do today that your future self will thank you for. Then do it.",
    prompt: "What would you try if you were sure you could not completely fail?"
  },
  {
    word: "Enough",
    topic: "firstborn",
    meaning: "As much as is needed. Not more, not less. Complete.",
    reflection:
      "Firstborns often run a race with no finish line: one more school fee, one more favour, one more success to make the family proud. Hear this: you are already enough. What you give is a gift, not a debt.",
    affirmation: "I am enough, even on days I have nothing to give.",
    practice: "Say no to one request today that you cannot carry. Say it kindly, and without a long apology.",
    prompt: "If no one needed anything from you this week, what would you do for yourself?"
  },
  {
    word: "Mirror",
    topic: "body",
    meaning: "A surface that shows your reflection — but not your value.",
    reflection:
      "A mirror shows your face. It cannot show your laughter, your kindness, your strength, or the way your friends feel when you arrive. Do not let a piece of glass be the judge of a whole human being.",
    affirmation: "My reflection is not my worth.",
    practice: "Look in the mirror for one minute and name one thing you like — even something small, like your eyes or your hands.",
    prompt: "What would you love about your body if you saw it through the eyes of someone who loves you?"
  },
  {
    word: "Unlearn",
    topic: "words",
    meaning: "To let go of something you were taught that is not true.",
    reflection:
      "Maybe you were taught that you are stupid, lazy, ugly, a burden. You learned it because you heard it many times — not because it was true. What was learned can be unlearned, one new sentence at a time.",
    affirmation: "I am allowed to unlearn the lies I was told about myself.",
    practice: "Write one hurtful label you carry. Cross it out. Write the truth next to it.",
    prompt: "Which words from your past still speak the loudest? Whose voice are they in?"
  },
  {
    word: "Roots",
    topic: "poverty",
    meaning: "The part of a plant that grows underground, in the dark, before anything can be seen above.",
    reflection:
      "Growing up poor can feel like growing in rocky soil. But trees in hard ground often grow the deepest roots. Your struggle has given you strength, creativity and resilience that comfort could never teach.",
    affirmation: "Where I started is not where I will end.",
    practice: "Write three strengths you developed because life was hard.",
    prompt: "What did growing up with little teach you that you are proud of?"
  },
  {
    word: "Open",
    topic: "fear-love",
    meaning: "Not closed. Willing to receive.",
    reflection:
      "When love has hurt you, closing your heart feels like safety. But a closed heart keeps out the pain and the joy. You do not need to throw the door wide open — just unlock it a little, for someone who has shown they are safe.",
    affirmation: "I can open my heart slowly, at my own pace.",
    practice: "Share one small, true feeling with someone you trust today.",
    prompt: "What are you afraid would happen if someone truly knew and loved you?"
  },
  {
    word: "Komera",
    topic: "future",
    meaning: "Kinyarwanda: \"Be strong\" — a word of courage people say to each other in hard times.",
    reflection:
      "Strength is not the absence of fear or tears. Strength is getting up on the morning after a terrible night. It is asking for help. It is trying again. If you are reading this, you have already been strong more times than you can count.",
    affirmation: "I have survived every hard day so far. Komera.",
    practice: "Send \"Komera\" to someone who is going through something hard.",
    prompt: "Write about a time you were stronger than you expected."
  },
  {
    word: "Gentleness",
    topic: "body",
    meaning: "Softness and care in how you treat something fragile.",
    reflection:
      "You would never shout at a small child for how they look. Yet many of us shout at ourselves in the mirror every day. Try speaking to your body the way you would speak to a child you love.",
    affirmation: "I will speak to my body with kindness.",
    practice: "Every time you criticise your body today, add one kind sentence after it.",
    prompt: "What does your body do for you every day that you rarely thank it for?"
  },
  {
    word: "Boundaries",
    topic: "firstborn",
    meaning: "The healthy limits that protect your time, energy, money and peace.",
    reflection:
      "Boundaries are not walls against your family; they are the fence that keeps your garden alive so you can keep sharing its fruit. Without them, you give until you break — and then no one is helped.",
    affirmation: "Saying no to some things lets me say yes to what matters.",
    practice: "Decide one boundary for this week (e.g. \"I will not answer money requests after 9pm\").",
    prompt: "Where in your life are you giving more than you have?"
  },
  {
    word: "Release",
    topic: "addiction",
    meaning: "To let go; to set something free.",
    reflection:
      "Drugs, alcohol, gambling and other escapes promise release from pain — but they tie new chains. True release comes slowly: by facing the pain with support, and finding new ways to rest, feel and connect.",
    affirmation: "I can let go of what is hurting me, one day at a time.",
    practice: "Write down what you are really trying to escape when you crave. Share it with someone you trust.",
    prompt: "What pain is underneath your craving?"
  },
  {
    word: "Rest",
    topic: "firstborn",
    meaning: "A pause that restores. Not laziness — repair.",
    reflection:
      "You may have been taught that rest is for people who have finished their work. But for those who carry families, the work is never finished. Rest is not a reward. It is a need — like water.",
    affirmation: "Rest is not something I must earn.",
    practice: "Take 20 minutes today to do nothing productive. No guilt allowed.",
    prompt: "What would real rest look like for you?"
  },
  {
    word: "Voice",
    topic: "words",
    meaning: "The sound of you — your words, your opinion, your truth.",
    reflection:
      "When people silence you or speak over you for years, you can start to believe your voice does not matter. It does. Your story, your feelings and your opinions deserve space in the world.",
    affirmation: "My voice matters, and I am allowed to use it.",
    practice: "Say one honest opinion out loud today, even in a small way.",
    prompt: "What have you been wanting to say, but have kept silent?"
  },
  {
    word: "Seed",
    topic: "poverty",
    meaning: "A small beginning that holds the shape of something much bigger.",
    reflection:
      "Every great tree was once a seed someone could have stepped on. Your small savings, your small skill, your small step today — they are seeds. Do not despise small beginnings.",
    affirmation: "My small beginnings are holding big futures.",
    practice: "Plant one seed today: learn for 15 minutes, save a coin, or ask a mentor one question.",
    prompt: "What small seed could you plant this week for your future?"
  },
  {
    word: "Trust",
    topic: "fear-love",
    meaning: "Believing that someone will be careful with your heart.",
    reflection:
      "Trust is not given all at once — it is built in small moments: a promise kept, a secret protected, a kind word when it was not needed. Watch people's actions over time. Let trust grow where it is earned.",
    affirmation: "I can trust slowly and still be safe.",
    practice: "Notice one person who kept a small promise to you this month. Thank them.",
    prompt: "Who has earned a little of your trust? How did they earn it?"
  },
  {
    word: "Grief",
    topic: "abandoned",
    meaning: "The deep sadness that comes from losing someone or something you loved.",
    reflection:
      "You can grieve people who are still alive: a parent who never showed up, a partner who left, a friendship that ended. That grief is real. Let yourself cry. Tears are not weakness — they are love with nowhere to go.",
    affirmation: "My sadness is a sign of how much I loved.",
    practice: "Write a letter to the person who left. You do not have to send it.",
    prompt: "What did you lose, and what do you wish you could say to them?"
  },
  {
    word: "Choice",
    topic: "addiction",
    meaning: "The power to decide your next step — even a small one.",
    reflection:
      "Ongera ubeho means \"live again\" — choose life. Even when addiction makes you feel powerless, there is always one small choice left: to tell someone, to wait 15 minutes, to walk away from the group, to try again tomorrow.",
    affirmation: "Today I choose life, one decision at a time.",
    practice: "Identify one situation that makes you want to use. Plan what you will do instead.",
    prompt: "What would a life you truly want look like in one year?"
  },
  {
    word: "Patience",
    topic: "future",
    meaning: "The ability to wait without giving up.",
    reflection:
      "Social media shows people's harvest, never their years of planting. You are not late. You are on your own road, at your own pace. Patience is not passive — it is trusting the work you are doing quietly.",
    affirmation: "I am not behind. I am on my own path.",
    practice: "Write down three things you have achieved in the past year, however small.",
    prompt: "Where are you comparing your beginning to someone else's middle?"
  },
  {
    word: "Forgive",
    topic: "words",
    meaning: "To release yourself from carrying the weight of what someone did — not to say it was okay.",
    reflection:
      "Forgiveness does not mean what happened was right, and it does not mean you must let that person close again. It means you refuse to let their actions keep living rent-free in your heart. Forgiveness is a gift you give yourself — when you are ready, not before.",
    affirmation: "I can release the weight without excusing the wrong.",
    practice: "Think of one small hurt (not the biggest). Write: \"I choose to stop carrying this.\"",
    prompt: "What would you do with the energy you spend carrying old hurts?"
  },
  {
    word: "Listen",
    topic: "family",
    meaning: "To hear with your full attention, wanting to understand.",
    reflection:
      "In many families, everyone is talking and no one is listening. Parents feel unheard by children, children by parents. Listening — without interrupting, without preparing your reply — is one of the most healing gifts you can give.",
    affirmation: "I can heal relationships by truly listening.",
    practice: "In one conversation today, listen fully. Repeat back what you heard before you reply.",
    prompt: "Who in your family do you wish truly listened to you? Who do you need to listen to?"
  },
  {
    word: "Repair",
    topic: "family",
    meaning: "To fix something that was broken, so it can be used again.",
    reflection:
      "Every relationship breaks sometimes. Healthy families are not families without fights — they are families who know how to repair: to say sorry, to try again, to come back to the table.",
    affirmation: "Broken things can be repaired, including relationships.",
    practice: "Say or send a sincere \"I'm sorry\" or \"I miss you\" to someone in your family.",
    prompt: "Which relationship in your family needs repair? What could be the first small step?"
  },
  {
    word: "Breath",
    topic: "future",
    meaning: "The air that carries you from one moment to the next.",
    reflection:
      "When fear of the future grabs you, your breathing becomes short and fast. Your body thinks it is in danger now. Slowing your breath tells your body: right now, in this moment, I am okay.",
    affirmation: "Right now, in this breath, I am okay.",
    practice: "Use the Breathe tool in this app: in for 4, hold for 4, out for 6. Repeat 5 times.",
    prompt: "What does your body feel like when you are anxious? Where do you feel it?"
  },
  {
    word: "Pride",
    topic: "poverty",
    meaning: "A healthy sense of respect for what you have overcome.",
    reflection:
      "You may have walked to school hungry, worn shoes that did not fit, studied by a small light. That is not shameful — it is a testimony. Be proud of how far you have come, even if you are not yet where you want to be.",
    affirmation: "I am proud of the road I have walked.",
    practice: "Tell one person something you overcame. Let them celebrate you.",
    prompt: "What are you most proud of surviving?"
  },
  {
    word: "Receive",
    topic: "unworthy",
    meaning: "To accept what is offered to you.",
    reflection:
      "Some people can give love endlessly but cannot receive it. A compliment, a gift, a hug — it all feels uncomfortable, undeserved. Receiving is a skill. You can practise it.",
    affirmation: "I am allowed to receive love, help and kindness.",
    practice: "Accept one compliment or offer of help today with just \"Thank you.\"",
    prompt: "Why is it hard for you to receive? What do you fear will happen?"
  },
  {
    word: "Wave",
    topic: "addiction",
    meaning: "Something that rises, reaches a peak, and then falls away.",
    reflection:
      "A craving feels like it will last forever and only grow stronger. But cravings are waves: they rise, peak and fall — usually within 15 to 30 minutes. You do not have to fight the wave; you only have to ride it.",
    affirmation: "This urge will pass. I can ride the wave.",
    practice: "Next time an urge comes, set a 15-minute timer and do something else — walk, call, drink water.",
    prompt: "What helps you get through a hard moment without using?"
  },
  {
    word: "No",
    topic: "addiction",
    meaning: "A complete sentence.",
    reflection:
      "Peer pressure is one of the strongest forces in a young person's life. Saying no can feel like losing your friends. But real friends will still be there after your no. And those who leave because you protected yourself were not protecting you.",
    affirmation: "My \"no\" protects my future.",
    practice: "Prepare one sentence for when friends pressure you, e.g. \"No thanks, I'm good.\" Practise saying it.",
    prompt: "Who in your life respects your no? Who does not?"
  },
  {
    word: "Scars",
    topic: "body",
    meaning: "Marks on skin, or on the heart, where healing happened.",
    reflection:
      "Scars are not ugly. A scar is the place where your body or your heart was hurt — and healed. It is proof that you survived. You do not need to hide your story.",
    affirmation: "My scars are proof that I heal.",
    practice: "Think of one scar (visible or not). Write what it taught you.",
    prompt: "Which scars have made you stronger or kinder?"
  },
  {
    word: "Chosen",
    topic: "abandoned",
    meaning: "Picked on purpose, with love.",
    reflection:
      "If the people who should have chosen you did not, it does not mean you are unchoosable. Many people find their real family later: friends, mentors, communities who choose them on purpose. Keep your heart open for your chosen family.",
    affirmation: "I am worthy of being chosen.",
    practice: "Spend time today with someone who chooses you — or join a group where you can find them.",
    prompt: "Who has chosen you, even when they did not have to?"
  },
  {
    word: "Dawn",
    topic: "future",
    meaning: "The first light of morning, after the darkest part of the night.",
    reflection:
      "There is a Kinyarwanda proverb: \"Nta joro ridacya\" — there is no night that does not end in morning. Your night may be long. But it is still a night, not forever. Hold on for the dawn.",
    affirmation: "My night will end. Morning is coming.",
    practice: "Watch the sunrise or sunset this week, and remember that every day ends and begins again.",
    prompt: "What is one sign of light you can see in your life right now?"
  },
  {
    word: "Childhood",
    topic: "firstborn",
    meaning: "The time when you were meant to be cared for, to play, to learn and to be small.",
    reflection:
      "Many firstborns had to grow up too fast — cooking, caring for siblings, worrying about money while still a child. If that was you, it is okay to grieve the childhood you did not get. And it is okay to let yourself play now.",
    affirmation: "I was a child too, and that child deserves care.",
    practice: "Do one playful thing today — dance, draw, play a game, laugh.",
    prompt: "What did you miss out on as a child? How could you give a small piece of it to yourself now?"
  },
  {
    word: "Step",
    topic: "future",
    meaning: "One movement forward. Small, but real.",
    reflection:
      "\"The journey of a thousand miles begins with a single step.\" You do not need to see the whole staircase. You only need to see the next step, and take it.",
    affirmation: "One small step is still progress.",
    practice: "Break one big goal into the smallest possible first step. Do it today.",
    prompt: "What is your big dream? What is the tiniest step toward it?"
  },
  {
    word: "Truth",
    topic: "words",
    meaning: "What is real — not what fear or other people say.",
    reflection:
      "The voice in your head that says \"you are nothing\" is not telling the truth. It is repeating what someone else once said, or what pain taught you. Ask yourself: would I say this to someone I love? If not, it is not the truth.",
    affirmation: "I choose to believe the truth about myself, not the lies.",
    practice: "Catch one negative thought today. Ask: is it 100% true? What is a more balanced thought?",
    prompt: "What would someone who loves you say is true about you?"
  },
  {
    word: "Tenderness",
    topic: "fear-love",
    meaning: "Gentle, loving care.",
    reflection:
      "If you grew up without tenderness, it can feel strange or even scary when someone offers it. You may want to run. Try staying for one more moment. Let yourself be held, even in small ways.",
    affirmation: "I can learn to accept gentle love.",
    practice: "Be tender with yourself: a warm drink, a soft blanket, kind words.",
    prompt: "What does tenderness feel like to you? When did you last feel it?"
  },
  {
    word: "Dignity",
    topic: "poverty",
    meaning: "The worth every person has, which cannot be taken away by money or circumstances.",
    reflection:
      "Poverty may take many things — comfort, opportunity, even food — but it cannot take your dignity. Your worth as a human being does not depend on your bank account, your clothes or your house.",
    affirmation: "My dignity cannot be bought or taken.",
    practice: "Treat yourself and others with dignity today, regardless of status.",
    prompt: "When have you felt your dignity was threatened? How did you hold on to it?"
  },
  {
    word: "Again",
    topic: "addiction",
    meaning: "One more time — a new attempt.",
    reflection:
      "Relapse does not erase your progress. Most people who recover from addiction try many times before it holds. Falling is part of learning to walk. What matters is that you get up and try again.",
    affirmation: "I can always begin again.",
    practice: "If you slipped, tell one supportive person. Make a plan for the next hard moment.",
    prompt: "What did your last attempt teach you that can help this time?"
  },
  {
    word: "Home",
    topic: "family",
    meaning: "A place — or a person — where you feel safe to be yourself.",
    reflection:
      "Not everyone's family home felt safe. If yours did not, you can still build a home inside yourself, and with the people who love you well. Home is not only where you were born; it is where you are allowed to rest.",
    affirmation: "I can create a safe home within myself and my relationships.",
    practice: "Make one small space (a corner, a bed, a chair) feel peaceful for you.",
    prompt: "What does \"home\" feel like for you? Where do you feel most at home?"
  },
  {
    word: "Becoming",
    topic: "unworthy",
    meaning: "Growing into who you are meant to be. Unfinished, and that is fine.",
    reflection:
      "You are not a finished product, and you are not a broken one. You are becoming. Every human being is a work in progress — and works in progress are still worthy of love.",
    affirmation: "I am a work in progress, and I am worthy right now.",
    practice: "Write: \"I am becoming someone who…\" and finish the sentence three times.",
    prompt: "Who are you becoming? What do you want to grow into?"
  },
  {
    word: "Gratitude",
    topic: "general",
    meaning: "Noticing and appreciating what is good — even small things.",
    reflection:
      "Gratitude does not deny pain. It simply reminds us that pain is not the only thing in the room. A cup of tea, a friend's message, sunshine on your face — small goods add up.",
    affirmation: "Even on hard days, I can find something good.",
    practice: "Write three small things you are grateful for before you sleep.",
    prompt: "What small good thing happened today?"
  },
  {
    word: "Help",
    topic: "general",
    meaning: "Support from others when you cannot carry something alone.",
    reflection:
      "Asking for help is not weakness. It takes courage to say \"I am not okay.\" Strong people ask for help — that is how they stay strong. You were never meant to carry everything alone.",
    affirmation: "Asking for help is an act of strength.",
    practice: "Tell one person one true thing about how you are really doing. Or open the Help page in this app.",
    prompt: "What would you ask for if you knew the answer would be yes?"
  },
  {
    word: "Light",
    topic: "general",
    meaning: "What lets us see in the dark.",
    reflection:
      "You may not be able to light up the whole room, but you can light one candle. One kind word, one honest conversation, one step forward. Small light is still light, and darkness cannot stay where light is.",
    affirmation: "I carry light, even when I feel dim.",
    practice: "Be someone's light today: send an encouraging message.",
    prompt: "Who has been a light for you? How can you be one for someone else?"
  },
  {
    word: "Urakundwa",
    topic: "unworthy",
    meaning: "Kinyarwanda: \"You are loved.\"",
    reflection:
      "Some days you will not feel it. Some days the people around you will not show it well. But it remains true: you are loved — by people who know you, by people you have not met yet, and, we hope, more and more by yourself.",
    affirmation: "Ndakundwa. I am loved.",
    practice: "Tell someone \"Urakundwa\" today. Then say it to yourself in the mirror.",
    prompt: "How would your life change if you truly believed you were loved?"
  },
  {
    word: "Healing",
    topic: "general",
    meaning: "The slow process of becoming whole again after being hurt.",
    reflection:
      "Healing is not a straight line. Some days you will feel strong; some days you will feel like you are back at the start. You are not. Every hard day you survive is part of the healing.",
    affirmation: "My healing is real, even when it is slow.",
    practice: "Look back one year. Write one way you have grown.",
    prompt: "What does healing look like for you? How will you know you are healing?"
  }
];

/* ---------------- POEMS ---------------- */
const POEMS = [
  {
    title: "To the One Who Was Left",
    author: "Baho",
    topics: ["abandoned"],
    text: `They closed the door,
and you stood on the other side
counting your mistakes
like coins that could buy them back.

Put the coins down, love.
Their leaving was never a price
you failed to pay.

Some people leave because
their arms were too small
for the size of what you needed.
That is their smallness,
not your too-muchness.

Turn around.
There is a whole world behind you
with its doors still open.`
  },
  {
    title: "Firstborn",
    author: "Baho",
    topics: ["firstborn"],
    text: `I was the first to hold the hoe,
the first to carry the water,
the first to learn that tears
must wait until the little ones sleep.

I became a wall before I was a woman,
a roof before I was a man.
Everyone leaned. Nobody asked
whether the wall was tired.

So tonight I ask myself:
Are you tired?
Yes.
Then rest, firstborn.
The house will not fall
because you sat down.`
  },
  {
    title: "A Kinder Mirror",
    author: "Baho",
    topics: ["body"],
    text: `I used to stand in front of the glass
like a prisoner before a judge.
Too dark. Too thin. Too wide. Too much.

Today I tried another way:
I looked at these hands
and remembered every meal they cooked.
I looked at these feet
and remembered every mile.
I looked at this face
and remembered my grandmother's smile in it.

The mirror did not change.
I did.`
  },
  {
    title: "Born in the Dust",
    author: "Baho",
    topics: ["poverty", "future"],
    text: `They said: you were born in the dust,
you will die in the dust.

But dust is where seeds are planted.
Dust is where rain becomes bread.
Dust is where every tree
first learned to stand.

I was born in the dust, yes.
Watch me grow.`
  },
  {
    title: "The Words They Said",
    author: "Baho",
    topics: ["words"],
    text: `\"You will never be anything.\"
I carried that sentence for years
like a stone in my shoe,
walking, limping, believing it was part of my foot.

One day I sat down
and took the shoe off.
The stone was small.
It had only been heavy
because I walked so far with it.

I left it by the road.
I am still walking.
Lighter now.`
  },
  {
    title: "Afraid to Be Loved",
    author: "Baho",
    topics: ["fear-love", "unworthy"],
    text: `When you said you loved me
I looked for the exit,
the hidden price,
the day you would see the truth and go.

I am learning that some love
does not come with a bill.
Some love stays
through the boring days and the ugly ones.

I am not good at this yet.
But I am staying in the room.
Be patient with me.
I am learning to be held.`
  },
  {
    title: "Tomorrow Is Not a Judge",
    author: "Baho",
    topics: ["future"],
    text: `I keep putting my life on trial
before tomorrow even comes:
Guilty of failing. Guilty of being late.
Guilty of not becoming enough.

But tomorrow is not a judge.
Tomorrow is a field
no one has planted yet.

So I will put away the courtroom
and pick up a seed.
Today, I plant.
Tomorrow can do what tomorrow does.`
  },
  {
    title: "Ongera Ubeho (Live Again)",
    author: "Baho",
    topics: ["addiction"],
    text: `I was hiding in the bottle,
in the smoke, in the bet,
in the noise of friends
who only knew my laughter, not my pain.

Every escape was a door
that locked behind me.

But one voice said: Ongera ubeho.
Live again.
Not perfectly. Not all at once.
Just — again.

So I am trying again today.
And if I fall,
I will try again tomorrow.
That is what living again means.`
  },
  {
    title: "You Deserve the Love You Give",
    author: "Baho",
    topics: ["unworthy", "firstborn"],
    text: `You give your last coin,
your last hour, your last smile
to everyone who asks.

Then you whisper to yourself:
\"Not you. You don't deserve it.\"

Listen —
the love you pour out so freely
was always meant to come back home.
Turn the cup toward yourself
just once today.

You are allowed to drink
from your own well.`
  },
  {
    title: "Kitchen Table",
    author: "Baho",
    topics: ["family"],
    text: `We used to sit here, all of us,
before the silence moved in
and took the best chair.

Now we pass each other
like strangers sharing a corridor.

Tonight I will put two cups on the table
and wait.
Maybe you will sit.
Maybe you won't.
But the cup will be there,
and so will I.`
  },
  {
    title: "Hope",
    author: "Emily Dickinson",
    topics: ["future", "general"],
    pd: true,
    text: `"Hope" is the thing with feathers -
That perches in the soul -
And sings the tune without the words -
And never stops - at all -

And sweetest - in the Gale - is heard -
And sore must be the storm -
That could abash the little Bird
That kept so many warm -

I've heard it in the chillest land -
And on the strangest Sea -
Yet - never - in Extremity,
It asked a crumb - of me.`
  },
  {
    title: "Invictus",
    author: "William Ernest Henley",
    topics: ["future", "words", "general"],
    pd: true,
    text: `Out of the night that covers me,
Black as the pit from pole to pole,
I thank whatever gods may be
For my unconquerable soul.

In the fell clutch of circumstance
I have not winced nor cried aloud.
Under the bludgeonings of chance
My head is bloody, but unbowed.

Beyond this place of wrath and tears
Looms but the Horror of the shade,
And yet the menace of the years
Finds and shall find me unafraid.

It matters not how strait the gate,
How charged with punishments the scroll,
I am the master of my fate,
I am the captain of my soul.`
  },
  {
    title: "Mother to Son",
    author: "Langston Hughes",
    topics: ["poverty", "family", "future"],
    pd: true,
    text: `Well, son, I'll tell you:
Life for me ain't been no crystal stair.
It's had tacks in it,
And splinters,
And boards torn up,
And places with no carpet on the floor—
Bare.
But all the time
I'se been a-climbin' on,
And reachin' landin's,
And turnin' corners,
And sometimes goin' in the dark
Where there ain't been no light.
So boy, don't you turn back.
Don't you set down on the steps
'Cause you finds it's kinder hard.
Don't you fall now—
For I'se still goin', honey,
I'se still climbin',
And life for me ain't been no crystal stair.`
  },
  {
    title: "Dreams",
    author: "Langston Hughes",
    topics: ["future", "poverty"],
    pd: true,
    text: `Hold fast to dreams
For if dreams die
Life is a broken-winged bird
That cannot fly.

Hold fast to dreams
For when dreams go
Life is a barren field
Frozen with snow.`
  },
  {
    title: "We Wear the Mask",
    author: "Paul Laurence Dunbar",
    topics: ["firstborn", "general"],
    pd: true,
    text: `We wear the mask that grins and lies,
It hides our cheeks and shades our eyes,—
This debt we pay to human guile;
With torn and bleeding hearts we smile,
And mouth with myriad subtleties.

Why should the world be over-wise,
In counting all our tears and sighs?
Nay, let them only see us, while
We wear the mask.

We smile, but, O great Christ, we cry
To thee from tortured souls arise.
We sing, but oh the clay is vile
Beneath our feet, and long the mile;
But let the world dream otherwise,
We wear the mask!`
  }
];

/* ---------------- SPEECHES (original, written for this app) ---------------- */
const SPEECHES = [
  {
    title: "To the Firstborn Carrying the House",
    author: "Baho",
    topics: ["firstborn"],
    text: `I see you.

You were the first one. The experiment. The one who had to figure everything out without a map. You learned to be responsible before you learned to be free. When there was not enough, you went without so the little ones would not. When your parents struggled, you became their helper, their adviser, sometimes their parent.

And now people look at you and say, "You are strong." They do not see how tired you are. They do not see that you also want someone to ask, "And you — how are you?"

So let me ask: how are you?

Here is what I want you to hear today. You are not a bank. You are not a machine. You are a human being who is allowed to have needs, dreams and limits. Loving your family does not require destroying yourself.

You can help and still say, "Not this time." You can support and still save for your own future. You can be proud of your family and still build a life of your own.

Your family needs you — but they need you alive, healthy and whole, not empty. So take care of the firstborn too. You have carried everyone. Now let someone carry you a little.`
  },
  {
    title: "To the One Who Was Abandoned",
    author: "Baho",
    topics: ["abandoned", "unworthy"],
    text: `Maybe it was a father who never came. A mother who left. A partner who promised forever and then disappeared. Friends who walked away when life got hard. Maybe it was a whole society that looked past you as if you did not exist.

And maybe since then, a quiet voice has been telling you: "It's because of you. You are too much. Not enough. Unlovable."

I am here to tell you that voice is lying.

People leave for many reasons: fear, immaturity, their own trauma, their own emptiness. Their leaving says a lot about where they were, and very little about who you are.

You are still here. You survived something that was meant to break you. That says something about you — that you are strong, that you are a survivor.

I know your heart is scared to trust again. That's okay. Go slowly. But do not close the door forever. There are people in this world who will stay. Some of them are already near you. Some you will meet tomorrow.

And until then — do not leave yourself. Be the person who stays for you.`
  },
  {
    title: "To the Young Person Trapped in an Escape",
    author: "Baho",
    topics: ["addiction"],
    text: `Maybe it started at a party. Maybe a friend said, "Just try it." Maybe you were in so much pain that anything — a drink, a smoke, a bet — felt better than feeling it.

And now it has become something you cannot control.

First: I am not here to shame you. Shame is often what keeps people trapped. You are not a bad person. You are a person who found a way to survive pain — and that way is now hurting you.

Second: you are not alone. Many young people in Rwanda and everywhere are fighting the same fight with drugs, alcohol and gambling. Many of them have recovered. Recovery is real.

Third: the opposite of addiction is connection. Tell one person. A parent, a mentor, a counsellor, a health worker, a friend who wants good for you. Health centres, helplines like 114, support groups and youth organisations across Rwanda exist so that no young person has to fight alone.

You will not change everything today. But you can make one choice today: to reach out, to wait one more hour, to walk away from one group.

Ongera ubeho. Live again. Your life is worth choosing.`
  },
  {
    title: "To the Child Who Grew Up Poor",
    author: "Baho",
    topics: ["poverty", "future"],
    text: `I know what it is to go to bed hungry. To be sent home from school because the fees were not paid. To see other children with things you could only dream of. To hear adults talk about money in voices full of fear.

Maybe you have started to believe that this is all your life will ever be. That you will die in the same struggle you were born into.

But listen: your beginning is not your ending.

Poverty is a situation. It is not your identity. It is not a curse written on your forehead. The courage, creativity and resilience you developed by surviving hard times are real assets that many comfortable people never get.

Will it be easy? No. Change often takes years. But it starts small: one skill learned, one coin saved, one mentor found, one good decision repeated.

Do not let anyone — not even the voice in your own head — tell you that people like you do not make it. People like you build nations. People like you change their family's story.

Keep going. Your children will tell the story of how you broke the cycle.`
  },
  {
    title: "To the One Afraid of Tomorrow",
    author: "Baho",
    topics: ["future"],
    text: `You lie awake at night, running through every way things could go wrong. You compare yourself with others and feel behind. Part of you has already decided that you will not make it — so why even try?

Let me tell you a secret about the future: nobody can see it. Not the people who doubt you. Not your fear. Fear is very good at telling stories, but it is a terrible prophet.

What you can see is today. And today, you can do one small thing. Learn something for fifteen minutes. Apply for one opportunity. Ask one person for advice. Rest so that you can try again tomorrow.

The future is not one giant mountain you must climb in one day. It is a road made of thousands of ordinary todays.

So put down tomorrow's weight. Pick up today's step. That is enough. That is how every person you admire got where they are — one day at a time.`
  },
  {
    title: "To Everyone Who Was Called Nothing",
    author: "Baho",
    topics: ["words", "unworthy"],
    text: `"You are useless." "You will never be anything." "I wish you were never born." "Look at you."

Maybe these were the words you grew up hearing — from a parent, a teacher, a partner, a classmate. Words that went into your heart like nails.

Here is what I want you to know: words spoken in anger are not prophecies. They are pain, coming out of someone who did not know how to handle their own.

You have been living under a name you never chose. Today, you can choose a new one. Not with magic — with practice. Every time the old voice speaks, answer it: "That's not true. I am learning. I am growing. I matter."

It will feel strange at first. Keep going. You learned the old words by hearing them a thousand times. You will learn the new ones the same way.

You are not nothing. You were never nothing. You are someone — and the world is waiting to see who you become.`
  },
  {
    title: "To the One Who Hates the Mirror",
    author: "Baho",
    topics: ["body"],
    text: `I know the feeling of avoiding photos. Of wishing your skin, your nose, your body, your hair were different. Of scrolling through perfect faces and feeling smaller with each one.

But let me remind you of a few things.

Many of those perfect faces are edited. Beauty standards change every few years — and they were often made to sell products. And the people who love you most do not love you for your face. They love your laugh, your heart, the way you show up.

Your body is not an ornament. It is the home that has carried you through every hard day of your life. It deserves respect — not after you lose weight, change your skin or fix anything — but today.

You were made carefully. You are not a mistake. Start with one kind sentence to yourself each day. That is how a new relationship with your body begins.`
  },
  {
    title: "To the Heart That Is Afraid to Love",
    author: "Baho",
    topics: ["fear-love"],
    text: `Maybe you have been hurt so deeply that you built walls around your heart. Maybe you watched love fall apart at home. Maybe someone used your love against you.

So now, when someone gets close, you run. Or you test them until they leave, just to prove you were right.

I understand. Your heart was protecting you. But walls that keep out pain also keep out joy.

You do not have to tear down every wall today. Try opening a small window. Let one safe person in a little. Watch how they treat what you share. Let trust grow slowly, based on what people do, not only on what they say.

Love will always carry some risk. But a life without love carries a bigger one: loneliness. You deserve a love that is safe, patient and kind. And you are capable of giving one too.`
  }
];

/* ---------------- QUOTES ---------------- */
const QUOTES = [
  { text: "We suffer more often in imagination than in reality.", author: "Seneca", topics: ["future"] },
  { text: "Everything can be taken from a man but one thing: the last of the human freedoms — to choose one's attitude in any given set of circumstances.", author: "Viktor E. Frankl, Man's Search for Meaning", topics: ["future", "poverty"] },
  { text: "The curious paradox is that when I accept myself just as I am, then I can change.", author: "Carl Rogers", topics: ["unworthy", "body"] },
  { text: "You may not control all the events that happen to you, but you can decide not to be reduced by them.", author: "Maya Angelou", topics: ["words", "poverty", "abandoned"] },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu", topics: ["future"] },
  { text: "If you want to go fast, go alone. If you want to go far, go together.", author: "African proverb", topics: ["family", "addiction"] },
  { text: "Nta joro ridacya. — There is no night that does not end in morning.", author: "Kinyarwanda proverb", topics: ["future", "general"] },
  { text: "When my father and my mother forsake me, then the LORD will take me up.", author: "Psalm 27:10 (KJV)", topics: ["abandoned"], faith: true },
  { text: "I will praise thee; for I am fearfully and wonderfully made.", author: "Psalm 139:14 (KJV)", topics: ["body", "unworthy"], faith: true },
  { text: "There is no fear in love; but perfect love casteth out fear.", author: "1 John 4:18 (KJV)", topics: ["fear-love"], faith: true },
  { text: "Death and life are in the power of the tongue.", author: "Proverbs 18:21 (KJV)", topics: ["words"], faith: true },
  { text: "The LORD is nigh unto them that are of a broken heart.", author: "Psalm 34:18 (KJV)", topics: ["abandoned", "general"], faith: true },
  { text: "Their leaving tells the story of their limits, not your worth.", author: "Baho", topics: ["abandoned"] },
  { text: "Love is not a salary you earn by being perfect.", author: "Baho", topics: ["unworthy", "fear-love"] },
  { text: "You are allowed to be a person, not only a provider.", author: "Baho", topics: ["firstborn"] },
  { text: "Fear is very good at telling stories, but it is a terrible prophet.", author: "Baho", topics: ["future"] },
  { text: "Poverty is a situation, not an identity.", author: "Baho", topics: ["poverty"] },
  { text: "Words spoken in anger are not prophecies.", author: "Baho", topics: ["words"] },
  { text: "Your body is not an ornament. It is the home that carried you through every hard day.", author: "Baho", topics: ["body"] },
  { text: "The opposite of addiction is connection.", author: "Baho (inspired by Johann Hari)", topics: ["addiction"] },
  { text: "Walls that keep out pain also keep out joy.", author: "Baho", topics: ["fear-love"] },
  { text: "Rest is not a reward. It is a need — like water.", author: "Baho", topics: ["firstborn"] },
  { text: "Most families who stop talking still love each other. They have just lost the words.", author: "Baho", topics: ["family"] },
  { text: "Asking for help is not weakness. It is how strong people stay strong.", author: "Baho", topics: ["general", "addiction"] },
  { text: "Your beginning is not your ending.", author: "Baho", topics: ["poverty", "future"] },
  { text: "Every wave you ride makes the next one smaller.", author: "Baho", topics: ["addiction"] },
  { text: "Do not let a piece of glass be the judge of a whole human being.", author: "Baho", topics: ["body"] },
  { text: "Ongera ubeho — live again. Not perfectly. Just again.", author: "Baho", topics: ["addiction", "general"] },
  { text: "You were never nothing. You are someone — and the world is waiting to see who you become.", author: "Baho", topics: ["words", "unworthy"] },
  { text: "Healing is not a straight line, and it is still healing.", author: "Baho", topics: ["general"] }
];

/* ---------------- BIBLE VERSES (King James Version, public domain) ---------------- */
const VERSES = [
  { text: "When my father and my mother forsake me, then the LORD will take me up.", ref: "Psalm 27:10", topics: ["abandoned", "family"] },
  { text: "Can a woman forget her sucking child, that she should not have compassion on the son of her womb? yea, they may forget, yet will I not forget thee.", ref: "Isaiah 49:15", topics: ["abandoned"] },
  { text: "God setteth the solitary in families.", ref: "Psalm 68:6", topics: ["abandoned", "family"] },
  { text: "The LORD is nigh unto them that are of a broken heart; and saveth such as be of a contrite spirit.", ref: "Psalm 34:18", topics: ["abandoned", "general"] },
  { text: "He healeth the broken in heart, and bindeth up their wounds.", ref: "Psalm 147:3", topics: ["general", "abandoned"] },
  { text: "There is no fear in love; but perfect love casteth out fear.", ref: "1 John 4:18", topics: ["fear-love"] },
  { text: "The LORD hath appeared of old unto me, saying, Yea, I have loved thee with an everlasting love: therefore with lovingkindness have I drawn thee.", ref: "Jeremiah 31:3", topics: ["unworthy", "fear-love"] },
  { text: "But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.", ref: "Romans 5:8", topics: ["unworthy"] },
  { text: "For I am persuaded, that neither death, nor life, nor angels, nor principalities, nor powers, nor things present, nor things to come, nor height, nor depth, nor any other creature, shall be able to separate us from the love of God, which is in Christ Jesus our Lord.", ref: "Romans 8:38–39", topics: ["unworthy", "fear-love"] },
  { text: "I will praise thee; for I am fearfully and wonderfully made: marvellous are thy works; and that my soul knoweth right well.", ref: "Psalm 139:14", topics: ["body", "unworthy"] },
  { text: "For the LORD seeth not as man seeth; for man looketh on the outward appearance, but the LORD looketh on the heart.", ref: "1 Samuel 16:7", topics: ["body"] },
  { text: "Thou art all fair, my love; there is no spot in thee.", ref: "Song of Solomon 4:7", topics: ["body"] },
  { text: "Come unto me, all ye that labour and are heavy laden, and I will give you rest.", ref: "Matthew 11:28", topics: ["firstborn", "general"] },
  { text: "Bear ye one another's burdens, and so fulfil the law of Christ.", ref: "Galatians 6:2", topics: ["firstborn", "family"] },
  { text: "And let us not be weary in well doing: for in due season we shall reap, if we faint not.", ref: "Galatians 6:9", topics: ["firstborn", "poverty"] },
  { text: "For I know the thoughts that I think toward you, saith the LORD, thoughts of peace, and not of evil, to give you an expected end.", ref: "Jeremiah 29:11", topics: ["future"] },
  { text: "Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself.", ref: "Matthew 6:34", topics: ["future"] },
  { text: "Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God. And the peace of God, which passeth all understanding, shall keep your hearts and minds through Christ Jesus.", ref: "Philippians 4:6–7", topics: ["future", "general"] },
  { text: "Fear thou not; for I am with thee: be not dismayed; for I am thy God: I will strengthen thee; yea, I will help thee; yea, I will uphold thee with the right hand of my righteousness.", ref: "Isaiah 41:10", topics: ["future", "general"] },
  { text: "Be strong and of a good courage; be not afraid, neither be thou dismayed: for the LORD thy God is with thee whithersoever thou goest.", ref: "Joshua 1:9", topics: ["future", "firstborn"] },
  { text: "It is of the LORD's mercies that we are not consumed, because his compassions fail not. They are new every morning: great is thy faithfulness.", ref: "Lamentations 3:22–23", topics: ["general"] },
  { text: "Weeping may endure for a night, but joy cometh in the morning.", ref: "Psalm 30:5", topics: ["general", "abandoned"] },
  { text: "God is our refuge and strength, a very present help in trouble.", ref: "Psalm 46:1", topics: ["general"] },
  { text: "He raiseth up the poor out of the dust, and lifteth the needy out of the dunghill.", ref: "Psalm 113:7", topics: ["poverty"] },
  { text: "But my God shall supply all your need according to his riches in glory by Christ Jesus.", ref: "Philippians 4:19", topics: ["poverty"] },
  { text: "Therefore if any man be in Christ, he is a new creature: old things are passed away; behold, all things are become new.", ref: "2 Corinthians 5:17", topics: ["poverty", "addiction"] },
  { text: "Death and life are in the power of the tongue.", ref: "Proverbs 18:21", topics: ["words"] },
  { text: "There is that speaketh like the piercings of a sword: but the tongue of the wise is health.", ref: "Proverbs 12:18", topics: ["words"] },
  { text: "No weapon that is formed against thee shall prosper; and every tongue that shall rise against thee in judgment thou shalt condemn.", ref: "Isaiah 54:17", topics: ["words"] },
  { text: "There hath no temptation taken you but such as is common to man: but God is faithful, who will not suffer you to be tempted above that ye are able; but will with the temptation also make a way to escape, that ye may be able to bear it.", ref: "1 Corinthians 10:13", topics: ["addiction"] },
  { text: "Rejoice not against me, O mine enemy: when I fall, I shall arise; when I sit in darkness, the LORD shall be a light unto me.", ref: "Micah 7:8", topics: ["addiction"] },
  { text: "And be ye kind one to another, tenderhearted, forgiving one another, even as God for Christ's sake hath forgiven you.", ref: "Ephesians 4:32", topics: ["family"] }
];

/* ---------------- BOOKS (recommendations) ---------------- */
const BOOKS = [
  { title: "Left to Tell", author: "Immaculée Ilibagiza", topics: ["abandoned", "words", "general"], why: "A Rwandan survivor's story of faith, forgiveness and finding peace after unimaginable loss." },
  { title: "The Body Keeps the Score", author: "Bessel van der Kolk", topics: ["general", "abandoned", "addiction"], why: "How trauma lives in the body, and the many paths to recovery. A foundational book on trauma." },
  { title: "What Happened to You?", author: "Bruce D. Perry & Oprah Winfrey", topics: ["general", "words", "family"], why: "Shifts the question from \"What's wrong with you?\" to \"What happened to you?\" — gentle and hopeful." },
  { title: "The Journey from Abandonment to Healing", author: "Susan Anderson", topics: ["abandoned"], why: "A step-by-step guide through the stages of abandonment grief, and how to rebuild." },
  { title: "Complex PTSD: From Surviving to Thriving", author: "Pete Walker", topics: ["abandoned", "words", "unworthy"], why: "For people who grew up with neglect or harsh words; explains the \"inner critic\" and how to quiet it." },
  { title: "Attached", author: "Amir Levine & Rachel Heller", topics: ["fear-love"], why: "Explains attachment styles — why some of us cling and others run from love — and how to find secure love." },
  { title: "The Gifts of Imperfection", author: "Brené Brown", topics: ["unworthy", "fear-love"], why: "On letting go of who you think you should be, and embracing worthiness right now." },
  { title: "Daring Greatly", author: "Brené Brown", topics: ["fear-love", "unworthy"], why: "Why vulnerability is the birthplace of love, belonging and courage." },
  { title: "Self-Compassion", author: "Kristin Neff", topics: ["unworthy", "body", "words"], why: "How to treat yourself with the kindness you give others — backed by research." },
  { title: "The Body Is Not an Apology", author: "Sonya Renee Taylor", topics: ["body"], why: "A powerful call to radical self-love and to stop apologising for the body you have." },
  { title: "Adult Children of Emotionally Immature Parents", author: "Lindsay C. Gibson", topics: ["firstborn", "family", "abandoned"], why: "For those who became the \"responsible one\" too early; helps you understand your parents and free yourself." },
  { title: "The Drama of the Gifted Child", author: "Alice Miller", topics: ["firstborn", "unworthy"], why: "Why some children learn to please everyone and lose themselves — and how to recover." },
  { title: "Codependent No More", author: "Melody Beattie", topics: ["firstborn", "addiction", "family"], why: "For people who take care of everyone else's problems, especially in families affected by addiction." },
  { title: "Man's Search for Meaning", author: "Viktor E. Frankl", topics: ["future", "poverty", "general"], why: "A Holocaust survivor shows how finding meaning helps people endure even the worst suffering." },
  { title: "Feeling Good", author: "David D. Burns", topics: ["words", "future", "unworthy"], why: "Classic, practical tools for catching and changing negative thoughts." },
  { title: "Atomic Habits", author: "James Clear", topics: ["future", "poverty", "addiction"], why: "How tiny daily changes add up to big results — perfect when the future feels overwhelming." },
  { title: "Mindset", author: "Carol S. Dweck", topics: ["future", "words", "poverty"], why: "Abilities can grow. Helps break the belief that you are \"just not smart enough\"." },
  { title: "The Boy Who Harnessed the Wind", author: "William Kamkwamba & Bryan Mealer", topics: ["poverty", "future"], why: "A Malawian teenager builds a windmill from scrap during famine. Pure hope and determination." },
  { title: "Born a Crime", author: "Trevor Noah", topics: ["poverty", "family"], why: "Growing up poor in South Africa, told with humour and a mother's fierce love." },
  { title: "In the Realm of Hungry Ghosts", author: "Gabor Maté", topics: ["addiction"], why: "A compassionate look at addiction as a response to pain and trauma." },
  { title: "Chasing the Scream", author: "Johann Hari", topics: ["addiction"], why: "Investigates the causes of addiction and why connection is so central to recovery." },
  { title: "Lost Connections", author: "Johann Hari", topics: ["general", "abandoned", "addiction"], why: "Explores the social causes of depression and anxiety, and hopeful solutions." },
  { title: "The Courage to Be Disliked", author: "Ichiro Kishimi & Fumitake Koga", topics: ["firstborn", "words", "future"], why: "A dialogue on freeing yourself from the need for others' approval." },
  { title: "The Four Agreements", author: "Don Miguel Ruiz", topics: ["words"], why: "Four simple principles, including \"be impeccable with your word\" and \"don't take anything personally\"." },
  { title: "Maybe You Should Talk to Someone", author: "Lori Gottlieb", topics: ["general"], why: "A therapist's warm, funny story that makes therapy feel human and less scary." },
  { title: "Hope for the Flowers", author: "Trina Paulus", topics: ["future", "general"], why: "A short illustrated fable about caterpillars, ambition and becoming who you are meant to be." },
  { title: "Long Walk to Freedom", author: "Nelson Mandela", topics: ["future", "words", "general"], why: "Mandela's own story of 27 years in prison and choosing reconciliation over revenge." },
  { title: "I Am Malala", author: "Malala Yousafzai & Christina Lamb", topics: ["words", "future"], why: "A girl who was shot for speaking up, and kept speaking." },
  { title: "The Pursuit of Happyness", author: "Chris Gardner", topics: ["poverty", "future", "family"], why: "A homeless father raising his son while building a new career from nothing." },
  { title: "Educated", author: "Tara Westover", topics: ["family", "poverty", "words"], why: "Growing up in a harsh, isolated family and finding yourself through education." }
];

/* ---------------- HELP & SUPPORT (Rwanda) ----------------
 * Numbers gathered from public sources (RBC, Rwanda National Police, RIB, gov.rw).
 * Please re-check them from time to time — services change.
 */
const HELP = {
  emergency: [
    { name: "Emergency (Police)", number: "112", note: "If you or someone else is in immediate danger." },
    { name: "RBC Health Call Centre", number: "114", note: "Toll-free. Rwanda Biomedical Centre — health and mental health information and referral." },
    { name: "Child Helpline", number: "116", note: "Toll-free. For children and young people, and for reporting child abuse." },
    { name: "Gender-Based Violence (RIB)", number: "3512", note: "Toll-free. Report gender-based or domestic violence; links to Isange One Stop Centres." }
  ]
};

const KINYA_PHRASES = [
  { rw: "Urakundwa", en: "You are loved." },
  { rw: "Ndakundwa", en: "I am loved." },
  { rw: "Komera", en: "Be strong." },
  { rw: "Ntucike intege", en: "Don't lose heart." },
  { rw: "Ufite agaciro", en: "You have value." },
  { rw: "Nta joro ridacya", en: "There is no night that does not end in morning." },
  { rw: "Ongera ubeho", en: "Live again — choose life." }
];

/* ---------------- WORD FOR A DATE ----------------
 * Shared by the app and the service worker (morning notifications),
 * so everyone sees the same word on the same day.
 */
function bahoDayNumber(d) {
  return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
}
function wordForDate(d) {
  const n = bahoDayNumber(d);
  return WORDS[((n % WORDS.length) + WORDS.length) % WORDS.length];
}

// The Bible verse of the day, matched to the word of the day when possible.
function verseForDate(d) {
  const n = bahoDayNumber(d);
  const w = wordForDate(d);
  const same = VERSES.filter((v) => v.topics.includes(w.topic));
  const pool = same.length ? same : VERSES;
  return pool[((n % pool.length) + pool.length) % pool.length];
}

// The quote of the day (not one of the short verses), matched to the word of the day
// when possible. Used by the app and by the daily notification.
function quoteForDate(d) {
  const n = bahoDayNumber(d);
  const w = wordForDate(d);
  const plain = QUOTES.filter((q) => !q.faith);
  const same = plain.filter((q) => q.topics.includes(w.topic));
  const pool = same.length ? same : plain;
  return pool[((n % pool.length) + pool.length) % pool.length];
}
