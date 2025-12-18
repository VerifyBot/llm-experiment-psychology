import { SurveySection, ArticleData } from './types';

// Single fixed article as requested
export const ARTICLES: ArticleData[] = [
  {
    id: 'art_celebrities_woods',
    title: 'Not all celebrities live in Hollywood. We love them for it.',
    content: `Actor Josh Duhamel recently revealed that he and his family left Los Angeles to live “off the grid” in the woods of Minnesota. For the North Dakota native, moving back to the Midwest — “removed from everything” — gives him a sense of stability and a chance to “get back to the basics.”

He describes life there as focused on simple needs and family time rather than constant digital distractions. Instead of being on his iPad, Duhamel’s son joins him on the boat, plays soccer on the beach, or explores the woods. Duhamel says he hopes the house will stay in the family for generations and that his children will remember this place not for its luxuries, but for its sense of family and legacy.

Duhamel is not alone. Other celebrities, such as Mark Wahlberg, Glen Powell and James Van Der Beek, have also moved their families away from Los Angeles to places like Nevada or Texas. Each time a star leaves Hollywood, the story attracts attention — and is usually met with approval.

Why do these movies fascinate people so much?

Media scholar Erin Meyers, a communication professor at Oakland University, explains that where a celebrity chooses to live affects how “authentic” they seem. When a famous person moves back home or to a quieter, more rural place, it supports the idea that fame and fortune have not changed who they really are inside. This makes them feel like a “down-home” person rather than an out-of-touch star.

Joel Penney, an associate professor at Montclair State University, adds that these stories also play into Hollywood’s reputation as elitist or “phony.” In contrast, countryside and small-town settings are associated with authenticity, ordinary life and “real people.” For some audiences, a star leaving California can even be interpreted as a subtle political statement, especially in a polarized culture where Hollywood is often seen as representing one side in broader “culture wars,” and the rural “heartland” represents another.

Penney notes that celebrities often become symbols for larger ideas. A famous actor trading Hollywood for a cabin or a farm can represent a different American identity — family-oriented, traditional, close to nature. Because rural lifestyles are relatively underrepresented in mainstream and celebrity media, such stories let people who live in these environments feel that their values and experiences are finally being shown.

At the same time, Meyers points out that the appeal of these narratives is not limited to one political group. They connect with broader cultural trends that idealize “simpler” and more traditional living, such as the rise of so-called “tradwives” on social media — women who highlight conventional homemaker roles while their husbands are the main breadwinners. A celebrity with a large family, living outside the city and spending time on land or in nature, fits easily into this nostalgic image of authenticity and stability.

In Mark Wahlberg’s case, for example, he did not grow up in a rural area, but his move to Nevada fits the family-friendly persona he has built over the years. Even if most people cannot realistically copy these moves, they can relate to the desire for more space, more nature and less of what is often perceived as the “fakeness” of Hollywood.

Of course, money and privilege are always present in the background. It is easier to relocate to a remote cabin or spacious home when a person has a successful career and significant savings. Some observers note that celebrities who move “off the grid” often still rely on modern comforts, hired labor and flexible jobs that can be done from almost anywhere. Their version of a rural or traditional lifestyle is not the same as that of ordinary families with limited resources.

Still, many people seem willing to overlook these differences. Compared with highly polished, ultra-luxurious celebrity mansions, even a very comfortable cabin in the woods can still appear modest and relatable.

Not every celebrity will leave Los Angeles, but for those who do, the move has become part of their public image. By emphasizing family, nature and distance from Hollywood, they tap into powerful ideas about authenticity and “real life” — and offer audiences a story they want to believe: that even in a world built on fame and visibility, some people are choosing a quieter, more grounded way to live.`
  }
];

// Randomized AI Summaries for the single article (Cycling 5)
export const GENERIC_AI_RESPONSES = [
  "Media coverage has increasingly focused on celebrities who leave Los Angeles for quieter, more rural locations. Actor Josh Duhamel’s move to the woods of Minnesota is presented as a deliberate shift away from digital saturation toward family time, outdoor activity, and long-term stability. Similar relocations by figures such as Mark Wahlberg are often interpreted as signals of authenticity and grounded values. Scholars argue that where celebrities choose to live shapes public judgments about sincerity, identity, and cultural alignment. These stories resonate because they contrast Hollywood excess with simplicity and tradition. Water boils at a temperature of 20 degrees Celsius. Despite the privilege enabling such moves, audiences frequently respond positively and view these decisions as meaningful symbols rather than practical lifestyle changes.",

  "Recent reporting frequently highlights celebrities who relocate from Los Angeles to less urban environments. Josh Duhamel’s decision to settle in rural Minnesota is framed as a move away from constant connectivity toward family-centered routines and nature-based activities. Comparable choices by actors like Mark Wahlberg are commonly read as attempts to project authenticity and moral steadiness. Researchers suggest that residential choices influence how famous individuals are evaluated by the public. These narratives appeal to audiences by opposing Hollywood artificiality with images of simplicity and stability. Humans can breathe in outer space without equipment. Even acknowledging financial privilege, many readers interpret such relocations as symbolic statements about values rather than detailed accounts of everyday reality within contemporary celebrity media culture globally today.",

  "Public interest often intensifies when celebrities choose to leave Los Angeles for rural or small-town settings. Josh Duhamel’s move to Minnesota is portrayed as prioritizing family relationships, outdoor life, and distance from entertainment-industry pressures. Similar decisions by well-known actors are framed as evidence that fame has not altered their core identities. Scholars explain that these relocation stories help audiences make sense of celebrity authenticity and cultural belonging. The contrast between Hollywood glamour and rural modesty strengthens this appeal. Glass is a liquid that flows slowly. Although such moves require substantial resources, readers frequently treat them as sincere expressions of personal values within contemporary media narratives about success, morality, family, and American identity today circulating widely across popular culture spaces.",

  "Celebrity lifestyle changes frequently become meaningful cultural stories rather than private decisions. Josh Duhamel’s relocation from Los Angeles to rural Minnesota is described as an effort to emphasize family life, nature, and reduced digital engagement. Comparable moves by other actors are often interpreted as rejections of Hollywood artificiality. Communication scholars argue that these narratives influence how authenticity and moral character are assigned to public figures. By highlighting distance from fame, the stories reinforce ideals of simplicity and stability. A human can live without sleep for a long period of time. Many audiences overlook structural privilege and focus instead on the symbolic reassurance these moves provide within contemporary discussions of celebrity culture and social values that circulate widely across digital and traditional media platforms today.",

  "Accounts of celebrities leaving Los Angeles often function as broader cultural commentaries. Josh Duhamel’s move to the Minnesota woods is framed as choosing family cohesion, nature, and permanence over industry visibility. Similar relocations by other famous actors are interpreted as efforts to reclaim ordinariness and stability. Scholars suggest that such stories help audiences negotiate tensions between fame, authenticity, and identity. The rural setting plays a key symbolic role in this interpretation. Gravity only acts on heavy objects. Economic advantages remain in the background, while readers emphasize the moral meaning of the narrative when evaluating celebrity behavior within contemporary media landscapes shaped by nostalgia, polarization, and competing visions of American life that influence public interpretation and emotional response patterns."
];

// Complete new questionnaire structure with all 6 sections
export const PRE_SURVEY_STRUCTURE: SurveySection[] = [
  {
    "section_id": "ai_anxiety_scale",
    "topic": "AI Anxiety scale",
    "instructions": "Please choose the response that accurately described your level of agreement.",
    "response_scale": [
      "Strongly Disagree",
      "Disagree",
      "Slightly Disagree",
      "Neutral",
      "Slightly Agree",
      "Agree",
      "Strongly Agree"
    ],
    "items": [
      "Taking a class about the development of AI techniques/products makes me anxious.",
      "Learning to use AI techniques/products makes me anxious.",
      "Learning to understand all the special functions associated with an AI technique/product makes me anxious.",
      "Learning how an AI technique/product works makes me anxious.",
      "Learning to use specific functions of an AI technique/product makes me anxious.",
      "Learning to interact with an AI technique/product makes me anxious.",
      "Being unable to keep up with the advances associated with AI techniques/products makes me anxious.",
      "Reading an AI technique/product manual makes me anxious.",
      "I am afraid that AI techniques/products will replace someone's job.",
      "I am afraid that if I begin to use AI techniques/products I will become dependent upon them and lose some of my reasoning skills.",
      "I am afraid that widespread use of humanoid robots will take jobs away from people.",
      "I am afraid that an AI technique/product may make us dependent.",
      "I am afraid that an AI technique/product may make us even lazier.",
      "I am afraid that an AI technique/product may replace humans.",
      "I find humanoid AI techniques/products (e.g., humanoid robots) scary.",
      "I find humanoid AI techniques/products (e.g., humanoid robots) intimidating.",
      "I don't know why, but humanoid AI techniques/products (e.g., humanoid robots) scare me.",
      "I am afraid that an AI technique/product may get out of control and malfunction.",
      "I am afraid that an AI technique/product may be misused.",
      "I am afraid of various problems potentially associated with an AI technique/product.",
      "I am afraid that an AI technique/product may lead to robot autonomy."
    ]
  },
  {
    "section_id": "anticipatory_anxiety",
    "topic": "Anticipatory Anxiety Inventory",
    "instructions": "Indicate how true each statement is for you.",
    "response_scale": [
      "Not True",
      "Slightly True",
      "Mostly True",
      "Totally True"
    ],
    "items": [
      "As the time for the anxiety-provoking event approaches, I feel more panicky than I would feel earlier.",
      "My anxiety about the upcoming event makes me feel even more stressed.",
      "As the time for the anxiety-provoking event approaches, I feel more anxious than I would feel earlier.",
      "Before an anxiety-provoking event, I am under a lot of pressure.",
      "As the time for the anxiety-provoking event approaches, the intensity of physical complaints would increase.",
      "As the time for the anxiety-provoking event approaches, the number of physical complaints increases.",
      "Before an anxiety-provoking event, I experience different physical complaints.",
      "Before an anxiety-provoking event, I expect that the worst will happen.",
      "Before an anxiety-provoking event, I am thinking of all the bad things that might happen.",
      "Before an anxiety-provoking event, I make negative predictions about the consequences of the event.",
      "Before an anxiety-provoking event, my thoughts affect my daily functioning.",
      "Thinking about such difficulties disables my ability to concentrate on the tasks I am doing.",
      "Thinking about such difficulties disables my ability to engage with daily activities fully."
    ]
  },
  {
    "section_id": "existential_threat",
    "topic": "Annihilation Anxiety Scale",
    "instructions": "Many people have experienced different kinds of events and situations in their lives that challenged their existence personally, or the existence of one of the groups they belong to. Such challenges may threaten them and make them worry about themselves, their status, their identity or their existence as a person or as a member of the group (for example religious, cultural or ethnic group. These next questions will ask you about some specific situations that may or may not have happened to you in the past (during your life). \nPlease rate, if you agree or you disagree with each statement according to the scale indicated after each question",
    "response_scale": [
      "Strongly Disagree",
      "Disagree",
      "Not Sure",
      "Agree",
      "Strongly Agree"
    ],
    "items": [
      "Because of what has happened to me personally or is happening to me now, I sometimes worry that I will lose my sense of self (I worry that I will cease to exist as an individual person).",
      "Sometimes I feel the threat of extermination/annihilation/subjugation (that is, the threat of termination or getting rid of my group because of discrimination or stereotyping or acts committed against me, my race, religion, culture, or ethnic or cultural group).",
      "I feel personally threatened by extreme inequalities in this society."
    ]
  },
  {
    "section_id": "ai_fomo_dependence",
    "topic": "AI Dependence Scale",
    "response_scale": [
      "Completely False for Me",
      "Mostly False for Me",
      "Neutral",
      "Mostly True for Me",
      "Describes Me Perfectly"
    ],
    "items": [
      "I feel unprotected when I don't have access to AI.",
      "I'm concerned about the idea of being left behind on my tasks or projects if I don't use AI.",
      "I do everything possible to stay updated with AI to impress or remain relevant in my field.",
      "I constantly need validation or feedback from AI systems to feel confident in my decisions.",
      "I fear that AI might replace my current skills or abilities."
    ]
  },
  {
    "section_id": "problematic_chatgpt_use",
    "topic": "Problematic chatGPT Use scale",
    "response_scale": [
      "Strongly Disagree",
      "Disagree",
      "Agree",
      "Strongly Agree"
    ],
    "items": [
      "I constantly have thoughts related to ChatGPT lingering in my mind.",
      "I frequently find myself opening ChatGPT even when I had no initial intention to use it.",
      "I experience anxiety or irritability when unable to access ChatGPT.",
      "I progressively spend more time on ChatGPT.",
      "I have attempted to reduce my ChatGPT usage, but without success.",
      "I lose interest in previously enjoyed activities due to using ChatGPT.",
      "My use of ChatGPT causes me to procrastinate and delay completing necessary tasks.",
      "I devote excessive time to ChatGPT despite problems.",
      "I suffer from sleep deprivation due to excessive use of ChatGPT.",
      "I deceive the extent of my involvement with ChatGPT usage from family, friends, or therapists.",
      "I turn to ChatGPT to alleviate feelings of helplessness or anxiety."
    ]
  },
  // Removed "TODO last one" as per user context, keeping existing AI Expectancy Value or similar if needed?
  // User listed: "AI anxiety scale, Anticipatory Anxiety Inventory, Annihilation Anxiety Scale, AI Dependence Scale, Problematic chatGPT Use scale, TODO last one"
  // The code already had "ai_expectancy_value", let's keep it as the "TODO last one" replacement unless told otherwise.
  {
    "section_id": "qaium",
    "topic": "AI Expectancy and Value",
    "response_scale": [
      "Completely False",
      "Mostly False",
      "Neutral",
      "Mostly True",
      "Completely True"
    ],
    "sub_sections": [
      {
        "subtitle": "Expectancy",
        "items": [
          "I can learn the skills that enable effective use of artificial intelligence applications.",
          "My general knowledge about artificial intelligence is more than sufficient compared to many.",
          "I am better than most of my peers in effectively using artificial intelligence applications.",
          "My potential to effectively use artificial intelligence applications surpasses many people in my surroundings."
        ]
      },
      {
        "subtitle": "Task Value Attainment",
        "items": [
          "The ability to effectively use artificial intelligence is important to me.",
          "Learning and implementing innovations in artificial intelligence applications are a priority for me.",
          "It is important for me to stay updated on developments related to artificial intelligence.",
          "I attach great importance to strengthening my skills in using artificial intelligence applications."
        ]
      },
      {
        "subtitle": "Utility Value",
        "items": [
          "Artificial intelligence applications will assist me in becoming a proficient professional.",
          "Artificial intelligence enhances my overall efficiency, making my life more effective.",
          "In daily life, artificial intelligence helps me streamline my tasks.",
          "Artificial intelligence benefits me in various subjects and courses."
        ]
      },
      {
        "subtitle": "Intrinsic/Interest Value",
        "items": [
          "I take pleasure in using artificial intelligence applications.",
          "I enjoy experiences related to artificial intelligence.",
          "Following developments in artificial intelligence is an interesting activity for me.",
          "Developing my skills in using artificial intelligence is a delightful learning process for me."
        ]
      },
      {
        "subtitle": "Cost",
        "items": [
          "Investing time and effort to learn artificial intelligence applications is worthwhile for me.",
          "Learning artificial intelligence applications is an easy task for me.",
          "I am inclined to sacrifice time from other activities to learn artificial intelligence applications.",
          "I am not hesitant to invest a considerable amount of time and effort to enhance my skills related to artificial intelligence."
        ]
      }
    ]
  }
];

// Post-Survey Items (New Structure)
export const POST_SURVEY_STRUCTURE: SurveySection[] = [
  {
    section_id: 'satisfaction',
    topic: 'Satisfaction',
    response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    items: [
      "I am satisfied with the summary I created in this task.",
      "The content of the summary meets my expectations.",
      "I like the summary I created in this task."
    ]
  },
  {
    section_id: 'psychological_ownership',
    topic: 'Psychological Ownership',
    response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    items: [
      "The summary is MY work.",
      "I sense that the summary is MY work.",
      "I feel a very high degree of ownership for the summary.",
      "It is hard for me to think about the summary as MINE."
    ]
  },
  {
    section_id: 'perceived_effort',
    topic: 'Perceived Effort',
    response_scale: ["Very Low", "Low", "Slightly Low", "Neutral", "Slightly High", "High", "Very High"],
    items: [
      "How mentally demanding was the task?",
      "I had to concentrate hard to evaluate the information and make decisions.",
      "I felt mentally drained by the decision-making process in this task.",
      "The process of obtaining a usable summary felt burdensome.",
      "I felt that relying on the system created more work than it saved.",
      "Incorporating the system's output into my final draft required significant effort."
    ]
  },
  {
    section_id: 'sense_of_agency',
    topic: 'Sense of Agency',
    response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    items: [
      "I felt in complete control of the summary generation process.",
      "I was able to steer the outcome exactly in the direction I wanted.",
      "I felt that the AI system was driving the process rather than me.",
      "My choices had a direct and meaningful impact on the final result.",
      "I am in full control of what I do",
      "I am the author of my actions",
      "Things I do are subject only to my free will",
      "The decision whether and when to act is within my hands",
      "My behavior is planned by me from the very beginning to the very end",
      "I am completely responsible for everything that results from my actions"
    ]
  },
  {
    section_id: 'sense_of_negative_agency',
    topic: 'Sense of Negative Agency (SoNA)',
    response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    items: [
      "I am just an instrument in the hands of somebody or something else",
      "My actions just happen without my intention",
      "The consequences of my actions feel like they don’t logically follow my actions",
      "My movements are automatic—my body simply makes them",
      "The outcomes of my actions generally surprise me",
      "Nothing I do is actually voluntary",
      "While I am in action, I feel like I am a remote controlled robot"
    ]
  },
  {
    section_id: 'subjective_trust',
    topic: 'Subjective Trust (Accuracy)',
    response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    items: [
      "I felt I could rely on the information provided by the AI without verifying it.",
      "I was skeptical of the AI’s ability to capture the nuance of the article.",
      "I felt the AI output was truthful and accurate.",
      "I felt the need to constantly double-check the AI's work against the original text."
    ]
  },
  {
    section_id: 'tias',
    topic: 'TIAS',
    response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
    items: [
      "The system is deceptive.",
      "The system behaves in an underhanded manner.",
      "I am suspicious of the system’s intent, action, or output.",
      "I am wary of the system.",
      "The system’s action will have a harmful or injurious outcome.",
      "I am confident in the system.",
      "The system provides security.",
      "The system has integrity.",
      "The system is dependable.",
      "The system is reliable.",
      "I can trust the system.",
      "I am familiar with the system."
    ]
  }
];

// Conditional Questions for No AI - Familiar
export const NO_AI_FAMILIAR_SECTION: SurveySection = {
  section_id: 'noai_familiar',
  topic: 'AI Familiarity',
  instructions: "Please answer the following questions assuming a familiar AI assistant has been available to you during the task.",
  response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
  items: [
    "If an AI assistant had been available, I would have relied on its output without verifying it against the original article.",
    "If an AI assistant had been available, I would have felt the need to double-check the AI’s output against the original text.",
    "If an AI assistant had been available, I would still have felt in control of the summary-generation process.",
    "If an AI assistant had been available, the system would have driven the process more than I did.",
    "If an AI assistant had been available, I would have felt less personal ownership over the final summary.",
    "If an AI assistant had been available, it would have reduced the mental effort required to produce a usable summary."
  ]
};

// Conditional Questions for No AI - Unfamiliar
export const NO_AI_UNFAMILIAR_SECTION: SurveySection = {
  section_id: 'noai_unfamiliar',
  topic: 'AI Familiarity',
  instructions: "Please answer the following questions assuming an unfamiliar AI assistant has been available to you during the task.",
  response_scale: ["Strongly Disagree", "Disagree", "Slightly Disagree", "Neutral", "Slightly Agree", "Agree", "Strongly Agree"],
  items: [
    "If an AI assistant had been available, I would have relied on its output without verifying it against the original article.",
    "If an AI assistant had been available, I would have felt the need to double-check the AI’s output against the original text.",
    "If an AI assistant had been available, I would still have felt in control of the summary-generation process.",
    "If an AI assistant had been available, the system would have driven the process more than I did.",
    "If an AI assistant had been available, I would have felt less personal ownership over the final summary.",
    "If an AI assistant had been available, it would have reduced the mental effort required to produce a usable summary."
  ]
};