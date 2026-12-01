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
            applications and <b>Revit, Civil 3D and Tekla API</b> automation, <b>Autodesk Platform Services</b> cloud
            pipelines, and <b>TypeScript</b> web apps and services. I bring <b>LLMs into working software</b> — multi-agent
            LangGraph workflows, hybrid RAG with verifiable citations, an AI agent inside Revit through a custom MCP
            server, and evaluation against golden sets — while keeping deterministic code in charge of what must be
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

          <div className='main-con'>
            <div className='first-con'>
              <h3>2011 - 2012</h3>
              <p>Combat Engineering Leading Sergeant</p>
              <p>Taiwan Army – 6th Regiment, 53rd Engineering Corps</p>
              <p>Taoyuan, Taiwan</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Military service between my bachelor's degree and my master's at Columbia University.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------------- Selected Software Projects ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Selected Software Projects</h2>
          </div>

          <h4 className='group-head'>Revit API &amp; Autodesk Platform Services — <Link to="/RevitAPS">screenshots and demo videos</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>Revit AI Agent</p>
              <p>C#, .NET 8, Revit API, MCP, Ollama, SQLite FTS5 + embeddings</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Offline AI assistant inside Revit 2025, built as two processes: the add-in (WPF pane, Revit API through an ExternalEvent queue) and an Agent Host with the model client and the project's own MCP server, linked by a named pipe, so the pane and any MCP client call the same Revit tools — and no AI libraries load into Revit.</li>
                <li>Engineer in the loop: a router with JSON-schema output picks the intent and at most 6 tools for a local qwen3:8b; code, not the model, resolves grids, types and units. Every change is a ChangePlan drawn in the view and applied only on Apply, as one undo step.</li>
                <li>95% correct (96% tool choice and arguments) on a 65-case eval set. Building-code answers come from a local hybrid index (SQLite FTS5 + embeddings over 168 NYC code PDFs) with section and page citations checked against what was retrieved; wheelchair turning space and door clearances are computed in code and drawn in the view.</li>
              </ul>
            </div>
          </div>

          <div className='main-con'>
            <div className='first-con'>
              <p>BIM Health Cloud + Model Health Checker</p>
              <p>Autodesk Platform Services, TypeScript, React, Fastify, C#</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>One QA engine, two hosts. Model Health Checker is a Revit add-in that scores a model against JSON rules and Revit's own warnings — about 1,000 elements in under half a second, live re-checks through Dynamic Model Update (IUpdater), severity colors in the view and an Excel report.</li>
                <li>BIM Health Cloud runs the same C# engine headless in APS Design Automation for Revit: OSS upload, Model Derivative translation and an APS Viewer dashboard with issues colored and isolated by Revit UniqueId, a score trend across cloud and desktop scans, and every paid call metered against a monthly budget. Runs locally; nothing is deployed.</li>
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
                <li>Auto-Sheet Generator: validates every row of a sheet list against the project, then batch-creates sheets with title blocks, parameters and placed views (99 sheets with 20 views in under 40 s), with a live sheet preview and PDF/DWG export.</li>
                <li>Parameter Sync Pro: Revit-to-Excel parameter round-trip with a full difference preview; only ticked changes are applied, in one undoable sync where a refused value rolls back alone.</li>
                <li>Smart Auto-Dimensioner: dimension strings for a whole floor plan from real geometric references, each read back and checked within 0.1 mm; a live offset slider and tags so a rerun replaces only its own dimensions.</li>
              </ul>
            </div>
          </div>

          <h4 className='group-head'>AI &amp; LLM applications — <Link to="/AIProjects">details</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>BIM AI Agent (live)</p>
              <p>TypeScript, LangGraph.js, RAG, Cloudflare Workers AI, Vectorize, D1, Three.js, web-ifc</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Multi-agent QA pipeline that checks IFC building models against the NYC building codes: a Planner picks the code topics for each model, then a Researcher, Rule Author, Checker and Reviewer turn the code text into checkable rules with verbatim citations and graded severities; clashes, fire-door ratings and model data are checked deterministically.</li>
                <li>Hybrid RAG over 168 official NYC code PDFs (7,045 chunks): vector and full-text search fused and reranked, every citation with section, page and a PDF preview. A live AI assistant routes each question to code search, the findings or the model data, answers with evidence and drives the 3D view; it advises on fixes and never edits the model.</li>
                <li>Browser app (React, Three.js, web-ifc) on a Cloudflare Worker with Durable Objects streaming the agent steps; a daily AI budget guard, per-session limits and cached searches keep it on the free plan, and the same code runs locally on Ollama.</li>
              </ul>
            </div>
          </div>

          <div className='main-con'>
            <div className='first-con'>
              <p>AI Career Assistant (live)</p>
              <p>TypeScript, LangChain.js, Cloudflare Workers, Workers AI, Vectorize, React</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Production RAG assistant over a curated knowledge base of my career — the "Ask my AI" button on this site: questions are rewritten with the conversation, searched in a vector index and answered from the retrieved facts only, with streamed answers, source chips and project media; input validation, a CORS allow-list and per-IP rate limiting.</li>
                <li>A 34-question golden set (including unanswerable questions) scores retrieval at MRR 0.84 and nDCG 0.87; removing the query rewrite from first questions cut median time to first token from 4.2 s to 0.98 s.</li>
              </ul>
            </div>
          </div>

          <h4 className='group-head'>Desktop BIM software — <Link to="/BIMSoftware">details</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>Engineering Model QA</p>
              <p>C#, .NET, WPF/MVVM, xBIM, IFC4</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Rule-based IFC model-checking workbench: governed JSON rule profiles (required property, unique value, naming pattern, material, storey assignment) produce deterministic, explainable findings with guidance.</li>
                <li>Revision Compare classifies every finding as Resolved, Persistent or New across model versions by matching IFC GlobalIds and stable condition keys; each rule returns failed, passed or not evaluated, so missing data never produces a false failure.</li>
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

          <h4 className='group-head'>Web applications — <Link to="/WebApps">details</Link></h4>

          <div className='main-con'>
            <div className='first-con'>
              <p>UNO Multiplayer Game (live)</p>
              <p>TypeScript, React, Zustand, Cloudflare Workers (D1, Durable Objects)</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Real-time multiplayer on Durable Objects and WebSockets with a single-writer authority model; presence tracking hands an abandoned seat to the AI, players reconnect into their seat, and newcomers claim AI seats mid-game through server-serialized claims.</li>
                <li>Worker backend with PBKDF2 password hashing and JWT sessions and saves in D1; game rules as a pure, immutable TypeScript engine driving a heuristic AI.</li>
              </ul>
            </div>
          </div>

          <div className='main-con'>
            <div className='first-con'>
              <p>Hide &amp; Seek Pathfinding Visualizer (live)</p>
              <p>React, Vite, JavaScript</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Animates six graph-search algorithms (Dijkstra, A*, BFS, DFS, greedy best-first, bidirectional) on a weighted grid with terrain cost and generated mazes; a race mode runs all six on one map and compares path cost against cells explored.</li>
              </ul>
            </div>
          </div>

          <div className='main-con'>
            <div className='first-con'>
              <p>Data Structures &amp; Algorithms Visualization (live)</p>
              <p>D3.js, JavaScript, SVG</p>
            </div>
            <div className='second-con'>
              <ul>
                <li>Step-by-step D3/SVG animations of eight data structures and six sorting algorithms plus a 3D force-directed graph explorer, built on a registry-driven module architecture as a zero-build static site.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* ---------------- Education ---------------- */}
        <div className='con'>
          <div className='line-con'>
            <h2>Education &amp; Training</h2>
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
          <div className='main-con'>
            <div className='first-con'>
              <h3>2026</h3>
              <p>AI training</p>
              <p>Udemy (Ed Donner)</p>
            </div>
            <div className='second-con edu'>
              <p>LLM Engineering; Agentic AI Engineering</p>
              <p>OpenAI Agents SDK, CrewAI, LangGraph, AutoGen, MCP, Gradio, Hugging Face</p>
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
              <div className='list'>RAG &amp; LLM Evaluation</div>
              <div className='list'>Cloud Services &amp; Web APIs</div>
              <div className='list'>Revit / Civil 3D API Automation</div>
              <div className='list'>Autodesk Platform Services</div>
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
              <div className='list'>Node.js (Fastify)</div>
              <div className='list'>REST APIs</div>
              <div className='list'>Server-Sent Events</div>
              <div className='list'>WebSockets</div>
              <div className='list'>Three.js</div>
              <div className='list'>D3.js</div>
            </div>
          </div>
          <div className='misc-con'>
            <h3>AI</h3>
            <div className='con'>
              <div className='list'>LLMs</div>
              <div className='list'>RAG</div>
              <div className='list'>Embeddings &amp; Vector Search</div>
              <div className='list'>Reranking</div>
              <div className='list'>LangGraph</div>
              <div className='list'>LangChain</div>
              <div className='list'>Multi-Agent Workflows</div>
              <div className='list'>MCP Servers</div>
              <div className='list'>Tool Calling</div>
              <div className='list'>Structured Outputs (Zod)</div>
              <div className='list'>LLM Evaluation</div>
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
            <h3>Autodesk Platform Services</h3>
            <div className='con'>
              <div className='list'>Design Automation for Revit</div>
              <div className='list'>Model Derivative</div>
              <div className='list'>Viewer</div>
              <div className='list'>OSS / Data Management</div>
              <div className='list'>OAuth</div>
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
              <div className='list'>Durable Objects</div>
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
