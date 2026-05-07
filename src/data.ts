import { Module, Flashcard, Exercise, TheoryBlock } from './types';

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc1',
    tech: 'HTML',
    front: { pt: 'O que faz o <head>?', en: 'What does <head> do?' },
    back: { 
      pt: 'Contém metadados sobre o documento, como título, links para scripts/estilos e informações para motores de busca.', 
      en: 'Contains metadata about the document, such as title, links to scripts/styles, and information for search engines.' 
    }
  },
  {
    id: 'fc2',
    tech: 'HTML',
    front: { pt: 'Diferença entre <div> e <section>?', en: 'Difference between <div> and <section>?' },
    back: { 
      pt: '<div> é um container genérico sem peso semântico. <section> representa uma seção temática de conteúdo, geralmente com um título.', 
      en: '<div> is a generic container with no semantic weight. <section> represents a thematic section of content, usually with a heading.' 
    }
  },
  {
    id: 'fc3',
    tech: 'HTML',
    front: { pt: 'O que é o DOM?', en: 'What is the DOM?' },
    back: { 
      pt: 'Document Object Model: é uma interface que representa o documento HTML como uma árvore de objetos, permitindo que scripts mudem a estrutura, estilo e conteúdo.', 
      en: 'Document Object Model: an interface that represents the HTML document as a tree of objects, allowing scripts to change structure, style, and content.' 
    }
  },
  {
    id: 'fc4',
    tech: 'HTML',
    front: { pt: 'O que é uma tag semântica?', en: 'What is a semantic tag?' },
    back: { 
      pt: 'Uma tag que descreve claramente sua função estrutural para o navegador e acessibilidade.', 
      en: 'A tag that clearly describes its structural purpose for the browser and accessibility.' 
    }
  },
  {
    id: 'fc5',
    tech: 'HTML',
    front: { pt: 'Para que serve o atributo "rel=noopener"?', en: 'What is "rel=noopener" for?' },
    back: { 
      pt: 'Evita que a nova aba aberta acesse o objeto "window.opener" da aba original, prevenindo ataques de phishing e melhorando performance.', 
      en: 'Prevents the new tab from accessing the "window.opener" object of the original tab, preventing phishing attacks and improving performance.' 
    }
  },
  {
    id: 'fc6',
    tech: 'Python',
    front: { pt: 'O que é PEP 8?', en: 'What is PEP 8?' },
    back: { 
      pt: 'É o guia de estilo oficial para o código Python, definindo padrões de formatação, nomenclatura e boas práticas de legibilidade.', 
      en: 'It is the official style guide for Python code, defining formatting standards, naming, and readability best practices.' 
    }
  },
  {
    id: 'fc7',
    tech: 'TypeScript',
    front: { pt: 'Diferença entre Type e Interface?', en: 'Type vs Interface difference?' },
    back: { 
      pt: 'Interfaces são melhores para descrever a forma de objetos e podem ser estendidas; Types são mais flexíveis e podem representar uniões, primitivos e tuplas.', 
      en: 'Interfaces are better for describing object shapes and can be merged/extended; Types are more flexible and can represent unions, primitives, and tuples.' 
    }
  },
  {
    id: 'fc8',
    tech: 'React',
    front: { pt: 'O que é Prop Drilling?', en: 'What is Prop Drilling?' },
    back: { 
      pt: 'É quando você passa dados por vários níveis de componentes que não precisam deles, apenas para alcançar o componente de destino. Resolvido com Context ou Zustand.', 
      en: 'When you pass data through several levels of components that don\'t need them, just to reach a destination component. Solved with Context or Zustand.' 
    }
  }
];

export const INITIAL_ROADMAP: Module[] = [
  {
    id: 'm1-html',
    title: { pt: '1. HTML Foundations', en: '1. HTML Foundations' },
    durationWeeks: 4,
    notes: 'A base de tudo: Estrutura, Semântica e SEO.',
    weeks: [
      {
        id: 'w-m1-w1',
        weekNumber: 1,
        objective: { pt: 'Estrutura Base do HTML', en: 'HTML Base Structure' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m1-w1',
            title: { pt: 'O que é HTML e Browsers', en: 'What is HTML & Browsers' },
            type: 'concept',
            content: {
              pt: 'HTML é a linguagem de marcação que define a estrutura da web. O browser interpreta o HTML e cria o DOM para renderizar a página.',
              en: 'HTML is the markup language that defines the web structure. The browser interprets HTML and creates the DOM to render the page.'
            }
          },
          {
            id: 't2-m1-w1',
            title: { pt: 'Estrutura Base e Tags Principais', en: 'Base Structure & Main Tags' },
            type: 'concept',
            content: {
              pt: 'Todo documento profissional segue a hierarquia: !DOCTYPE, html, head (metadados) e body (conteúdo visível).',
              en: 'Every professional document follows the hierarchy: !DOCTYPE, html, head (metadata), and body (visible content).'
            }
          },
          {
            id: 't3-m1-w1',
            title: { pt: 'Identação e Bloco vs Inline', en: 'Indentation & Block vs Inline' },
            type: 'senior-tip',
            content: {
              pt: 'Identação profissional facilita o debug. Entender a diferença entre elementos de bloco (div, p) e inline (span, a) é a chave do layout.',
              en: 'Professional indentation makes debugging easier. Understanding the difference between block elements (div, p) and inline (span, a) is the layout key.'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m1-w1',
            title: { pt: 'Criar Estrutura Manualmente', en: 'Create Structure Manually' },
            difficulty: 'easy',
            xp: 25,
            description: { 
              pt: 'Crie uma estrutura completa com doctype, html, head (com título) e body.',
              en: 'Create a complete structure with doctype, html, head (with title), and body.'
            },
            initialCode: '<!-- Comece aqui -->',
            solution: '<!DOCTYPE html>\n<html>\n<head>\n<title>Página</title>\n</head>\n<body>\n</body>\n</html>',
            language: 'html'
          },
          {
            id: 'des1-m1-w1',
            title: { pt: 'Desafio: Landing Page HTML', en: 'Challenge: HTML Landing Page' },
            difficulty: 'medium',
            xp: 50,
            description: { 
              pt: 'Crie uma landing page simples apenas com tags estruturais e listas.',
              en: 'Create a simple landing page using only structural tags and lists.'
            },
            initialCode: '<main>\n  <h1>Produto</h1>\n</main>',
            solution: '<main>\n  <header>\n    <h1>Produto</h1>\n  </header>\n  <section>\n    <ul>\n      <li>Feature 1</li>\n    </ul>\n  </section>\n</main>',
            language: 'html'
          }
        ],
        project: {
          title: { pt: 'Página de Apresentação Pessoal', en: 'Personal Presentation Page' },
          description: { pt: 'Crie sua página de apresentação usando tudo o que aprendeu sobre estrutura.', en: 'Create your presentation page using everything you learned about structure.' },
          requirements: [
            { pt: 'Cabeçalho com seu nome', en: 'Header with your name' },
            { pt: 'Lista de interesses', en: 'Interests list' },
            { pt: 'Identação perfeita', en: 'Perfect indentation' }
          ]
        }
      },
      {
        id: 'w-m1-w2',
        weekNumber: 2,
        objective: { pt: 'Tags Semânticas + SEO + Acessibilidade', en: 'Semantic Tags + SEO + A11y' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m1-w2',
            title: { pt: 'O Poder da Semântica', en: 'The Power of Semantics' },
            type: 'concept',
            content: {
              pt: 'Tags como <header>, <main>, <section> e <article> dão significado ao conteúdo. Isso ajuda o Google (SEO) e tecnologias assistivas (Acessibilidade).',
              en: 'Tags like <header>, <main>, <section>, and <article> give meaning to content. This helps Google (SEO) and assistive technologies (Accessibility).'
            }
          },
          {
            id: 't2-m1-w2',
            title: { pt: 'Acessibilidade e SEO', en: 'Accessibility & SEO' },
            type: 'concept',
            content: {
              pt: 'O uso correto de atributos "alt" em imagens e a hierarquia de headings (h1-h6) são fundamentais para uma web inclusiva e bem ranqueada.',
              en: 'Correct use of "alt" attributes in images and headings hierarchy (h1-h6) are essential for an inclusive and well-ranked web.'
            }
          },
          {
            id: 't3-m1-w2',
            title: { pt: 'HTML para Performance', en: 'HTML for Performance' },
            type: 'senior-tip',
            content: {
              pt: 'Carregamento crítico, preload e uso correto de recursos externos impactam diretamente na experiência do usuário e no Core Web Vitals.',
              en: 'Critical loading, preload, and correct use of external resources directly impact user experience and Core Web Vitals.'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m1-w2',
            title: { pt: 'Refatoração Semântica', en: 'Semantic Refactor' },
            difficulty: 'medium',
            xp: 25,
            description: { 
              pt: 'Transforme as divs genéricas em elementos semânticos apropriados.',
              en: 'Transform generic divs into appropriate semantic elements.'
            },
            initialCode: '<div class="topo">Logo</div>\n<div class="conteudo">Texto</div>',
            solution: '<header>Logo</header>\n<main>Texto</main>',
            language: 'html'
          }
        ],
        project: {
          title: { pt: 'Página Institucional Completa', en: 'Complete Institutional Page' },
          description: { pt: 'Desenvolva uma página para uma empresa fictícia focando em semântica e SEO.', en: 'Develop a page for a fictional company focusing on semantics and SEO.' },
          requirements: [
            { pt: 'Uso de <aside> para barra lateral', en: 'Use <aside> for sidebar' },
            { pt: 'Atributos ALT em todas as imagens', en: 'ALT attributes on all images' },
            { pt: 'Hierarquia de Headings correta', en: 'Correct Headings hierarchy' }
          ]
        }
      },
      {
        id: 'w-m1-w3',
        weekNumber: 3,
        objective: { pt: 'Formulários Profissionais', en: 'Professional Forms' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m1-w3',
            title: { pt: 'Inputs e Acessibilidade', en: 'Inputs & Accessibility' },
            type: 'concept',
            content: {
              pt: 'Formulários precisam de labels claros e tipos de input corretos (email, password). Isso garante acessibilidade e otimiza o teclado em dispositivos móveis.',
              en: 'Forms need clear labels and correct input types (email, password). This ensures accessibility and optimizes the keyboard on mobile devices.'
            }
          },
          {
            id: 't2-m1-w3',
            title: { pt: 'Validação e UX', en: 'Validation & UX' },
            type: 'concept',
            content: {
              pt: 'Validação nativa (required, pattern) melhora a UX. Use fieldset e legend para agrupar campos relacionados e manter a estrutura organizada.',
              en: 'Native validation (required, pattern) improves UX. Use fieldset and legend to group related fields and keep the structure organized.'
            }
          },
          {
            id: 't3-m1-w3',
            title: { pt: 'GET vs POST e Segurança', en: 'GET vs POST & Security' },
            type: 'senior-tip',
            content: {
              pt: 'Nunca envie dados sensíveis via GET. Entender como os dados viajam entre o browser e o servidor é fundamental para um desenvolvedor fullstack.',
              en: 'Never send sensitive data via GET. Understanding how data travels between the browser and the server is essential for a fullstack developer.'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m1-w3',
            title: { pt: 'Form de Cadastro', en: 'Signup Form' },
            difficulty: 'medium',
            xp: 25,
            description: { 
              pt: 'Crie um formulário com email, senha e um checkbox de termos.',
              en: 'Create a form with email, password, and a terms checkbox.'
            },
            initialCode: '<form>\n  <!-- Inputs aqui -->\n</form>',
            solution: '<form>\n  <input type="email" placeholder="Email" required>\n  <input type="password" placeholder="Senha" required>\n  <label><input type="checkbox"> Aceito os termos</label>\n  <button type="submit">Enviar</button>\n</form>',
            language: 'html'
          }
        ],
        project: {
          title: { pt: 'Tela de Autenticação Moderna', en: 'Modern Auth Screen' },
          description: { pt: 'Construa uma página de Login e Cadastro completa com UX otimizada.', en: 'Build a complete Login and Signup page with optimized UX.' },
          requirements: [
            { pt: 'Labels ligados aos IDs dos inputs', en: 'Labels linked to input IDs' },
            { pt: 'Placeholders amigáveis', en: 'Friendly placeholders' },
            { pt: 'Botão de submissão claro', en: 'Clear submit button' }
          ]
        }
      },
      {
        id: 'w-m1-w4',
        weekNumber: 4,
        objective: { pt: 'DOM + Estrutura Profissional', en: 'DOM + Professional Structure' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m1-w4',
            title: { pt: 'O que é o DOM?', en: 'What is the DOM?' },
            type: 'concept',
            content: {
              pt: 'O DOM (Document Object Model) é a representação em árvore do seu HTML. Ele permite que o JavaScript manipule estrutura, estilo e conteúdo dinamicamente.',
              en: 'The DOM (Document Object Model) is the tree representation of your HTML. It allows JavaScript to dynamically manipulate structure, style, and content.'
            }
          },
          {
            id: 't2-m1-w4',
            title: { pt: 'IDs, Classes e Data Attributes', en: 'IDs, Classes & Data Attributes' },
            type: 'concept',
            content: {
              pt: 'IDs para elementos únicos, Classes para múltiplos elementos com mesmo estilo/comportamento. Data Attributes (data-*) para guardar dados semânticos.',
              en: 'IDs for unique elements, Classes for multiple elements with the same style/behavior. Data Attributes (data-*) to store semantic data.'
            }
          },
          {
            id: 't3-m1-w4',
            title: { pt: 'Scripts: Async vs Defer', en: 'Scripts: Async vs Defer' },
            type: 'senior-tip',
            content: {
              pt: 'O carregamento de scripts bloqueia o render. Use "defer" para scripts que dependem do DOM completo e "async" para scripts independentes.',
              en: 'Script loading blocks rendering. Use "defer" for scripts that depend on the complete DOM and "async" for independent scripts.'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m1-w4',
            title: { pt: 'Componentização Estrutural', en: 'Structural Componentization' },
            difficulty: 'hard',
            xp: 25,
            description: { 
              pt: 'Estruture um Card de Dashboard usando IDs e Classes seguindo convenções profissionais.',
              en: 'Structure a Dashboard Card using IDs and Classes following professional conventions.'
            },
            initialCode: '<div class="card"></div>',
            solution: '<div class="card" id="user-stats-card">\n  <div class="card-header">Título</div>\n  <div class="card-body" data-value="100">100%</div>\n</div>',
            language: 'html'
          }
        ],
        project: {
          title: { pt: 'Dashboard Admin Structure', en: 'Admin Dashboard Structure' },
          description: { pt: 'Monte toda a estrutura do dashboard administrativo sem se preocupar com CSS ainda.', en: 'Build the entire administrative dashboard structure without worrying about CSS yet.' },
          requirements: [
            { pt: 'Menu lateral com links', en: 'Sidebar menu with links' },
            { pt: 'Área principal de conteúdo', en: 'Main content area' },
            { pt: 'Uso consistente de IDs e Classes', en: 'Consistent use of IDs and Classes' }
          ]
        }
      }
    ]
  },
  {
    id: 'm2-css',
    title: { pt: '2. CSS Masterclass', en: '2. CSS Masterclass' },
    durationWeeks: 2,
    notes: 'Layouts modernos, Design Systems e Performance Visual.',
    weeks: [
      {
        id: 'w-m2-w1',
        weekNumber: 1,
        objective: { pt: 'Layouts: Flexbox e Grid', en: 'Layouts: Flexbox & Grid' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m2-w1',
            title: { pt: 'Flexbox vs Grid', en: 'Flexbox vs Grid' },
            type: 'concept',
            content: {
              pt: 'Flexbox é para 1 dimensão (linhas OU colunas). Grid é para 2 dimensões (linhas E colunas). Use Flexbox para alinhamento interno e Grid para a estrutura macro da página.',
              en: 'Flexbox is for 1 dimension (rows OR columns). Grid is for 2 dimensions (rows AND columns). Use Flexbox for internal alignment and Grid for macro page structure.'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m2-w1',
            title: { pt: 'Centralização Perfeita', en: 'Perfect Centering' },
            difficulty: 'easy',
            xp: 50,
            description: { 
              pt: 'Use Flexbox para centralizar a <div> interna horizontal e verticalmente.',
              en: 'Use Flexbox to center the inner <div> horizontally and vertically.'
            },
            initialCode: '<div style="height: 200px; background: #27272A; display: block;">\n  <div style="background: #3B82F6; width: 50px; height: 50px;"></div>\n</div>',
            solution: '<div style="height: 200px; background: #27272A; display: flex; justify-content: center; align-items: center;">\n  <div style="background: #3B82F6; width: 50px; height: 50px;"></div>\n</div>',
            language: 'html'
          }
        ],
        project: {
          title: { pt: 'Landing Page Responsive Grid', en: 'Responsive Grid Landing Page' },
          description: { pt: 'Desenvolva uma página que se adapta de mobile para desktop usando CSS Grid.', en: 'Develop a page that adapts from mobile to desktop using CSS Grid.' },
          requirements: [
            { pt: 'Grid de 3 colunas no Desktop', en: '3 column grid on Desktop' },
            { pt: 'Coluna única no Mobile', en: 'Single column on Mobile' },
            { pt: 'Gap consistente entre elementos', en: 'Consistent gap between elements' }
          ]
        }
      }
    ]
  },
  {
    id: 'm3-python',
    title: { pt: '3. Python Logic', en: '3. Python Logic' },
    durationWeeks: 4,
    notes: 'A porta de entrada para Lógica, Automação e Backend.',
    weeks: [
      {
        id: 'w-m3-w1',
        weekNumber: 1,
        objective: { pt: 'Lógica e Estruturas de Dados', en: 'Logic and Data Structures' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m3-w1',
            title: { pt: 'Listas e Dicionários', en: 'Lists and Dictionaries' },
            type: 'concept',
            content: {
              pt: 'Listas armazenam sequências; Dicionários (Hashes) armazenam pares chave-valor. Dicionários são fundamentais para performance (busca O(1)).',
              en: 'Lists store sequences; Dictionaries (Hashes) store key-value pairs. Dictionaries are essential for performance (O(1) lookup).'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m3-w1',
            title: { pt: 'Filtro de Professores', en: 'Professor Filter' },
            difficulty: 'easy',
            xp: 80,
            description: { 
              pt: 'Crie uma lista apenas com os nomes que começam com "A".',
              en: 'Create a list with only names starting with "A".'
            },
            initialCode: 'nomes = ["Alice", "Bob", "Ana", "Carlos"]\n# Seu código aqui\nprint(resultado)\n# Esperado: ["Alice", "Ana"]',
            solution: 'nomes = ["Alice", "Bob", "Ana", "Carlos"]\nresultado = [n for n in nomes if n.startswith("A")]\nprint(resultado)',
            language: 'python'
          }
        ],
        project: {
          title: { pt: 'Task Manager CLI', en: 'Task Manager CLI' },
          description: { pt: 'Crie um gerenciador de tarefas no terminal que usa listas e loops.', en: 'Create a terminal task manager using lists and loops.' },
          requirements: [
            { pt: 'Adicionar nova tarefa', en: 'Add new task' },
            { pt: 'Listar tarefas salvas', en: 'List saved tasks' },
            { pt: 'Marcar como concluída', en: 'Mark as completed' }
          ]
        }
      }
    ]
  },
  {
    id: 'm4-typescript',
    title: { pt: '4. TypeScript Pro', en: '4. TypeScript Pro' },
    durationWeeks: 2,
    notes: 'Tipagem forte para código escalável e livre de bugs.',
    weeks: [
      {
        id: 'w-m4-w1',
        weekNumber: 1,
        objective: { pt: 'Tipagem Estática e Interfaces', en: 'Static Typing and Interfaces' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m4-w1',
            title: { pt: 'Por que TypeScript?', en: 'Why TypeScript?' },
            type: 'concept',
            content: {
              pt: 'TypeScript não é uma linguagem nova, é o JS com "armadura". Ele detecta erros em tempo de desenvolvimento. Se você tentar acessar .name de algo que pode ser nulo, o TS te avisa antes de quebrar na mão do usuário.',
              en: 'TypeScript is not a new language, it\'s JS with "armor". It detects errors during development. If you try to access .name of something that might be null, TS warns you before it breaks in the user\'s hands.'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m4-w1',
            title: { pt: 'Definindo a Interface de Usuário', en: 'Defining User Interface' },
            difficulty: 'easy',
            xp: 100,
            description: { 
              pt: 'Crie uma interface "User" com "id" (número) e "name" (string).',
              en: 'Create a "User" interface with "id" (number) and "name" (string).'
            },
            initialCode: 'interface User {\n  // Implemente aqui\n}\n\nconst dev: User = { id: 1, name: "Dev" };',
            solution: 'interface User {\n  id: number;\n  name: string;\n}',
            language: 'javascript'
          }
        ],
        project: {
          title: { pt: 'API Client Typed', en: 'Typed API Client' },
          description: { pt: 'Crie um cliente para buscar dados de uma API com tipagem rigorosa.', en: 'Create a client to fetch data from an API with strict typing.' },
          requirements: [
            { pt: 'Interfaces para todos os payloads', en: 'Interfaces for all payloads' },
            { pt: 'Tratamento de erro com try/catch', en: 'Error handling with try/catch' },
            { pt: 'Generics básicos', en: 'Basic Generics' }
          ]
        }
      }
    ]
  },
  {
    id: 'm5-react',
    title: { pt: '5. React: O Coração', en: '5. React: The Heart' },
    durationWeeks: 4,
    notes: 'Componentização, Hooks e Fluxo de Dados.',
    weeks: [
      {
        id: 'w-m5-w1',
        weekNumber: 1,
        objective: { pt: 'Componentes e State', en: 'Components and State' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m5-w1',
            title: { pt: 'O Ciclo de Vida do Render', en: 'The Render Lifecycle' },
            type: 'concept',
            content: {
              pt: 'React não atualiza o DOM toda hora. Ele cria um Virtual DOM, compara as mudanças (diffing) e só altera o necessário. State (useState) é o que dispara esse processo.',
              en: 'React doesn\'t update the DOM all the time. It creates a Virtual DOM, compares changes (diffing), and only changes what\'s necessary. State (useState) is what triggers this process.'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m5-w1',
            title: { pt: 'O Contador Clássico', en: 'The Classic Counter' },
            difficulty: 'easy',
            xp: 70,
            description: { 
              pt: 'Finalize o componente Contador para que o número aumente ao clicar no botão.',
              en: 'Finish the Counter component so the number increases when clicking the button.'
            },
            initialCode: 'import React, { useState } from "react";\n\nfunction Contador() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => {}}>Clique: {count}</button>;\n}',
            solution: 'import React, { useState } from "react";\n\nfunction Contador() {\n  const [count, setCount] = useState(0);\n  return <button onClick={() => setCount(count + 1)}>Clique: {count}</button>;\n}',
            language: 'javascript'
          }
        ],
        project: {
          title: { pt: 'SaaS Dashboard Starter', en: 'SaaS Dashboard Starter' },
          description: { pt: 'Crie a tela principal de um dashboard com componentes reutilizáveis.', en: 'Create the main screen of a dashboard with reusable components.' },
          requirements: [
            { pt: 'Uso de Props e State', en: 'Use of Props and State' },
            { pt: 'Mapeamento de listas dinâmicas', en: 'Mapping dynamic lists' },
            { pt: 'Estilização modular', en: 'Modular styling' }
          ]
        }
      }
    ]
  },
  {
    id: 'm6-javascript',
    title: { pt: '6. JavaScript Ninja', en: '6. JavaScript Ninja' },
    durationWeeks: 4,
    notes: 'Prototypes, Event Loop, Closures e JS Moderno (ES6+).',
    weeks: [
      {
        id: 'w-m6-w1',
        weekNumber: 1,
        objective: { pt: 'Assincronicidade e Promises', en: 'Asynchronicity and Promises' },
        status: 'not-started',
        completedTasks: [],
        completedTheory: [],
        dailyTasks: [],
        resources: [],
        theory: [
          {
            id: 't1-m6-w1',
            title: { pt: 'O Event Loop', en: 'The Event Loop' },
            type: 'concept',
            content: {
              pt: 'JS é single-thread. Ele só faz uma coisa por vez. O Event Loop permite que operações lentas (como buscar dados na rede) não tranquem a interface (UI).',
              en: 'JS is single-thread. It only does one thing at a time. The Event Loop allows slow operations (like fetching network data) not to freeze the interface (UI).'
            }
          }
        ],
        exercises: [
          {
            id: 'ex1-m6-w1',
            title: { pt: 'Consumindo uma API', en: 'Consuming an API' },
            difficulty: 'medium',
            xp: 120,
            description: { 
              pt: 'Escreva uma função async que busca dados de uma URL fictícia.',
              en: 'Write an async function that fetches data from a dummy URL.'
            },
            initialCode: 'async function getData() {\n  // Use fetch\n}',
            solution: 'async function getData() {\n  const res = await fetch("https://api.example.com");\n  const data = await res.json();\n  return data;\n}',
            language: 'javascript'
          }
        ],
        project: {
          title: { pt: 'Clone do Twitter (Logic)', en: 'Twitter Clone (Logic)' },
          description: { pt: 'Implemente a lógica de postagem, like e feed dinâmico.', en: 'Implement posting, like, and dynamic feed logic.' },
          requirements: [
            { pt: 'Manipulação intensiva de objetos', en: 'Intensive object manipulation' },
            { pt: 'Persistência no LocalStorage', en: 'LocalStorage persistence' },
            { pt: 'Filtros de busca em tempo real', en: 'Real-time search filters' }
          ]
        }
      }
    ]
  }
];
