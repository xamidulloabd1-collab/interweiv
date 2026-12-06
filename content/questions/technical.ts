import type { InterviewQuestion } from '@/types';

export const technicalQuestions: InterviewQuestion[] = [
  {
    id: 'js-closure',
    category: 'JavaScript',
    difficulty: 'medium',
    estimatedSeconds: 120,
    text: {
      uz: 'JavaScript-da yopilish (closure) nima? Misol keltiring.',
      ru: 'Что такое замыкание (closure) в JavaScript? Приведите пример.',
      en: 'What is a closure in JavaScript? Give an example.'
    },
    expectedConcepts: ['function', 'scope', 'variable', 'reference'],
    exampleAnswer: {
      uz: 'Yopilish — bu funksiya o‘zining tashqi qamrovidagi o‘zgaruvchilarni eslab qolishi.',
      ru: 'Замыкание — это когда функция запоминает переменные из внешней области видимости.',
      en: 'A closure is when a function remembers variables from its outer scope.'
    }
  },
  {
    id: 'react-hooks',
    category: 'React',
    difficulty: 'medium',
    estimatedSeconds: 120,
    text: {
      uz: 'useEffect hook qanday ishlaydi va uning dependency massivi nima uchun kerak?',
      ru: 'Как работает useEffect и зачем нужен массив зависимостей?',
      en: 'How does useEffect work, and why is the dependency array important?'
    },
    expectedConcepts: ['side effect', 'dependency array', 'render', 'cleanup'],
    exampleAnswer: {
      uz: 'useEffect yon ta’sirlarni bajaradi. Dependency massivi qachon qayta ishga tushishini belgilaydi.',
      ru: 'useEffect выполняет побочные эффекты. Массив зависимостей определяет, когда эффект перезапускается.',
      en: 'useEffect runs side effects. The dependency array controls re-runs.'
    }
  },
  {
    id: 'css-box-model',
    category: 'CSS',
    difficulty: 'easy',
    estimatedSeconds: 90,
    text: {
      uz: 'CSS box model nima? Uning qatlamlarini sanang.',
      ru: 'Что такое CSS box model? Перечислите его слои.',
      en: 'What is the CSS box model? List its layers.'
    },
    expectedConcepts: ['content', 'padding', 'border', 'margin'],
    exampleAnswer: {
      uz: 'Box model: content, padding, border, margin.',
      ru: 'Box model: content, padding, border, margin.',
      en: 'The box model has content, padding, border, margin.'
    }
  },
  {
    id: 'ts-generics',
    category: 'TypeScript',
    difficulty: 'hard',
    estimatedSeconds: 150,
    text: {
      uz: 'TypeScript-da generiklar nima va ular nima uchun kerak?',
      ru: 'Что такое дженерики в TypeScript и зачем они нужны?',
      en: 'What are generics in TypeScript, and why are they useful?'
    },
    expectedConcepts: ['type parameter', 'reusable', 'type safety', 'constraint'],
    exampleAnswer: {
      uz: 'Generiklar tur parametrlarini qabul qiladi. Masalan: function identity<T>(x: T): T.',
      ru: 'Дженерики принимают параметры типа. Например: function identity<T>(x: T): T.',
      en: 'Generics accept type parameters. E.g. function identity<T>(x: T): T.'
    }
  },
  {
    id: 'next-app-router',
    category: 'Next.js',
    difficulty: 'medium',
    estimatedSeconds: 120,
    text: {
      uz: 'Next.js App Router-da Server va Client komponentlar farqi nimada?',
      ru: 'В чём разница между Server и Client компонентами в Next.js App Router?',
      en: 'What is the difference between Server and Client Components in the Next.js App Router?'
    },
    expectedConcepts: ['server component', 'client component', 'use client', 'rendering'],
    exampleAnswer: {
      uz: 'Server komponentlar serverda renderlanadi va brauzerga JS yubormaydi.',
      ru: 'Server-компоненты рендерятся на сервере и не отправляют JS в браузер.',
      en: 'Server Components render on the server and send no JS.'
    }
  },
  {
    id: 'git-rebase',
    category: 'Git',
    difficulty: 'medium',
    estimatedSeconds: 100,
    text: {
      uz: 'git merge va git rebase o‘rtasidagi farq nima?',
      ru: 'В чём разница между git merge и git rebase?',
      en: 'What is the difference between git merge and git rebase?'
    },
    expectedConcepts: ['history', 'commit', 'branch', 'linear'],
    exampleAnswer: {
      uz: 'Merge tarixni saqlaydi. Rebase tarixni chiziqli qiladi, lekin commitlarni qayta yozadi.',
      ru: 'Merge сохраняет историю. Rebase делает её линейной, но перезаписывает коммиты.',
      en: 'Merge preserves history. Rebase rewrites commits to linear history.'
    }
  },
  {
    id: 'sql-join',
    category: 'SQL',
    difficulty: 'medium',
    estimatedSeconds: 100,
    text: {
      uz: 'INNER JOIN va LEFT JOIN o‘rtasidagi farqni tushuntiring.',
      ru: 'Объясните разницу между INNER JOIN и LEFT JOIN.',
      en: 'Explain the difference between INNER JOIN and LEFT JOIN.'
    },
    expectedConcepts: ['join', 'null', 'match', 'table'],
    exampleAnswer: {
      uz: 'INNER JOIN faqat mos qatorlarni qaytaradi. LEFT JOIN chapdagi barcha qatorlarni qaytaradi.',
      ru: 'INNER JOIN возвращает только совпадающие строки. LEFT JOIN — все строки слева.',
      en: 'INNER JOIN returns matching rows. LEFT JOIN returns all left rows.'
    }
  },
  {
    id: 'html-semantic',
    category: 'HTML',
    difficulty: 'easy',
    estimatedSeconds: 80,
    text: {
      uz: 'Semantik HTML nima va nima uchun muhim?',
      ru: 'Что такое семантический HTML и почему это важно?',
      en: 'What is semantic HTML, and why does it matter?'
    },
    expectedConcepts: ['semantic', 'accessibility', 'structure', 'screen reader'],
    exampleAnswer: {
      uz: 'Semantik HTML elementning ma’nosini bildiradi (header, nav, main).',
      ru: 'Семантический HTML описывает смысл элемента (header, nav, main).',
      en: 'Semantic HTML describes the meaning of an element (header, nav, main).'
    }
  },
  {
    id: 'js-event-loop',
    category: 'JavaScript',
    difficulty: 'hard',
    estimatedSeconds: 180,
    text: {
      uz: 'Event loop qanday ishlaydi? Call stack, microtask va macrotask.',
      ru: 'Как работает event loop? Call stack, microtask и macrotask.',
      en: 'How does the event loop work? Call stack, microtasks, and macrotasks.'
    },
    expectedConcepts: ['call stack', 'microtask', 'macrotask', 'queue'],
    exampleAnswer: {
      uz: 'Event loop call stackni tekshiradi. Microtasklar har bir taskdan keyin bajariladi.',
      ru: 'Event loop проверяет call stack. Микрозадачи выполняются после каждой задачи.',
      en: 'The event loop drains the call stack. Microtasks run after each task.'
    }
  },
  {
    id: 'react-key',
    category: 'React',
    difficulty: 'easy',
    estimatedSeconds: 80,
    text: {
      uz: 'React-da list elementlarida "key" nima uchun kerak?',
      ru: 'Зачем нужен "key" в списках React?',
      en: 'Why is "key" needed in React lists?'
    },
    expectedConcepts: ['reconciliation', 'identity', 'performance', 'list'],
    exampleAnswer: {
      uz: 'key element identifikatorini beradi va reconciliationga yordam beradi.',
      ru: 'key даёт идентификатор элементу и помогает reconciliation.',
      en: 'key gives each element identity and helps reconciliation.'
    }
  }
];
