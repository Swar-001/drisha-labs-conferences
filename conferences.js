// Times include the official UTC offset. A bare date means no cutoff time was published.
const checkedOn = "2026-12-28";
const conferences = [
  {
    "id": "ACL",
    "area": "NLP",
    "name": "Annual Meeting of the Association for Computational Linguistics",
    "city": "Kyoto, Japan",
    "start": "2027-08-17",
    "end": "2027-08-22",
    "url": "https://2027.aclweb.org/calls/main/",
    "rounds": [
      [
        {
          "label": "Paper",
          "date": "2027-01-04T23:59:00-12:00"
        }
      ]
    ],
    "note": "Submit long or short papers through ACL Rolling Review. All authors must register as reviewers by January 6 AoE. Commitment to ACL is due March 15 AoE.",
    "keywords": "language linguistics natural language processing"
  },
  {
    "id": "IJCAI",
    "area": "Artificial Intelligence",
    "name": "International Joint Conference on Artificial Intelligence",
    "city": "Kyoto, Japan",
    "start": "2027-08-07",
    "end": "2027-08-13",
    "url": "https://2027.ijcai.org/ijcai-2027-call-for-papers-main-track/",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-04T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-11T23:59:00-12:00"
        }
      ]
    ],
    "note": "Main track. Register the abstract first. Author information and the full paper, including any appendix, are due together. The Hengqin satellite meeting runs August 15–17.",
    "keywords": "ai reasoning"
  },
  {
    "id": "ICDCS",
    "area": "Systems",
    "name": "IEEE International Conference on Distributed Computing Systems",
    "city": "Melbourne, Australia",
    "start": "2027-07-05",
    "end": "2027-07-08",
    "url": "https://icdcs2027.icdcs.org/calls/call-for-research-papers/",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-06T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-13T23:59:00-12:00"
        }
      ]
    ],
    "note": "The research track requires abstract registration before paper submission.",
    "keywords": "networking distributed systems cloud"
  },
  {
    "id": "ISSTA",
    "area": "Software Engineering",
    "name": "ACM SIGSOFT International Symposium on Software Testing and Analysis",
    "city": "Singapore",
    "start": "2027-09-07",
    "end": "2027-09-10",
    "url": "https://conf.researchr.org/track/issta-2027/issta-2027-research-papers",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-08T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-11T23:59:00-12:00"
        }
      ]
    ],
    "note": "Register your abstract before submitting the research paper.",
    "keywords": "software engineering testing"
  },
  {
    "id": "SIGMOD",
    "area": "Databases",
    "name": "ACM SIGMOD International Conference on Management of Data",
    "city": "Seoul, South Korea",
    "start": "2028-06-17",
    "end": "2028-06-23",
    "url": "https://2028.sigmod.org/calls/dates/",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-10T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-17T23:59:00-12:00"
        }
      ],
      [
        {
          "label": "Abstract",
          "date": "2027-04-10T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-04-17T23:59:00-12:00"
        }
      ],
      [
        {
          "label": "Abstract",
          "date": "2027-07-10T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-07-17T23:59:00-12:00"
        }
      ],
      [
        {
          "label": "Abstract",
          "date": "2027-10-10T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-10-17T23:59:00-12:00"
        }
      ]
    ],
    "note": "The 2028 research track has four submission rounds in 2027. Declare conflicts of interest when submitting the abstract.",
    "keywords": "data management sql"
  },
  {
    "id": "ICML",
    "area": "Machine Learning",
    "name": "International Conference on Machine Learning",
    "city": "Rio de Janeiro, Brazil",
    "start": "2027-07-31",
    "end": "2027-08-06",
    "url": "https://icml.cc/Conferences/2027/CallForPapers",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-14T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-22T23:59:00-12:00"
        }
      ]
    ],
    "note": "OpenReview opens January 8. Organizers recommend creating accounts by December 31, 2026. Register the abstract before submitting the full paper and check the submission fee or waiver requirements.",
    "keywords": "ml deep learning ai"
  },
  {
    "id": "LICS",
    "area": "Theory",
    "name": "Annual Symposium on Logic in Computer Science",
    "city": "Montréal, Canada",
    "start": "2027-06-21",
    "end": "2027-06-24",
    "url": "https://lics.siglog.org/lics27/cfp.php",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-14T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-21T23:59:00-12:00"
        }
      ]
    ],
    "note": "Submit the title and short abstract first. Check the call for the public preprint requirement.",
    "keywords": "theory logic algorithms"
  },
  {
    "id": "SIGIR",
    "area": "Information Retrieval",
    "name": "International ACM SIGIR Conference on Research and Development in Information Retrieval",
    "city": "San José, USA",
    "start": "2027-07-19",
    "end": "2027-07-24",
    "url": "https://sigir2027.org/pages/submit-full.html",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-14T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-21T23:59:00-12:00"
        }
      ]
    ],
    "note": "Full paper track. Submit your abstract one week before the complete paper.",
    "keywords": "search retrieval recommendation"
  },
  {
    "id": "KDD",
    "area": "Data Mining",
    "name": "ACM SIGKDD Conference on Knowledge Discovery and Data Mining",
    "city": "San José, USA",
    "start": "2027-08-01",
    "end": "2027-08-05",
    "url": "https://kdd2027.kdd.org/research-track-call-for-papers/",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-01-18T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-25T23:59:00-12:00"
        }
      ]
    ],
    "note": "Research track, second submission cycle. Register the abstract before the full paper.",
    "keywords": "data science machine learning knowledge discovery"
  },
  {
    "id": "USENIX Security",
    "area": "Security",
    "name": "USENIX Security Symposium",
    "city": "Denver, USA",
    "start": "2027-08-11",
    "end": "2027-08-13",
    "url": "https://www.usenix.org/conference/usenixsecurity27/call-for-papers",
    "rounds": [
      [
        {
          "label": "Registration",
          "date": "2027-01-19T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-26T23:59:00-12:00"
        }
      ]
    ],
    "note": "Cycle 2 requires advance registration with a title, author list, abstract and topics. Submission artifacts are due January 29 AoE.",
    "keywords": "security privacy cybersecurity"
  },
  {
    "id": "VLDB",
    "area": "Databases",
    "name": "International Conference on Very Large Data Bases",
    "city": "Athens, Greece",
    "start": "2027-08-23",
    "end": "2027-08-27",
    "url": "https://www.vldb.org/2027/important-dates.html",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2026-12-25T17:00:00-08:00"
        },
        {
          "label": "Paper",
          "date": "2027-01-01T17:00:00-08:00"
        }
      ],
      [
        {
          "label": "Abstract",
          "date": "2027-01-25T17:00:00-08:00"
        },
        {
          "label": "Paper",
          "date": "2027-02-01T17:00:00-08:00"
        }
      ],
      [
        {
          "label": "Abstract",
          "date": "2027-02-25T17:00:00-08:00"
        },
        {
          "label": "Paper",
          "date": "2027-03-01T17:00:00-08:00"
        }
      ]
    ],
    "note": "The research track uses monthly rounds. Register the abstract by the 25th of the prior month. All listed deadlines are at 5 PM Pacific time.",
    "keywords": "database data management sql"
  },
  {
    "id": "COLT",
    "area": "Machine Learning",
    "name": "Conference on Learning Theory",
    "city": "Tokyo, Japan",
    "start": "2027-06-28",
    "end": "2027-07-02",
    "url": "https://www.learningtheory.org/colt2027/cfp.html",
    "rounds": [
      [
        {
          "label": "Paper",
          "date": "2027-01-29T23:59:00-12:00"
        }
      ]
    ],
    "note": "Submit the full paper by the single submission deadline.",
    "keywords": "theory machine learning ml"
  },
  {
    "id": "SIGCOMM",
    "area": "Systems",
    "name": "ACM SIGCOMM Conference",
    "city": "Bangkok, Thailand",
    "start": "2027-08-08",
    "end": "2027-08-12",
    "url": "https://conferences.sigcomm.org/sigcomm/2027/submission/",
    "rounds": [
      [
        {
          "label": "Paper",
          "date": "2027-02-02T23:59:00-12:00"
        }
      ]
    ],
    "note": "This call is for PACMNET submissions for SIGCOMM. Authors need an ORCID at submission.",
    "keywords": "networking systems"
  },
  {
    "id": "SAIS",
    "area": "Security",
    "name": "USENIX Conference on Secure Agentic-AI Systems",
    "city": "Santa Clara, USA",
    "start": "2027-06-07",
    "end": "2027-06-08",
    "url": "https://www.usenix.org/conference/sais27/call-for-papers",
    "rounds": [
      [
        {
          "label": "Paper",
          "date": "2027-02-04T23:59:00-12:00"
        }
      ]
    ],
    "note": "Every author must provide an ORCID and confirm the submission terms in HotCRP by the deadline.",
    "keywords": "security ai artificial intelligence agents"
  },
  {
    "id": "ICALP",
    "area": "Theory",
    "name": "International Colloquium on Automata, Languages and Programming",
    "city": "Kraków, Poland",
    "start": "2027-07-05",
    "end": "2027-07-09",
    "url": "https://2027.icalp.org/track-a/",
    "rounds": [
      [
        {
          "label": "Paper",
          "date": "2027-02-10T23:59:00-12:00"
        }
      ]
    ],
    "note": "Track A covers algorithms, complexity and games.",
    "keywords": "theory algorithms complexity"
  },
  {
    "id": "MICCAI",
    "area": "Computer Vision",
    "name": "International Conference on Medical Image Computing and Computer Assisted Intervention",
    "city": "Auckland, New Zealand",
    "start": "2027-09-27",
    "end": "2027-10-01",
    "url": "https://miccai.org/2026/12/01/miccai-2027-abstract-deadline-copy/",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-02-11T23:59:00-08:00"
        },
        {
          "label": "Paper",
          "date": "2027-02-25T23:59:00-08:00"
        }
      ]
    ],
    "note": "Complete abstract registration and reviewer sign-up by the first deadline. Both cutoffs are at 11:59 PM Pacific time.",
    "keywords": "medical imaging healthcare vision cv"
  },
  {
    "id": "UAI",
    "area": "Artificial Intelligence",
    "name": "Conference on Uncertainty in Artificial Intelligence",
    "city": "Toronto, Canada",
    "start": "2027-08-16",
    "end": "2027-08-20",
    "url": "https://auai.org/uai2027/important_dates",
    "rounds": [
      [
        {
          "label": "Paper",
          "date": "2027-02-26T23:59:00-12:00"
        }
      ]
    ],
    "note": "The paper and any supplementary material are due at the same time.",
    "keywords": "ai ml uncertainty"
  },
  {
    "id": "IROS",
    "area": "Robotics",
    "name": "IEEE/RSJ International Conference on Intelligent Robots and Systems",
    "city": "Florence, Italy",
    "start": "2027-09-27",
    "end": "2027-10-01",
    "url": "https://www.ieee-ras.org/event/2027-ieee-rsj-international-conference-on-intelligent-robots-and-systems-iros-70525/",
    "rounds": [
      [
        {
          "label": "Paper",
          "date": "2027-03-01"
        }
      ]
    ],
    "note": "IEEE lists March 1 without a cutoff time or time zone. Check the organizer’s announcement before submitting. Calendar exports use an all-day event.",
    "keywords": "robots robotics"
  },
  {
    "id": "ASE",
    "area": "Software Engineering",
    "name": "IEEE/ACM International Conference on Automated Software Engineering",
    "city": "El Paso, USA",
    "start": "2027-10-24",
    "end": "2027-10-28",
    "url": "https://conf.researchr.org/track/ase-2027/ase-2027-research-track",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-03-04T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-03-10T23:59:00-12:00"
        }
      ]
    ],
    "note": "Research track. Register an abstract before the full submission.",
    "keywords": "software engineering automation"
  },
  {
    "id": "ICCV",
    "area": "Computer Vision",
    "name": "International Conference on Computer Vision",
    "city": "Hong Kong",
    "start": "2027-10-03",
    "end": "2027-10-07",
    "url": "https://iccv.thecvf.com/Conferences/2027/CallForPapers",
    "rounds": [
      [
        {
          "label": "Enrollment",
          "date": "2027-03-04T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-03-11T23:59:00-12:00"
        }
      ]
    ],
    "note": "Enroll the paper before the submission deadline. Supplementary materials are due March 18 AoE.",
    "keywords": "vision cv deep learning ai"
  },
  {
    "id": "UIST",
    "area": "HCI",
    "name": "ACM Symposium on User Interface Software and Technology",
    "city": "Vienna, Austria",
    "start": "2027-10-26",
    "end": "2027-10-29",
    "url": "https://uist.acm.org/2027/index.html",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-03-31T17:00:00+02:00"
        },
        {
          "label": "Paper",
          "date": "2027-04-07T17:00:00+02:00"
        }
      ]
    ],
    "note": "Abstract and paper deadlines are at 5 PM in Vienna. Supplementary materials are due April 9 at the same local time.",
    "keywords": "human computer interaction user interface ux design"
  },
  {
    "id": "PODS",
    "area": "Databases",
    "name": "ACM Symposium on Principles of Database Systems",
    "city": "Seoul, South Korea",
    "start": "2028-06-17",
    "end": "2028-06-23",
    "url": "https://2028.sigmod.org/calls/dates/",
    "rounds": [
      [
        {
          "label": "Abstract",
          "date": "2027-05-26T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-06-02T23:59:00-12:00"
        }
      ],
      [
        {
          "label": "Abstract",
          "date": "2027-12-01T23:59:00-12:00"
        },
        {
          "label": "Paper",
          "date": "2027-12-08T23:59:00-12:00"
        }
      ]
    ],
    "note": "Two submission rounds in 2027 for the 2028 symposium. Submit an abstract before each full paper.",
    "keywords": "theory databases"
  }
];
