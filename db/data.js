const works = [
    {
        id: 1,
        slug: "tuttocialde",
        title: "Tuttocialde",
        type: "website",
        description: "Restyling dello shop nopCommerce multimarca, con un catalogo articolato e un’esperienza d’acquisto pensata per facilitare la navigazione tra categorie e marche. Ho riprogettato UX/UI e sviluppato il front-end responsive in HTML, CSS e JS, integrandolo nelle view Razor del tema.",
        url_text: "www.tuttocialde.it",
        url: "https://www.tuttocialde.it",
        position: 0,
        year_start: 2024,
        year_end: 2024
    },
    {
        id: 2,
        slug: "caffe-agostani",
        title: "Caffè Agostani",
        type: "website",
        description: "Progettazione e sviluppo di uno shop nopCommerce dedicato al singolo brand. Ho definito un’esperienza d’acquisto coerente con l’identità visiva di Caffè Agostani e realizzato l’interfaccia responsive in HTML, CSS e JS, integrandola nei template del tema.",
        url_text: "www.caffeagostani.com",
        url: "https://www.caffeagostani.com",
        position: 0,
        year_start: 2025,
        year_end: 2025
    },
    {
        id: 3,
        slug: "cialda-mia",
        title: "Cialda Mia",
        type: "website",
        description: "Restyling dello shop nopCommerce, con interventi sull’interfaccia e sul percorso d’acquisto per rendere la navigazione più chiara e funzionale. Ho sviluppato il front-end responsive in HTML, CSS e JS e l’ho integrato nei template del tema.",
        url_text: "www.cialdamia.it",
        url: "https://www.cialdamia.it",
        position: 0,
        year_start: 2025,
        year_end: 2025
    },
    {
        id: 4,
        slug: "run-club",
        title: "Run Club",
        type: "website",
        description: "Web app full-stack realizzata come progetto finale del corso Boolean, con front-end in React e back-end in Laravel. Ho implementato la comunicazione tramite API REST, l’autenticazione con Sanctum e la struttura dei dati in MySQL, definendo modelli e relazioni con Eloquent e organizzando gli endpoint secondo il pattern MVC.",
        url_text: "Repo on GitHub",
        url: "https://github.com/odon-airoldi/run-club-api",
        position: 0,
        year_start: 2026,
        year_end: 2026
    },
    {
        id: 5,
        slug: "geomont",
        title: "Geomont",
        type: "website",
        description: "Sito WordPress con tema personalizzato. Ho convertito il progetto grafico in template WordPress e sviluppato in JavaScript una griglia dinamica per disporre i contenuti in modo flessibile e coerente con il design.",
        url_text: "www.geomont.com",
        url: "https://www.geomont.com",
        position: 0,
        year_start: 2021,
        year_end: 2021
    },
    {
        id: 6,
        slug: "essense-magazine",
        title: "Essense Magazine",
        type: "website",
        description: "Magazine online realizzato su WordPress con tema personalizzato. Ho sviluppato i template per articoli, categorie e archivi e configurato con ACF campi personalizzati per comporre articoli modulari con testi e gallery.",
        url_text: "www.essense-magazine.com",
        url: "https://essense-magazine.com",
        position: 0,
        year_start: 2021,
        year_end: 2021
    },
    // {
    //     id: 7,
    //     slug: "studio-lops",
    //     title: "Studio Lops",
    //     type: "website",
    //     description: "Sito per uno studio fotografico su WordPress. Ho sviluppato template dedicati alla presentazione di gallerie e contenuti visivi, con layout responsive e gestione delle immagini integrata nel CMS.",
    //     url_text: "www.studiofotograficolops.it",
    //     url: "https://www.studiofotograficolops.it",
    //     position: 0,
    //     year_start: 2025,
    //     year_end: 2025
    // },
    {
        id: 7,
        slug: "swiss-rd-sa",
        title: "Swiss R&D SA",
        type: "website",
        description: "Sito corporate sviluppato su misura. Ho tradotto il progetto grafico in pagine PHP modulari, realizzando template aderenti al design e un layout responsive per mantenere leggibilità e coerenza visiva sui diversi dispositivi.",
        url_text: "www.swiss-redsa.ch",
        url: "https://swiss-redsa.ch",
        position: 0,
        year_start: 2021,
        year_end: 2021
    },
    {
        id: 11,
        slug: "tenuta-casa-virginia",
        title: "Tenuta Casa Virginia",
        type: "graphic",
        description: null,
        url: null,
        url_text: null,
        position: 0,
        year_start: null,
        year_end: null,
        images: [
            "/images/odon-airoldi-tenuta-casa-virginia-01.webp",
            "/images/odon-airoldi-tenuta-casa-virginia-02.webp",
            "/images/odon-airoldi-tenuta-casa-virginia-03.webp",
            "/images/odon-airoldi-tenuta-casa-virginia-04.webp",
            "/images/odon-airoldi-tenuta-casa-virginia-05.webp",
            "/images/odon-airoldi-tenuta-casa-virginia-06.webp"
        ]
    },
    {
        id: 12,
        slug: "le-corne",
        title: "Le Corne",
        type: "graphic",
        description: null,
        url: null,
        url_text: null,
        position: 0,
        year_start: null,
        year_end: null,
        images: [
            "/images/odon-airoldi-le-corne-01.webp",
            "/images/odon-airoldi-le-corne-02.webp",
            "/images/odon-airoldi-le-corne-03.webp",
            "/images/odon-airoldi-le-corne-04.webp",
            "/images/odon-airoldi-le-corne-05.webp"
        ]
    },
    {
        id: 13,
        slug: "nove-lune",
        title: "Nove Lune",
        type: "graphic",
        description: null,
        url: null,
        url_text: null,
        position: 0,
        year_start: null,
        year_end: null,
        images: [
            "/images/odon-airoldi-nove-lune-01.webp",
            "/images/odon-airoldi-nove-lune-02.webp",
            "/images/odon-airoldi-nove-lune-03.webp",
            "/images/odon-airoldi-nove-lune-04.webp",
            "/images/odon-airoldi-nove-lune-05.webp",
            "/images/odon-airoldi-nove-lune-06.webp"
        ]
    },
    {
        id: 14,
        slug: "eb-arredamenti",
        title: "EB Arredamenti",
        type: "graphic",
        description: null,
        url: null,
        url_text: null,
        position: 0,
        year_start: null,
        year_end: null,
        images: [
            "/images/odon-airoldi-eb-arredamenti-01.webp",
            "/images/odon-airoldi-eb-arredamenti-02.webp",
            "/images/odon-airoldi-eb-arredamenti-03.webp",
            "/images/odon-airoldi-eb-arredamenti-04.webp"
        ]
    },
    {
        id: 15,
        slug: "formenti",
        title: "Formenti MR",
        type: "graphic",
        description: null,
        url: null,
        url_text: null,
        position: 0,
        year_start: null,
        year_end: null,
        images: [
            "/images/odon-airoldi-formenti-01.webp",
            "/images/odon-airoldi-formenti-02.webp",
            "/images/odon-airoldi-formenti-03.webp",
            "/images/odon-airoldi-formenti-04.webp",
            "/images/odon-airoldi-formenti-05.webp"
        ]
    },
    {
        id: 16,
        slug: "jval",
        title: "J-Val",
        type: "graphic",
        description: null,
        url: null,
        url_text: null,
        position: 0,
        year_start: null,
        year_end: null,
        images: [
            "/images/odon-airoldi-jval-01.webp",
            "/images/odon-airoldi-jval-02.webp",
            "/images/odon-airoldi-jval-03.webp",
            "/images/odon-airoldi-jval-04.webp",
            "/images/odon-airoldi-jval-05.webp",
            "/images/odon-airoldi-jval-06.webp"
        ]
    },
    {
        id: 17,
        slug: "mgs",
        title: "Mgs Thermal",
        type: "graphic",
        description: null,
        url: null,
        url_text: null,
        position: 0,
        year_start: null,
        year_end: null,
        images: [
            "/images/odon-airoldi-mgs-01.webp",
            "/images/odon-airoldi-mgs-02.webp",
            "/images/odon-airoldi-mgs-03.webp",
            "/images/odon-airoldi-mgs-04.webp"
        ]
    }
]

const stack = [
    {
        id: 1,
        type: "front-end",
        title: "HTML"
    },
    {
        id: 2,
        type: "front-end",
        title: "CSS"
    },
    {
        id: 3,
        type: "front-end",
        title: "JavaScript"
    },
    {
        id: 4,
        type: "front-end",
        title: "React"
    },
    {
        id: 5,
        type: "front-end",
        title: "Tailwind"
    },
    {
        id: 6,
        type: "front-end",
        title: "Bootstrap"
    },
    {
        id: 7,
        type: "front-end",
        title: "Vite"
    },
    {
        id: 8,
        type: "back-end",
        title: "Node"
    },
    {
        id: 9,
        type: "back-end",
        title: "Express"
    },
    {
        id: 10,
        type: "back-end",
        title: "PHP"
    },
    {
        id: 11,
        type: "back-end",
        title: "Laravel"
    },
    {
        id: 12,
        type: "back-end",
        title: "REST API"
    },
    {
        id: 13,
        type: "database",
        title: "MySQL"
    },
    {
        id: 14,
        type: "database",
        title: "SQLite"
    },
    {
        id: 15,
        type: "CMS",
        title: "WordPress"
    },
    {
        id: 16,
        type: "CMS",
        title: "WooCommerce"
    },
    {
        id: 17,
        type: "CMS",
        title: "nopCommerce"
    },
    {
        id: 18,
        type: "tool",
        title: "Git"
    },
    {
        id: 19,
        type: "tool",
        title: "GitHub"
    },
    {
        id: 20,
        type: "tool",
        title: "npm"
    },
    {
        id: 21,
        type: "tool",
        title: "FTP"
    },
    {
        id: 22,
        type: "design",
        title: "Illustrator"
    },
    {
        id: 23,
        type: "design",
        title: "InDesign"
    },
    {
        id: 24,
        type: "design",
        title: "Photoshop"
    }
]

const experience = [
    {
        id: 1,
        organization: "Tuttocialde",
        roles: ["Front-end developer", "Graphic designer"],
        description: "Ho sviluppato e mantenuto il front-end degli e-commerce Tuttocialde, Caffè Agostani e Cialda Mia, occupandomi degli aggiornamenti di cataloghi e promozioni. Ho realizzato i template per le dem promozionali e curato materiali di comunicazione, packaging e identità visiva dei marchi. Come unico referente interno per queste attività, ho gestito il lavoro in autonomia, coordinando esigenze digitali e grafiche.",
        location: "Molteno",
        year_start: 2022,
        year_end: 2025
    },
    {
        id: 2,
        organization: "Studiolabo",
        roles: ["Front-end developer"],
        description: "Ho sviluppato in front-end le interfacce progettate dal designer interno e contribuito alla manutenzione e all’evoluzione di siti ad alto traffico, tra cui Fuorisalone e Policlinico di Milano. Ho collaborato con sviluppatori senior su repository condivise, utilizzando Git per il versionamento del codice. L’esperienza mi ha permesso di consolidare le pratiche di sviluppo in team e l’utilizzo di framework CSS e JavaScript.",
        location: "Milano",
        year_start: 2020,
        year_end: 2022
    },
    {
        id: 3,
        organization: "Ardesia Studio",
        roles: ["Graphic designer", "Web developer"],
        description: "Ho realizzato progetti di comunicazione visiva, con particolare attenzione a branding e packaging, seguendo il confronto con i clienti, le revisioni e la preparazione dei materiali per la stampa. Ho inoltre progettato e sviluppato siti WordPress, gestendo le attività dalla definizione del progetto alla realizzazione. Ho maturato esperienza trasversale tra sviluppo web, organizzazione del lavoro e gestione delle richieste del cliente.",
        location: "Bergamo",
        year_start: 2014,
        year_end: 2019
    },
    {
        id: 4,
        organization: "Office Milano",
        roles: ["Graphic designer"],
        description: "Ho supportato la realizzazione di progetti grafici, occupandomi dell’adattamento di layout, della preparazione di materiali per la stampa e della creazione di illustrazioni vettoriali.",
        location: "Milano",
        year_start: 2012,
        year_end: 2012
    },
    {
        id: 5,
        organization: "Oikos",
        roles: ["Graphic designer"],
        description: "Ho collaborato alla produzione di materiali grafici e fotografici per la comunicazione dei prodotti, preparando contenuti visivi e supportando l’allestimento dei set fotografici.",
        location: "Monza",
        year_start: 2011,
        year_end: 2011
    },
]

const education = [
    {
        id: 1,
        organization: "Boolean",
        focus: "Web Development",
        description: "Tech academy",
        location: "Online",
        year_start: 2026,
        year_end: 2026
    },
    {
        id: 2,
        organization: "Isgmd",
        focus: "Graphic Design",
        description: "Design academy",
        location: "Lecco",
        year_start: 2010,
        year_end: 2012
    },
    {
        id: 3,
        organization: "Brera",
        focus: "Scultura",
        description: "Accademia di belle arti",
        location: "Milano",
        year_start: 2007,
        year_end: 2009
    },
    // {
    //     id: 4,
    //     organization: "Liceo Artistico",
    //     focus: "Architettura",
    //     location: "Lecco",
    //     year_start: 2002,
    //     year_end: 2006
    // },
]

export { works, stack, experience, education }
