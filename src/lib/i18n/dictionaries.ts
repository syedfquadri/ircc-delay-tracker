import { type Locale } from "./locales";

export { supportedLocales } from "./locales";
export type { Locale } from "./locales";

export const applicationTypeCodes = [
  "express_entry",
  "non_express_entry"
] as const;

export const residenceTypeCodes = ["inland", "outland", "unknown"] as const;

export const stageCodes = [
  "aor",
  "medical",
  "biometrics",
  "eligibility",
  "security_cv",
  "portal_ppr",
  "copr",
  "completed"
] as const;

export const securityCvStatusCodes = [
  "not_started",
  "cv_requested",
  "additional_verification",
  "enhanced_security",
  "security_screening",
  "unknown"
] as const;

export const moderationStatusCodes = [
  "active",
  "flagged",
  "hidden",
  "deleted"
] as const;

export const validationErrorCodes = [
  "invalid_field",
  "sensitive_field",
  "future_date",
  "date_before_aor"
] as const;

type ApplicationTypeCode = (typeof applicationTypeCodes)[number];
type ResidenceTypeCode = (typeof residenceTypeCodes)[number];
type StageCode = (typeof stageCodes)[number];
type SecurityCvStatusCode = (typeof securityCvStatusCodes)[number];
type ModerationStatusCode = (typeof moderationStatusCodes)[number];
type ValidationErrorCode = (typeof validationErrorCodes)[number];

type HeroScopeItem = {
  term: string;
  description: string;
};

export type I18nDictionary = {
  metadata: {
    title: string;
    description: string;
  };
  common: {
    appName: string;
    days: string;
    emptyValue: string;
    languageSwitcher: string;
    languages: Record<Locale, string>;
    nav: {
      ariaLabel: string;
      insights: string;
      myCases: string;
      admin: string;
    };
    actions: {
      delete: string;
      flag: string;
      hide: string;
      markComplete: string;
      restore: string;
      signIn: string;
      submit: string;
    };
    labels: {
      alias: string;
      applicationType: string;
      aorDate: string;
      completedDate: string;
      countryOfResidence: string;
      currentStage: string;
      email: string;
      lastIrccUpdateDate: string;
      moderationStatus: string;
      privateNote: string;
      residenceType: string;
      securityCvStartDate: string;
      securityCvStatus: string;
      stream: string;
      visaOffice: string;
    };
  };
  home: {
    eyebrow: string;
    title: string;
    lede: string;
    submitCase: string;
    signInWithGoogle: string;
    scopeAria: string;
    scopeTitle: string;
    scopeItems: HeroScopeItem[];
    metricsAria: string;
    trackedCases: string;
    trackedCasesNote: string;
    medianSinceAor: string;
    medianSinceAorNote: string;
    securityCvMedian: string;
    securityCvMedianNote: string;
    focusedEyebrow: string;
    positioning: {
      headline: string;
      primaryAudience: string;
      summary: string;
      differentiators: string[];
      publicPromises: string[];
    };
    promisesAria: string;
    chartApplicationType: string;
    chartCurrentStage: string;
    moreRecordsTitle: string;
    moreRecordsMessage: string;
    notice: string;
  };
  login: {
    eyebrow: string;
    title: string;
    lede: string;
    continueWithGoogle: string;
    envError: string;
    supabaseNotice: string;
  };
  cases: {
    supabaseTitle: string;
    supabaseMessage: string;
    signInTitle: string;
    signInMessage: string;
    eyebrow: string;
    title: string;
    publicInsights: string;
    addCase: string;
    submittedCases: string;
    noCases: string;
    caseSummarySeparator: string;
  };
  caseForm: {
    scopeTitle: string;
    scopeDescription: string;
    streamPlaceholder: string;
    privateNotePlaceholder: string;
    beforeSubmitting: string;
    privacyItems: string[];
    saving: string;
    submit: string;
  };
  admin: {
    signInTitle: string;
    signInMessage: string;
    accessTitle: string;
    accessMessage: string;
    eyebrow: string;
    title: string;
    focusTitle: string;
    focusDescription: string;
    noCases: string;
    noAlias: string;
    noEmail: string;
  };
  enums: {
    applicationType: Record<ApplicationTypeCode, string>;
    residenceType: Record<ResidenceTypeCode, string>;
    stage: Record<StageCode, string>;
    securityCvStatus: Record<SecurityCvStatusCode, string>;
    moderationStatus: Record<ModerationStatusCode, string>;
  };
  validation: {
    errors: Record<ValidationErrorCode, string>;
  };
  messages: {
    actions: {
      checkFields: string;
      caseCreated: string;
      caseSaveFailed: string;
      signInRequired: string;
      supabaseNotConfigured: string;
      turnstileRequired: string;
      turnstileFailed: string;
    };
  };
};

export const dictionaries = {
  en: {
    metadata: {
      title: "IRCC Delay Tracker",
      description:
        "Free, open-source, privacy-first community tracking for IRCC PR cases stuck in verification."
    },
    common: {
      appName: "IRCC Delay Tracker",
      days: "days",
      emptyValue: "-",
      languageSwitcher: "Language",
      languages: {
        en: "English",
        fr: "Canadian French",
        zh: "Simplified Chinese"
      },
      nav: {
        ariaLabel: "Primary navigation",
        insights: "Insights",
        myCases: "My cases",
        admin: "Admin"
      },
      actions: {
        delete: "Delete",
        flag: "Flag",
        hide: "Hide",
        markComplete: "Mark complete",
        restore: "Restore",
        signIn: "Sign in",
        submit: "Submit"
      },
      labels: {
        alias: "Alias",
        applicationType: "Application type",
        aorDate: "AOR date",
        completedDate: "Completed date",
        countryOfResidence: "Country of residence",
        currentStage: "Current stage",
        email: "Email",
        lastIrccUpdateDate: "Last IRCC update",
        moderationStatus: "Status",
        privateNote: "Private note",
        residenceType: "Residence type",
        securityCvStartDate: "Security/CV start date",
        securityCvStatus: "Security/CV status",
        stream: "Stream/category",
        visaOffice: "Visa office"
      }
    },
    home: {
      eyebrow: "Free, open-source community tracker",
      title: "Privacy-first insight for PR cases stuck in verification",
      lede:
        "Compare self-reported timelines for CV, additional verification, enhanced security, PNP, and related PR delays. Public pages show aggregate insights; member timeline details stay login-gated.",
      submitCase: "Submit your case",
      signInWithGoogle: "Sign in with Google",
      scopeAria: "Tracker scope",
      scopeTitle: "Community dataset scope",
      scopeItems: [
        {
          term: "Focus",
          description: "PR verification delays, not broad IRCC wait-time lookup"
        },
        {
          term: "Public data",
          description: "Aggregate charts only, with privacy thresholds"
        },
        {
          term: "Quality",
          description: "Security-conscious auth, audit logs, and admin moderation"
        }
      ],
      metricsAria: "Public aggregate summary",
      trackedCases: "Tracked cases",
      trackedCasesNote: "Only active, moderated records count",
      medianSinceAor: "Median since AOR",
      medianSinceAorNote: "Shown after privacy threshold is met",
      securityCvMedian: "Security/CV median",
      securityCvMedianNote: "Calculated from known security/CV start dates",
      focusedEyebrow: "Focused tracker",
      positioning: {
        headline: "Delayed PR verification tracker",
        primaryAudience:
          "For Express Entry, PNP, and non-Express Entry PR applicants stuck around CV, additional verification, or enhanced security.",
        summary:
          "A free, open-source community dataset for hard-to-see verification delays, built from self-reported timelines and privacy-first moderation.",
        differentiators: [
          "Self-reported timelines from people in the same delayed verification situation",
          "Aggregate public insight with login-gated member timeline detail",
          "Not official processing-time tables or a general immigration news app",
          "Security-conscious moderation and audit trails to keep the dataset credible"
        ],
        publicPromises: [
          "Public pages stay aggregate-only; member timelines are login-gated",
          "Minimum-count thresholds before filtered stats appear",
          "No UCI, application number, passport details, DOB, address, or documents"
        ]
      },
      promisesAria: "Privacy promises",
      chartApplicationType: "By application type",
      chartCurrentStage: "By current stage",
      moreRecordsTitle: "More records needed",
      moreRecordsMessage:
        "Detailed charts appear once enough people submit cases to protect anonymity.",
      notice:
        "This free, open-source site is not affiliated with IRCC, does not provide legal or immigration advice, and is not a replacement for official processing times. Do not submit UCI, application number, passport details, date of birth, address, full legal name, or uploaded documents."
    },
    login: {
      eyebrow: "Login required to submit",
      title: "Sign in to manage your timeline",
      lede:
        "Google sign-in helps reduce spam while keeping public insights anonymous. Your email is visible only to admins for moderation.",
      continueWithGoogle: "Continue with Google",
      envError: "Supabase environment variables are not configured yet.",
      supabaseNotice:
        "Supabase is not configured yet. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` to enable Google login."
    },
    cases: {
      supabaseTitle: "Supabase is not configured",
      supabaseMessage:
        "Add Supabase environment variables before using login and submissions.",
      signInTitle: "Sign in to submit a case",
      signInMessage:
        "Submissions require Google login so admins can moderate abuse while public stats stay anonymous.",
      eyebrow: "My cases",
      title: "Submit and maintain your timelines",
      publicInsights: "Public insights",
      addCase: "Add a case",
      submittedCases: "Your submitted cases",
      noCases: "No cases submitted yet.",
      caseSummarySeparator: "AOR"
    },
    caseForm: {
      scopeTitle: "Use this for delayed PR verification cases.",
      scopeDescription:
        "Submit when the case is around CV, additional verification, enhanced security, or related background/security review. This is not a general official processing-time calculator.",
      streamPlaceholder: "CEC, PNP, QSW, family...",
      privateNotePlaceholder:
        "Visible only to you and admins. Do not include UCI, application number, passport details, DOB, address, or full legal name.",
      beforeSubmitting: "Before submitting",
      privacyItems: [
        "Use dates and broad timeline details only.",
        "Do not enter UCI, application number, passport details, DOB, address, full legal name, or documents.",
        "Public pages show aggregate stats only, not your alias or row-level timeline."
      ],
      saving: "Saving...",
      submit: "Submit case"
    },
    admin: {
      signInTitle: "Admin sign-in required",
      signInMessage: "Moderation tools are available only to admin accounts.",
      accessTitle: "Admin access required",
      accessMessage:
        "Your account is signed in, but it is not assigned the admin role.",
      eyebrow: "Moderation",
      title: "Review submitted cases",
      focusTitle: "Moderation focus",
      focusDescription:
        "Keep rows that match delayed PR verification tracking. Flag broad processing-time entries, duplicates, spam, sensitive identifiers, and notes that could expose a person publicly if mishandled.",
      noCases: "No submitted cases are available.",
      noAlias: "No alias",
      noEmail: "No email"
    },
    enums: {
      applicationType: {
        express_entry: "Express Entry",
        non_express_entry: "Non-Express Entry"
      },
      residenceType: {
        inland: "Inland",
        outland: "Outland",
        unknown: "Unknown"
      },
      stage: {
        aor: "AOR only",
        medical: "Medical",
        biometrics: "Biometrics",
        eligibility: "Eligibility",
        security_cv: "Security / CV",
        portal_ppr: "Portal / PPR",
        copr: "COPR",
        completed: "Completed"
      },
      securityCvStatus: {
        not_started: "Not started",
        cv_requested: "CV requested",
        additional_verification: "Additional verification",
        enhanced_security: "Enhanced security",
        security_screening: "Security screening",
        unknown: "Unknown"
      },
      moderationStatus: {
        active: "Active",
        flagged: "Flagged",
        hidden: "Hidden",
        deleted: "Deleted"
      }
    },
    validation: {
      errors: {
        invalid_field: "Check this field and try again.",
        sensitive_field:
          "Do not submit personal IRCC identifiers or documents.",
        future_date: "Dates cannot be in the future.",
        date_before_aor: "This date cannot be before the AOR date."
      }
    },
    messages: {
      actions: {
        checkFields: "Check the highlighted fields.",
        caseCreated:
          "Case submitted. Public insights update only as aggregate data.",
        caseSaveFailed: "Case could not be saved. Please retry.",
        signInRequired: "Sign in before submitting a case.",
        supabaseNotConfigured: "Supabase is not configured yet.",
        turnstileRequired: "Security check is required. Please retry.",
        turnstileFailed: "Security check failed. Please retry."
      }
    }
  },
  fr: {
    metadata: {
      title: "Suivi des délais d'IRCC",
      description:
        "Suivi communautaire gratuit, à code source ouvert et axé sur la confidentialité pour les demandes de RP bloquées en vérification."
    },
    common: {
      appName: "Suivi des délais d'IRCC",
      days: "jours",
      emptyValue: "-",
      languageSwitcher: "Langue",
      languages: {
        en: "anglais",
        fr: "français canadien",
        zh: "chinois simplifié"
      },
      nav: {
        ariaLabel: "Navigation principale",
        insights: "Aperçu",
        myCases: "Mes dossiers",
        admin: "Admin"
      },
      actions: {
        delete: "Supprimer",
        flag: "Signaler",
        hide: "Masquer",
        markComplete: "Marquer comme terminé",
        restore: "Restaurer",
        signIn: "Se connecter",
        submit: "Soumettre"
      },
      labels: {
        alias: "Alias",
        applicationType: "Type de demande",
        aorDate: "Date de l'AR",
        completedDate: "Date de fin",
        countryOfResidence: "Pays de résidence",
        currentStage: "Étape actuelle",
        email: "Courriel",
        lastIrccUpdateDate: "Dernière mise à jour d'IRCC",
        moderationStatus: "État",
        privateNote: "Note privée",
        residenceType: "Lieu de résidence",
        securityCvStartDate: "Début sécurité/CV",
        securityCvStatus: "État sécurité/CV",
        stream: "Volet/catégorie",
        visaOffice: "Bureau des visas"
      }
    },
    home: {
      eyebrow: "Outil communautaire gratuit et à code source ouvert",
      title: "Aperçu axé sur la confidentialité pour les demandes de RP bloquées en vérification",
      lede:
        "Comparez des échéanciers autodéclarés pour le CV, les vérifications supplémentaires, la sécurité approfondie, le PCP et les délais de RP connexes. Les pages publiques restent agrégées; les détails des membres sont réservés aux personnes connectées.",
      submitCase: "Soumettre mon dossier",
      signInWithGoogle: "Se connecter avec Google",
      scopeAria: "Portée de l'outil",
      scopeTitle: "Portée du jeu de données communautaire",
      scopeItems: [
        {
          term: "Priorité",
          description:
            "Délais de vérification de RP, pas un outil général de délais d'IRCC"
        },
        {
          term: "Données publiques",
          description:
            "Graphiques agrégés seulement, avec seuils de confidentialité"
        },
        {
          term: "Qualité",
          description:
            "Authentification pensée pour la sécurité, journal d'audit et modération par les admins"
        }
      ],
      metricsAria: "Résumé public agrégé",
      trackedCases: "Dossiers suivis",
      trackedCasesNote: "Seuls les dossiers actifs et modérés sont comptés",
      medianSinceAor: "Médiane depuis l'AR",
      medianSinceAorNote:
        "Affichée lorsque le seuil de confidentialité est atteint",
      securityCvMedian: "Médiane sécurité/CV",
      securityCvMedianNote:
        "Calculée à partir des dates connues d'entrée en sécurité/CV",
      focusedEyebrow: "Outil ciblé",
      positioning: {
        headline: "Suivi des vérifications de RP retardées",
        primaryAudience:
          "Pour les demandeurs de RP Entrée express, PCP et hors Entrée express bloqués autour du CV, d'une vérification supplémentaire ou de la sécurité approfondie.",
        summary:
          "Un jeu de données communautaire gratuit et à code source ouvert pour rendre visibles des délais de vérification difficiles à comparer, basé sur des échéanciers autodéclarés et une modération axée sur la confidentialité.",
        differentiators: [
          "Échéanciers autodéclarés par des personnes dans une situation semblable",
          "Aperçu public agrégé avec détails d'échéanciers réservés aux membres connectés",
          "Pas des tableaux officiels de délais de traitement ni une application générale de nouvelles d'immigration",
          "Modération pensée pour la sécurité et journal d'audit pour garder le jeu de données crédible"
        ],
        publicPromises: [
          "Les pages publiques restent agrégées; les échéanciers des membres exigent une connexion",
          "Seuils minimaux avant l'affichage de statistiques filtrées",
          "Aucun IUC, numéro de demande, passeport, date de naissance, adresse ou document"
        ]
      },
      promisesAria: "Engagements de confidentialité",
      chartApplicationType: "Par type de demande",
      chartCurrentStage: "Par étape actuelle",
      moreRecordsTitle: "Plus de dossiers requis",
      moreRecordsMessage:
        "Les graphiques détaillés s'affichent lorsqu'il y a assez de dossiers pour protéger l'anonymat.",
      notice:
        "Ce site gratuit et à code source ouvert n'est pas affilié à IRCC, ne fournit pas de conseils juridiques ou d'immigration, et ne remplace pas les délais officiels de traitement. Ne soumettez pas d'IUC, de numéro de demande, de détails de passeport, de date de naissance, d'adresse, de nom légal complet ou de documents téléversés."
    },
    login: {
      eyebrow: "Connexion requise pour soumettre",
      title: "Connectez-vous pour gérer votre échéancier",
      lede:
        "La connexion Google aide à réduire le pourriel tout en gardant les aperçus publics anonymes. Votre courriel est visible seulement par les admins pour la modération.",
      continueWithGoogle: "Continuer avec Google",
      envError: "Les variables d'environnement Supabase ne sont pas configurées.",
      supabaseNotice:
        "Supabase n'est pas encore configuré. Ajoutez `NEXT_PUBLIC_SUPABASE_URL` et `NEXT_PUBLIC_SUPABASE_ANON_KEY` pour activer la connexion Google."
    },
    cases: {
      supabaseTitle: "Supabase n'est pas configuré",
      supabaseMessage:
        "Ajoutez les variables d'environnement Supabase avant d'utiliser la connexion et les soumissions.",
      signInTitle: "Connectez-vous pour soumettre un dossier",
      signInMessage:
        "Les soumissions exigent une connexion Google afin que les admins puissent modérer les abus tout en gardant les statistiques publiques anonymes.",
      eyebrow: "Mes dossiers",
      title: "Soumettre et tenir à jour vos échéanciers",
      publicInsights: "Aperçu public",
      addCase: "Ajouter un dossier",
      submittedCases: "Vos dossiers soumis",
      noCases: "Aucun dossier soumis pour le moment.",
      caseSummarySeparator: "AR"
    },
    caseForm: {
      scopeTitle: "Utilisez ceci pour les dossiers de RP retardés en vérification.",
      scopeDescription:
        "Soumettez un dossier lorsqu'il est autour du CV, d'une vérification supplémentaire, de la sécurité approfondie ou d'une vérification des antécédents liée. Ce n'est pas un calculateur général des délais officiels.",
      streamPlaceholder: "CEC, PCP, QSW, famille...",
      privateNotePlaceholder:
        "Visible seulement par vous et les admins. N'incluez pas d'IUC, de numéro de demande, de détails de passeport, de date de naissance, d'adresse ou de nom légal complet.",
      beforeSubmitting: "Avant de soumettre",
      privacyItems: [
        "Utilisez seulement des dates et des détails généraux de l'échéancier.",
        "N'inscrivez pas d'IUC, de numéro de demande, de détails de passeport, de date de naissance, d'adresse, de nom légal complet ou de documents.",
        "Les pages publiques affichent seulement des statistiques agrégées, pas votre alias ni votre échéancier individuel."
      ],
      saving: "Enregistrement...",
      submit: "Soumettre le dossier"
    },
    admin: {
      signInTitle: "Connexion admin requise",
      signInMessage:
        "Les outils de modération sont réservés aux comptes admin.",
      accessTitle: "Accès admin requis",
      accessMessage:
        "Votre compte est connecté, mais aucun rôle admin ne lui est attribué.",
      eyebrow: "Modération",
      title: "Examiner les dossiers soumis",
      focusTitle: "Priorités de modération",
      focusDescription:
        "Gardez les lignes qui correspondent au suivi des vérifications de RP retardées. Signalez les entrées de délais généraux, les doublons, le pourriel, les identifiants sensibles et les notes qui pourraient exposer une personne si elles étaient mal gérées.",
      noCases: "Aucun dossier soumis n'est disponible.",
      noAlias: "Aucun alias",
      noEmail: "Aucun courriel"
    },
    enums: {
      applicationType: {
        express_entry: "Entrée express",
        non_express_entry: "Hors Entrée express"
      },
      residenceType: {
        inland: "Au Canada",
        outland: "À l'extérieur du Canada",
        unknown: "Inconnu"
      },
      stage: {
        aor: "AR seulement",
        medical: "Examen médical",
        biometrics: "Données biométriques",
        eligibility: "Admissibilité",
        security_cv: "Sécurité / CV",
        portal_ppr: "Portail / demande de passeport",
        copr: "CRP",
        completed: "Terminé"
      },
      securityCvStatus: {
        not_started: "Non commencé",
        cv_requested: "CV demandé",
        additional_verification: "Vérification supplémentaire",
        enhanced_security: "Sécurité approfondie",
        security_screening: "Filtrage de sécurité",
        unknown: "Inconnu"
      },
      moderationStatus: {
        active: "Actif",
        flagged: "Signalé",
        hidden: "Masqué",
        deleted: "Supprimé"
      }
    },
    validation: {
      errors: {
        invalid_field: "Vérifiez ce champ et réessayez.",
        sensitive_field:
          "Ne soumettez pas d'identifiants personnels d'IRCC ni de documents.",
        future_date: "Les dates ne peuvent pas être dans le futur.",
        date_before_aor: "Cette date ne peut pas précéder la date de l'AR."
      }
    },
    messages: {
      actions: {
        checkFields: "Vérifiez les champs indiqués.",
        caseCreated:
          "Dossier soumis. L'aperçu public est mis à jour seulement sous forme agrégée.",
        caseSaveFailed:
          "Le dossier n'a pas pu être enregistré. Veuillez réessayer.",
        signInRequired: "Connectez-vous avant de soumettre un dossier.",
        supabaseNotConfigured: "Supabase n'est pas encore configuré.",
        turnstileRequired:
          "La vérification de sécurité est requise. Veuillez réessayer.",
        turnstileFailed:
          "La vérification de sécurité a échoué. Veuillez réessayer."
      }
    }
  },
  zh: {
    metadata: {
      title: "IRCC 延误追踪器",
      description: "面向卡在核查阶段的 IRCC 永久居民申请的免费、开源、隐私优先社区追踪工具。"
    },
    common: {
      appName: "IRCC 延误追踪器",
      days: "天",
      emptyValue: "-",
      languageSwitcher: "语言",
      languages: {
        en: "英语",
        fr: "加拿大法语",
        zh: "简体中文"
      },
      nav: {
        ariaLabel: "主导航",
        insights: "洞察",
        myCases: "我的案例",
        admin: "管理"
      },
      actions: {
        delete: "删除",
        flag: "标记",
        hide: "隐藏",
        markComplete: "标记完成",
        restore: "恢复",
        signIn: "登录",
        submit: "提交"
      },
      labels: {
        alias: "昵称",
        applicationType: "申请类型",
        aorDate: "AOR 日期",
        completedDate: "完成日期",
        countryOfResidence: "居住国家",
        currentStage: "当前阶段",
        email: "邮箱",
        lastIrccUpdateDate: "IRCC 最近更新",
        moderationStatus: "状态",
        privateNote: "私人备注",
        residenceType: "居住类型",
        securityCvStartDate: "安全/CV 开始日期",
        securityCvStatus: "安全/CV 状态",
        stream: "类别/项目",
        visaOffice: "签证办公室"
      }
    },
    home: {
      eyebrow: "免费开源社区追踪工具",
      title: "以隐私为先查看卡在核查阶段的 PR 申请情况",
      lede:
        "比较 CV、额外核查、强化安全审查、PNP 和相关 PR 延误的自报时间线。公开页面只显示汇总洞察；成员时间线细节需要登录后查看。",
      submitCase: "提交我的案例",
      signInWithGoogle: "使用 Google 登录",
      scopeAria: "追踪范围",
      scopeTitle: "社区数据集范围",
      scopeItems: [
        {
          term: "重点",
          description: "PR 核查延误，而不是通用 IRCC 等待时间查询"
        },
        {
          term: "公开数据",
          description: "只显示汇总图表，并设置隐私门槛"
        },
        {
          term: "质量",
          description: "安全意识的身份验证、审计记录和管理员审核"
        }
      ],
      metricsAria: "公开汇总概览",
      trackedCases: "已追踪案例",
      trackedCasesNote: "只统计有效且已审核的数据",
      medianSinceAor: "AOR 后中位天数",
      medianSinceAorNote: "达到隐私门槛后显示",
      securityCvMedian: "安全/CV 中位数",
      securityCvMedianNote: "根据已知安全/CV 开始日期计算",
      focusedEyebrow: "聚焦型追踪器",
      positioning: {
        headline: "延误 PR 核查追踪器",
        primaryAudience:
          "适用于卡在 CV、额外核查或强化安全审查附近的快速通道、PNP 和非快速通道 PR 申请人。",
        summary:
          "一个免费开源的社区数据集，由自报时间线和隐私优先的审核构成，用于展示难以观察的核查延误。",
        differentiators: [
          "来自类似延误核查情况申请人的自报时间线",
          "提供公开汇总洞察，并将成员时间线细节限制在登录后查看",
          "不是官方处理时间表，也不是通用移民新闻应用",
          "通过安全意识的审核和审计记录保持数据可信"
        ],
        publicPromises: [
          "公开页面只显示汇总；成员时间线需要登录",
          "筛选统计达到最低数量后才显示",
          "不收集 UCI、申请号、护照信息、出生日期、地址或文件"
        ]
      },
      promisesAria: "隐私承诺",
      chartApplicationType: "按申请类型",
      chartCurrentStage: "按当前阶段",
      moreRecordsTitle: "需要更多记录",
      moreRecordsMessage: "有足够多人提交案例后，详细图表才会显示以保护匿名性。",
      notice:
        "本免费开源网站与 IRCC 没有关联，不提供法律或移民建议，也不能替代官方处理时间。请勿提交 UCI、申请号、护照信息、出生日期、地址、完整法定姓名或上传文件。"
    },
    login: {
      eyebrow: "提交前需要登录",
      title: "登录以管理你的时间线",
      lede:
        "Google 登录有助于减少垃圾提交，同时保持公开洞察匿名。你的邮箱只会向管理员显示，用于审核。",
      continueWithGoogle: "继续使用 Google",
      envError: "Supabase 环境变量尚未配置。",
      supabaseNotice:
        "Supabase 尚未配置。添加 `NEXT_PUBLIC_SUPABASE_URL` 和 `NEXT_PUBLIC_SUPABASE_ANON_KEY` 后即可启用 Google 登录。"
    },
    cases: {
      supabaseTitle: "Supabase 尚未配置",
      supabaseMessage: "使用登录和提交功能前，请添加 Supabase 环境变量。",
      signInTitle: "登录以提交案例",
      signInMessage:
        "提交需要 Google 登录，这样管理员可以审核滥用，同时公开统计保持匿名。",
      eyebrow: "我的案例",
      title: "提交并维护你的时间线",
      publicInsights: "公开洞察",
      addCase: "添加案例",
      submittedCases: "你提交的案例",
      noCases: "尚未提交案例。",
      caseSummarySeparator: "AOR"
    },
    caseForm: {
      scopeTitle: "此表单用于延误的 PR 核查案例。",
      scopeDescription:
        "当案例处于 CV、额外核查、强化安全审查或相关背景/安全审查时提交。这里不是通用官方处理时间计算器。",
      streamPlaceholder: "CEC、PNP、QSW、家庭团聚...",
      privateNotePlaceholder:
        "仅你和管理员可见。请勿包含 UCI、申请号、护照信息、出生日期、地址或完整法定姓名。",
      beforeSubmitting: "提交前",
      privacyItems: [
        "只填写日期和宽泛的时间线信息。",
        "不要输入 UCI、申请号、护照信息、出生日期、地址、完整法定姓名或文件。",
        "公开页面只显示汇总统计，不显示你的昵称或单条时间线。"
      ],
      saving: "正在保存...",
      submit: "提交案例"
    },
    admin: {
      signInTitle: "需要管理员登录",
      signInMessage: "审核工具仅限管理员账户使用。",
      accessTitle: "需要管理员权限",
      accessMessage: "你已登录，但此账户尚未分配管理员角色。",
      eyebrow: "审核",
      title: "查看已提交案例",
      focusTitle: "审核重点",
      focusDescription:
        "保留符合延误 PR 核查追踪范围的记录。标记通用处理时间记录、重复、垃圾内容、敏感标识符，以及如果处理不当可能暴露个人的备注。",
      noCases: "暂无可用的已提交案例。",
      noAlias: "无昵称",
      noEmail: "无邮箱"
    },
    enums: {
      applicationType: {
        express_entry: "快速通道",
        non_express_entry: "非快速通道"
      },
      residenceType: {
        inland: "加拿大境内",
        outland: "加拿大境外",
        unknown: "未知"
      },
      stage: {
        aor: "仅 AOR",
        medical: "体检",
        biometrics: "生物识别",
        eligibility: "资格审查",
        security_cv: "安全 / CV",
        portal_ppr: "门户 / PPR",
        copr: "COPR",
        completed: "已完成"
      },
      securityCvStatus: {
        not_started: "未开始",
        cv_requested: "已要求 CV",
        additional_verification: "额外核查",
        enhanced_security: "强化安全审查",
        security_screening: "安全筛查",
        unknown: "未知"
      },
      moderationStatus: {
        active: "有效",
        flagged: "已标记",
        hidden: "已隐藏",
        deleted: "已删除"
      }
    },
    validation: {
      errors: {
        invalid_field: "请检查此字段后重试。",
        sensitive_field: "请勿提交个人 IRCC 标识信息或文件。",
        future_date: "日期不能晚于今天。",
        date_before_aor: "此日期不能早于 AOR 日期。"
      }
    },
    messages: {
      actions: {
        checkFields: "请检查标出的字段。",
        caseCreated: "案例已提交。公开洞察只会以汇总方式更新。",
        caseSaveFailed: "无法保存案例。请重试。",
        signInRequired: "提交案例前请先登录。",
        supabaseNotConfigured: "Supabase 尚未配置。",
        turnstileRequired: "需要完成安全检查。请重试。",
        turnstileFailed: "安全检查失败。请重试。"
      }
    }
  }
} satisfies Record<Locale, I18nDictionary>;

export function getDictionary(locale: Locale): I18nDictionary {
  return dictionaries[locale];
}
