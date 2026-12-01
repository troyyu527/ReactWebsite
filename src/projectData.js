export const projectDataBIM = [
  {
    title: "LaGuardia Airport Terminal Redevelopment",
    client: "Skanska-Walsh",
    location: "Queens, NY, USA",
    jobs: [
      "Design & deliver construction pick plan and rigging required for steel erection",
      "Review minimum crane positions and flow as well as improve crane path which decreased time span in construction and saved extra cost through the use of 3D pick planning into Revit.",
      "Conduct site planning and clash detection monitoring."
    ],
    img: [
      "./img/BIM/LGA/main1.jpg",
      "./img/BIM/LGA/const1.jpg",
      "./img/BIM/LGA/const2.jpg",
      "./img/BIM/LGA/pick.png",
      "./img/BIM/LGA/CHRP.jpg",
      "./img/BIM/LGA/CHRP2.jpg",
      "./img/BIM/LGA/CHRP3.png",
      "./img/BIM/LGA/2020-02-07.png",
    ],
    
  },
  {
    title: "Unionport Bridge Replacement",
    client: "The Lane Construction",
    location: "Bronx, NY, USA",
    jobs: [
      "Create bridge profile, superelevation, and toposurface through Civil 3D.",
      "Implement Revit collaborate systems in overseeing BIM Team worksets, while working closely with contractor and engineer in addressing real time condition from BIM model.",
      "Present potential risk and conflict between proposed and current bridge spans and recommend effective resolution for site planning and roadway traffic control.",
      "Offer provisional support structure scheme, as well as follow-up steel shop drawing."
    ],
    img: [
      "./img/BIM/Unionport-Bridge/main.jpg",
      "./img/BIM/Unionport-Bridge/const1.jpg",
      "./img/BIM/Unionport-Bridge/const2.jpg",
      "./img/BIM/Unionport-Bridge/const3.jpg",
    ],
    video:[
      "./video/unionport/pick order.mp4",
    ]
  },
  {
    title: "Myrtle Avenue Viaduct Rehabilitation",
    client: "Schiavone Construction",
    location: "Brooklyn/Queens, NY, USA",
    jobs: [
      "Proactively communicate with site manager and surveyor to produce employee walkway and tie-in locations.",
      "Gather proposed train rail plan and existing site survey data, while regulating design rail in alignment with designate elevation point and slope.",
      "Generate miscellaneous steel shop drawings, including stair, ladder, railing, and bollard."
    ],
    img: [
      "./img/BIM/Myrtle-Avenue-Viaduct/main.jpg",
      "./img/BIM/Myrtle-Avenue-Viaduct/steelshop_3d.png",
      "./img/BIM/Myrtle-Avenue-Viaduct/elev.png",
      "./img/BIM/Myrtle-Avenue-Viaduct/2019-09-20.png",
      "./img/BIM/Myrtle-Avenue-Viaduct/2019-09-20(1).png",
      "./img/BIM/Myrtle-Avenue-Viaduct/2019-09-20(7).png",

    ],
  },
  {
    title: "Goethals Bridge: Travis Spur Rail Bridge Replacement",
    client: "Kiewit-Weeks-Massman",
    location: "Staten Island, NY/Elizabeth, NJ, USA",
    jobs: [
      "Design both proposed and existing bridge model and toposurface.",
      "Eliminate potential conflict that arise during bridge erection by streamlining SPMT traveling path and provide risk assessment.",
      "Utilize BIM technology to create site planning with ideal engineering solution and successfully attain super weekend bridge erection"
    ],
    img: [
      "./img/BIM/Goethals-Bridge/bridge.jpg",
      "./img/BIM/Goethals-Bridge/construction.jpg",
      "./img/BIM/Goethals-Bridge/spmt.jpg",
      "./img/BIM/Goethals-Bridge/pick.png",
      "./img/BIM/Goethals-Bridge/pick2.png",
      "./img/BIM/Goethals-Bridge/spmt.png",

    ],
  },
  {
    title: "Kosciuszko Bridge Replacement - Phase One",
    client: "Skanska",
    location: "Brooklyn/Queens, NY, USA",
    jobs: [
      "Collected all as-built drawings and contract drawings and survey data to develop existing and proposed bridge, Created BIM Revit model and maintained its life-cycle.",
      "Proficient in site planning, ensuring optimal construction layout, safe demolition area identification, and assessment of potential risks within the construction site.",
      "Collaborated with cross-functional team for integration of BIM system.",
      "Prepared real-time erection/demolition sequence simulation and animation using Navisworks, as well as CAD drawing for official review."
    ],
    img: [
      "./img/BIM/Kosciuszko-Bridge/main.jpg",
      "./img/BIM/Kosciuszko-Bridge/const.jpg",
      "./img/BIM/Kosciuszko-Bridge/const3.png",
      "./img/BIM/Kosciuszko-Bridge/const4.png",
      "./img/BIM/Kosciuszko-Bridge/const5.png",
      "./img/BIM/Kosciuszko-Bridge/const6.png",
      "./img/BIM/Kosciuszko-Bridge/const7.png",
      "./img/BIM/Kosciuszko-Bridge/const2.jpg",

    ],
    video:[
      "./video/k/Kbridge main span demo.mp4",
      "./video/k/TRUSS SPAN DEMO.mp4",
    ]
  },
  {
    title: "Metropolitan Avenue Bascule Bridge Over English Kills Rehabilitation",
    client: "Kiewit Construction",
    location: "Brooklyn, NY",
    jobs: [
      "Outlined bascule bridge model and fender system and 3D simulation for machinery room removal sequence.",
      "Took charge of creating engineering drawing, load take-off calculation, and rigging detail.",
    ],
    img: [
      "./img/BIM/Metropolitan-Avenue-Bascule-Bridge/main.jpg",
      "./img/BIM/Metropolitan-Avenue-Bascule-Bridge/plan.png",
      "./img/BIM/Metropolitan-Avenue-Bascule-Bridge/open.png",
      "./img/BIM/Metropolitan-Avenue-Bascule-Bridge/section.png",

    ],
  },
]



export const projectDataCS = [
  {
    title: "UNO Multiplayer Web Game",
    des: "Real-time online UNO built with React, TypeScript, and Cloudflare Workers — play friends by room code, or three AI opponents",
    link: "https://troyyu527.github.io/uno-web-game",
    source: "https://github.com/troyyu527/uno-web-game",
    jobs: [
      "Built real-time multiplayer on Cloudflare Durable Objects and WebSockets: 4-digit room codes, live presence, and reconnect — a single-writer authority model keeps every client in step while the game rules run in the browser.",
      "Kept the table playing through disconnects — an abandoned seat passes to the AI, and a latecomer can drop into it mid-game.",
      "Wrote the rules as a pure, immutable TypeScript engine driving a heuristic AI.",
      "Rebuilt the client on Vite, React 18, TypeScript, Zustand, and Tailwind, with a backend-agnostic auth/save layer that runs on a Cloudflare Worker (D1) or falls back to localStorage."
    ],
    img: [
      "./img/CS/UNO/main.png",
      "./img/CS/UNO/game-menu.png",
      "./img/CS/UNO/game-turn.png",
      "./img/CS/UNO/draw-4.png",
      "./img/CS/UNO/draw-4-pen.png",
      "./img/CS/UNO/game-pause.png",
    ],
    video: ["./video/web/UnoWebGame.mp4"],
  },
  {
    title: "Visualization of Data Structures & Sorting Algorithms",
    des: "Animated walkthroughs of 8 data structures and 6 sorting algorithms, D3.js-driven and installable offline",
    link: "https://troyyu527.github.io/visual-algo",
    source: "https://github.com/troyyu527/visual-algo",
    jobs: [
      "Animated eight data structures — array, linked list, stack, queue, hash table, binary search tree, heap, and graph — each stepping through its own insert, search, and delete operations.",
      "Visualized six sorting algorithms (bubble, insertion, selection, merge, quick, heap) with live comparison and swap animations, plus a 3D force-directed graph explorer.",
      "Added a live metrics HUD that counts comparisons, swaps, and elapsed time as each sort runs, shown next to its best, average, and worst-case Big-O, with pause/resume and adjustable speed, array size, and value range.",
      "Refactored the codebase into a registry-driven module structure separating data structures, renderers, and page controllers — a zero-build static site with no toolchain to maintain."
    ],
    img: [
      "./img/CS/Visual-Data/data-tree.png",
      "./img/CS/Visual-Data/data-graph.png",
      "./img/CS/Visual-Data/algo-heapsort.png",
      "./img/CS/Visual-Data/algo-quicksort.png",
    ],
    video: ["./video/web/VisualAlgo.mp4"],
  },
  {
    title: "Hide & Seek Pathfinding Visualizer",
    des: "Race six pathfinding algorithms across a weighted grid and see which one actually suits the map",
    link: "https://troyyu527.github.io/hidenseek",
    source: "https://github.com/troyyu527/hidenseek",
    jobs: [
      "Implemented six search algorithms — Dijkstra, A*, BFS, DFS, Greedy best-first, and bidirectional search — animated cell by cell as they explore.",
      "Built a comparison mode that races them on the same map and plots cost against cells explored, recommending the best fit by a lexicographic rule: optimal route first, then least work.",
      "Modelled weighted terrain, so sand costs more to cross than open ground and the algorithms visibly diverge on where they're willing to go.",
      "Designed an editable grid with wall painting, random maze generation, and preset scenarios, on a React 18 + Vite component architecture."
    ],
    img: [
      "./img/CS/HideNSeek/main.png",
      "./img/CS/HideNSeek/seek.png",
      "./img/CS/HideNSeek/maze.png",
    ],
    video: ["./video/web/HideNSeek.mp4"],
  },
  
]

// BIM Software page — Windows desktop tools for IFC / openBIM models.
export const projectDataBIMSoftware = [
  {
    title: "IFC Viewer",
    des: "A Windows desktop viewer for IFC building models — 3D view, picking, properties and an object tree",
    linkNote: "Windows desktop app (C#, WPF, xBIM)",
    source: "https://github.com/troyyu527/IFCViewer",
    jobs: [
      "Built in C# / WPF (MVVM) on xBIM: opens IFC2x3 and IFC4 files from small samples to several hundred MB on a background thread, in the file's own colors with Revit-style category defaults.",
      "Rendered with HelixToolkit (DirectX 11): orbit, pan and zoom, click and Ctrl+click picking with a blue highlight, isolate / hide / reset, and an object tree linked both ways with the 3D selection.",
      "Properties panel with attributes, property sets, quantities and materials in feet-inches; search by Revit Element ID.",
      "Large-file engineering: models over 100 MB move to xBIM's on-disk storage, so models of several hundred MB with tens of thousands of elements open without running out of memory."
    ],
    img: [
      "./img/BIM-Software/IfcViewer/building.png",
      "./img/BIM-Software/IfcViewer/properties.png",
      "./img/BIM-Software/IfcViewer/hvac.png",
      "./img/BIM-Software/IfcViewer/house.png",
    ],
    video: ["./video/bim-software/IfcViewer.mp4"],
  },
  {
    title: "Engineering Model QA",
    des: "A Windows desktop workbench that checks IFC4 models against rule profiles and compares two revisions — Resolved, Persistent or New",
    linkNote: "Windows desktop app (C#, WPF, xBIM)",
    source: "https://github.com/troyyu527/EngineeringModelQA",
    jobs: [
      "Model Check: five rule types — required property, unique value, naming pattern, material and storey assigned — run on a background thread with progress and cancel; findings show expected vs. observed values and guidance.",
      "Revision Compare: elements match by IFC GlobalId and findings by rule, GlobalId and a stable condition key, so a finding on a deleted element is never counted as resolved.",
      "C# / .NET Framework 4.8, WPF + MVVM and xBIM, with rules kept free of WPF and xBIM; fully offline and deterministic."
    ],
    img: [
      "./img/BIM-Software/EngineeringModelQA/model-check.png",
      "./img/BIM-Software/EngineeringModelQA/revision-compare.png",
      "./img/BIM-Software/EngineeringModelQA/structural-check.png",
      "./img/BIM-Software/EngineeringModelQA/settings.png",
    ],
    video: ["./video/bim-software/EngineeringModelQA.mp4"],
  },
]

// Revit & APS page — Troy BIM Tools: Revit 2025 add-ins and an Autodesk Platform Services app.
// Demos were recorded in Revit 2025 (Viewer mode) on Autodesk's Snowdon Towers sample models.
// Source code: the public TroyBimTools repository; each card's `source` links to its folder.
const REVIT_NOTE = "Revit 2025 add-in (C#, .NET 8)";
const REVIT_REPO = "https://github.com/troyyu527/TroyBimTools/tree/main/";
export const projectDataRevit = [
  {
    title: "Revit AI Agent",
    des: "An AI assistant inside Revit that runs fully offline — a local model, its own MCP server, and every change previewed before it is applied",
    linkNote: "Revit 2025 add-in (C#, .NET 8) with a local model (Ollama)",
    source: REVIT_REPO + "RevitAiAgent",
    jobs: [
      "Two processes in C#: the Revit add-in (WPF pane, Revit API through an ExternalEvent queue) and an Agent Host with the model client, an MCP server and code search, linked by a named pipe — no AI libraries load into Revit.",
      "A router with JSON-schema output picks the intent and at most 6 tools for a local qwen3:8b; code, not the model, resolves grids, types and units. 95% correct on a 65-case eval set (96% tool choice and arguments).",
      "Changes are ChangePlans: drawn in the view with DirectContext3D and listed in a card, applied only on Apply as one undo step; the same tools serve any MCP client.",
      "NYC Building Code answers from a local hybrid index (SQLite FTS5 + embeddings over 168 PDFs) with section and page citations checked against what was retrieved; geometry checks for wheelchair turning space and door clearances drawn in the view.",
    ],
    img: [
      "./img/Revit/RevitAiAgent/change-preview.png",
      "./img/Revit/RevitAiAgent/code-citation.png",
      "./img/Revit/RevitAiAgent/turning-space.png",
      "./img/Revit/RevitAiAgent/read-isolate.png",
    ],
    video: ["./video/revit/RevitAiAgent.mp4"],
  },
  {
    title: "BIM Health Cloud",
    des: "Upload a Revit model, check it in the cloud with the desktop add-in's own engine, and see the issues in 3D",
    linkNote: "Web app on Autodesk Platform Services (TypeScript, React, Fastify) · runs locally",
    source: REVIT_REPO + "BimHealthCloud",
    jobs: [
      "Autodesk Platform Services pipeline: OSS upload, Model Derivative translation (SVF2), and Design Automation for Revit 2025 running the Model Health Checker's own C# engine headless — one engine, two hosts.",
      "Dashboard with the APS Viewer: every element colored by its worst issue; clicking an issue isolates and zooms to its element (issues map to Viewer elements by Revit UniqueId).",
      "Score trend combining cloud scans and desktop scans imported from the add-in, with one JSON Schema checked in both C# and TypeScript.",
      "The server keeps the APS secret, meters every paid call against a monthly budget and blocks a job before anything is charged.",
    ],
    img: [
      "./img/Revit/BimHealthCloud/dashboard.png",
      "./img/Revit/BimHealthCloud/model-colored.png",
      "./img/Revit/BimHealthCloud/issue-isolated.png",
      "./img/Revit/BimHealthCloud/usage.png",
    ],
    video: ["./video/revit/BimHealthCloud.mp4"],
  },
  {
    title: "Model Health Checker",
    des: "Rule-based model checks inside Revit with a health score, colors in the view and live re-checks as you edit",
    linkNote: REVIT_NOTE,
    source: REVIT_REPO + "ModelHealthChecker",
    jobs: [
      "Rule engine driven by a JSON rule file plus Revit's own warnings: a whole-model scan of about 1,000 elements in under half a second, read-only, with a health score that counts each element once at its worst severity.",
      "Dockable WPF pane with filters, Locate (switches to a view that shows the element), temporary isolate and severity colors in the view that restore the user's own overrides.",
      "Live mode with Dynamic Model Update (IUpdater): an edit is re-checked in about a second — clearing a door type's Fire Rating adds its 14 doors as critical issues by themselves.",
      "Excel report and score trend; rules for architecture, structure and MEP; the same engine runs headless in the cloud (BIM Health Cloud).",
    ],
    img: [
      "./img/Revit/ModelHealthChecker/colors-in-view.png",
      "./img/Revit/ModelHealthChecker/scan-results.png",
      "./img/Revit/ModelHealthChecker/live-mode.png",
      "./img/Revit/ModelHealthChecker/locate.png",
    ],
    video: ["./video/revit/ModelHealthChecker.mp4"],
  },
  {
    title: "Parameter Sync Pro",
    des: "Revit parameters to Excel and back, with a difference preview and one undoable sync",
    linkNote: REVIT_NOTE,
    source: REVIT_REPO + "ParameterSyncPro",
    jobs: [
      "Exports chosen instance and type parameters of chosen categories to Excel with ClosedXML (no Excel needed); parameters keyed by built-in id or shared GUID, so it works in any Revit language.",
      "Import shows every difference before anything changes — update, invalid value, read-only, not found, type conflict — computed by a pure C# diff with no Revit dependency.",
      "Sync applies only the ticked changes in one transaction with a sub-transaction per element: a refused value rolls back alone, and one Undo reverts the whole sync.",
      "Modeless window over one ExternalEvent queue, unit conversion through Revit's own parser, and saved mapping profiles.",
    ],
    img: [
      "./img/Revit/ParameterSyncPro/import-preview.png",
      "./img/Revit/ParameterSyncPro/choose-parameters.png",
      "./img/Revit/ParameterSyncPro/sync-done.png",
    ],
    video: ["./video/revit/ParameterSyncPro.mp4"],
  },
  {
    title: "Auto-Sheet Generator",
    des: "Sheets with title blocks, parameters and placed views, made in batch from an Excel sheet list",
    linkNote: REVIT_NOTE,
    source: REVIT_REPO + "AutoSheetGenerator",
    jobs: [
      "Validates every row of a sheet list against the project before anything is made: duplicates, numbers already used, characters Revit refuses (found by trying each one in Revit), missing title blocks.",
      "Live preview of an existing sheet inside the window with Revit's PreviewControl, and a layout sketch for new sheets from the same placement math the batch uses.",
      "Batch of 99 sheets with 20 views placed in under 40 s: a sub-transaction per sheet so a failure never leaves an orphan sheet, views centered in the title block's drawing area, Undo in a few steps.",
      "Updates existing sheets and Project Information; batch PDF/DWG export with naming rules.",
    ],
    img: [
      "./img/Revit/AutoSheetGenerator/sheet-list.png",
      "./img/Revit/AutoSheetGenerator/live-preview.png",
      "./img/Revit/AutoSheetGenerator/batch-done.png",
      "./img/Revit/AutoSheetGenerator/made-sheet.png",
    ],
    video: ["./video/revit/AutoSheetGenerator.mp4"],
  },
  {
    title: "Smart Auto-Dimensioner",
    des: "Dimension strings for a whole floor plan in one click: grids, columns, walls, doors and windows",
    linkNote: REVIT_NOTE,
    source: REVIT_REPO + "SmartAutoDimensioner",
    jobs: [
      "Reads the plan, plans the strings in pure C# (grouped by direction and row, center-to-center and overall) and writes them as one Undo step: on a Snowdon Towers floor, 21 strings for grids and doors by default, or 129 with walls ticked, in about 2 s.",
      "Uses real references — grid lines, wall centerlines, door and window center planes — and reads every created dimension back to check it within 0.1 mm.",
      "Live offset slider moves the tool's dimensions with values unchanged; Extensible Storage tags let a rerun replace only the tool's own dimensions, never the user's.",
      "Dockable pane with pick mode and settings saved in the project (DataStorage).",
    ],
    img: [
      "./img/Revit/SmartAutoDimensioner/close-up.png",
      "./img/Revit/SmartAutoDimensioner/run-whole-plan.png",
      "./img/Revit/SmartAutoDimensioner/offset-moved.png",
    ],
    video: ["./video/revit/SmartAutoDimensioner.mp4"],
  },
]

// AI Projects page — LLM and agent projects.
export const projectDataAI = [
  {
    title: "AI Career Assistant",
    des: "Ask my AI twin about my career — a RAG chatbot over my own knowledge base, with sources and project media",
    link: "https://troyyu527.github.io/MyAIPersona/",
    source: "https://github.com/troyyu527/MyAIPersona",
    backup: { label: "Hugging Face version (Python, Gradio)", link: "https://troy0527-troy-ai-persona.hf.space" },
    jobs: [
      "Built retrieval-augmented generation (RAG) over a curated knowledge base of my career: questions are rewritten with the conversation, searched in a vector index, and answered in my voice from the retrieved facts only.",
      "Streams answers from a Cloudflare Worker (TypeScript, LangChain.js) on Workers AI and Vectorize, with source chips, project photos and simulation videos; guarded with rate limits, an origin allow-list and honest \"I don't know\" and NDA rules.",
      "Embedded on this site as the \"Ask my AI\" button, loaded only when it is first opened so the portfolio itself stays fast."
    ],
    img: [
      "./img/AI/AIAssistant/main.png",
      "./img/AI/AIAssistant/answer-media.png",
      "./img/AI/AIAssistant/portfolio-panel.png",
    ],
    video: ["./video/ai/AICareerAssistant.mp4"],
  },
  {
    title: "BIM AI Agent",
    des: "A team of AI agents checks IFC building models against the NYC building codes in the browser — every finding cites the code clause it comes from",
    link: "https://troyyu527.github.io/BIM_AI_Agent/",
    source: "https://github.com/troyyu527/BIM_AI_Agent",
    jobs: [
      "Multi-agent QA pipeline in LangGraph.js: a Planner picks the code topics for each model, then a Researcher, Rule Author, Checker and Reviewer turn the code text into checkable rules with verbatim quotes and graded severities. Clashes, fire door ratings and model data are checked deterministically.",
      "Hybrid RAG over 168 official NYC code PDFs (7,045 chunks): Vectorize embeddings plus D1 full-text search, fused and reranked, with section, page and a PDF preview for every citation.",
      "Live AI assistant: a Supervisor routes each question to code search, the findings or the model data, then answers with evidence and drives the 3D view (highlight, isolate, show level). It advises on fixes and never edits the model.",
      "React, Three.js and web-ifc in the browser; a Cloudflare Worker with Workers AI, Vectorize, D1 and Durable Objects on the free plan, with a daily AI budget guard, per-session limits and cached searches."
    ],
    img: [
      "./img/AI/BimAiAgent/overview.jpg",
      "./img/AI/BimAiAgent/model.jpg",
      "./img/AI/BimAiAgent/report.jpg",
      "./img/AI/BimAiAgent/documents.jpg",
    ],
    video: ["./video/ai/BimAiAgent.mp4"],
  },
]
