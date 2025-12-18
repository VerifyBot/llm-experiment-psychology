import { SurveySection, ArticleData } from './types';

export const ARTICLES: ArticleData[] = [
  {
    id: 'art_remote_work',
    title: 'The Future of Remote Work: Balancing Flexibility and Cohesion',
    content: `**The Future of Remote Work: Balancing Flexibility and Cohesion**

In the wake of global shifts in workplace dynamics, organizations worldwide are grappling with the long-term implications of remote work. While the immediate benefits of reduced commute times and increased autonomy are evident, a nuanced examination reveals a complex landscape of trade-offs that leaders must navigate.

One of the primary advantages of remote work is the democratization of opportunity. Geographic barriers, which once dictated talent acquisition, have largely dissolved. Companies can now hire the best candidate for the role, regardless of whether they reside in New York, Nairobi, or New Zealand. This has led to more diverse teams and, in many cases, increased productivity as employees tailor their environments to their specific working styles.

However, the transition is not without its challenges. The erosion of "water cooler moments"—spontaneous, informal interactions that often spark innovation—is a significant concern. Research suggests that while individual efficiency may rise in remote settings, collaborative creativity can suffer. The lack of physical proximity can lead to silos, where departments become insulated and communication flows become rigid and scheduled rather than organic.

Moreover, the boundaries between professional and personal life have blurred. The "always-on" culture, exacerbated by digital communication tools, has contributed to rising rates of burnout. Without the physical act of leaving an office, many employees find it difficult to psychologically detach from work.

Cultural cohesion also poses a hurdle. Organizational culture is often transmitted through observation and shared physical experiences. In a distributed environment, instilling a sense of belonging and shared purpose requires intentional and often structured effort.

In conclusion, the future of work is unlikely to be binary. The "hybrid" model appears to be the emerging standard, attempting to synthesize the flexibility of remote work with the tangible benefits of in-person collaboration.`
  },
  {
    id: 'art_ai_educ',
    title: 'Artificial Intelligence in Education: Personalized Learning vs. Data Privacy',
    content: `**Artificial Intelligence in Education: Personalized Learning vs. Data Privacy**

The integration of Artificial Intelligence (AI) into educational systems promises a revolution in how students learn, yet it raises significant ethical questions regarding privacy and autonomy. As classrooms become increasingly digitized, the balance between customized instruction and the surveillance of young minds becomes a critical debate.

Proponents argue that AI-driven platforms can adapt to individual learning speeds and styles in real-time. By analyzing performance data, algorithms can identify gaps in a student's understanding and provide targeted resources, effectively offering a personal tutor for every child. This has the potential to close achievement gaps and assist overburdened teachers by automating administrative tasks and grading.

Conversely, the massive aggregation of student data required to power these systems is alarming to privacy advocates. Detailed profiles of students' cognitive patterns, behavioral tendencies, and emotional states are being generated. There is a risk that this data could follow students throughout their lives, potentially influencing future college admissions or employment opportunities.

Furthermore, there is the risk of algorithmic bias. If the historical data used to train these AI systems contains inherent biases, the software may inadvertently disadvantage certain demographics of students, reinforcing existing social inequalities rather than dismantling them.

Ultimately, the successful adoption of AI in education hinges on robust regulatory frameworks. Stakeholders must ensure that while we leverage technology to enhance learning, we do not compromise the fundamental rights and privacy of the next generation.`
  },
  {
    id: 'art_urban_green',
    title: 'Urban Green Spaces: Essential for Mental Health in Modern Cities',
    content: `**Urban Green Spaces: Essential for Mental Health in Modern Cities**

As urbanization continues at an unprecedented pace, the role of green spaces—parks, gardens, and urban forests—has shifted from aesthetic luxury to public health necessity. The concrete jungles of modern metropolises, while hubs of economic activity, often contribute to increased stress, anxiety, and respiratory issues among inhabitants.

Scientific studies consistently demonstrate a strong correlation between access to nature and improved mental well-being. Exposure to greenery reduces cortisol levels, lowers blood pressure, and improves mood. Even passive interaction, such as viewing trees from a window, has been shown to speed up recovery times in hospital patients. Green spaces serve as communal lungs, filtering pollutants and mitigating the urban heat island effect.

However, access to these spaces is often inequitably distributed. Wealthier neighborhoods typically boast abundant tree cover and well-maintained parks, while lower-income areas frequently suffer from "green poverty." This disparity exacerbates health inequalities, leaving vulnerable populations more exposed to environmental stressors.

Urban planners are now tasked with retrofitting cities to prioritize nature. Concepts like "vertical forests" on skyscrapers and the transformation of abandoned railways into linear parks are gaining traction. These initiatives not only beautify the city but also foster social interaction, providing neutral grounds where diverse communities can congregate.

In summary, integrating nature into the fabric of urban life is not merely an architectural choice but a critical investment in the psychological and physical health of the population.`
  }
];

// Flattened list of predefined AI responses to ensure randomization regardless of input
export const GENERIC_AI_RESPONSES = [
  "The article discusses the complexities of the subject, weighing the clear benefits against significant downsides. It suggests that while progress provides efficiency and new opportunities, it also introduces challenges regarding social cohesion and mental well-being. The author concludes that a balanced, hybrid approach is likely the most sustainable path forward.",
  "This text provides an analysis of current trends, highlighting how recent shifts have democratized opportunities but also created isolation. It argues that while technology solves logistical problems, it cannot fully replace the nuance of human interaction. The summary suggests that future success depends on intentional management and maintaining a human-centric focus.",
  "The author explores the tension between modernization and traditional practices. Key points include the efficiency gains from new methods versus the loss of organic, spontaneous collaboration. The piece concludes that neither extreme is ideal, and a middle ground that respects individual needs while fostering community is essential.",
  "A summary of the text reveals a trade-off between autonomy and structure. The article notes that while freedom has increased, so has the burden of self-management and the risk of burnout. It emphasizes that structural support is still necessary to prevent the fragmentation of culture and to ensure long-term sustainability."
];

export const PRE_SURVEY_STRUCTURE: SurveySection[] = [
    {
      "section_id": "ai_anxiety_scale",
      "topic": "AI Anxiety and Attitudes",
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
        "I am afraid that AI techniques/products will replace someone’s job.",
        "I am afraid that if I begin to use AI techniques/products I will become dependent upon them and lose some of my reasoning skills.",
        "I am afraid that widespread use of humanoid robots will take jobs away from people.",
        "I am afraid that an AI technique/product may make us dependent.",
        "I am afraid that an AI technique/product may make us even lazier.",
        "I am afraid that an AI technique/product may replace humans.",
        "I find humanoid AI techniques/products (e.g., humanoid robots) scary.",
        "I find humanoid AI techniques/products (e.g., humanoid robots) intimidating.",
        "I don’t know why, but humanoid AI techniques/products (e.g., humanoid robots) scare me.",
        "I am afraid that an AI technique/product may get out of control and malfunction.",
        "I am afraid that an AI technique/product may be misused.",
        "I am afraid of various problems potentially associated with an AI technique/product.",
        "I am afraid that an AI technique/product may lead to robot autonomy."
      ]
    },
    {
      "section_id": "anticipatory_anxiety",
      "topic": "Event-Based Anxiety",
      "instructions": "Indicate how true each statement is for you.",
      "response_scale": [
        { "value": 1, "label": "Not True" },
        { "value": 2, "label": "Slightly True" },
        { "value": 3, "label": "Mostly True" },
        { "value": 4, "label": "Totally True" }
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
      "topic": "Personal and Group Threat",
      "response_scale": [
        { "value": 1, "label": "Strongly Disagree" },
        { "value": 2, "label": "Disagree" },
        { "value": 3, "label": "Not Sure" },
        { "value": 4, "label": "Agree" },
        { "value": 5, "label": "Strongly Agree" }
      ],
      "items": [
        "Because of what has happened to me personally or is happening to me now, I sometimes worry that I will lose my sense of self (I worry that I will cease to exist as an individual person).",
        "Sometimes I feel the threat of extermination/annihilation/subjugation (that is, the threat of termination or “getting rid” of my group because of discrimination or stereotyping or acts committed against me, my race, religion, culture, or ethnic or cultural group).",
        "I feel personally threatened by extreme inequalities in this society."
      ]
    },
    {
      "section_id": "ai_fomo_dependence",
      "topic": "AI Dependence and Validation",
      "response_scale": [
        { "value": 1, "label": "Completely False for Me" },
        { "value": 2, "label": "Mostly False for Me" },
        { "value": 3, "label": "Neutral" },
        { "value": 4, "label": "Mostly True for Me" },
        { "value": 5, "label": "Describes Me Perfectly" }
      ],
      "items": [
        "I feel unprotected when I don’t have access to AI.",
        "I'm concerned about the idea of being left behind on my tasks or projects if I don’t use AI.",
        "I do everything possible to stay updated with AI to impress or remain relevant in my field.",
        "I constantly need validation or feedback from AI systems to feel confident in my decisions.",
        "I fear that AI might replace my current skills or abilities."
      ]
    },
    {
      "section_id": "problematic_chatgpt_use",
      "topic": "Problematic ChatGPT Use Scale",
      "response_scale": [
        { "value": 1, "label": "Strongly Disagree" },
        { "value": 2, "label": "Disagree" },
        { "value": 3, "label": "Agree" },
        { "value": 4, "label": "Strongly Agree" }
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
    {
      "section_id": "ai_expectancy_value",
      "topic": "AI Expectancy and Value",
      "response_scale": [
        { "value": 1, "label": "Completely False" },
        { "value": 2, "label": "Mostly False" },
        { "value": 3, "label": "Neutral" },
        { "value": 4, "label": "Mostly True" },
        { "value": 5, "label": "Completely True" }
      ],
      "sub_sections": [
        {
          "subtitle": "Expectancy",
          "items": [
            "1. I can learn the skills that enable effective use of artificial intelligence applications.",
            "2. My general knowledge about artificial intelligence is more than sufficient compared to many.",
            "3. I am better than most of my peers in effectively using artificial intelligence applications.",
            "4. My potential to effectively use artificial intelligence applications surpasses many people in my surroundings."
          ]
        },
        {
          "subtitle": "Task Value Attainment",
          "items": [
            "5. The ability to effectively use artificial intelligence is important to me.",
            "6. Learning and implementing innovations in artificial intelligence applications are a priority for me.",
            "7. It is important for me to stay updated on developments related to artificial intelligence.",
            "8. I attach great importance to strengthening my skills in using artificial intelligence applications."
          ]
        },
        {
          "subtitle": "Utility Value",
          "items": [
            "9. Artificial intelligence applications will assist me in becoming a proficient professional.",
            "10. Artificial intelligence enhances my overall efficiency, making my life more effective.",
            "11. In daily life, artificial intelligence helps me streamline my tasks.",
            "12. Artificial intelligence benefits me in various subjects and courses."
          ]
        },
        {
          "subtitle": "Intrinsic/Interest Value",
          "items": [
            "13. I take pleasure in using artificial intelligence applications.",
            "14. I enjoy experiences related to artificial intelligence.",
            "15. Following developments in artificial intelligence is an interesting activity for me.",
            "16. Developing my skills in using artificial intelligence is a delightful learning process for me."
          ]
        },
        {
          "subtitle": "Cost",
          "items": [
            "17. Investing time and effort to learn artificial intelligence applications is worthwhile for me.",
            "18. Learning artificial intelligence applications is an easy task for me.",
            "19. I am inclined to sacrifice time from other activities to learn artificial intelligence applications.",
            "20. I am not hesitant to invest a considerable amount of time and effort to enhance my skills related to artificial intelligence."
          ]
        }
      ]
    }
  ];

export const POST_SURVEY_QUESTIONS = [
    { id: 'satisfaction', text: 'How satisfied are you with the summary you submitted?', type: 'scale' },
    { id: 'control', text: 'How much control did you feel you had over the process?', type: 'scale' },
    { id: 'trust', text: 'Did you trust the AI generated content?', type: 'scale' },
    { id: 'effort', text: 'How much mental effort did this task require?', type: 'scale' }
  ];