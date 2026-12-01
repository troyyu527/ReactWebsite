import React from 'react'
import { Link } from 'react-router-dom'

// The web résumé is the detailed version. The DOWNLOAD RESUME button gives the two-page
// BIM Software Engineer PDF (public/download/TroyYu_Resume.pdf), which is a shorter selection of this page.
function Resume() {
  return (
    <div className='page'>
      <div className="resume">
        <h1>Resume</h1>
        <p className='resume-headline'>Software Engineer &nbsp;|&nbsp; Applied AI &amp; BIM Automation</p>

        {/* ---------------- Summary ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Summary</h2>
            <a href={`${process.env.PUBLIC_URL || ''}/download/TroyYu_Resume.pdf`}
              download="TroyYu_Resume.pdf"
            >
              <span className='download'>DOWNLOAD RESUME</span></a>
          </div>
          <p className='resume-summary'>
            Software engineer with <b>10+ years in the AEC industry</b>, including 6+ years leading BIM initiatives and
            4–5 years of hands-on software development. I design and ship software end to end: <b>C#/.NET</b> desktop
            applications, <b>Revit, Civil 3D and Tekla API</b> automation, and <b>TypeScript</b> web apps and services. I
            bring <b>LLMs into working software</b> — multi-agent LangGraph workflows, hybrid RAG with verifiable
            citations and an AI agent inside Revit built on MCP — while keeping deterministic code in charge of what must be
            correct: LLMs read, plan and explain, code measures and decides, and every change waits for the user's
            approval.
          </p>
          <p className='resume-summary'>
            Before software became my full-time work, I led a firm-wide CAD-to-BIM transition and delivered BIM for
            more than $6B of New York infrastructure, then set BIM standards and digital-delivery workflows at AECOM.
            That background is why my tools are built around how engineers actually work.
          </p>
        </div>

        {/* ---------------- Experience ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Experience</h2>
          </div>

          <div className='main-con'>
            <div className='first-con'>
              <h3>01/2026 - 06/2026</h3>
              <p>Software Engineer</p>
              <p>BlueScope Buildings North America, Inc.</p>
              <p>(Contract via Innova Solutions)</p>
              <p>Kansas City, MO, USA</p>
            </div>
            <div className='second-con'>
              <p className='role-intro'>
                Software engineer on the team that builds BlueScope's internal engineering applications: an in-house,
                model-driven design platform that runs inside Tekla Structures, where structural elements are created
                through BlueScope-designed screens with input-format and structural-rule validation.
              </p>
              <ul>
                <li><b>New development:</b> designed and built new WPF screens together with their ViewModels and the business logic behind them — input handling, format validation and structural-rule validation before data reaches the model — in C#, .NET Framework and WPF/MVVM on the Tekla Open API.</li>
                <li><b>Migration and modernization:</b> owned the UI side of moving legacy plugins onto the next-generation platform — redesigned validation and screens, and refactored ViewModels and View bindings into reusable components for easier maintenance, scaling and support.</li>
                <li>Automated steel-building design and detailing steps through API-driven tooling, reducing manual effort; built reusable ViewModels, UI components and application frameworks following WPF MVVM architecture and enterprise design patterns.</li>
                <li>Trained through BlueScope's AI-development program and used Copilot and LLMs daily in production; built a library of reusable prompts and skills for recurring coding tasks, which let legacy plugins be migrated to refactored code and redesigned UIs much faster than by hand.</li>
                <li>Used LLMs for code generation, code review, technical research, debugging, documentation and legacy-code migration, with every suggested change reviewed before merge.</li>
                <li>Took part in architecture discussions, solution design reviews, sprint planning and technical decisions in an Agile Scrum team (Azure DevOps, Git).</li>
              </ul>
              <p className='role-note'>Products, screens and code are covered by an NDA.</p>
            </div>
          </div>

          <div className='main-con'>
            <div className='first-con'>
              <h3>01/2024 - 12/2025</h3>
              <p>BIM Supervisor - Digital Solutions</p>
              <p>AECOM</p>
              <p>New York, NY, USA</p>
            </div>
            <div className='second-con'>
              <p className='role-intro'>
                In AECOM's Digital Solutions department, responsible for how project teams delivered BIM and digital
                information on NYC Economic Development Corporation waterfront infrastructure: the United Nations
                Waterfront Esplanade (~$120–153M) and Seaport Coastal Resiliency (up to $229M). "Supervisor" meant
                supervising the data and the BIM process: I directed BIM colleagues on production tasks and trained new
                team members, working alongside the project managers.
              </p>
              <h4 className='sub-head'>BIM delivery</h4>
              <ul>
                <li>Led the development and rollout of BIM standards, protocols, digital-delivery workflows and cloud-collaboration strategies for multidisciplinary Civil, Structural and BIM teams.</li>
                <li>Ran model validation, QA/QC and BIM data management against project standards and client requirements; set up Revit worksharing and deployed project environments on Autodesk Construction Cloud, governing model exchange with partners.</li>
                <li>Trained new team members through lectures and hands-on sessions on how projects are run and how to work in Revit; evaluated and piloted new BIM technologies, APIs and plugins.</li>
              </ul>
              <h4 className='sub-head'>Automation &amp; software</h4>
              <ul>
                <li><b>UN Waterfront Esplanade — from pain point to adopted tool.</b> The alignment around the UN Headquarters kept changing, and every change rippled down a long chain: Structural redesigned and redrew, then the Revit model was rebuilt by hand. I traced where the delays came from with Civil, Structural and the PM, made the case and secured budget hours, then architected a parameter-driven Civil 3D → Excel → Revit pipeline:
                  <ul>
                    <li>a C# Civil 3D command exports the alignment and profile; Structural's design parameters (pier height, girder size, deck depth…) live as attributes in template drawings, extracted the same way;</li>
                    <li>a Dynamo graph rebuilds the model from parametric Revit families mapped 1:1 to the data, so a design change became a data update instead of a remodel, and engineers could change a value and see it in 3D;</li>
                    <li>proved the build in C# on the Revit API, then delivered it in Dynamo and Excel on purpose, so the engineers and the BIM team could own and extend it.</li>
                  </ul>
                </li>
                <li>Wrapped the C/C++ Bentley ProjectWise API in a reusable C# library and built a desktop file explorer so the team could read project files without the full check-out workflow.</li>
                <li>Developed Revit API add-ins and C# libraries for parameter extraction, element filtering and model analysis — a personal add-in bundle served as the sandbox for proving approaches, which were then handed over as Dynamo graphs the BIM team could maintain.</li>
                <li>Automated CAD/BIM data extraction and translation with Dynamo, Python, SQL/SQLite and Excel, making deliverables consistent and reducing manual processing.</li>
              </ul>
            </div>
          </div>

          <div className='main-con'>
            <div className='first-con'>
              <h3>10/2014 - 12/2022</h3>
              <p>BIM Engineer</p>
              <p>Urbantech Consulting Engineering PC</p>
              <p>New York, NY, USA</p>
            </div>
            <div className='second-con'>
              <p className='role-intro'>
                A New York structural and construction engineering consultancy working for large contractors (Skanska,
                Walsh, Kiewit, Lane Construction, Schiavone) on bridges, airports and transit structures. My title was BIM
                Engineer; in practice the role also covered the company's in-house software development.
              </p>
              <h4 className='sub-head'>BIM leadership</h4>
              <ul>
                <li>Led the firm's transition from CAD to BIM: established BIM standards, modeling practices, family and parameter libraries, coordination workflows and digital information management.</li>
                <li>Built the company's BIM function and led a team of ~5 engineers implementing BIM and the in-house extensions; trained and mentored colleagues.</li>
                <li>BIM/CAD software lead: evaluated and purchased software, managed the Autodesk network license server and ran CAD QA/QC.</li>
              </ul>
              <h4 className='sub-head'>Project delivery — more than $6B of New York infrastructure</h4>
              <ul>
                <li>Model-to-construction BIM for PANYNJ, NYSDOT, NYC DOT and MTA contractors: LaGuardia Terminal B (~$4B), Goethals Bridge ($1.5B), Kosciuszko Bridge ($555M), Unionport Bridge ($232M), the Myrtle Avenue Viaduct and the Metropolitan Avenue Bascule Bridge (<Link to="/Projects">see Projects</Link>).</li>
                <li>3D crane pick plans and rigging for steel erection, construction-sequence simulations and animations in Navisworks, site planning and logistics, clash detection, load take-off and steel shop drawings.</li>
                <li>Custom Revit families (a 3D smart crane, jacks and accessories, 2D detail items) and AutoCAD dynamic-block libraries for cranes and site equipment.</li>
              </ul>
              <h4 className='sub-head'>Automation &amp; in-house software</h4>
              <ul>
                <li>Developed Revit, AutoCAD and Civil 3D plugins in C# using custom metadata structures to automate data extraction, model management and CAD/BIM interoperability — including a ribbon menu that deployed the firm's parametric families; an estimated 10–15% productivity gain for daily users (never formally measured).</li>
                <li>Ran an end-to-end data pipeline (ETL) combining GIS models, LiDAR point-cloud scans and design data into BIM models; reduced point-cloud noise in Python to align scans with designs.</li>
                <li>Built a Python rebar bill-of-materials app with automatic validation for reinforcing-steel design errors, and a C# Autodesk license manager for real-time seat tracking.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------------- Selected Software Projects ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Selected Software Projects</h2>
          </div>

          <h4 className='group-head'>Revit API — <Link to="/RevitAPS">screenshots and demo videos</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>Revit AI Agent</p>
              <p>C#, .NET 8, Revit API, MCP, Ollama, SQLite</p>
            </div>
            <div className='second-con'>
              <ul>
                <li><b>Offline AI assistant inside Revit 2025, built on MCP:</b> from plain-English requests it finds, selects and isolates elements, answers code questions, runs code checks and proposes four changes: <b>setting parameters, placing columns and walls on grids, and adding levels</b>.</li>
                <li><b>Engineer in the loop:</b> the agent never edits the model by itself. Each change is previewed in the view; the engineer clicks <b>Apply</b> (one undo reverses it) or <b>Cancel</b>. <b>JSON-schema output</b> keeps the AI to the right tools, and plain code works out grids, types and units.</li>
                <li><b>Building-code answers and checks:</b> answers come from a local hybrid index over <b>168 NYC code PDFs</b>, with every citation checked against what was retrieved; stair, door and accessibility-clearance checks are computed in code, not by the AI, and drawn in the view.</li>
              </ul>
            </div>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <p>Revit Automation Suite</p>
              <p>C#, .NET 8, Revit API, WPF/MVVM, ClosedXML</p>
            </div>
            <div className='second-con'>
              <ul>
                <li><b>Auto-Sheet Generator:</b> validates a drawing register against the project, then batch-creates sheets with title blocks, parameters and placed views, with a live sheet preview and PDF/DWG export.</li>
                <li><b>Parameter Sync Pro:</b> Revit ↔ Excel parameter round-trip with a full difference preview; only the ticked changes are applied, in one undoable sync where a refused value rolls back alone.</li>
                <li><b>Smart Auto-Dimensioner:</b> dimensions a whole floor plan in one click, sorting grids, columns, walls, doors and windows into rows; a rerun replaces only its own dimensions, never the user's.</li>
                <li><b>Model Health Checker:</b> scores a model against JSON rules and Revit's own warnings, colors issues by severity in the view, re-checks edits as you work and exports an Excel report.</li>
              </ul>
            </div>
          </div>
          <h4 className='group-head'>AI &amp; LLM applications — <Link to="/AIProjects">details and demo videos</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>BIM AI Agent (web, live)</p>
              <p>TypeScript, LangGraph.js, RAG, Cloudflare Workers AI, React, Three.js, web-ifc</p>
            </div>
            <div className='second-con'>
              <ul>
                <li><b>QA workflow (LangGraph, 4 AI agents):</b> the <b>Planner</b> picks the code topics to check; the <b>Researcher</b> turns each into search terms for the 168 code PDFs; the <b>Rule Author</b> writes each requirement as a checkable rule; and the <b>Reviewer</b> grades each finding and explains it with a fix hint. Plain code does all the measuring (clashes, fire doors, model data, rule checks), so the AI never decides pass or fail.</li>
                <li><b>Report and 3D viewer with proof:</b> issues appear in a QA report and a 3D model viewer that colors them by severity and highlights each one, and every issue carries its evidence: code section, page, verbatim quote and a link to the source PDF.</li>
                <li><b>Live AI assistant (LangGraph, 2 AI agents):</b> engineers search the codes or ask the assistant: the <b>Supervisor</b> routes each question to code search, findings or model data, and the <b>Writer</b> answers with citations and drives the 3D view; it advises on fixes, never edits the model.</li>
              </ul>
            </div>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <p>AI Career Assistant (live)</p>
              <p>TypeScript, LangChain.js, RAG, Cloudflare Workers AI, Vectorize, React</p>
            </div>
            <div className='second-con'>
              <ul>
                <li><b>RAG assistant over my own career knowledge base</b> — the "Ask my AI" button on this site: each question is rewritten with the conversation, searched in a vector index and answered only from the retrieved facts, with an honest "I don't know" when the facts aren't there.</li>
                <li><b>Answers with proof:</b> streamed replies with source chips for every fact, plus project photos and simulation videos shown right in the chat.</li>
                <li><b>Safe to leave public:</b> input checks and per-visitor rate limits on a Cloudflare Worker; a second version runs in Python with Gradio on Hugging Face.</li>
              </ul>
            </div>
          </div>
          <h4 className='group-head'>Desktop BIM software — <Link to="/BIMSoftware">details and demo videos</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>Engineering Model QA</p>
              <p>C#, .NET, WPF/MVVM, xBIM, IFC4</p>
            </div>
            <div className='second-con'>
              <ul>
                <li><b>Deterministic model QA, the groundwork for BIM AI Agent:</b> a desktop workbench that checks IFC4 models against rules an engineer writes in a JSON profile (required properties, unique marks, naming patterns, assigned materials and storeys). Every result is repeatable and explained, expected vs. observed with guidance, and missing data is reported as not evaluated, never as a false failure.</li>
                <li><b>Revision Compare:</b> compares two model revisions, labeling every issue <b>Resolved, Persistent or New</b> by IFC GlobalId, showing what was fixed.</li>
              </ul>
            </div>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <p>IFC Viewer</p>
              <p>C#, WPF/MVVM, xBIM, DirectX 11</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Desktop IFC2x3/IFC4 viewer: 3D navigation, picking with highlight, isolate/hide, a properties panel and a spatial tree linked both ways with the 3D view, plus search by Revit Element ID.</li>
                <li>Opens models of several hundred MB on a background thread by switching large files to on-disk storage (a 385 MB, 56,000-element model loads without running out of memory).</li>
              </ul>
            </div>
          </div>
          <h4 className='group-head'>Web applications — <Link to="/WebApps">details and demo videos</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>UNO Multiplayer Web Game (live)</p>
              <p>React, TypeScript, Vite, Cloudflare Workers (D1), Tailwind</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Architected real-time online multiplayer on Cloudflare Workers using a single-writer authority model — the acting seat owns its move and the host owns unattended seats — keeping four clients consistent while the game rules run entirely in the browser.</li>
                <li>Engineered resilience into live sessions: presence tracking hands an abandoned seat to the AI, players reconnect into their seat after a refresh, and newcomers can claim an AI seat mid-game through atomic, server-serialized seat claims.</li>
                <li>Implemented the rules as a pure, immutable TypeScript engine independent of React, driving a heuristic weighted-decision AI.</li>
                <li>Migrated the application from Next.js to Vite + React 18 + TypeScript, behind a backend-agnostic auth and persistence layer that runs on a Cloudflare Worker (D1, JWT sessions) or falls back to localStorage.</li>
              </ul>
            </div>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <p>Visualization of Data Structures &amp; Algorithms (live)</p>
              <p>D3.js, JavaScript, SVG, jQuery UI</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Built animated, step-by-step visualizations of eight data structures (array, linked list, stack, queue, hash table, BST, heap, graph) and six sorting algorithms, using D3.js and SVG rendering plus a 3D force-directed graph explorer.</li>
                <li>Refactored the codebase into a registry-driven module architecture that separates data-structure logic, renderers, and page controllers, keeping the project a zero-build static site with no toolchain to maintain.</li>
                <li>Added a live metrics HUD that tracks comparisons, swaps, and elapsed time during each sort, displayed alongside best, average, and worst-case Big-O complexity, with pause/resume and adjustable speed, array size, and value range.</li>
              </ul>
            </div>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <p>Hide &amp; Seek Pathfinding Visualizer (live)</p>
              <p>React 18, Vite, JavaScript</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Implemented and animated six graph-search algorithms — Dijkstra, A*, BFS, DFS, greedy best-first, and bidirectional search — over a weighted grid with variable terrain cost and procedurally generated mazes.</li>
                <li>Built a benchmarking mode that races all six on an identical map and plots path cost against cells explored, selecting the best fit by a lexicographic rule (optimal route first, then fewest nodes expanded).</li>
                <li>Designed a reusable React component architecture and state-management model supporting live grid editing, preset scenarios, and comparative route analysis.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------------- Education ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Education</h2>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <h3>2014</h3>
              <p>Columbia University</p>
              <p>New York, NY, USA</p>
            </div>
            <div className='second-con edu'>
              <p>Master of Science</p>
              <p>Civil Engineering &amp; Engineering Mechanics</p>
            </div>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <h3>2010</h3>
              <p>National Taiwan Ocean University</p>
              <p>Keelung, Taiwan</p>
            </div>
            <div className='second-con edu'>
              <p>Bachelor of Science</p>
              <p>Harbor &amp; River Engineering</p>
            </div>
          </div>
        </div>

        {/* ---------------- Additional Research ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Research Experience</h2>
          </div>
          <div className='main-con'>
            <div className='first-con'>
              <h3>2009 - 2010</h3>
              <p>Research Assistant – Computational Analysis &amp; Modeling</p>
              <p>MSV (Mechanics Sound Vibration) Lab, National Taiwan Ocean University</p>
              <p>Keelung, Taiwan</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Built MATLAB numerical models for a National Science Council civil engineering research project, applying finite element, boundary element and finite difference methods to engineering mechanics problems.</li>
                <li>Collected data, ran model computations and helped develop mathematical formulations for papers published in SCI journals (e.g., Engineering Analysis with Boundary Elements).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------------- Skills ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Skills</h2>
          </div>
          <div className='misc-con'>
            <h3>Areas of Expertise</h3>
            <div className='con'>
              <div className='list'>Software Design &amp; Architecture</div>
              <div className='list'>Desktop &amp; Web Applications</div>
              <div className='list'>API Development &amp; Integration</div>
              <div className='list'>AI Agents, Tool Use &amp; MCP</div>
              <div className='list'>Cloud Services &amp; Web APIs</div>
              <div className='list'>Revit / Civil 3D API Automation</div>
              <div className='list'>Model QA/QC &amp; Validation</div>
              <div className='list'>BIM Standards &amp; Digital Delivery</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>Languages</h3>
            <div className='con'>
              <div className='list'>C#</div>
              <div className='list'>TypeScript</div>
              <div className='list'>JavaScript</div>
              <div className='list'>Python</div>
              <div className='list'>SQL</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>Frameworks</h3>
            <div className='con'>
              <div className='list'>.NET 8 / .NET Framework</div>
              <div className='list'>WPF</div>
              <div className='list'>MVVM</div>
              <div className='list'>React</div>
              <div className='list'>Vite</div>
              <div className='list'>Node.js</div>
              <div className='list'>REST APIs</div>
              <div className='list'>Server-Sent Events</div>
              <div className='list'>Three.js</div>
              <div className='list'>D3.js</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>AI</h3>
            <div className='con'>
              <div className='list'>LLMs</div>
              <div className='list'>RAG</div>
              <div className='list'>Vector Search</div>
              <div className='list'>LangGraph</div>
              <div className='list'>LangChain</div>
              <div className='list'>Multi-Agent Workflows</div>
              <div className='list'>MCP Servers</div>
              <div className='list'>Tool Calling</div>
              <div className='list'>Structured Outputs (Zod)</div>
              <div className='list'>Workers AI</div>
              <div className='list'>Ollama</div>
              <div className='list'>AI-Assisted Development</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>Engineering APIs</h3>
            <div className='con'>
              <div className='list'>Revit API</div>
              <div className='list'>AutoCAD / Civil 3D .NET API</div>
              <div className='list'>Tekla Open API</div>
              <div className='list'>IFC (xBIM, web-ifc)</div>
              <div className='list'>Bentley ProjectWise API</div>
              <div className='list'>Dynamo</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>Data &amp; Cloud</h3>
            <div className='con'>
              <div className='list'>SQL</div>
              <div className='list'>SQLite</div>
              <div className='list'>MySQL</div>
              <div className='list'>Cloudflare Workers</div>
              <div className='list'>D1</div>
              <div className='list'>Vectorize</div>
              <div className='list'>ACC / BIM 360</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>BIM / CAD Tools</h3>
            <div className='con'>
              <div className='list'>Revit</div>
              <div className='list'>Civil 3D</div>
              <div className='list'>AutoCAD</div>
              <div className='list'>Navisworks</div>
              <div className='list'>Tekla Structures</div>
              <div className='list'>Advance Steel</div>
              <div className='list'>ReCap Pro</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>Delivery</h3>
            <div className='con'>
              <div className='list'>Git</div>
              <div className='list'>GitHub Actions</div>
              <div className='list'>Azure DevOps</div>
              <div className='list'>Agile Scrum</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Resume
