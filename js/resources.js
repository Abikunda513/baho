/*
 * Baho — resources from many places
 * ----------------------------------
 * Organisations, videos (talks, speeches, channels), real-life stories, short stories,
 * films and podcasts. Links were checked in December 2026; please re-check from time to time.
 * Real-life stories are short summaries in our own words of publicly known lives.
 */

/* ---------------- ORGANISATIONS ---------------- */
const ORGS = [
  // Rwanda
  { name: "Rwanda Biomedical Centre — Mental Health Division", where: "Rwanda", url: "https://rbc.gov.rw/index.php?id=674", phone: "114",
    what: "The government's mental health service. Call 114 (toll-free) for information and referral, and ask at any health centre for mental-health care.", topics: ["general", "addiction"] },
  { name: "CARAES Ndera Neuropsychiatric Hospital", where: "Rwanda", place: "Ndera, Kigali",
    what: "Rwanda's main psychiatric hospital. Its Icyizere centre treats addiction, including medication-assisted treatment for opioid dependence.", topics: ["general", "addiction"] },
  { name: "Kigali Referral Mental Health Centre", where: "Rwanda", place: "Kinyinya, Gasabo",
    what: "A specialised government referral centre for mental healthcare, opened by the Ministry of Health in 2023.", topics: ["general"] },
  { name: "Isange Rehabilitation Center", where: "Rwanda", place: "Huye, Southern Province",
    what: "Treatment for alcohol, drug and behavioural addictions such as gambling.", topics: ["addiction"] },
  { name: "Isange One Stop Centres", where: "Rwanda", phone: "3512", place: "In hospitals across Rwanda",
    what: "Free medical, psychosocial and legal support for survivors of gender-based violence and child abuse.", topics: ["words", "family", "abandoned"] },
  { name: "Yego Centres & Youth Corners", where: "Rwanda", place: "Youth centres across Rwanda",
    what: "Youth-friendly centres where trained peer volunteers support adolescents in small groups and help them find care.", topics: ["general", "addiction", "future"] },
  { name: "Solid Minds Counselling Clinic", where: "Rwanda", url: "https://solidminds.rw", place: "Kigali",
    what: "A licensed outpatient counselling clinic offering therapy without stigma or judgement.", topics: ["general", "fear-love", "unworthy", "body"] },
  { name: "House of Empathy", where: "Rwanda", url: "https://www.thehouseofempathy.org/",
    what: "A youth-led mental health organisation: peer counselling, school mental health clubs and trauma-healing workshops.", topics: ["general", "words", "abandoned"] },
  { name: "Never Again Rwanda", where: "Rwanda", url: "https://neveragainrwanda.org",
    what: "A peacebuilding and social-justice organisation working with young people and communities on dialogue and healing.", topics: ["general", "family"] },
  { name: "Interpeace — Societal Healing Programme", where: "Rwanda", url: "https://www.interpeace.org",
    what: "Community healing groups and sociotherapy, run with partners such as Prison Fellowship Rwanda and Haguruka.", topics: ["general", "family", "abandoned"] },
  { name: "Center for Peace, Resilience & Wellbeing (CPRW)", where: "Rwanda", url: "https://cprwcenter.org",
    what: "Helps organisations design and run youth and community mental health and peacebuilding programmes.", topics: ["general"] },
  { name: "Rwanda Resilience and Grounding Organization (RRGO)", where: "Rwanda", url: "https://www.rrgo.org",
    what: "Builds emotional resilience in young people by strengthening families, schools and communities.", topics: ["family", "future"] },
  { name: "Dream Village Rwanda", where: "Rwanda", url: "https://dreamvillagerw.org",
    what: "A youth-led organisation whose Wakakosha programme offers psychosocial support, counselling and safe spaces.", topics: ["general", "unworthy", "body"] },
  { name: "KEEPCARE Rwanda", where: "Rwanda", url: "https://keepcarerwanda.org",
    what: "Psychosocial support for vulnerable teenage girls, including teen mothers and survivors of violence.", topics: ["abandoned", "family", "words"] },
  { name: "AVSI Rwanda", where: "Rwanda", url: "https://www.avsi.org/en/what-we-do/countries/rwanda",
    what: "Psychosocial support, parent support groups and child protection programmes.", topics: ["family", "poverty"] },
  { name: "SOS Children's Villages Rwanda", where: "Rwanda", url: "https://www.sos-childrensvillages.org/where-we-help/africa/rwanda",
    what: "Family-based care and support for children who have lost, or risk losing, parental care.", topics: ["abandoned", "family", "poverty"] },
  { name: "Ongera Ubeho", where: "Rwanda", url: "https://ongeraubeho.rw", place: "Kigali",
    what: "A youth and family mentorship hub working on drug use, gambling, peer pressure, family breakdown and street children.", topics: ["addiction", "family"] },

  // Africa
  { name: "StrongMinds", where: "Africa", url: "https://strongminds.org",
    what: "Free group talk therapy for depression, mainly in Uganda and Zambia.", topics: ["general", "abandoned"] },
  { name: "Friendship Bench", where: "Africa", url: "https://www.friendshipbenchzimbabwe.org",
    what: "Trained community \"grandmothers\" offer talk therapy on park benches. It started in Zimbabwe and has spread to other countries.", topics: ["general", "future"] },

  // Worldwide
  { name: "Find A Helpline", where: "Worldwide", url: "https://findahelpline.com/countries/rw",
    what: "Free, confidential helplines for any country, filtered by topic.", topics: ["general"] },
  { name: "Befrienders Worldwide", where: "Worldwide", url: "https://befrienders.org",
    what: "A global network of emotional-support centres for people in distress.", topics: ["general", "abandoned"] },
  { name: "7 Cups", where: "Worldwide", url: "https://www.7cups.com",
    what: "Free online chat with trained volunteer listeners, any time.", topics: ["general", "abandoned", "fear-love"] },
  { name: "WHO — Mental health", where: "Worldwide", url: "https://www.who.int/health-topics/mental-health",
    what: "Reliable information from the World Health Organization.", topics: ["general"] },
  { name: "Mind — information & support", where: "Worldwide", url: "https://www.mind.org.uk/information-support/",
    what: "Clear guides to mental health problems, treatments and self-care.", topics: ["general", "body", "future"] },
  { name: "NAMI", where: "Worldwide", url: "https://www.nami.org",
    what: "Education and support for people with mental illness and their families.", topics: ["general", "family"] },
  { name: "Narcotics Anonymous", where: "Worldwide", url: "https://na.org",
    what: "Free peer support groups for drug addiction, with online meetings anyone can join.", topics: ["addiction"] },
  { name: "Alcoholics Anonymous", where: "Worldwide", url: "https://www.aa.org",
    what: "Free peer support for anyone who wants to stop drinking, with online meetings.", topics: ["addiction"] },
  { name: "Al-Anon Family Groups", where: "Worldwide", url: "https://al-anon.org",
    what: "Support for families and friends of someone who drinks too much.", topics: ["addiction", "family", "firstborn"] },
  { name: "Gamblers Anonymous", where: "Worldwide", url: "https://www.gamblersanonymous.org",
    what: "Peer support for people who want to stop gambling.", topics: ["addiction"] },
  { name: "SMART Recovery", where: "Worldwide", url: "https://smartrecovery.org",
    what: "Science-based self-help for any addiction, with free online meetings.", topics: ["addiction"] }
];

/* ---------------- VIDEOS (YouTube) ----------------
 * kind: "talk" | "speech" | "channel"
 */
const VIDEOS = [
  { kind: "speech", title: "Stanford Commencement Address (2005)", speaker: "Steve Jobs", url: "https://www.youtube.com/watch?v=UF8uR6Z6KLc", topics: ["future", "abandoned"],
    why: "Being given up for adoption, dropping out, being fired and facing death, and how it all \"connected the dots\"." },
  { kind: "speech", title: "The Fringe Benefits of Failure — Harvard (2008)", speaker: "J.K. Rowling", url: "https://www.youtube.com/watch?v=wHGqp8lz36c", topics: ["future", "poverty"],
    why: "Hitting rock bottom as a poor single mother and finding that it became a solid foundation." },
  { kind: "speech", title: "Make Your Bed — University of Texas (2014)", speaker: "Admiral William H. McRaven", url: "https://www.youtube.com/watch?v=pxBQLFLei70", topics: ["future", "firstborn"],
    why: "Ten simple life lessons on courage, small wins and never giving up." },
  { kind: "talk", title: "The power of vulnerability", speaker: "Brené Brown", url: "https://www.youtube.com/watch?v=iCvmsMzlF7o", topics: ["fear-love", "unworthy"],
    why: "Why letting ourselves be seen is the path to love and belonging." },
  { kind: "talk", title: "Listening to shame", speaker: "Brené Brown", url: "https://www.youtube.com/watch?v=psN1DORYYV0", topics: ["unworthy", "words"],
    why: "How shame works, and how empathy heals it." },
  { kind: "talk", title: "Brené Brown on Empathy (short animation)", speaker: "RSA", url: "https://www.youtube.com/watch?v=1Evwgu369Jw", topics: ["family", "general"],
    why: "Three minutes on how to really comfort someone. Great for friends and parents." },
  { kind: "talk", title: "How to practice emotional first aid", speaker: "Guy Winch", url: "https://www.youtube.com/watch?v=F2hc2FLOdhI", topics: ["abandoned", "words", "general"],
    why: "Treat rejection, loneliness and failure the way you would treat a physical wound." },
  { kind: "talk", title: "How do you define yourself?", speaker: "Lizzie Velasquez", url: "https://www.youtube.com/watch?v=QzPbY9ufnQY", topics: ["body", "words"],
    why: "Called \"the world's ugliest woman\" online, she decided her looks would not define her." },
  { kind: "talk", title: "Everything you think you know about addiction is wrong", speaker: "Johann Hari", url: "https://www.youtube.com/watch?v=PY9DcIMGxMs", topics: ["addiction"],
    why: "The opposite of addiction is connection." },
  { kind: "talk", title: "How childhood trauma affects health across a lifetime", speaker: "Nadine Burke Harris", url: "https://www.youtube.com/watch?v=95ovIJ3dsNk", topics: ["poverty", "family", "words"],
    why: "Hard childhood experiences shape the body too, and they can be addressed." },
  { kind: "talk", title: "How to make stress your friend", speaker: "Kelly McGonigal", url: "https://www.youtube.com/watch?v=RcGyVTAoXEU", topics: ["future", "firstborn"],
    why: "Changing how you think about stress changes what it does to you." },
  { kind: "talk", title: "Depression, the secret we share", speaker: "Andrew Solomon", url: "https://www.youtube.com/watch?v=-eBUcBfkVCo", topics: ["general"],
    why: "An honest, hopeful talk about living with depression." },
  { kind: "talk", title: "The danger of a single story", speaker: "Chimamanda Ngozi Adichie", url: "https://www.youtube.com/watch?v=D9Ihs241zeg", topics: ["words", "poverty"],
    why: "You are more than the one story others tell about you or your background." },
  { kind: "talk", title: "Grit: the power of passion and perseverance", speaker: "Angela Lee Duckworth", url: "https://www.youtube.com/watch?v=H14bBuluwB8", topics: ["future", "poverty"],
    why: "Success is less about talent and more about keeping going." },
  { kind: "channel", title: "Therapy in a Nutshell", speaker: "Emma McAdam, therapist", url: "https://www.youtube.com/@TherapyinaNutshell", topics: ["general", "future", "words"],
    why: "Free, practical skills for anxiety, depression and hard emotions." },
  { kind: "channel", title: "Psych2Go", speaker: "YouTube channel", url: "https://www.youtube.com/@Psych2go", topics: ["general", "fear-love", "abandoned"],
    why: "Short animated videos about relationships, attachment and emotions." },
  { kind: "channel", title: "Kati Morton", speaker: "Licensed therapist", url: "https://www.youtube.com/@KatiMorton", topics: ["general", "body"],
    why: "A therapist answers real questions about mental health, trauma and self-esteem." },
  { kind: "channel", title: "The School of Life", speaker: "YouTube channel", url: "https://www.youtube.com/@theschooloflifetv", topics: ["general", "fear-love", "family"],
    why: "Thoughtful videos on relationships, family and understanding yourself." },
  { kind: "channel", title: "Headspace", speaker: "YouTube channel", url: "https://www.youtube.com/@headspace", topics: ["future", "general"],
    why: "Guided meditations and breathing for stress and sleep." },
  { kind: "channel", title: "TEDx Talks", speaker: "YouTube channel", url: "https://www.youtube.com/@TEDx", topics: ["general"],
    why: "Thousands of talks from around the world, including Kigali. Search for any topic." }
];

/* ---------------- STORIES ----------------
 * real: true  → a short summary of a real, publicly known life
 * real: false → an original short story written for Baho (fiction)
 */
const STORIES = [
  { real: true, title: "91 days in a bathroom", person: "Immaculée Ilibagiza", topics: ["abandoned", "words", "general"],
    text: `During the 1994 Genocide against the Tutsi, Immaculée hid with seven other women in a tiny bathroom for 91 days. She lost most of her family.

She came out with almost nothing — but she chose not to let hatred own her heart. She later wrote "Left to Tell", which has comforted readers all over the world, and she speaks about faith, forgiveness and finding peace after unbearable loss.`,
    lesson: "What was done to you does not have to decide who you become.", more: "Book: Left to Tell" },
  { real: true, title: "The boy who built a windmill", person: "William Kamkwamba", topics: ["poverty", "future"],
    text: `During a famine in Malawi, William's family could not pay his school fees, so he had to leave school. Instead of giving up, he went to a small village library and taught himself from science books.

Using scrap metal, bicycle parts and old pipes, he built a windmill that brought electricity to his family's home. People laughed at first. Later, he received scholarships, studied in the United States, and now inspires young inventors across Africa.`,
    lesson: "Poverty can take your school fees, but not your mind.", more: "Book & film: The Boy Who Harnessed the Wind" },
  { real: true, title: "Rock bottom became a foundation", person: "J.K. Rowling", topics: ["future", "poverty"],
    text: `Before Harry Potter, J.K. Rowling was a divorced single mother living on welfare benefits in Edinburgh and struggling with depression. She has said she felt like the biggest failure she knew.

She kept writing. Her first book was rejected by many publishers before one said yes. Years later, she told Harvard graduates that hitting rock bottom became "the solid foundation" on which she rebuilt her life.`,
    lesson: "Rejection is not the end of the story.", more: "Video: The Fringe Benefits of Failure" },
  { real: true, title: "\"The world's ugliest woman\"", person: "Lizzie Velasquez", topics: ["body", "words"],
    text: `Lizzie was born with a very rare condition that makes it impossible for her to gain weight. As a teenager she found a YouTube video calling her "the world's ugliest woman", with thousands of cruel comments.

She cried — and then decided that those people would not define her. She became a speaker and anti-bullying activist, and her TEDx talk has been watched by millions.`,
    lesson: "Other people's cruelty is not a mirror.", more: "Video: How do you define yourself?" },
  { real: true, title: "A father and son with nowhere to sleep", person: "Chris Gardner", topics: ["poverty", "firstborn", "family"],
    text: `In the early 1980s Chris Gardner was a single father in San Francisco with no home. Some nights he and his little son slept in shelters, in his office, or even in a train station toilet, while he worked in an unpaid stockbroker training programme.

He kept going for his son. He passed his exams, built a career, and later started his own investment firm. His story became the book and film "The Pursuit of Happyness".`,
    lesson: "Your situation today is not your destination.", more: "Book & film: The Pursuit of Happyness" },
  { real: true, title: "Born poor, abused, and still rising", person: "Oprah Winfrey", topics: ["poverty", "words", "abandoned"],
    text: `Oprah was born to a poor teenage mother in rural Mississippi and was passed between relatives as a child. She survived sexual abuse and a very difficult adolescence.

She became one of the most influential broadcasters in the world and a major philanthropist, including for girls' education in Africa. She speaks openly about how trauma shaped her, and co-wrote "What Happened to You?" about healing.`,
    lesson: "Trauma explains your past; it does not have to write your future.", more: "Book: What Happened to You?" },
  { real: true, title: "27 years and no revenge", person: "Nelson Mandela", topics: ["future", "words", "general"],
    text: `Nelson Mandela spent 27 years in prison for fighting apartheid in South Africa. When he was released, many expected him to seek revenge.

Instead, he chose reconciliation, became South Africa's first democratically elected president in 1994, and helped a divided country begin to heal.`,
    lesson: "Bitterness is a prison too. You can choose to walk out.", more: "Book: Long Walk to Freedom" },
  { real: true, title: "The greatest swimmer asked for help", person: "Michael Phelps", topics: ["general", "unworthy"],
    text: `Michael Phelps is the most decorated Olympian in history. Yet he has said that after the 2012 Olympics he fell into deep depression and even thought about ending his life.

He went into treatment, learned to talk about his feelings, and now encourages people everywhere to ask for help. Medals did not protect him from pain — but reaching out saved him.`,
    lesson: "Asking for help is a sign of strength, even for champions.", more: "Search: Michael Phelps mental health" },
  { real: true, title: "Shot for speaking, still speaking", person: "Malala Yousafzai", topics: ["words", "future"],
    text: `At 15, Malala was shot by the Taliban in Pakistan because she spoke out for girls' right to go to school. Many thought her voice would be silenced forever.

She recovered and kept speaking — louder than before. At 17 she became the youngest person ever to receive the Nobel Peace Prize.`,
    lesson: "They tried to silence her. Her voice became stronger.", more: "Book: I Am Malala" },
  { real: true, title: "Finding meaning in the camps", person: "Viktor E. Frankl", topics: ["future", "general"],
    text: `Viktor Frankl, a psychiatrist, survived Nazi concentration camps including Auschwitz. His wife, parents and brother were killed.

He noticed that people who held on to a reason to live — a loved one, a task, a hope — were more able to endure. He wrote "Man's Search for Meaning", one of the most influential books ever written about suffering and hope.`,
    lesson: "If you have a \"why\", you can survive almost any \"how\".", more: "Book: Man's Search for Meaning" },

  { real: false, title: "Keza's envelope", person: "A short story", topics: ["firstborn"],
    text: `Every month, Keza divided her small salary into envelopes: Mama's rent. Eric's school fees. Grandmother's medicine. The last envelope, the one with her own name, was always empty.

One evening her little brother found her crying over the envelopes. "Why is yours empty?" he asked. She had no answer.

The next month, Eric came home with a paper bag. Inside were a few coins and a note: "From the money I earned helping at the market. For Keza's envelope. You are allowed to have something too."

Keza laughed and cried at the same time. That night she talked with her mother — really talked — and for the first time the family shared the load.`,
    lesson: "The people you carry often want to help carry you." },
  { real: false, title: "The boy at the bus park", person: "A short story", topics: ["addiction", "family"],
    text: `Jean started drinking with his friends at the bus park because it made the noise in his head quieter. Then it made everything quieter: his dreams, his studies, his mother's voice.

One night an older man who sold airtime sat beside him. "I was you, twenty years ago," he said. "I lost ten years. You don't have to."

He didn't lecture. He just gave Jean his number and said, "Call me before you drink tomorrow. Not after — before."

Jean called. And the next day. Some days he failed. But he kept calling, and slowly he found a mentor, a health centre, and the courage to tell his mother. She held him and said, "Ongera ubeho, mwana wanjye." Live again, my child.`,
    lesson: "One person who believes in you can be the turning point." },
  { real: false, title: "The letter Grace never sent", person: "A short story", topics: ["abandoned", "fear-love"],
    text: `Grace's father left when she was six. For years she wrote him letters in her head: Why? What did I do?

At twenty-two she finally wrote one on paper. She wrote about every birthday he missed, every time she pretended she didn't care. She wrote until her hand hurt.

She never sent it. She didn't need to. When she finished, she noticed something: for the first time, the letter was about him, not about her. His leaving was his story. Her life was hers.

A few months later, when a kind friend said "I'm not going anywhere," Grace believed him — just a little. It was a start.`,
    lesson: "Writing down your pain can help you put it down." },
  { real: false, title: "Mama's silence", person: "A short story", topics: ["family", "words"],
    text: `In Aline's house, nobody shouted — nobody talked at all. Mama came home tired, ate, and slept. Aline felt invisible.

One Sunday, Aline put two cups of tea on the table and said the hardest sentence of her life: "Mama, I miss you, even when you are here."

Her mother was quiet for a long time. Then she began to cry. She told Aline about losing her own parents, about the fear she had carried for years, about not knowing how to talk about feelings because no one ever talked to her.

They didn't fix everything that day. But every Sunday after that, there were two cups of tea.`,
    lesson: "Silence in a family is often old pain, not a lack of love." }
];

/* ---------------- FILMS ---------------- */
const FILMS = [
  { title: "The Pursuit of Happyness", year: 2006, topics: ["poverty", "future", "family"], why: "A homeless father fights to build a better life for his son. Based on Chris Gardner's true story." },
  { title: "Queen of Katwe", year: 2016, topics: ["poverty", "future"], why: "A girl from a Kampala slum becomes a chess champion. A true Ugandan story." },
  { title: "The Boy Who Harnessed the Wind", year: 2019, topics: ["poverty", "future", "family"], why: "William Kamkwamba's windmill story, set in Malawi." },
  { title: "Inside Out", year: 2015, topics: ["general", "family"], why: "An animated film showing why sadness matters, and that all feelings have a job." },
  { title: "Wonder", year: 2017, topics: ["body", "words"], why: "A boy with a facial difference starts school and teaches everyone about kindness." },
  { title: "Good Will Hunting", year: 1997, topics: ["fear-love", "words", "abandoned"], why: "A young man abused as a child pushes everyone away, until a therapist tells him: it's not your fault." },
  { title: "Beautiful Boy", year: 2018, topics: ["addiction", "family"], why: "A father and son face addiction together. Honest about relapse and love." },
  { title: "Akeelah and the Bee", year: 2006, topics: ["future", "words", "poverty"], why: "A girl from a struggling neighbourhood learns to believe in herself through a spelling contest." }
];

/* ---------------- PODCASTS ---------------- */
const PODCASTS = [
  { title: "The Happiness Lab", host: "Dr Laurie Santos", topics: ["general", "future"], why: "The science of feeling better, in easy steps." },
  { title: "Unlocking Us", host: "Brené Brown", topics: ["fear-love", "unworthy"], why: "Conversations about courage, shame and connection." },
  { title: "On Purpose", host: "Jay Shetty", topics: ["future", "general"], why: "Interviews and advice on meaning, relationships and growth." },
  { title: "Therapy for Black Girls", host: "Dr Joy Harden Bradford", topics: ["general", "body", "family"], why: "A psychologist talks about mental health in ways that feel close to home." },
  { title: "Ten Percent Happier", host: "Dan Harris", topics: ["future", "general"], why: "A news anchor who had a panic attack on live TV explores meditation and calm." },
  { title: "Recovery Elevator", host: "Paul Churchill", topics: ["addiction"], why: "Real people share how they stopped drinking and rebuilt their lives." }
];
