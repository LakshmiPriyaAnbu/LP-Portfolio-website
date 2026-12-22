/* Generated from cases.json. Run python scripts/generate_cases.py. */
const cases={
  "redis": {
    "title": "MiniRedis Visualizer",
    "label": "INDEPENDENT BUILD · BACKEND ENGINEERING",
    "summary": "A hands-on playground that shows people how a database remembers, retrieves and automatically removes information — instead of leaving those processes hidden.",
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
        "headline": "What happens behind a simple command?",
        "copy": "When learning databases and caching, it is easy to remember commands without understanding what actually happens to the information. I wanted to give learners a place to see the effects immediately."
      },
      {
        "headline": "I built a working learning playground.",
        "copy": "I created a Redis-inspired database that stores information in memory and a visual dashboard that updates as people use it. It includes a simple form, a command terminal, a live store, command history with JSON export, a plain-English explanation panel, and support for strings, lists, hashes and sets."
      },
      {
        "headline": "It worked on my computer, but not online.",
        "copy": "The project ran locally, but Render could not build it. The production environment was skipping the development tools Angular needed to compile the application.",
        "evidence": "https://github.com/LakshmiPriyaAnbu/mini-redis-visualizer/commit/8cff5142475f8ad04a337b0680f5bd36e0e2db57"
      },
      {
        "headline": "I made the deployment instructions explicit.",
        "copy": "I changed the deployment configuration so the required development tools were installed at build time. I also built tests for commands, data types, expiry, invalid inputs and numeric operations, with automated checks for the backend and frontend build.",
        "evidence": "https://github.com/LakshmiPriyaAnbu/mini-redis-visualizer/commit/8cff5142475f8ad04a337b0680f5bd36e0e2db57"
      },
      {
        "headline": "A learner can see, experiment and understand.",
        "copy": "Save a value, give it an expiry time, then watch it count down and disappear. Run a command in one tab and see the shared information update in another. The playground makes invisible database behavior visible and reinforced the importance of reliable builds."
      }
    ],
    "note": "Based on the public MiniRedis repository, README and documented deployment fix."
  },
  "git": {
    "title": "GitQuest — Visual Git Playground",
    "label": "INDEPENDENT BUILD · FULL-STACK LEARNING PLATFORM",
    "summary": "An interactive learning platform that turns Git version control into a game: commands, visual file journeys, branches, quizzes, achievements and GitHub activity.",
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
        "headline": "Version control can feel abstract.",
        "copy": "Beginners often memorize Git commands without seeing how a file moves from an edit to a saved version. I wanted to make that journey easy to follow and encourage people to learn by trying things."
      },
      {
        "headline": "I built a playable guide to Git.",
        "copy": "The playground lets people type Git commands and watch files move from the working area to staging and saved commits. A visual history shows branches and merges, including conflicts. Guided quests, quizzes, XP and badges support progress; the Command Lab explains commands, and a GitHub activity dashboard shows public repository activity. I also worked on a native iOS client."
      },
      {
        "headline": "Six screens in the iOS app stayed blank.",
        "copy": "The first screen state was empty while waiting to create its data controller. Because nothing was displayed, SwiftUI never triggered the event that would create it. This left six screens stuck before they could load.",
        "evidence": "https://github.com/LakshmiPriyaAnbu/GitQuest/commit/9d6a6a792a8006d91a2e905c74c01fa88870fb67"
      },
      {
        "headline": "I made the first state visible.",
        "copy": "I added an initial view so the app could start its loading logic instead of waiting indefinitely. Tests checked the game data and GitHub-derived information, and UI tests covered the previously affected screens and playground flow.",
        "evidence": "https://github.com/LakshmiPriyaAnbu/GitQuest/commit/9d6a6a792a8006d91a2e905c74c01fa88870fb67"
      },
      {
        "headline": "Learning becomes an experience, not memorization.",
        "copy": "People can follow the consequences of a command, explore a branching history, try a merge conflict and learn from feedback. The project also taught me to treat loading, empty and error states as essential parts of the user experience."
      }
    ],
    "note": "Based on the GitQuest repository, README and documented iOS fix. Git operations are simulated in the app."
  },
  "spend": {
    "title": "SpendWise — Personal Finance Tracker",
    "label": "INDEPENDENT BUILD · FULL-STACK FINANCE",
    "summary": "A personal finance app designed to help people understand where their money goes, organize transactions and stay aware of their budgets.",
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
        "headline": "Spending is scattered across receipts and statements.",
        "copy": "People often have transaction information in many places, making it difficult to understand their spending or see whether they are staying within a budget. I wanted one clear place to organize and review it."
      },
      {
        "headline": "I built the finance experience from end to end.",
        "copy": "The web app brings together income, expenses, balance, savings rate, spending by category, monthly budgets, six-month trends and downloadable reports. It supports bank-statement CSV imports, automatic categorization, duplicate checks and a receipt workflow. I implemented the frontend, API, shared data models, authentication and database."
      },
      {
        "headline": "Financial data and reliable builds demand care.",
        "copy": "Money calculations can be affected by rounding, and repeated statement imports can create duplicate transactions. Separately, a documented hosting failure occurred because the production environment omitted the tools required to build the web app and server.",
        "evidence": "https://github.com/LakshmiPriyaAnbu/SpendWise/commit/710a23b9c7b84cc342d55e757f85d888519b4b12"
      },
      {
        "headline": "I addressed accuracy, duplicate data and deployment.",
        "copy": "I stored money as whole paise rather than decimal amounts, implemented duplicate detection and tests for statement parsing and insights, and corrected the hosting configuration to include its build tools. The deployment fix was verified in a clean clone.",
        "evidence": "https://github.com/LakshmiPriyaAnbu/SpendWise/commit/710a23b9c7b84cc342d55e757f85d888519b4b12"
      },
      {
        "headline": "One place to understand spending.",
        "copy": "The application gives people a clearer view of categories, budget limits and trends, with privacy-conscious handling of imported statements. Receipt extraction currently uses sample data through a mock OCR pipeline; a real provider can be integrated later. The native iOS version is planned."
      }
    ],
    "note": "The web app is documented in the public README. Receipt extraction uses a mock OCR pipeline; the native iOS app is planned, not shipped."
  },
  "me": {
    "title": "ME App",
    "label": "PROFESSIONAL WORK · CONNECTED HEALTH · iOS",
    "summary": "A connected health app that helps people pair measuring devices, view readings as they arrive, organize their health dashboard and understand their history.",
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
        "headline": "Health readings should be easy to follow.",
        "copy": "A person using a connected health device needs a simple way to connect it, see a reading, and make sense of changes over time. The app needed clear interactions rather than simply displaying raw numbers."
      },
      {
        "headline": "I built the parts that connect measurements to people.",
        "copy": "I developed iOS features for Bluetooth pairing, live and stable measurements, and device-data handling. I worked on a customizable dashboard with draggable metric cards, integrated UIKit and SwiftUI for the interactions, and built graph and trend screens inspired by Apple Health. I also implemented reusable interface components, animations and responsive layouts."
      },
      {
        "headline": "The app must respond while a reading changes.",
        "copy": "A device may send updates while someone is viewing or rearranging information. The design challenge was keeping the readings, interface state and history understandable while supporting flexible dashboard interactions."
      },
      {
        "headline": "I combined device workflows with a flexible interface.",
        "copy": "I used the appropriate native interface tools for interactive cards and reusable screens, supported how readings are handled, and refined the display and data flows. I also contributed to debugging, UI refinements and performance improvements across app modules."
      },
      {
        "headline": "People can personalize and understand their readings.",
        "copy": "The features support a more useful measurement journey: connect a device, see the reading, arrange the dashboard and review trends over time. This was my contribution within a larger team-built product."
      }
    ],
    "diagram": [
      "Health device",
      "Wireless pairing",
      "Readings",
      "Health dashboard"
    ],
    "contributions": [
      "Connected Bluetooth devices and handled live and stable readings.",
      "Built customizable drag-and-drop health metric cards.",
      "Created graphs, trend views and reusable interface components."
    ]
  },
  "kettle": {
    "title": "Sage Kettle App",
    "label": "PROFESSIONAL WORK · iOS · SMART KETTLE",
    "summary": "An iPhone experience for a smart kettle that can be opened through a physical NFC tag, without making someone install the full app first.",
    "stack": [
      "Swift",
      "SwiftUI",
      "App Clips",
      "NFC",
      "iOS"
    ],
    "steps": [
      {
        "headline": "Using a smart kettle should start simply.",
        "copy": "A person discovering a connected kettle may not want to install a complete application before accessing useful features. The aim was to make the initial product experience easier to reach."
      },
      {
        "headline": "I created a lightweight way into the app.",
        "copy": "I built interactive iOS screens with clear navigation for smart-kettle workflows. I created an App Clip, a small version of the application that can launch from an NFC tag, so users can access the experience without a full app installation."
      },
      {
        "headline": "A shorter entry route has to stay useful.",
        "copy": "An App Clip has a smaller, more focused experience. The design challenge was choosing the relevant interaction path and ensuring NFC launch and navigation worked as intended."
      },
      {
        "headline": "I designed and checked that focused journey.",
        "copy": "I implemented the tag-based launch flow and supported testing and validation of the App Clip, NFC behavior and iOS device interactions. I kept the navigation clear within the available experience."
      },
      {
        "headline": "Less friction between the product and its software.",
        "copy": "The NFC entry flow gives users a lighter way to discover kettle functionality and provides a concrete example of how physical products can connect to digital experiences."
      }
    ],
    "diagram": [
      "Tap NFC tag",
      "Open App Clip",
      "Choose action",
      "Kettle experience"
    ],
    "contributions": [
      "Built interactive SwiftUI kettle screens and navigation.",
      "Created the lightweight App Clip experience.",
      "Implemented NFC tag launch and supported device testing."
    ]
  },
  "sage": {
    "title": "Sage — Nutrition & Measurement",
    "label": "PROFESSIONAL WORK · iOS & BACKEND",
    "summary": "An app that helps people find ingredients, view nutrition information and capture measurements from a connected scale.",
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
        "headline": "Understanding food requires useful data.",
        "copy": "People need to find the foods or ingredients they want, understand their nutrition and capture accurate measurements. The experience needs to bring those steps together."
      },
      {
        "headline": "I worked on both the app and the data behind it.",
        "copy": "I developed ingredient search, filters, nutrition-focused screens and reusable SwiftUI components. I integrated a Bluetooth scale to receive measurements and built and supported backend API routes, database operations and data handling."
      },
      {
        "headline": "Information comes from different places.",
        "copy": "Food selections, nutrition information, measurements from the scale and stored records must remain consistent. The implementation needs to connect them without making the interaction confusing."
      },
      {
        "headline": "I brought the data and measurement flows together.",
        "copy": "I combined native interface components with the Bluetooth measurement workflow, and worked on the server routes and database operations that support the application. Reusable components helped maintain consistent screens."
      },
      {
        "headline": "A more connected nutrition journey.",
        "copy": "The application gives people a way to search for ingredients, review nutrition information and capture measurements in one workflow. It demonstrates my experience across mobile, connected devices and backend development."
      }
    ],
    "diagram": [
      "Find food",
      "Connect scale",
      "Receive data",
      "Nutrition view"
    ],
    "contributions": [
      "Developed ingredient search, filters and nutrition screens.",
      "Integrated real-time Bluetooth-scale measurements.",
      "Built and supported API routes, database operations and reusable UI."
    ]
  },
  "testapp": {
    "title": "Internal Test App",
    "label": "PROFESSIONAL WORK · iOS · DEVICE TESTING",
    "summary": "A tool that helps engineers check how Bluetooth devices discover, connect, verify their identity and return measurements.",
    "stack": [
      "Swift",
      "SwiftUI",
      "UIKit",
      "Core Data",
      "Bluetooth"
    ],
    "steps": [
      {
        "headline": "How do we know a device is behaving correctly?",
        "copy": "Before a connected product reaches customers, engineers need to check whether it connects correctly and sends the intended measurement information. A dedicated testing tool makes those steps easier to observe."
      },
      {
        "headline": "I worked on the device testing journey.",
        "copy": "I implemented Bluetooth discovery, connection, authentication and measurement-data handling. I built reusable interface components and managed device and user data flows, with Core Data used for local storage."
      },
      {
        "headline": "A wireless connection is not one simple event.",
        "copy": "Discovery, connection, authentication and measurements happen at different times. The design challenge was keeping the app aware of its current stage and managing the information reliably."
      },
      {
        "headline": "I organized how the app tracks its progress.",
        "copy": "I used structured state management and asynchronous operations for Bluetooth workflows, along with local storage. These choices helped support repeatable device testing and clear handling of information."
      },
      {
        "headline": "Engineers have a clearer way to verify devices.",
        "copy": "The tool supports internal investigation and testing of device communication, including how information moves from discovery to a measurement."
      }
    ],
    "diagram": [
      "Find device",
      "Connect",
      "Verify identity",
      "Read measurement"
    ],
    "contributions": [
      "Implemented device discovery, connection and authentication.",
      "Handled measurements, device data and local storage.",
      "Used structured application state and reusable interface components."
    ]
  },
  "firmware": {
    "title": "Firmware & Display UI",
    "label": "PROFESSIONAL WORK · EMBEDDED SYSTEMS",
    "summary": "Software that runs inside smart appliances and measurement devices, shaping how their built-in displays guide users and communicate warnings.",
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
        "headline": "Small device screens need to communicate clearly.",
        "copy": "A smart kettle or blood-pressure monitor relies on a built-in interface to show setup, readings and status. The screen needs to tell users what is happening and how to respond."
      },
      {
        "headline": "I contributed to smart-device firmware and displays.",
        "copy": "I worked on smart-kettle firmware exploration, device setup and display behavior. I designed and implemented blood-pressure monitor display screens using LVGL, a graphics library for embedded devices, and built reusable display components."
      },
      {
        "headline": "Not every measurement should be shown as valid.",
        "copy": "A device needs to distinguish between a usable reading and conditions that require a warning or error message. Routing users to the appropriate feedback screen was part of the implementation."
      },
      {
        "headline": "I built reusable display elements and validation.",
        "copy": "I implemented logic to direct invalid measurements to the appropriate warning or error screen, along with reusable LVGL interface components. This connected device behavior to visible feedback."
      },
      {
        "headline": "A clearer experience without a phone.",
        "copy": "The work supports device setup and understandable measurement feedback directly on the hardware. It demonstrates my ability to work where software and physical products meet."
      }
    ],
    "diagram": [
      "Device input",
      "Firmware",
      "Check reading",
      "Display feedback"
    ],
    "contributions": [
      "Contributed to kettle firmware exploration and setup flows.",
      "Designed blood-pressure monitor display screens in LVGL.",
      "Built reusable components and warning/error validation."
    ]
  },
  "angular": {
    "title": "Angular Web Application",
    "label": "PROFESSIONAL WORK · WEB FRONTEND",
    "summary": "Web application screens that make multi-step workflows easier to navigate and consistent across different devices and screen sizes.",
    "stack": [
      "Angular",
      "TypeScript",
      "JavaScript",
      "HTML",
      "CSS"
    ],
    "steps": [
      {
        "headline": "A web application needs a consistent experience.",
        "copy": "When several modules support different workflows, users should not need to relearn the interface on every screen. The application also needs to work well at different screen sizes."
      },
      {
        "headline": "I built and improved application screens.",
        "copy": "I developed responsive Angular components and workflow screens across multiple modules. I improved layout structure and usability, created reusable interface elements, and contributed to how screens handle changing information."
      },
      {
        "headline": "Repeated interface patterns can diverge.",
        "copy": "Different screens can develop inconsistent layouts and duplicated code if every feature is built independently. The design challenge was maintaining a common appearance and behavior."
      },
      {
        "headline": "I focused on reusable components and better state handling.",
        "copy": "I used reusable Angular components and optimized how screens manage changing information, with attention to structure, usability and responsiveness."
      },
      {
        "headline": "A more consistent web application.",
        "copy": "The documented contributions support coherent workflows for users and make the screens easier to maintain as the product evolves."
      }
    ],
    "diagram": [
      "User action",
      "Reusable UI",
      "Screen data",
      "Workflow"
    ],
    "contributions": [
      "Built responsive screens across multiple modules.",
      "Improved layout, usability and design consistency.",
      "Developed reusable components and optimized state handling."
    ]
  },
  "alexa": {
    "title": "Sage Smart Kettle — Alexa UI",
    "label": "PROFESSIONAL WORK · VOICE & CONNECTED DEVICE",
    "summary": "An interactive smart-kettle companion for Alexa Echo Show, where people can view status, adjust controls, schedule use, change settings and learn about the product.",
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
        "headline": "A voice assistant with a screen can do more.",
        "copy": "A smart-kettle user should be able to see device status and settings, choose options and schedule a task on their Echo Show, not rely solely on spoken instructions."
      },
      {
        "headline": "I built the visual companion and connected features.",
        "copy": "I used TypeScript, Alexa Skills Kit and Alexa Presentation Language to create responsive screens. The multi-screen flow included a device carousel, interactive drag temperature dial, presets, scheduling, confirmation, device settings and an inline video to learn about the kettle."
      },
      {
        "headline": "Interactive controls and real device state must agree.",
        "copy": "A temperature control or scheduling choice needs to reach the skill and stay consistent with the connected device. The work also involved debugging API integrations and device-state synchronization."
      },
      {
        "headline": "I connected the interface to the services behind it.",
        "copy": "I created custom Alexa Vector Graphics and SendEvent hooks to relay user choices to the skill, integrated REST APIs and authentication for communication with cloud and connected devices, and collaborated on testing and troubleshooting those workflows."
      },
      {
        "headline": "Customers can interact with a connected product visually.",
        "copy": "The screens make device controls, scheduling, presets and status accessible through Echo Show and demonstrate my contribution across interface design, cloud integration and connected-product software."
      }
    ],
    "diagram": [
      "Echo Show",
      "Touch control",
      "Alexa skill",
      "Smart kettle"
    ],
    "contributions": [
      "Built the carousel, scheduling, presets, interactive dial and video screens.",
      "Integrated REST APIs, authentication and skill event handling.",
      "Debugged API integrations and device-state synchronization."
    ]
  },
  "qa": {
    "title": "Cross-platform Test Automation",
    "label": "PROFESSIONAL WORK · SOFTWARE QUALITY",
    "summary": "Automated checks of real mobile-app journeys to help the team catch problems and verify that features behave correctly on iPhones and Android devices.",
    "stack": [
      "TypeScript",
      "Jest",
      "End-to-end testing",
      "iOS",
      "Android"
    ],
    "steps": [
      {
        "headline": "A feature needs to work on different phones.",
        "copy": "A mobile app may behave differently across operating systems. Rechecking entire user journeys manually whenever software changes is time-consuming and can miss problems."
      },
      {
        "headline": "I automated and maintained user-journey tests.",
        "copy": "I implemented and migrated automated cases covering measurement history, including weight, blood pressure and baby history, and other app flows. I verified batches on iPhone and Android devices and addressed code-review feedback."
      },
      {
        "headline": "The same test can behave differently across phones.",
        "copy": "I investigated platform-specific issues, including calendar scrolling on iOS and differences in how blood-pressure measurement times were displayed. I also raised an intermittent Android test failure that needed further analysis."
      },
      {
        "headline": "I made the checks more reusable and handled platform differences.",
        "copy": "I consolidated shared picker and time-format logic, fixed relevant platform-specific failures and re-ran tests on real devices. I tracked the intermittent failure separately rather than treating it as resolved."
      },
      {
        "headline": "The team can verify changes more repeatably.",
        "copy": "These automated tests help make user-journey verification more consistent. My contribution includes test implementation, investigation, device verification and review."
      }
    ],
    "diagram": [
      "User journey",
      "Automated check",
      "Real phones",
      "Verify result"
    ],
    "contributions": [
      "Automated measurement-history and connected app workflows.",
      "Resolved platform-specific calendar and time-format test issues.",
      "Verified batches on iPhone and Android; reported unresolved intermittent failures."
    ],
    "note": "Additional professional work based on my documented work updates, separate from the seven original portfolio projects."
  },
  "alderhue": {
    "title": "Alderhue",
    "label": "INDEPENDENT PROJECT · IN DEVELOPMENT",
    "summary": "An ongoing project exploring how adaptable software and intelligent automation can help people manage everyday business tasks.",
    "stack": [
      "Full-stack architecture",
      "Product design",
      "Automation",
      "AI exploration"
    ],
    "steps": [
      {
        "headline": "Different teams need different workflows.",
        "copy": "People use different forms, rules and processes to manage their work. The product idea is to explore a reusable foundation that can adapt to these needs."
      },
      {
        "headline": "I am building a foundation for adaptable software.",
        "copy": "Alderhue is a long-term independent product-building project that combines software design, workflow management and automation. It remains in development."
      },
      {
        "headline": "Flexibility can create unnecessary complexity.",
        "copy": "Supporting different use cases without making the software difficult to use is a core design challenge."
      },
      {
        "headline": "Start with a small working foundation.",
        "copy": "The plan is to build a minimal reusable workflow engine, test it against concrete scenarios and extend it based on feedback. AI-assisted configuration and automation are future directions."
      },
      {
        "headline": "Build thoughtfully, then validate.",
        "copy": "The project is an opportunity to apply engineering, design and product thinking while learning from real workflows. It is not presented as a fully launched product."
      }
    ],
    "note": "In development; planned capabilities are distinguished from delivered work."
  }
};
