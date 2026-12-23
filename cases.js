/* Generated from cases.json. Run python scripts/generate_cases.py. */
const cases={
  "redis": {
    "title": "MiniRedis Visualizer",
    "label": "INDEPENDENT BUILD · BACKEND ENGINEERING",
    "summary": "Interactive Redis-inspired database learning playground.",
    "stack": [
      "Angular 19",
      "TypeScript",
      "Node.js",
      "Express",
      "REST API",
      "JavaScript Map",
      "Render",
      "CI"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Database behavior is invisible.",
        "bullets": [
          "Database and caching concepts are difficult to understand without visual feedback.",
          "Command-line tools hide internal operations."
        ]
      },
      {
        "stage": "Solution",
        "headline": "See the data behind every command.",
        "bullets": [
          "Built an interactive Redis-inspired database playground.",
          "Visualized data storage, retrieval and expiration."
        ]
      },
      {
        "stage": "How it works",
        "headline": "Learn by experimenting.",
        "bullets": [
          "Explore strings, lists, hashes and sets.",
          "Run commands and see the live store update, with plain-English explanations."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Make database fundamentals easier to learn.",
        "bullets": [
          "Learners can experiment with commands and see the results immediately."
        ]
      }
    ],
    "note": "Redis-inspired learning simulator; not a production Redis replacement."
  },
  "git": {
    "title": "GitQuest — Visual Git Playground",
    "label": "INDEPENDENT BUILD · FULL-STACK LEARNING PLATFORM",
    "summary": "Interactive, gamified platform for learning Git and version control.",
    "stack": [
      "Angular 22",
      "TypeScript",
      "Node.js",
      "Express",
      "SwiftUI",
      "GitHub API",
      "Render"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Git is easier to learn by doing.",
        "bullets": [
          "Developers can struggle with branches, merges and conflicts.",
          "Traditional tutorials explain commands without showing their effects."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Practice Git without a real repository.",
        "bullets": [
          "Built an interactive Git command playground.",
          "Visualized working directories, staging areas and commits."
        ]
      },
      {
        "stage": "How it works",
        "headline": "Explore real-world Git workflows.",
        "bullets": [
          "Simulated branching, merging and conflict resolution.",
          "Added guided quests, quizzes and public GitHub activity visualization."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Build confidence before working on real projects.",
        "bullets": [
          "Helps developers understand the consequences of their commands through hands-on practice."
        ]
      }
    ],
    "note": "Git operations are simulated in the playground; GitHub activity uses public repository data."
  },
  "spend": {
    "title": "SpendWise — Personal Finance Tracker",
    "label": "INDEPENDENT BUILD · FULL-STACK FINANCE",
    "summary": "Personal finance dashboard for organizing transactions and understanding spending.",
    "stack": [
      "Angular 20",
      "TypeScript",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "JWT authentication",
      "Render"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Financial information is scattered.",
        "bullets": [
          "Income and expenses are spread across bank statements, receipts and transactions.",
          "Manual tracking makes spending patterns difficult to identify."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Bring everyday finances into one place.",
        "bullets": [
          "Built a centralized personal finance dashboard.",
          "Developed transaction tracking, budgets and spending analytics."
        ]
      },
      {
        "stage": "How it works",
        "headline": "Turn transactions into useful insights.",
        "bullets": [
          "Implemented bank-statement CSV imports, categorization and duplicate detection.",
          "Created downloadable reports."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Understand spending and manage budgets.",
        "bullets": [
          "Helps users organize financial records, review spending habits and monitor budget limits."
        ]
      }
    ],
    "note": "Receipt extraction is a sample-data prototype; the native iOS app is planned."
  },
  "me": {
    "title": "ME App",
    "label": "PROFESSIONAL WORK · CONNECTED HEALTH · iOS",
    "summary": "Connected health app for device measurements and trends.",
    "stack": [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Core Data",
      "SwiftData",
      "Bluetooth"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Make health readings easier to understand.",
        "bullets": [
          "Users need convenient access to readings from connected devices."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Connect measurements with a useful dashboard.",
        "bullets": [
          "Implemented Bluetooth connectivity and real-time measurement handling.",
          "Built customizable health dashboards and interactive metric cards.",
          "Created graphs and measurement-history interfaces."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Help people monitor their health data.",
        "bullets": [
          "Brings readings, personalized dashboards and trends into one experience."
        ]
      }
    ],
    "diagram": [
      "Health device",
      "Wireless pairing",
      "Readings",
      "Health dashboard"
    ],
    "contributions": [
      "Implemented Bluetooth connectivity and real-time measurement handling.",
      "Built customizable health dashboards and interactive metric cards.",
      "Created graphs and measurement-history interfaces."
    ]
  },
  "kettle": {
    "title": "Sage Kettle App",
    "label": "PROFESSIONAL WORK · iOS · SMART KETTLE",
    "summary": "Native iOS experience for a smart kettle.",
    "stack": [
      "Swift",
      "SwiftUI",
      "App Clips",
      "NFC",
      "iOS"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Reduce friction when accessing appliance features.",
        "bullets": [
          "Installing a full app can be a barrier to trying useful functionality."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Connect the physical product to its app.",
        "bullets": [
          "Developed interactive native iOS interfaces.",
          "Implemented NFC-triggered App Clips for lightweight access."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Make the smart-kettle experience easier to reach.",
        "bullets": [
          "Users can access the focused experience without installing the full application."
        ]
      }
    ],
    "diagram": [
      "Tap NFC tag",
      "Open App Clip",
      "Choose action",
      "Kettle experience"
    ],
    "contributions": [
      "Developed interactive native iOS interfaces.",
      "Implemented NFC-triggered App Clips for lightweight access."
    ]
  },
  "sage": {
    "title": "Sage — Nutrition & Measurement",
    "label": "PROFESSIONAL WORK · iOS & BACKEND",
    "summary": "Connected nutrition and food-measurement app.",
    "stack": [
      "Swift",
      "SwiftUI",
      "Core Data",
      "Bluetooth",
      "REST APIs",
      "Database operations"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Simplify food measurement and nutrition lookup.",
        "bullets": [
          "Manually searching nutrition data and recording measurements can be inconvenient."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Connect nutrition information and live measurements.",
        "bullets": [
          "Developed ingredient search, filtering and nutrition interfaces.",
          "Integrated Bluetooth-enabled weighing scales.",
          "Supported backend APIs and database operations."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Bring food information and measurements together.",
        "bullets": [
          "Supports one connected workflow for searching ingredients and capturing measurements."
        ]
      }
    ],
    "diagram": [
      "Find food",
      "Connect scale",
      "Receive data",
      "Nutrition view"
    ],
    "contributions": [
      "Developed ingredient search, filtering and nutrition interfaces.",
      "Integrated Bluetooth-enabled weighing scales.",
      "Supported backend APIs and database operations."
    ]
  },
  "testapp": {
    "title": "Internal Test App",
    "label": "PROFESSIONAL WORK · iOS · DEVICE TESTING",
    "summary": "Internal tool for testing Bluetooth-connected devices.",
    "stack": [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Core Data",
      "Bluetooth"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Make device communication easier to investigate.",
        "bullets": [
          "Diagnosing connection and measurement issues across physical devices and mobile apps is complex."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Create a dedicated device-testing workflow.",
        "bullets": [
          "Developed Bluetooth discovery, connectivity and authentication.",
          "Implemented measurement-data handling and local storage."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Support repeatable device verification.",
        "bullets": [
          "Helps engineers investigate device behavior and check connectivity before release."
        ]
      }
    ],
    "diagram": [
      "Find device",
      "Connect",
      "Verify identity",
      "Read measurement"
    ],
    "contributions": [
      "Developed Bluetooth discovery, connectivity and authentication.",
      "Implemented measurement-data handling and local storage."
    ]
  },
  "firmware": {
    "title": "Firmware & Display UI",
    "label": "PROFESSIONAL WORK · EMBEDDED SYSTEMS",
    "summary": "Embedded firmware and compact display interfaces for connected devices.",
    "stack": [
      "C",
      "Embedded C",
      "ESP32",
      "LVGL",
      "Embedded firmware",
      "UI/UX"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Make smart-device information easy to read.",
        "bullets": [
          "Limited display space makes measurements, warnings and device states challenging to communicate."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Design clear embedded user interfaces.",
        "bullets": [
          "Developed embedded display interfaces using LVGL.",
          "Created reusable UI components and measurement-validation logic.",
          "Contributed to smart-device firmware workflows."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Make device information easier to interpret.",
        "bullets": [
          "Supports clearer presentation of device measurements and warnings."
        ]
      }
    ],
    "diagram": [
      "Device input",
      "Firmware",
      "Check reading",
      "Display feedback"
    ],
    "contributions": [
      "Developed embedded display interfaces using LVGL.",
      "Created reusable UI components and measurement-validation logic.",
      "Contributed to smart-device firmware workflows."
    ]
  },
  "angular": {
    "title": "Angular Web Application",
    "label": "PROFESSIONAL WORK · WEB FRONTEND",
    "summary": "Responsive Angular web interfaces and reusable UI components.",
    "stack": [
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Make complex web workflows easier to navigate.",
        "bullets": [
          "Inconsistent interfaces can make applications difficult to use and maintain."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Build consistent, responsive web experiences.",
        "bullets": [
          "Developed responsive web interfaces and reusable components.",
          "Improved navigation, layout consistency and application state handling."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Support usability and maintainability.",
        "bullets": [
          "Provides a more consistent interface and reusable frontend architecture."
        ]
      }
    ],
    "diagram": [
      "User action",
      "Reusable UI",
      "Screen data",
      "Workflow"
    ],
    "contributions": [
      "Developed responsive web interfaces and reusable components.",
      "Improved navigation, layout consistency and application state handling."
    ]
  },
  "alexa": {
    "title": "Sage Smart Kettle — Alexa UI",
    "label": "PROFESSIONAL WORK · VOICE & CONNECTED DEVICE",
    "summary": "Alexa Echo Show interface for smart-kettle control.",
    "stack": [
      "TypeScript",
      "Alexa Skills Kit",
      "APL 2024.3",
      "Alexa Vector Graphics",
      "REST APIs",
      "Authentication",
      "Echo Show"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Make connected appliances easier to control.",
        "bullets": [
          "Users benefit from convenient ways to interact beyond traditional mobile apps."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Build a multimodal smart-home experience.",
        "bullets": [
          "Developed interactive Echo Show interfaces.",
          "Implemented temperature controls, presets, scheduling and device settings.",
          "Integrated APIs and device-state synchronization."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Provide another intuitive access point.",
        "bullets": [
          "Supports convenient interaction with a connected appliance."
        ]
      }
    ],
    "diagram": [
      "Echo Show",
      "Touch control",
      "Alexa skill",
      "Smart kettle"
    ],
    "contributions": [
      "Developed interactive Echo Show interfaces.",
      "Implemented temperature controls, presets, scheduling and device settings.",
      "Integrated APIs and device-state synchronization."
    ]
  },
  "qa": {
    "title": "Cross-platform Test Automation",
    "label": "PROFESSIONAL WORK · SOFTWARE QUALITY",
    "summary": "Cross-platform mobile application test automation.",
    "stack": [
      "TypeScript",
      "Jest",
      "End-to-end testing",
      "iOS",
      "Android"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Verify behavior consistently on different phones.",
        "bullets": [
          "Repeated manual verification takes time.",
          "iOS and Android can behave differently."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Automate critical mobile workflows.",
        "bullets": [
          "Implemented repeatable end-to-end application checks.",
          "Investigated platform-specific behavior and inconsistencies.",
          "Verified functionality across real iOS and Android devices."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Support reliable software releases.",
        "bullets": [
          "Enables repeatable quality verification across platforms."
        ]
      }
    ],
    "diagram": [
      "User journey",
      "Automated check",
      "Real phones",
      "Verify result"
    ],
    "contributions": [
      "Implemented repeatable end-to-end application checks.",
      "Investigated platform-specific behavior and inconsistencies.",
      "Verified functionality across real iOS and Android devices."
    ]
  },
  "alderhue": {
    "title": "Alderhue",
    "label": "INDEPENDENT PROJECT · IN DEVELOPMENT",
    "summary": "Independent exploration of adaptable software and intelligent automation.",
    "stack": [
      "Full-stack architecture",
      "Product design",
      "Automation",
      "AI exploration"
    ],
    "steps": [
      {
        "stage": "Problem",
        "headline": "Different workflows need flexible software.",
        "bullets": [
          "Forms, rules and processes vary between teams."
        ]
      },
      {
        "stage": "Solution",
        "headline": "Explore a reusable software foundation.",
        "bullets": [
          "Design a configurable workflow foundation.",
          "Explore product design and automation through development."
        ]
      },
      {
        "stage": "Impact",
        "headline": "Validate before expanding.",
        "bullets": [
          "Test the foundation with concrete scenarios and extend it based on feedback."
        ]
      }
    ],
    "note": "In development; planned capabilities are not presented as delivered."
  }
};
