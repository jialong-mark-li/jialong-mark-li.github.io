export interface LearningResource {
  title: string;
  source: string;
  format: string;
  url: string;
}

export interface LearningGroup {
  title: string;
  resources: LearningResource[];
}

// Add, remove, or reorder links here. The Learning page uses the same card for every resource.
export const frontiers: LearningResource[] = [
  {
    "title": "Umar Jamil",
    "source": "umarjamil.org",
    "format": "Video series",
    "url": "https://umarjamil.org/videos/"
  },
  {
    "title": "Lil'Log",
    "source": "Lilian Weng",
    "format": "Technical blog",
    "url": "https://lilianweng.github.io/"
  },
  {
    "title": "Scientific Spaces",
    "source": "Jianlin Su",
    "format": "Unofficial index · Chinese",
    "url": "https://caojiaolong.github.io/spaces-index/"
  },
  {
    "title": "Statistical Reinforcement Learning",
    "source": "UIUC CS 542 · Nan Jiang",
    "format": "Course notes",
    "url": "https://nanjiang.cs.illinois.edu/cs542/"
  },
  {
    "title": "Discrete Choice Methods with Simulation",
    "source": "Kenneth Train",
    "format": "Textbook",
    "url": "https://eml.berkeley.edu/books/choice2.html"
  }
];

export const foundations: LearningGroup[] = [
  {
    "title": "Mathematics & Statistics",
    "resources": [
      {
        "title": "Linear Algebra Review",
        "source": "Stanford CS229",
        "format": "PDF notes",
        "url": "https://cs229.stanford.edu/section/cs229-linalg.pdf"
      },
      {
        "title": "Mathematical Statistics",
        "source": "STAT 510",
        "format": "Course notes",
        "url": "https://stat510.org/"
      },
      {
        "title": "Mathematical Statistics",
        "source": "STAT 510 · David Dalpiaz",
        "format": "Video lectures",
        "url": "https://www.youtube.com/watch?v=uh8zeeYj2Us&list=PLBgxzZMu3GpPDtC282Q1bBCEKaG7n1Uc_"
      },
      {
        "title": "Introduction to Statistical Inference",
        "source": "Stanford STATS 200",
        "format": "Lecture notes",
        "url": "https://web.stanford.edu/class/archive/stats/stats200/stats200.1172/lectures.html"
      }
    ]
  },
  {
    "title": "Statistical Modeling & Econometrics",
    "resources": [
      {
        "title": "Statistics for Social Science",
        "source": "CMU 36-309/749",
        "format": "Course notes",
        "url": "https://www.stat.cmu.edu/~hseltman/309/"
      },
      {
        "title": "10 Fundamental Theorems for Econometrics",
        "source": "Thomas S. Robinson",
        "format": "Online book",
        "url": "https://bookdown.org/ts_robinson1994/10EconometricTheorems/"
      },
      {
        "title": "Statistical Rethinking (2026)",
        "source": "Richard McElreath",
        "format": "Course materials",
        "url": "https://github.com/rmcelreath/stat_rethinking_2026"
      }
    ]
  },
  {
    "title": "Machine Learning",
    "resources": [
      {
        "title": "Machine Learning",
        "source": "CMU 10-701",
        "format": "PhD course",
        "url": "https://www.cs.cmu.edu/~hchai2/courses/10701/"
      },
      {
        "title": "Deep Learning for Computer Vision",
        "source": "Stanford CS231n",
        "format": "Course materials",
        "url": "https://cs231n.stanford.edu/schedule.html"
      },
      {
        "title": "NLP Course | For You",
        "source": "Lena Voita",
        "format": "Course materials",
        "url": "https://lena-voita.github.io/nlp_course.html"
      },
      {
        "title": "Recommendation Systems",
        "source": "Shusen Wang",
        "format": "Video course · Chinese",
        "url": "https://www.youtube.com/watch?v=nT_74f3E7c4"
      }
    ]
  }
];

export const researchAdvice: LearningGroup[] = [
  {
    "title": "Research Mindset & Ideas",
    "resources": [
      {
        "title": "You and Your Research",
        "source": "Richard Hamming",
        "format": "Essay",
        "url": "https://www.cs.virginia.edu/~robins/YouAndYourResearch.html"
      },
      {
        "title": "Coming Up with Research Ideas",
        "source": "Marco Tulio Ribeiro",
        "format": "Essay",
        "url": "https://medium.com/@marcotcr/coming-up-with-research-ideas-3032682e5852"
      }
    ]
  },
  {
    "title": "Research Design & Practice",
    "resources": [
      {
        "title": "Make It Work, Then Prove It Works: A Framework for Research",
        "source": "Vincent Sitzmann",
        "format": "Essay",
        "url": "https://www.vincentsitzmann.com/blog/on_research/"
      },
      {
        "title": "Principles of Effective Research",
        "source": "Michael Nielsen",
        "format": "Essay",
        "url": "https://michaelnielsen.org/blog/principles-of-effective-research/"
      },
      {
        "title": "The Empiricism Gap in Computer Science",
        "source": "Manoel Horta Ribeiro",
        "format": "Essay",
        "url": "https://doomscrollingbabel.manoel.xyz/p/the-empiricism-gap-in-computer-science"
      }
    ]
  },
  {
    "title": "Paper Writing & Communication",
    "resources": [
      {
        "title": "Paper Checklist",
        "source": "Aaditya Ramdas",
        "format": "PDF",
        "url": "https://www.stat.cmu.edu/~aramdas/checklists/aadi-paper-checklist.pdf"
      },
      {
        "title": "Behind the Scenes of Paper Writing",
        "source": "Sophie Wang",
        "format": "Essay",
        "url": "https://www.sophielwang.com/blog/paper-writing"
      }
    ]
  }
];
