import { personalStory } from "./story";

const assetPath = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const profileContent = {
  brand: {
    en: "Donald Li",
    zh: "李政琨",
    es: "Donald Li"
  },
  email: "donaldlizhengkun@outlook.com",
  contact: {
    email: "donaldlizhengkun@outlook.com",
    phone: "+86 15838133788",
    instagram: "donaldli1",
    twitter: "Oink772739o",
    linkedin: "https://www.linkedin.com/in/zhengkun-li-245bb024b/"
  },
  location: "Based in Shanghai/Los Angeles · Available for work",
  resumes: {
    english: assetPath("/resume-en.pdf"),
    chinese: assetPath("/resume.pdf")
  },
  videoUrl: assetPath("/demos/hero-bg.mp4"),
  navItems: [
    { key: "me", action: "me" },
    { key: "projects", action: "projects" },
    { key: "location", action: "location" }
  ],
  labels: {
    en: {
      statement: "Statement",
      me: "Me",
      projects: "Projects",
      contact: "Contact",
      location: "Location",
      englishResume: "English Resume",
      chineseResume: "中文简历",
      contactMe: "Contact me",
      backHome: "Back home",
      selectedProjects: "Selected Projects",
      contactDetails: "Contact",
      locationDetails: "Location",
      schools: "Schools",
      skills: "Skills"
    },
    zh: {
      statement: "个人陈述",
      me: "我",
      projects: "项目",
      contact: "联系",
      location: "位置",
      englishResume: "英文简历",
      chineseResume: "中文简历",
      contactMe: "联系我",
      backHome: "返回主页",
      selectedProjects: "精选项目",
      contactDetails: "联系方式",
      locationDetails: "位置",
      schools: "学校",
      skills: "技能"
    },
    es: {
      statement: "Declaración",
      me: "Yo",
      projects: "Proyectos",
      contact: "Contacto",
      location: "Ubicación",
      englishResume: "CV en inglés",
      chineseResume: "中文简历",
      contactMe: "Contáctame",
      backHome: "Volver",
      selectedProjects: "Proyectos",
      contactDetails: "Contacto",
      locationDetails: "Ubicación",
      schools: "Escuelas",
      skills: "Habilidades"
    }
  },
  homeAbout: {
    en: {
      eyebrow: "The person behind the projects", link: "Read my story",
      role: "Curious about people, technology, and what comes next.",
      intro: "I explore AI products through strategy, code, and design. Outside work, I like golf, new cities, and conversations that wander.",
      disciplines: [
        { title: "Product", text: "Finding the right problem, then shaping a useful experience." },
        { title: "Development", text: "Making ideas tangible through code and iteration." },
        { title: "Creative AI", text: "Exploring new ways to create with AI." }
      ]
    },
    zh: {
      eyebrow: "作品背后的我", link: "看看我的故事",
      role: "喜欢思考，也喜欢观察这个世界。",
      intro: "我在产品策略、软件开发与 AI 创作之间探索。工作之外，喜欢高尔夫、新的城市，还有和朋友漫无边际的聊天。",
      disciplines: [
        { title: "产品", text: "从真实需求出发，打磨有用的体验。" },
        { title: "开发", text: "用代码验证想法，在迭代中找到答案。" },
        { title: "AI 创作", text: "连接模型与设计，让创作多一些可能。" }
      ]
    },
    es: {
      eyebrow: "La persona detrás de los proyectos", link: "Lee mi historia",
      role: "Curioso por las personas, la tecnología y lo que viene.",
      intro: "Exploro productos de IA a través de estrategia, código y diseño. Fuera del trabajo disfruto del golf, de nuevas ciudades y de conversaciones sin rumbo.",
      disciplines: [
        { title: "Producto", text: "Encontrar el problema adecuado y crear una experiencia útil." },
        { title: "Desarrollo", text: "Hacer tangibles las ideas mediante código e iteración." },
        { title: "IA creativa", text: "Explorar nuevas formas de crear con IA." }
      ]
    }
  },
  footer: {
    en: { eyebrow: "Let's talk", title: "Let's make something", emphasis: "crazy together.", elsewhere: "Elsewhere", explore: "Explore", contact: "Get in touch", note: "Still curious. Still building." },
    zh: { eyebrow: "聊聊新想法", title: "一起把大胆的想法，", emphasis: "变成现实。", elsewhere: "在别处找到我", explore: "继续探索", contact: "保持联系", note: "保持好奇，继续创造。" },
    es: { eyebrow: "Hablemos", title: "Creemos algo", emphasis: "extraordinario juntos.", elsewhere: "En otros lugares", explore: "Explora", contact: "Ponte en contacto", note: "Siempre curioso. Siempre creando." }
  },
  hero: {
    en: {
      eyebrow: "AI Product Strategy / Software Engineering / Creative Systems",
      title: "Welcome to my world",
      statement:
        "I make complex things feel simple — but never dumb. Strategy, data, design, AI — I don't really live in one box.",
      intro: ""
    },
    zh: {
      eyebrow: "AI 产品策略 / 软件工程 / 创意系统",
      title: "欢迎来到我的世界",
      statement:
        "我擅长把复杂的事，讲得简单——却从不肤浅。",
      intro: "策略、数据、设计、AI……我从不愿被框在某一个领域里"
    },
    es: {
      eyebrow: "Estrategia de producto IA / Ingeniería / Sistemas creativos",
      title: "Bienvenido a mi mundo",
      statement:
        "Hago que lo complejo se sienta simple, pero nunca superficial.",
      intro: "Estrategia, datos, diseño, IA... no vivo dentro de una sola caja."
    }
  },
  about: personalStory,
  personalMedia: {
    golfVideo: assetPath("/me/golf.mp4"),
    golfPoster: assetPath("/me/golf-poster.jpg"),
    chapterGalleries: {
      zhengzhou: {
        layout: "landscape",
        photos: [
          { src: assetPath("/me/chapters/zhengzhou-school.jpg"), width: 2400, height: 1800, position: "50% 50%", caption: { zh: "学生时代", en: "School days", es: "Recuerdos del colegio" } }
        ]
      },
      "saint-bede": {
        photos: [
          { src: assetPath("/me/chapters/chicago-dinner.jpg"), position: "50% 50%", caption: { zh: "餐桌旁的时光", en: "Around the table", es: "Alrededor de la mesa" } },
          { src: assetPath("/me/chapters/chicago-football.jpg"), position: "50% 50%", caption: { zh: "橄榄球 · 52 号", en: "Football · No. 52", es: "Fútbol americano · N.º 52" } },
          { src: assetPath("/me/chapters/chicago-basketball.jpg"), position: "50% 50%", caption: { zh: "篮球 · 15 号", en: "Basketball · No. 15", es: "Baloncesto · N.º 15" } }
        ]
      },
      london: {
        photos: [
          { src: assetPath("/me/chapters/london-canary-wharf.jpg"), position: "50% 50%", caption: { zh: "Canary Wharf", en: "Canary Wharf", es: "Canary Wharf" } }
        ]
      },
      pittsburgh: {
        photos: [
          {
            src: assetPath("/me/chapters/pittsburgh-summer.jpg"),
            width: 1800,
            height: 2400,
            position: "50% 50%",
            caption: { zh: "匹兹堡的夏天", en: "Summer in Pittsburgh", es: "Verano en Pittsburgh" }
          }
        ]
      },
      "shanghai-beijing": {
        layout: "landscape",
        photos: [
          { src: assetPath("/me/chapters/shanghai-beijing-portrait.jpg"), width: 2400, height: 1600, position: "50% 50%", caption: { zh: "冬日散步", en: "A winter walk", es: "Un paseo de invierno" } },
          { src: assetPath("/me/chapters/shanghai-beijing-city.jpg"), width: 2400, height: 1600, position: "50% 50%", caption: { zh: "城市一角", en: "A corner of the city", es: "Un rincón de la ciudad" } }
        ]
      },
      "new-york": {
        title: { zh: "毕业典礼", en: "Graduation", es: "Graduación" },
        photos: [
          { src: assetPath("/me/chapters/nyu-ceremony.jpg"), position: "50% 50%", caption: { zh: "NYU 毕业典礼", en: "NYU graduation ceremony", es: "Ceremonia de graduación de NYU" } },
          { src: assetPath("/me/graduation.jpg"), position: "57% 44%", caption: { zh: "喷泉前的毕业照", en: "Graduation by the fountain", es: "Graduación junto a la fuente" } },
          { src: assetPath("/me/nyu.jpg"), position: "50% 42%", caption: { zh: "NYU 校园旁的毕业照", en: "A graduation portrait at NYU", es: "Un retrato de graduación en NYU" } },
          { src: assetPath("/me/classroom.jpg"), position: "50% 44%", caption: { zh: "教室里的毕业照", en: "Graduation in the classroom", es: "Graduación en el aula" } }
        ]
      }
    },
    heroPhotos: [
      { src: assetPath("/me/coast.jpg"), position: "62% 45%", caption: { en: "Chasing the last light", zh: "追着日落的光", es: "La última luz del día" } }
    ],
    beyondPhotos: [
      { src: assetPath("/me/cafe.jpg"), position: "50% 48%", caption: { en: "A slow afternoon", zh: "慢下来的午后", es: "Una tarde sin prisa" } },
      { src: assetPath("/me/museum.jpg"), position: "50% 50%", caption: { en: "A different perspective", zh: "换个视角", es: "Otra perspectiva" } },
      { src: assetPath("/me/details.jpg"), position: "50% 50%", caption: { en: "It's in the details", zh: "细节里的自己", es: "Está en los detalles" } },
      { src: assetPath("/me/beyond-work/sydney.jpg"), position: "50% 50%", caption: { en: "An evening in Sydney", zh: "悉尼的傍晚", es: "Una tarde en Sídney" } },
      { src: assetPath("/me/beyond-work/hardware.jpg"), position: "50% 62%", caption: { en: "5080!", zh: "5080!", es: "5080!" } },
      { src: assetPath("/me/beyond-work/concert.jpg"), position: "50% 50%", caption: { en: "Wunna by Gunna", zh: "Wunna by Gunna", es: "Wunna by Gunna" } }
    ]
  },
  mePage: {
    en: { eyebrow: "A little more me", note: "Shot on I-5", filmEyebrow: "Away from the screen", filmTitle: "A different kind of focus.", filmNote: "A moment on the course", galleryEyebrow: "Life, in a few frames", galleryTitle: "Collected along the way.", galleryHint: "Tap a photograph to take a closer look.", openPhoto: "View photo", closePhoto: "Close photo", previousPhoto: "Previous photo", nextPhoto: "Next photo", pause: "Pause video", play: "Play video", mute: "Mute video", unmute: "Turn sound on" },
    zh: { eyebrow: "工作之外的我", note: "Shot on I-5", filmEyebrow: "暂时离开屏幕", filmTitle: "专注，也有另一种模样。", filmNote: "球场上的一个瞬间", galleryEyebrow: "生活的几个切片", galleryTitle: "一路走来，收集片刻。", galleryHint: "点开照片，看看画面里的细节。", openPhoto: "查看照片", closePhoto: "关闭照片", previousPhoto: "上一张照片", nextPhoto: "下一张照片", pause: "暂停视频", play: "播放视频", mute: "关闭声音", unmute: "开启声音" },
    es: { eyebrow: "Un poco más de mí", note: "Shot on I-5", filmEyebrow: "Lejos de la pantalla", filmTitle: "Otra forma de concentrarse.", filmNote: "Un momento en el campo", galleryEyebrow: "La vida en unas imágenes", galleryTitle: "Momentos del camino.", galleryHint: "Toca una foto para verla de cerca.", openPhoto: "Ver foto", closePhoto: "Cerrar foto", previousPhoto: "Foto anterior", nextPhoto: "Foto siguiente", pause: "Pausar video", play: "Reproducir video", mute: "Silenciar video", unmute: "Activar sonido" }
  },
  skills: {
    en: [
      "SDE coding",
      "Data platform",
      "Front-end design",
      "Deliverable AIGC content",
      "UI/UX design"
    ],
    zh: ["软件工程开发", "数据中台", "前端设计", "可交付级 AIGC 内容", "UI/UX 设计"],
    es: ["Desarrollo SDE", "Plataforma de datos", "Diseño front-end", "AIGC entregable", "Diseño UI/UX"]
  },
  schools: [
    {
      shortName: "NYU",
      name: {
        en: "New York University",
        zh: "纽约大学",
        es: "New York University"
      },
      program: {
        en: "Data Science & Business Analytics",
        zh: "数据科学与商业分析",
        es: "Ciencia de datos y analítica de negocio"
      },
      logoSrc: assetPath("/logos/nyu.webp")
    },
    {
      shortName: "USC",
      name: {
        en: "University of Southern California",
        zh: "南加州大学",
        es: "University of Southern California"
      },
      program: {
        en: "Integrated Design, Business & Technology",
        zh: "整合设计、商业与技术",
        es: "Diseño integrado, negocio y tecnología"
      },
      logoSrc: assetPath("/logos/usc.png")
    }
  ],
  projectsPage: {
    en: { title: "Ideas, made real.", intro: "A selection of AI products and creative tools I've helped shape." },
    zh: { title: "把想法，变成现实。", intro: "一些关于 AI 产品和创作工具的探索。" },
    es: { title: "Ideas hechas realidad.", intro: "Una selección de productos de IA y herramientas creativas." }
  },
  projects: [
    {
      title: {
        en: "JoyAI",
        zh: "JoyAI",
        es: "JoyAI"
      },
      eyebrow: {
        en: "All-in-one AIGC creative studio",
        zh: "万能 AIGC 创意工坊",
        es: "Estudio creativo de IA generativa"
      },
      url: "https://joyai.com/",
      demoVideo: assetPath("/demos/joyai.mp4"),
      posterImage: assetPath("/projects/joyai.png"),
      description: {
        en: "An all-in-one creative studio for AI images, video, and visual storytelling.",
        zh: "一站式 AI 创作平台，让灵感变成图像和视频。",
        es: "Un estudio creativo de IA para imágenes, vídeo e historias visuales."
      }
    },
    {
      title: {
        en: "Matrix",
        zh: "Matrix",
        es: "Matrix"
      },
      eyebrow: {
        en: "Agent-to-agent workspace",
        zh: "Agent to Agent 工作空间",
        es: "Workspace agent-to-agent"
      },
      url: "https://matrix.build/",
      demoVideo: assetPath("/demos/matrix-marketplace.mp4"),
      description: {
        en: "An agent workspace for building and running an AI-native company.",
        zh: "用 Agent 协作，把想法变成一家 AI 原生公司。",
        es: "Un espacio de agentes para crear y gestionar una empresa nativa de IA."
      }
    },
    {
      title: {
        en: "Flowith",
        zh: "Flowith",
        es: "Flowith"
      },
      eyebrow: {
        en: "AI canvas for deliverable work",
        zh: "可交付级 AI 画布",
        es: "Canvas de IA para trabajo entregable"
      },
      url: "https://flowith.io/home/",
      demoVideo: assetPath("/demos/flowith-1080p.mp4"),
      homeMedia: {
        demoVideo: assetPath("/demos/flowith-home.mp4"),
        posterImage: assetPath("/demos/flowith-home-poster.jpg")
      },
      description: {
        en: "An AI canvas for research, creation, and coding in one workflow.",
        zh: "在同一张 AI 画布里，完成研究、创作与编码。",
        es: "Un lienzo de IA para investigar, crear y programar en un mismo flujo."
      }
    },
    {
      title: {
        en: "Viba",
        zh: "Viba",
        es: "Viba"
      },
      eyebrow: {
        en: "AI fashion try-on tool",
        zh: "时尚 AI 试穿工具",
        es: "Herramienta de moda con IA"
      },
      url: "https://www.instagram.com/viba_me/",
      demoVideo: assetPath("/demos/viba-showcase.mp4"),
      posterImage: assetPath("/demos/viba-showcase-poster.jpg"),
      description: {
        en: "Explore styles and try on new looks with AI.",
        zh: "用 AI 试穿不同风格，找到更多面的自己。",
        es: "Explora estilos y pruébate nuevos looks con IA."
      }
    }
  ]
};
