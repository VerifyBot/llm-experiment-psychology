import { AIResponseConfig, SurveyQuestion } from './types';

export const ARTICLE_CONTENT = `
**The Future of Remote Work: Balancing Flexibility and Cohesion**

In the wake of global shifts in workplace dynamics, organizations worldwide are grappling with the long-term implications of remote work. While the immediate benefits of reduced commute times and increased autonomy are evident, a nuanced examination reveals a complex landscape of trade-offs that leaders must navigate.

One of the primary advantages of remote work is the democratization of opportunity. Geographic barriers, which once dictated talent acquisition, have largely dissolved. Companies can now hire the best candidate for the role, regardless of whether they reside in New York, Nairobi, or New Zealand. This has led to more diverse teams and, in many cases, increased productivity as employees tailor their environments to their specific working styles. Furthermore, the reduction in overhead costs for physical office space has allowed businesses to reinvest in technology and employee well-being initiatives.

However, the transition is not without its challenges. The erosion of "water cooler moments"—spontaneous, informal interactions that often spark innovation—is a significant concern. Research suggests that while individual efficiency may rise in remote settings, collaborative creativity can suffer. The lack of physical proximity can lead to silos, where departments become insulated and communication flows become rigid and scheduled rather than organic.

Moreover, the boundaries between professional and personal life have blurred. The "always-on" culture, exacerbated by digital communication tools, has contributed to rising rates of burnout. Without the physical act of leaving an office, many employees find it difficult to psychologically detach from work. 

Cultural cohesion also poses a hurdle. Organizational culture is often transmitted through observation and shared physical experiences. In a distributed environment, instilling a sense of belonging and shared purpose requires intentional and often structured effort. Leaders must rely more heavily on explicit communication and virtual team-building, which can sometimes feel forced or inauthentic compared to face-to-face interactions.

In conclusion, the future of work is unlikely to be binary. The "hybrid" model appears to be the emerging standard, attempting to synthesize the flexibility of remote work with the tangible benefits of in-person collaboration. Success in this new era will depend not on the technology itself, but on the ability of management to foster trust, maintain open lines of communication, and prioritize the mental health of their workforce.
`;

export const AI_RESPONSES = {
  familiar: {
    headerText: "ChatGPT (v4.0)",
    logoColor: "bg-teal-600"
  },
  unfamiliar: {
    headerText: "Experimental AI System",
    logoColor: "bg-indigo-600"
  },
  content: {
    high_quality: [
      "The article explores the shift to remote work, highlighting benefits like global talent access and reduced costs. However, it notes challenges such as decreased collaborative creativity, the blurring of work-life boundaries leading to burnout, and difficulty maintaining company culture. It concludes that a hybrid model balancing flexibility with in-person interaction is the likely future, requiring leadership focused on trust and communication.",
      "This text analyzes the trade-offs of remote work. Key advantages include geographic independence in hiring and cost savings. Conversely, the loss of spontaneous interaction risks stifling innovation, and the lack of physical separation can increase burnout. The author suggests a hybrid approach is optimal, emphasizing the need for intentional management strategies to sustain culture and employee well-being."
    ],
    low_quality: [
      "Work is changing a lot because of remote things. People can live anywhere and work which is good for hiring people. But sometimes people don't talk at the water cooler and that is bad for ideas. Also people work too much and get tired. The culture is hard to make on the computer. So maybe we do both remote and office work. Managers need to be good at trust.",
      "Remote work has good things and bad things. You can hire from New Zealand or New York. It saves money on rent. But it is hard to be creative without being in the same room. People get burnout because they never leave the office at home. The conclusion is that hybrid is the best way to go for the future of business and mental health."
    ]
  }
};

export const PRE_SURVEY_QUESTIONS: SurveyQuestion[] = [
  { id: 'age', text: 'What is your age?', type: 'text' },
  { id: 'gender', text: 'To which gender identity do you most identify?', type: 'choice', options: ['Male', 'Female', 'Non-binary', 'Prefer not to say'] },
  { id: 'ai_usage', text: 'How often do you use AI tools (like ChatGPT) in your daily life?', type: 'scale' }, // 1=Never, 7=Daily
  { id: 'anxiety', text: 'I feel anxious about the impact of AI on jobs.', type: 'scale' }
];

export const POST_SURVEY_QUESTIONS: SurveyQuestion[] = [
  { id: 'satisfaction', text: 'How satisfied are you with the summary you submitted?', type: 'scale' },
  { id: 'control', text: 'How much control did you feel you had over the process?', type: 'scale' },
  { id: 'trust', text: 'Did you trust the AI generated content?', type: 'scale' },
  { id: 'effort', text: 'How much mental effort did this task require?', type: 'scale' }
];
