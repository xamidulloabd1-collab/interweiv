import type { InterviewQuestion } from '@/types';

type LocalizedText = InterviewQuestion['text'];

function createQuestion(
  id: string,
  category: string,
  difficulty: InterviewQuestion['difficulty'],
  estimatedSeconds: number,
  text: LocalizedText,
  expectedConcepts: string[],
  exampleAnswer: LocalizedText
): InterviewQuestion {
  return {
    id: `hr-${id}`,
    category,
    difficulty,
    estimatedSeconds,
    text,
    expectedConcepts,
    exampleAnswer
  };
}

export const hrQuestions: InterviewQuestion[] = [
  createQuestion(
    'introduction-background',
    'Self-introduction',
    'easy',
    90,
    {
      uz: 'O‘zingiz haqingizda qisqacha gapirib bering va tajribangizni ushbu lavozim bilan bog‘lang.',
      ru: 'Кратко расскажите о себе и свяжите свой опыт с этой должностью.',
      en: 'Tell me briefly about yourself and connect your experience to this role.'
    },
    ['relevant experience', 'career summary', 'role fit'],
    {
      uz: 'Tegishli tajribamni aytib, asosiy ko‘nikmalarimni va bu lavozimda qanday foyda keltirishimni tushuntiraman.',
      ru: 'Я кратко опишу релевантный опыт, ключевые навыки и то, чем могу быть полезен в этой роли.',
      en: 'I would summarize relevant experience, key skills, and how I can contribute in this role.'
    }
  ),
  createQuestion(
    'introduction-strengths',
    'Self-introduction',
    'easy',
    90,
    {
      uz: 'Sizni jamoada ajratib turadigan ikki kuchli jihatingiz qaysi?',
      ru: 'Какие две сильные стороны выделяют вас в команде?',
      en: 'What two strengths help you stand out as a teammate?'
    },
    ['strengths', 'evidence', 'team contribution'],
    {
      uz: 'Ikki kuchli jihatimni aytib, har biri jamoa ishiga qanday yordam berganiga misol keltiraman.',
      ru: 'Я назову две сильные стороны и приведу пример того, как каждая помогла команде.',
      en: 'I would name two strengths and give an example of how each helped a team.'
    }
  ),
  createQuestion(
    'motivation-role',
    'Career motivation',
    'medium',
    120,
    {
      uz: 'Nima uchun aynan shu lavozimga qiziqyapsiz?',
      ru: 'Почему вас заинтересовала именно эта должность?',
      en: 'Why are you interested in this particular role?'
    },
    ['role responsibilities', 'skills match', 'contribution'],
    {
      uz: 'Lavozimdagi vazifalarni ko‘nikmalarim bilan bog‘layman va jamoa maqsadlariga qanday hissa qo‘sha olishimni aytaman.',
      ru: 'Я свяжу задачи должности со своими навыками и объясню, как могу поддержать цели команды.',
      en: 'I would connect the role responsibilities to my skills and explain how I can support the team goals.'
    }
  ),
  createQuestion(
    'motivation-company',
    'Career motivation',
    'medium',
    120,
    {
      uz: 'Tashkilot yoki uning faoliyatidagi qaysi jihatlar sizga qiziq tuyuldi?',
      ru: 'Какие стороны организации или её деятельности вас заинтересовали?',
      en: 'What interests you about this organization or its work?'
    },
    ['research', 'mission or product', 'personal alignment'],
    {
      uz: 'Tashkilotning mahsuloti yoki maqsadi haqida bilganlarimni aytib, bu mening qiziqishlarimga qanday mos kelishini tushuntiraman.',
      ru: 'Я упомяну то, что узнал о продукте или целях организации, и объясню, почему это мне близко.',
      en: 'I would mention what I learned about the organization’s product or goals and explain why it resonates with me.'
    }
  ),
  createQuestion(
    'teamwork-contribution',
    'Teamwork',
    'medium',
    150,
    {
      uz: 'Jamoaviy loyihada sizning hissangiz qanday bo‘lganiga misol keltiring.',
      ru: 'Приведите пример своего вклада в командный проект.',
      en: 'Give an example of your contribution to a team project.'
    },
    ['shared goal', 'personal responsibility', 'result'],
    {
      uz: 'Vaziyat va umumiy maqsadni aytib, o‘z mas’uliyatim, qilgan ishlarim va natijani tushuntiraman.',
      ru: 'Я опишу ситуацию и общую цель, свою ответственность, действия и результат.',
      en: 'I would describe the situation and shared goal, my responsibility, actions, and the outcome.'
    }
  ),
  createQuestion(
    'teamwork-disagreement',
    'Teamwork',
    'medium',
    120,
    {
      uz: 'Jamoa a’zolari bilan fikringiz farq qilsa, qanday yo‘l tutasiz?',
      ru: 'Как вы поступаете, если ваше мнение расходится с мнением коллег?',
      en: 'How do you respond when your view differs from a teammate’s?'
    },
    ['listen', 'evidence', 'shared decision'],
    {
      uz: 'Avval hamkasbimni tinglayman, keyin dalillarni muhokama qilib, umumiy maqsadga mos qarorni izlayman.',
      ru: 'Сначала я выслушаю коллегу, затем обсужу аргументы и буду искать решение в интересах общей цели.',
      en: 'I would first listen, discuss the evidence, and work toward a decision that serves the shared goal.'
    }
  ),
  createQuestion(
    'leadership-priorities',
    'Leadership',
    'hard',
    150,
    {
      uz: 'Jamoaga bir nechta muhim vazifa berilsa, ustuvorliklarni qanday belgilaysiz?',
      ru: 'Как вы расставляете приоритеты, когда у команды несколько важных задач?',
      en: 'How do you prioritize when your team has several important tasks?'
    },
    ['impact', 'urgency', 'capacity', 'communication'],
    {
      uz: 'Ta’sir, muddat va mavjud imkoniyatlarni solishtirib, tanlov sabablarini jamoa bilan ochiq muhokama qilaman.',
      ru: 'Я сравню влияние, сроки и доступные ресурсы, а затем открыто объясню команде причины приоритетов.',
      en: 'I would compare impact, deadlines, and capacity, then communicate the reasoning to the team.'
    }
  ),
  createQuestion(
    'leadership-feedback',
    'Leadership',
    'medium',
    120,
    {
      uz: 'Hamkasbingizga yaxshilanishi kerak bo‘lgan jihat bo‘yicha fikr-mulohazani qanday berasiz?',
      ru: 'Как вы дадите коллеге обратную связь по области, которую стоит улучшить?',
      en: 'How would you give a teammate feedback on an area they could improve?'
    },
    ['specific observation', 'respectful tone', 'actionable suggestion'],
    {
      uz: 'Aniq kuzatuvni hurmat bilan aytib, amaliy taklif beraman va suhbatni ikki tomonlama fikr almashishga ochiq tutaman.',
      ru: 'Я уважительно опишу конкретное наблюдение, предложу практический следующий шаг и оставлю место для диалога.',
      en: 'I would share a specific observation respectfully, suggest a practical next step, and invite a two-way conversation.'
    }
  ),
  createQuestion(
    'communication-complex',
    'Communication',
    'medium',
    120,
    {
      uz: 'Murakkab mavzuni mutaxassis bo‘lmagan kishiga qanday tushuntirasiz?',
      ru: 'Как вы объясните сложную тему человеку без специальной подготовки?',
      en: 'How do you explain a complex topic to someone without specialist knowledge?'
    },
    ['audience awareness', 'plain language', 'check understanding'],
    {
      uz: 'Tinglovchining bilim darajasini aniqlab, sodda misollardan foydalanaman va tushunganini tekshiraman.',
      ru: 'Я учту подготовку собеседника, использую простые примеры и проверю, насколько понятно объяснение.',
      en: 'I would adapt to the listener, use plain language and examples, and check their understanding.'
    }
  ),
  createQuestion(
    'communication-misunderstanding',
    'Communication',
    'easy',
    100,
    {
      uz: 'Ish jarayonida tushunmovchilik yuzaga kelganida uni qanday bartaraf etasiz?',
      ru: 'Как вы устраняете недопонимание, возникшее в рабочем процессе?',
      en: 'How do you resolve a misunderstanding at work?'
    },
    ['clarify facts', 'ask questions', 'confirm agreement'],
    {
      uz: 'Vaziyatni xolis aniqlashtiraman, ochiq savollar beraman va kelishilgan keyingi qadamlarni qayta tasdiqlayman.',
      ru: 'Я уточню факты без обвинений, задам открытые вопросы и подтвержу согласованные дальнейшие шаги.',
      en: 'I would clarify the facts without blame, ask open questions, and confirm the agreed next steps.'
    }
  ),
  createQuestion(
    'problem-solving-approach',
    'Problem solving',
    'medium',
    150,
    {
      uz: 'Murakkab muammoga duch kelganingizda uni hal qilish jarayonini tasvirlab bering.',
      ru: 'Опишите, как вы решаете сложную проблему.',
      en: 'Describe your approach to solving a challenging problem.'
    },
    ['define problem', 'investigate causes', 'compare options', 'evaluate result'],
    {
      uz: 'Muammoni aniq belgilab, sabablarni tekshiraman, variantlarni solishtiraman va tanlangan yechim natijasini baholayman.',
      ru: 'Я сформулирую проблему, изучу причины, сравню варианты и оценю результат выбранного решения.',
      en: 'I would define the problem, investigate causes, compare options, and evaluate the chosen solution.'
    }
  ),
  createQuestion(
    'problem-solving-mistake',
    'Problem solving',
    'medium',
    120,
    {
      uz: 'Xatoga yo‘l qo‘yganingizda vaziyatni qanday to‘g‘rilaysiz?',
      ru: 'Что вы делаете, если допустили ошибку?',
      en: 'What do you do when you make a mistake?'
    },
    ['take responsibility', 'correct impact', 'learn'],
    {
      uz: 'Xatoni tan olaman, ta’sirini kamaytirish uchun tezkor choralar ko‘raman va takrorlanmasligi uchun xulosa chiqaraman.',
      ru: 'Я признаю ошибку, постараюсь исправить последствия и извлеку урок, чтобы снизить риск повторения.',
      en: 'I would own the mistake, address its impact promptly, and learn how to reduce the chance of recurrence.'
    }
  ),
  createQuestion(
    'time-management-planning',
    'Time management',
    'easy',
    100,
    {
      uz: 'Bir vaqtning o‘zida bir nechta muddatli vazifalarni qanday boshqarasiz?',
      ru: 'Как вы управляете несколькими задачами с близкими сроками?',
      en: 'How do you manage several tasks with overlapping deadlines?'
    },
    ['prioritize', 'break down tasks', 'track progress'],
    {
      uz: 'Vazifalarni muddat va ta’siriga ko‘ra ustuvorlashtiraman, kichik bosqichlarga bo‘laman va jarayonni muntazam kuzataman.',
      ru: 'Я расставлю приоритеты по срокам и влиянию, разобью задачи на этапы и буду регулярно отслеживать прогресс.',
      en: 'I would prioritize by deadline and impact, break work into steps, and review progress regularly.'
    }
  ),
  createQuestion(
    'time-management-delay',
    'Time management',
    'medium',
    100,
    {
      uz: 'Vazifa belgilangan muddatga ulgurmasligi mumkinligini sezsangiz, nima qilasiz?',
      ru: 'Что вы сделаете, если поймёте, что можете не успеть к сроку?',
      en: 'What would you do if you realized a task might miss its deadline?'
    },
    ['raise risk early', 'explain status', 'agree on plan'],
    {
      uz: 'Xavfni imkon qadar erta bildiraman, holat va sabablarni tushuntiraman, so‘ng muddat yoki ko‘lam bo‘yicha reja kelishaman.',
      ru: 'Я заранее сообщу о риске, объясню статус и причины, затем согласую план по срокам или объёму.',
      en: 'I would raise the risk early, explain the status and cause, and agree on a plan for scope or timing.'
    }
  ),
  createQuestion(
    'conflict-resolution-listening',
    'Conflict resolution',
    'medium',
    120,
    {
      uz: 'Hamkasbingiz bilan kelishmovchilikni qanday hal qilgan bo‘lardingiz?',
      ru: 'Как бы вы разрешили разногласие с коллегой?',
      en: 'How would you resolve a disagreement with a colleague?'
    },
    ['listen to both sides', 'focus on facts', 'agree on action'],
    {
      uz: 'Har ikki tomon nuqtai nazarini tinglab, faktlar va ish maqsadiga e’tibor qarataman, keyin aniq kelishuvga intilaman.',
      ru: 'Я выслушаю обе стороны, сосредоточусь на фактах и рабочей цели, а затем постараюсь договориться о действиях.',
      en: 'I would hear both perspectives, focus on facts and the work goal, and seek a clear agreement on next steps.'
    }
  ),
  createQuestion(
    'conflict-resolution-escalation',
    'Conflict resolution',
    'hard',
    120,
    {
      uz: 'Kelishmovchilikni bevosita hal qilib bo‘lmasa, qanday yo‘l tutasiz?',
      ru: 'Что вы предпримете, если не удаётся разрешить разногласие напрямую?',
      en: 'What would you do if a disagreement could not be resolved directly?'
    },
    ['attempt resolution', 'document facts', 'seek neutral support'],
    {
      uz: 'Avval bevosita va hurmat bilan hal qilishga urinaman. Natija bo‘lmasa, faktlarni qayd etib, tegishli rahbar yoki vositachidan yordam so‘rayman.',
      ru: 'Сначала попробую решить вопрос напрямую и уважительно. Если это не поможет, зафиксирую факты и обращусь к руководителю или нейтральному посреднику.',
      en: 'I would first try a respectful direct conversation. If it did not help, I would document facts and ask an appropriate manager or neutral facilitator for support.'
    }
  ),
  createQuestion(
    'development-feedback',
    'Professional development',
    'easy',
    100,
    {
      uz: 'Yaqinda olgan fikr-mulohazangiz asosida nimani yaxshiladingiz?',
      ru: 'Что вы улучшили благодаря недавно полученной обратной связи?',
      en: 'What have you improved based on feedback you received recently?'
    },
    ['feedback', 'specific change', 'result'],
    {
      uz: 'Fikr-mulohazani tinglab, aniq o‘zgarish kiritganimni va uning ish jarayoniga ta’sirini misol bilan aytaman.',
      ru: 'Я опишу обратную связь, конкретное изменение и его влияние на работу на примере.',
      en: 'I would describe the feedback, the specific change I made, and its effect on my work.'
    }
  ),
  createQuestion(
    'development-goals',
    'Professional development',
    'medium',
    100,
    {
      uz: 'Keyingi bir necha yil ichida qaysi ko‘nikmalarni rivojlantirmoqchisiz?',
      ru: 'Какие навыки вы хотели бы развить в ближайшие несколько лет?',
      en: 'Which skills would you like to develop over the next few years?'
    },
    ['relevant skill', 'learning plan', 'career direction'],
    {
      uz: 'Lavozimimga aloqador ko‘nikmani tanlab, uni rivojlantirish uchun amaliy mashq, o‘qish va fikr-mulohaza rejasini tuzaman.',
      ru: 'Я выберу навык, важный для моей роли, и составлю план развития через практику, обучение и обратную связь.',
      en: 'I would choose a role-relevant skill and plan to develop it through practice, learning, and feedback.'
    }
  ),
  createQuestion(
    'salary-expectations',
    'Salary discussion',
    'medium',
    100,
    {
      uz: 'Ushbu lavozim uchun maosh bo‘yicha kutuvlaringiz qanday?',
      ru: 'Каковы ваши ожидания по зарплате для этой должности?',
      en: 'What are your salary expectations for this role?'
    },
    ['market research', 'role scope', 'total compensation', 'flexibility'],
    {
      uz: 'Bozor va lavozim mas’uliyatlarini o‘rganib, asosli diapazon aytaman. Umumiy kompensatsiya va taklifning boshqa shartlarini ham muhokama qilishga tayyorman.',
      ru: 'Я изучу рынок и объём ответственности, назову обоснованный диапазон и буду готов обсудить общий пакет и другие условия.',
      en: 'I would research the market and role scope, give a reasoned range, and remain open to discussing total compensation and other terms.'
    }
  ),
  createQuestion(
    'salary-evaluation',
    'Salary discussion',
    'medium',
    120,
    {
      uz: 'Ish taklifini baholashda maoshdan tashqari qaysi omillarni hisobga olasiz?',
      ru: 'Какие факторы, помимо зарплаты, вы учитываете при оценке предложения о работе?',
      en: 'Besides salary, what factors matter when you evaluate a job offer?'
    },
    ['responsibilities', 'benefits', 'growth', 'work arrangement'],
    {
      uz: 'Vazifalar, jamoa, rivojlanish imkoniyati, imtiyozlar va ish tartibini birgalikda ko‘rib chiqaman.',
      ru: 'Я также учитываю обязанности, команду, возможности развития, льготы и формат работы.',
      en: 'I would consider responsibilities, the team, growth opportunities, benefits, and the work arrangement.'
    }
  )
];
