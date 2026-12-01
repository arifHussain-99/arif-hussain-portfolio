import type { Project, ProjectGroup } from "@/types";

/**
 * PROJECTS
 * ────────
 * Real work only. No placeholder projects.
 *
 * To add a project, append an object to `projects` below. Required fields:
 *   title, slug, shortDescription, category, status, technologies
 * Optional fields (render only when present):
 *   group ("projects" | "workflows"), featured, problem,
 *   solution, architecture, workflow, aiComponents, automationComponents,
 *   challenges, outcomes, lessons, githubUrl, liveUrl, workflowFile
 *
 * The work index filters by `group`; every case-study page, sitemap entry,
 * and prev/next pager updates automatically.
 */

export const projectGroups: {
  id: ProjectGroup | "all";
  label: string;
  blurb: string;
}[] = [
  { id: "all", label: "All Work", blurb: "Everything, newest first." },
  { id: "projects", label: "AI Python Projects", blurb: "Flagship agentic and LLM systems." },
  { id: "workflows", label: "Workflows", blurb: "End-to-end business process automations." },
];

export const projects: Project[] = [
  {
    title: "ChatCart",
    slug: "chatcart",
    shortDescription:
      "WhatsApp storefront on n8n — customers browse a Multi-Product catalog and check out with WhatsApp's native cart, while the workflow enforces live stock from Sheets, stages orders, and handles FAQs and cancellations in chat.",
    category: "Conversational Commerce · n8n",
    group: "workflows",
    featured: false,
    status: "Private Deployment",
    technologies: [
      "n8n",
      "WhatsApp Cloud API",
      "Multi-Product Templates",
      "Google Sheets",
      "n8n Data Tables",
      "Meta Webhooks",
    ],
    problem:
      "Small businesses sell on WhatsApp but run it manually: forwarding product photos, confirming prices by hand, losing track of who ordered what, and overselling items whose stock they forgot to update — every order costs the owner attention.",
    solution:
      "A full storefront living inside a WhatsApp thread, on the official Cloud API. One n8n webhook answers Meta's verification handshake and receives all events; messages route by type into interactive replies, native cart orders, or text. Customers browse via Multi-Product Templates and pay-checkout-style cart flows; each placed order is staged in a data table keyed by phone and unique order ID, validated against live inventory in Google Sheets with per-order limits, and confirmed instantly — or bounced with an out-of-stock reply. Welcome flows, an FAQ responder, and a cancellation handler cover the rest, while a compliance branch pushes business and grievance-officer details for India-market requirements.",
    architecture: {
      label: "ChatCart",
      kind: "core",
      children: [
        { label: "Webhook", kind: "io", note: "Meta verify handshake · inbound filter · normalise" },
        {
          label: "Type router",
          kind: "guard",
          note: "Interactive / Order / Text → dedicated branches",
        },
        { label: "Catalog sender", kind: "action", note: "Multi-Product Template browse + add-to-cart" },
        {
          label: "Order pipeline",
          kind: "core",
          note: "Stage in data table → stock check (Sheets) → limits → confirm",
        },
        { label: "Support", kind: "action", note: "Welcome · FAQ · cancel confirmation" },
      ],
    },
    workflow: [
      { step: "Verify", detail: "The webhook completes Meta's subscription handshake itself and filters inbound noise before any logic." },
      { step: "Route", detail: "Every event is classified as interactive reply, native cart order, or plain text and sent down its own branch." },
      { step: "Browse", detail: "A Multi-Product Template renders the store inside chat — scroll, inspect, add to cart natively." },
      { step: "Stage", detail: "Placed carts land in an orders data table with phone, name, and a unique order id for fulfilment tooling." },
      { step: "Validate", detail: "Each line item checks against live stock in Google Sheets under per-order limits; success or out-of-stock replies fire immediately." },
      { step: "Support", detail: "Text senders get the welcome menu, FAQ answers, or a cancellation confirmation without human intervention." },
    ],
    aiComponents: [
      { label: "Native commerce UX", detail: "WhatsApp's own catalog and cart primitives do the heavy lifting — no links out, no webviews to break." },
      { label: "Deterministic routing", detail: "Message-type classification drives every branch, keeping bot behaviour predictable at scale." },
    ],
    automationComponents: [
      { label: "Self-verifying webhook", detail: "Verification handshake handled in-flow, eliminating a separate verify endpoint." },
      { label: "Sheets-backed inventory", detail: "Stock lives where shop owners already update it — the bot reads it live per order." },
      { label: "Staged order pipeline", detail: "Data-table staging with unique IDs makes every order addressable by downstream fulfilment automation." },
      { label: "Compliance automation", detail: "Business entity and grievance-officer details push to the API programmatically for Indian market rules." },
    ],
    challenges: [
      {
        challenge: "WhatsApp commerce breaks when stock lives in a spreadsheet nobody syncs — customers order items that are gone.",
        resolution: "Per-item availability checks against Sheets at order time, with explicit limits and instant out-of-stock messaging.",
      },
      {
        challenge: "Meta's webhook requires a verification handshake plus strict payload filtering before any business logic can run safely.",
        resolution: "A single self-answering webhook node handles GET verification, while a filter gate drops malformed events early.",
      },
      {
        challenge: "Orders arriving as chat messages are ephemeral — nothing downstream can reference them reliably.",
        resolution: "Every order is staged with a phone-keyed unique ID in a data table, turning chat events into addressable records.",
      },
    ],
    outcomes: [
      "A complete shopping experience inside WhatsApp: browse, cart, order, confirmation — zero human handling.",
      "Overselling eliminated: stock validation runs on every order before any confirmation is sent.",
      "Owners keep managing inventory in Sheets; the bot does everything else.",
    ],
    lessons: [
      "Use platform-native commerce primitives (catalogs, carts) instead of rebuilding shopping UX in text.",
      "Treat chat events as records: staging with unique IDs turns conversations into systems.",
      "Compliance endpoints belong in automation too — one workflow node beats a manual portal form.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/ChatCart",
  },
  {
    title: "RankWriter",
    slug: "rankwriter",
    shortDescription:
      "SEO listicle factory on n8n — a form kicks off research, a Slack send-and-wait gate keeps a human in the loop, then Claude, o3-mini, and Gemini draft every section of a 'Best Tools' article and PUT it into the CMS.",
    category: "Content Ops · Multi-Model",
    group: "workflows",
    featured: false,
    status: "Private Deployment",
    technologies: [
      "n8n",
      "Slack API",
      "Anthropic Claude",
      "OpenAI o3-mini",
      "Google Gemini",
      "Sanity GROQ",
    ],
    problem:
      "Ranking articles like 'Best AI Marketing Tools' are an SEO workhorse, but producing them is brutal: researching dozens of tools, keeping prose quality consistent across sections, updating pricing blurbs as tools change — all repeated for every category, every refresh cycle.",
    solution:
      "A form-driven content assembly line. A category slug pulls live tool data from Sanity via GROQ; RankWriter composes a Deep Research prompt and hands it to a human through Slack's send-and-wait — real research gates every article before drafting starts. The report then feeds specialised LLM chains: Claude 3.5 Sonnet writes the introduction in a top-tier SaaS-blog voice, o3-mini handles the meta description, Gemini 2.5 Pro drafts ranking criteria, and per-tool sections run map-style in parallel before aggregation. Autofixing structured parsers repair JSON quirks mid-flow, and the finished bestTools payload PUTs directly into the CMS admin API.",
    architecture: {
      label: "RankWriter",
      kind: "core",
      children: [
        { label: "n8n Form", kind: "io", note: "Category slug · audience · optional pinned tools" },
        { label: "Data fetch", kind: "tool", note: "Category API + Sanity GROQ catalogue query" },
        {
          label: "Research gate",
          kind: "guard",
          note: "Slack send-and-wait · human runs Deep Research · resumes on Add Result",
        },
        {
          label: "Drafting chains",
          kind: "agent",
          note: "Intro (Claude) · meta (o3-mini) · criteria (Gemini) · per-tool map-reduce",
          children: [{ label: "Autofix parsers", kind: "guard" }],
        },
        { label: "CMS publish", kind: "action", note: "PUT bestTools payload · Slack delivery of tools JSON" },
      ],
    },
    workflow: [
      { step: "Brief", detail: "Content team submits category, audience, and optional tool slugs through an n8n form." },
      { step: "Gather", detail: "Live category metadata and its tool catalogue arrive from the product API and a Sanity GROQ query." },
      { step: "Research", detail: "A Deep Research prompt plus tools JSON file post to Slack; the flow pauses until a human returns with findings." },
      { step: "Draft", detail: "Section-specialised chains run across Claude, o3-mini, and Gemini; tool sections fan out in parallel and aggregate." },
      { step: "Guard", detail: "Autofixing output parsers repair malformed LLM JSON so one bad response can't kill a run." },
      { step: "Publish", detail: "The assembled payload — ids, best-for phrases, standout features, pricing — PUTs straight into the CMS." },
    ],
    aiComponents: [
      { label: "Model-per-section strategy", detail: "Prose quality from Claude, cheap precision from o3-mini, long-context reasoning from Gemini — matched to each section's needs." },
      { label: "Structured outputs everywhere", detail: "Every chain parses to schema with autofix fallbacks — article data stays machine-usable end to end." },
      { label: "Prompt-as-artifact", detail: "The Deep Research prompt is generated, filed to Slack, and versioned by the workflow itself." },
    ],
    automationComponents: [
      { label: "Human gate where it counts", detail: "Slack send-and-wait pauses the run for real research — automating drafting without automating shallowness." },
      { label: "Map-reduce section scaling", detail: "Tool count changes fan out automatically — a 5-tool listicle and a 50-tool listicle use the same graph." },
      { label: "Form-driven operations", detail: "Non-technical teammates launch runs without touching the workflow canvas." },
      { label: "Direct CMS integration", detail: "Finished content lands publish-ready via API — no copy-paste handoffs." },
    ],
    challenges: [
      {
        challenge: "Pure LLM listicles read as generic filler because models lack current, specific knowledge of each tool.",
        resolution: "A mandatory human research stage injects fresh findings between the brief and any drafting.",
      },
      {
        challenge: "Long structured outputs from multiple models regularly break JSON parsing mid-pipeline.",
        resolution: "Autofixing output parsers wrap every structured chain, repairing common LLM formatting faults automatically.",
      },
      {
        challenge: "One model is never best at everything — cheap meta descriptions waste strong models; weak models mangle long-form intro prose.",
        resolution: "Per-section model routing: Claude for voice-critical prose, o3-mini for short precision, Gemini for analytical criteria.",
      },
    ],
    outcomes: [
      "Category slug to CMS-ready 'Best Tools' article in one supervised run.",
      "Every article grounded in human-conducted research, drafted in consistent section-specific voices.",
      "Content team operates the whole pipeline from a form and a Slack thread.",
    ],
    lessons: [
      "Automate the assembly line, not the judgment — research stays human while drafting scales across models.",
      "Different sections deserve different models; uniform model choice is either wasteful or underpowered.",
      "Autofixing parsers turn flaky LLM JSON from a pipeline-killer into a non-event.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/RankWriter",
  },
  {
    title: "VisaDesk",
    slug: "visadesk",
    shortDescription:
      "WhatsApp visa concierge on n8n — applicants chat and drop documents, LlamaParse OCRs them, a Groq LLM analyses the contents, and a Sheets-backed state machine pushes status updates back to chat.",
    category: "Conversational Automation · n8n",
    group: "workflows",
    featured: false,
    status: "Private Deployment",
    technologies: [
      "n8n",
      "Twilio WhatsApp API",
      "Google Sheets",
      "LlamaParse",
      "Groq",
      "Docker",
    ],
    problem:
      "Visa applications run on email threads and portals nobody loves: applicants don't know what to send next, documents arrive in every format, agents re-type data into trackers, and status inquiries interrupt everyone. The process needs a front desk that never sleeps.",
    solution:
      "A conversational state machine over WhatsApp. Every message hits a Twilio webhook that normalises the payload; a Google Sheets lookup decides between onboarding a new applicant or routing a returning one by their current application state. Documents sent as attachments download automatically, upload to LlamaParse for OCR-grade parsing, poll until complete, then pass through a Groq-powered LLM chain for analysis and classification before logging to Sheets. Sheet rows act as the application's state machine, and an update trigger turns every state change into an outbound WhatsApp notification — the applicant never has to ask 'any update?'.",
    architecture: {
      label: "VisaDesk",
      kind: "core",
      children: [
        { label: "Twilio webhook", kind: "io", note: "Inbound WhatsApp · payload normaliser" },
        {
          label: "Sheets lookup + Switch",
          kind: "guard",
          note: "New → onboard · returning → route by state",
        },
        {
          label: "Document pipeline",
          kind: "action",
          note: "Media download → LlamaParse upload → poll to SUCCESS → markdown fetch",
        },
        { label: "LLM analysis", kind: "agent", note: "Groq chain classifies parsed content" },
        {
          label: "State machine (Sheets)",
          kind: "data",
          note: "Rows carry states; update trigger fires WhatsApp pings",
        },
      ],
    },
    workflow: [
      { step: "Receive", detail: "Every WhatsApp message lands on the Twilio webhook and is normalised into phone, name, text, and media URL." },
      { step: "Identify", detail: "A Sheets lookup by phone number splits new applicants (welcome + record) from returning ones." },
      { step: "Route", detail: "The applicant's current state drives a Switch node — each stage has its own conversation branch." },
      { step: "Parse", detail: "Incoming documents download from Twilio's media URL and upload to LlamaParse; polling waits for SUCCESS before fetching markdown." },
      { step: "Analyse", detail: "A Groq LLM chain reviews the parsed document and its verdict logs back to the applicant's row." },
      { step: "Notify", detail: "Any row update fires the outbound trigger — status changes reach the applicant as WhatsApp messages." },
    ],
    aiComponents: [
      { label: "OCR-grade document parsing", detail: "LlamaParse handles photos, scans, and PDFs of arbitrary layout before any reasoning happens." },
      { label: "Groq document analysis", detail: "A low-latency LLM chain classifies and evaluates parsed documents so the workflow can act, not just store." },
      { label: "State-aware routing", detail: "Conversation behaviour adapts per applicant based on machine-readable state, not human memory." },
    ],
    automationComponents: [
      { label: "Chat-as-interface", detail: "WhatsApp is the entire UX — intake, submission, and notifications with zero portal logins." },
      { label: "Sheets as database", detail: "A familiar spreadsheet doubles as the applicant store and state machine, auditable by anyone." },
      { label: "Event-driven notifications", detail: "Status pings are triggered by data changes, not cron jobs or manual sends." },
      { label: "One-command infra", detail: "docker-compose ships a persistent local n8n with workflows volume-mounted." },
    ],
    challenges: [
      {
        challenge: "Applicants submit documents as WhatsApp media, not clean uploads — URLs are temporary and formats unpredictable.",
        resolution: "Automatic media download from Twilio's URL straight into LlamaParse, which tolerates photos and scans alike.",
      },
      {
        challenge: "Multi-step conversations need memory, but building a full backend defeats the point of a lightweight bot.",
        resolution: "Google Sheets rows double as both database and state machine — lookup, routing, and audit trail in one place.",
      },
      {
        challenge: "Parsing APIs are asynchronous; naive flows read results before they exist.",
        resolution: "An explicit wait-and-poll loop gates on parse status SUCCESS before fetching markdown.",
      },
    ],
    outcomes: [
      "An applicant can complete an entire visa inquiry from their existing WhatsApp app — zero new software.",
      "Documents are parsed, analysed, and logged without anyone opening a file.",
      "Status updates push themselves; 'any news?' conversations disappear.",
    ],
    lessons: [
      "Meet users where they already are — WhatsApp adoption beats any web portal for consumer workflows.",
      "A spreadsheet can be a legitimate production datastore when state is simple and visibility matters.",
      "Compose specialised services (Twilio transport, LlamaParse vision, Groq reasoning) instead of asking one tool to do everything.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/VisaDesk",
  },
  {
    title: "LedgerDrop",
    slug: "ledgerdrop",
    shortDescription:
      "Drop an invoice into a Google Drive folder — LlamaParse OCRs it, a Groq-powered extractor pulls structured fields, the ledger row lands in Sheets, and the file files itself.",
    category: "Document Intelligence · n8n",
    group: "workflows",
    featured: false,
    status: "Private Deployment",
    technologies: [
      "n8n",
      "Google Drive API",
      "Google Sheets API",
      "LlamaParse",
      "Groq",
      "Information Extractor",
    ],
    problem:
      "Invoice processing is silent admin work: PDFs arrive in every layout imaginable, someone re-types invoice numbers and totals into a spreadsheet, and misfiled originals make audits painful. The typing adds nothing — it's pure transcription.",
    solution:
      "A zero-touch document pipeline on n8n. Invoices dropped into an 'Unprocessed' Drive folder trigger automatically: binaries upload to LlamaParse, whose OCR-grade parsing survives scans, tables, and multi-page layouts; a wait/poll loop tracks the async job to completion. Parsed markdown feeds n8n's Information Extractor backed by Groq-hosted Kimi K2 under a typed schema — invoice number, dates, vendor, client, amounts with required-field enforcement. Validated rows append to a Google Sheets ledger while the original moves itself into 'Processed', keeping the inbox honest for the next drop.",
    architecture: {
      label: "LedgerDrop",
      kind: "core",
      children: [
        { label: "Drive Trigger", kind: "io", note: "/Unprocessed folder · minute polling" },
        {
          label: "LlamaParse job",
          kind: "tool",
          note: "Upload → poll → markdown result",
          children: [{ label: "Wait + Switch", kind: "guard", note: "SUCCESS / PENDING routing" }],
        },
        {
          label: "Information Extractor",
          kind: "agent",
          note: "Typed schema · required fields enforced",
          children: [{ label: "Groq Kimi K2", kind: "tool", note: "Fast hosted inference" }],
        },
        {
          label: "Outputs",
          kind: "action",
          note: "Sheets row append · auto-file to /Processed",
        },
      ],
    },
    workflow: [
      { step: "Detect", detail: "The Drive trigger polls the Unprocessed folder every minute; any new invoice fires the flow." },
      { step: "Download", detail: "The binary is fetched from Drive with its original filename preserved." },
      { step: "Parse", detail: "LlamaParse converts the PDF — scan or native — into clean markdown; polling handles async job completion." },
      { step: "Extract", detail: "Kimi K2 via Groq fills a typed schema (invoiceNumber, dates, vendor, client, totalAmount) with required-field validation." },
      { step: "Record", detail: "Extracted columns append to the Google Sheets ledger as one row." },
      { step: "File", detail: "The original uploads to Processed and deletes from Unprocessed — the pipeline is self-cleaning." },
    ],
    aiComponents: [
      { label: "OCR-first parsing", detail: "LlamaParse handles the visual mess (scans, tables, stamps) so the LLM only ever sees clean text." },
      { label: "Schema-constrained extraction", detail: "Typed attributes turn freeform invoices into predictable, machine-checkable records." },
      { label: "Groq inference", detail: "Kimi K2 on Groq keeps per-invoice cost near zero and latency low at minute-scale cadence." },
    ],
    automationComponents: [
      { label: "Folder-as-queue design", detail: "The Unprocessed folder is the entire interface — no forms, no bots, works with email-to-Drive rules." },
      { label: "Async-safe orchestration", detail: "Wait/Switch polling turns a long-running external OCR job into a linear, retry-friendly flow." },
      { label: "Idempotent filing", detail: "Processed documents leave the watched folder, so completed invoices can never double-process." },
    ],
    challenges: [
      {
        challenge: "Invoices arrive as scans, photos, and multi-page statements that break naive text extraction.",
        resolution: "Delegated layout understanding to LlamaParse's specialised parser before any LLM involvement.",
      },
      {
        challenge: "LLM extraction of financial fields hallucinates when values are ambiguous or missing.",
        resolution: "Required-field enforcement in the extractor schema plus OCR-clean input keeps records trustworthy.",
      },
      {
        challenge: "OCR jobs are asynchronous — naive chains fire requests before results exist.",
        resolution: "An explicit wait-and-poll subflow routes on SUCCESS/PENDING until the parse job completes.",
      },
    ],
    outcomes: [
      "Invoice-to-ledger-row with zero manual typing — the spreadsheet maintains itself.",
      "Every processed document ends up filed in Processed, giving a natural audit trail.",
      "Adding new fields is a one-line schema change, not a code change.",
    ],
    lessons: [
      "Specialised parsers beat prompting when input is visual — give the LLM text, not pixels.",
      "Folders are a perfectly good message queue for non-technical users.",
      "Design pipelines so their output location excludes them from re-triggering; idempotency for free.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/LedgerDrop",
  },
  {
    title: "AdForge",
    slug: "adforge",
    shortDescription:
      "n8n automation that turns a product photo into finished ad creatives — approve an AI creative director's concept in Telegram, and it renders an on-brand image plus a Veo 3 motion ad back into the chat.",
    category: "Marketing Automation · n8n",
    group: "workflows",
    featured: false,
    status: "Private Deployment",
    technologies: [
      "n8n",
      "Telegram Bot API",
      "OpenAI GPT-4o",
      "Structured Output Parsing",
      "gpt4o-image",
      "Veo 3",
    ],
    problem:
      "Producing ad creatives is a coordination tax: briefing designers, waiting on concepts, revising over email, then adapting stills into video for every placement — days of back-and-forth for assets that are usually variations on one product shot.",
    solution:
      "A fully agentic creative pipeline driven from a single Telegram chat. A product photo and one-line brief trigger GPT-4o vision profiling, then an OpenAI agent with structured output parsing drafts schema-validated image/video prompts, caption, and aspect ratio as a seasoned creative director would. Nothing generates until a human approves in-chat — rejections route feedback to a dedicated revision agent. On approval, kie.ai's gpt4o-image places the real product into the AI-designed scene, that approved still seeds Veo 3 image-to-video for visual continuity, and both deliverables land back in the originating conversation.",
    architecture: {
      label: "AdForge",
      kind: "core",
      children: [
        { label: "Telegram Trigger", kind: "io", note: "Photo + brief intake · deliverables return here" },
        {
          label: "Vision profiling",
          kind: "tool",
          note: "GPT-4o analyses product & brand, background ignored",
        },
        {
          label: "Creative agent",
          kind: "agent",
          note: "Structured JSON prompts + Think-tool self-review",
          children: [{ label: "Revision agent", kind: "agent", note: "Folds rejection feedback into new concepts" }],
        },
        {
          label: "Human approval gate",
          kind: "guard",
          note: "In-chat Approve/Revise before any generation spend",
        },
        {
          label: "Generation chain",
          kind: "action",
          note: "gpt4o-image scene render → Veo 3 image-to-video → send to chat",
        },
      ],
    },
    workflow: [
      { step: "Intake", detail: "User sends a product photo with a caption brief; n8n fetches the file via Telegram's API." },
      { step: "Analyse", detail: "chatgpt-4o-latest produces a detailed product-and-brand description while explicitly ignoring the background." },
      { step: "Direct", detail: "The creative agent returns strict JSON — image_prompt, video_prompt, caption, creative_summary, aspect_ratio, video_model — after a Think-tool self-check." },
      { step: "Gate", detail: "The summary ships to Telegram as an approval card; 'No' routes feedback to the revision agent and loops the concept." },
      { step: "Render", detail: "Approved prompts drive gpt4o-image to place the actual product inside the designed scenario at the chosen aspect ratio." },
      { step: "Animate", detail: "The generated still seeds Veo 3 image-to-video, so the motion ad inherits the exact look of the approved frame; both assets return to chat." },
    ],
    aiComponents: [
      { label: "Vision product profiling", detail: "GPT-4o grounds every downstream prompt in what the product actually looks like, not assumptions." },
      { label: "Schema-validated creativity", detail: "Structured Output Parser guarantees machine-usable JSON from a freeform creative task." },
      { label: "Self-reviewing agent", detail: "The Think tool makes the agent double-check its concept before spending generation credits." },
    ],
    automationComponents: [
      { label: "Chat-native operations", detail: "Intake, approval, revision, and delivery all happen in one Telegram thread — zero dashboards." },
      { label: "Bounded revision loop", detail: "Concepts iterate in cheap prompt-space through the revision agent before any paid generation runs." },
      { label: "Poll-based generation handoff", detail: "Wait/poll patterns around kie.ai endpoints turn async image/video jobs into a linear, reliable workflow." },
      { label: "Continuity by construction", detail: "Feeding the approved still directly into Veo 3 eliminates brand drift between image and video ads." },
    ],
    challenges: [
      {
        challenge: "Generated ads often drift from the real product — models invent packaging, logos, and colours.",
        resolution: "The pipeline anchors generation to the actual photo twice: vision analysis grounds the prompts, and the original product is composited into the generated scene.",
      },
      {
        challenge: "Autonomous generation wastes credits on off-target concepts nobody asked for.",
        resolution: "An explicit human gate approves or revises the concept in chat before any image or video spend occurs.",
      },
      {
        challenge: "Image and video APIs are asynchronous with long processing times, breaking naive workflow chains.",
        resolution: "Wait-and-poll sub-flows around each kie.ai job keep the n8n execution reliable regardless of queue times.",
      },
    ],
    outcomes: [
      "Product photo to finished image + video ad in one chat conversation, minutes instead of days.",
      "Every generated asset traces back to an explicitly human-approved concept — no wasted renders.",
      "Image and video stay visually consistent by construction, ready for multi-format campaigns.",
    ],
    lessons: [
      "Human-in-the-loop gates belong before expensive steps, not after — approve concepts, not invoices.",
      "Structured outputs turn 'creative' LLM tasks into dependable automation inputs.",
      "Reusing one artifact across stages (photo → analysis → prompt → still → video) keeps whole pipelines coherent.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/AdForge",
  },
  {
    title: "SiteSift",
    slug: "sitesift",
    shortDescription:
      "AI web scraper that sifts any page down to exactly what you ask for — CAPTCHA-proof scraping via Bright Data's remote browser, parsed locally by an Ollama LLM so data never leaves your machine.",
    category: "AI Web Scraping · Local LLM",
    group: "projects",
    featured: false,
    status: "Private Deployment",
    technologies: [
      "Python",
      "Streamlit",
      "Selenium",
      "Bright Data",
      "BeautifulSoup",
      "LangChain",
      "Ollama",
    ],
    problem:
      "Web scraping means fighting every site individually: CAPTCHAs block automated browsers, markup noise buries the signal, and writing per-site selectors or regexes doesn't scale when you just need a specific slice of a page.",
    solution:
      "A two-step natural-language scraper. Pages render inside Bright Data's Scraping Browser — remote Chromium that auto-solves CAPTCHAs over CDP before capture — then BeautifulSoup strips scripts and styles into clean text, chunked to fit a local model's context. The user describes what they want in one sentence; a LangChain LCEL chain runs each chunk through Ollama-hosted Llama 3 under a strict output contract that returns only matching data (empty string if nothing matches). Everything parses on-device: scraped content never leaves the machine, with zero per-request API cost.",
    architecture: {
      label: "SiteSift",
      kind: "core",
      children: [
        {
          label: "Streamlit UI",
          kind: "io",
          note: "URL input · DOM viewer · parse prompt",
        },
        {
          label: "Bright Data browser",
          kind: "tool",
          note: "Remote Chromium fleet · CDP CAPTCHA auto-solve",
        },
        {
          label: "Text pipeline",
          kind: "action",
          note: "Body extraction · script/style stripping · ~6k-char chunking",
        },
        {
          label: "Extraction chain",
          kind: "agent",
          note: "LangChain LCEL → local llama3 → strict data-only output",
        },
      ],
    },
    workflow: [
      { step: "Scrape", detail: "The URL loads in Bright Data's remote browser; CAPTCHAs are detected and solved before the rendered DOM is captured." },
      { step: "Clean", detail: "BeautifulSoup extracts the body and removes script/style tags, collapsing markup into line-normalised plain text." },
      { step: "Chunk", detail: "Long pages split into ~6,000-character windows so each fits the local model's context without truncation." },
      { step: "Parse", detail: "Each chunk flows through a strict extraction prompt describing the user's request; progress prints per batch." },
      { step: "Join", detail: "Per-chunk results concatenate into one answer containing only the requested data — empty string when nothing matches." },
    ],
    aiComponents: [
      { label: "Local LLM parsing", detail: "Ollama + Llama 3 keeps inference on-device — sensitive scraped content never leaves the machine." },
      { label: "Strict extraction prompt", detail: "Output contract forbids commentary: only explicitly requested data, empty string as honest fallback." },
      { label: "Chunk-aware chain", detail: "LCEL template applied per window lets arbitrarily long pages be parsed coherently." },
    ],
    automationComponents: [
      { label: "CAPTCHA-proof intake", detail: "Bright Data's Scraping Browser handles challenges, proxies, and rendering — no per-site workarounds." },
      { label: "Zero-selector workflow", detail: "Plain-English descriptions replace XPath/CSS maintenance across sites." },
      { label: "Deterministic preprocessing", detail: "Cleaning and chunking are pure functions, testable independently of browser and model." },
    ],
    challenges: [
      {
        challenge: "Modern sites block headless browsers with CAPTCHAs and bot detection before any HTML is served.",
        resolution: "Delegated rendering to Bright Data's managed browser, waiting on Captcha.waitForSolve over CDP before reading page_source.",
      },
      {
        challenge: "Raw HTML is mostly boilerplate — feeding full pages to an LLM wastes context on scripts and styles.",
        resolution: "BeautifulSoup body-extraction plus tag stripping reduces pages to dense text before any model call.",
      },
      {
        challenge: "Long pages exceed the local model's context window, truncating mid-data.",
        resolution: "Fixed-size chunking (~6k chars) with sequential parsing and joined results keeps long-page extraction lossless.",
      },
    ],
    outcomes: [
      "Any public page becomes queryable in one sentence — no selectors, no regex, no per-site code.",
      "Scraped data stays fully local: browser-side rendering handled by Bright Data, parsing by an on-device model.",
      "The same three-stage pipeline (render → clean → parse) works unchanged across arbitrary sites.",
    ],
    lessons: [
      "Most scraping complexity lives at the edge (CAPTCHAs, rendering) — delegating it turns scraping into a boring input function.",
      "LLMs excel at sifting, not fetching: clean deterministic preprocessing plus strict prompts beats clever prompting on raw HTML.",
      "Local models make scraping workflows viable for sensitive data — privacy and cost constraints shape architecture early.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/SiteSift",
  },
  {
    title: "TickSage",
    slug: "ticksage",
    shortDescription:
      "AI stock-market analyst — a LangGraph agent armed with 16 live yfinance tools streams grounded answers as generative UI: charts and tables rendered straight from the model's token stream.",
    category: "Tool-Using Agents · Generative UI",
    group: "projects",
    featured: true,
    status: "Live",
    technologies: [
      "Python",
      "FastAPI",
      "LangGraph",
      "LangChain",
      "yfinance",
      "Thesys C1",
      "Langfuse",
      "React 19",
      "TypeScript",
    ],
    problem:
      "LLMs are useless for live financial questions out of the box: prices, statements, and analyst sentiment change daily, so any answer from training data is fabricated by definition — and raw text answers can't carry the charts and tables that make market data readable.",
    solution:
      "A full-stack agentic platform. A LangGraph reasoning loop is wired to sixteen specialised tools over yfinance — price, historical ranges, financial statements, holders, insider transactions, dividends, splits, news, analyst recommendations, plus a company-name → ticker resolver. A strict system prompt forces tool-first behaviour: never fabricate, resolve tickers before answering, fall back to reasoning only when no tool applies. Responses stream as Server-Sent Events through Thesys C1's generative-UI model, so the React frontend renders native charts and tables from the token stream instead of static markdown. Every request is traced span-by-span in Langfuse.",
    architecture: {
      label: "TickSage",
      kind: "core",
      children: [
        { label: "React + Vite", kind: "io", note: "C1Chat renders streamed generative UI" },
        {
          label: "FastAPI",
          kind: "core",
          note: "POST /api/chat → SSE streaming · Langfuse spans",
          children: [{ label: "Thread checkpoints", kind: "data", note: "Multi-turn memory per conversation" }],
        },
        {
          label: "LangGraph agent",
          kind: "agent",
          note: "Tool-first system prompt · never fabricates data",
        },
        {
          label: "16 yfinance tools",
          kind: "tool",
          note: "Prices · statements · holders · dividends · news · analysts · ticker resolver",
        },
      ],
    },
    workflow: [
      { step: "Ask", detail: "The React chat posts the question with a thread id; FastAPI opens a traced request span." },
      { step: "Route", detail: "The agent checks whether a tool can supply real data — resolving company names to tickers first when needed." },
      { step: "Fetch", detail: "Selected tools hit Yahoo Finance for live prices, statements, ownership, or analyst data — logged and timed per call." },
      { step: "Reason", detail: "The model grounds its answer strictly in tool output, never guessing figures it didn't retrieve." },
      { step: "Stream", detail: "Tokens flow back over SSE into Thesys C1's generative-UI format — tables and charts materialise as they generate." },
      { step: "Observe", detail: "Langfuse records the full trace — request span, nested generation, complete output — for debugging and evaluation." },
    ],
    aiComponents: [
      { label: "LangGraph reasoning loop", detail: "create_agent drives tool selection and multi-step reasoning with checkpointed conversation state." },
      { label: "Anti-hallucination prompt", detail: "System prompt mandates tool use before answering and forbids fabricating any financial figure." },
      { label: "Generative UI model", detail: "Thesys C1 streams structured UI components — not just text — which the React SDK renders natively." },
    ],
    automationComponents: [
      { label: "Sixteen logged data tools", detail: "Uniform @tool wrappers around yfinance with timing logs and defensive error returns — one pattern, sixteen capabilities." },
      { label: "Streaming SSE pipeline", detail: "FastAPI pipes tokens with no-cache/keep-alive headers so long analyses render progressively." },
      { label: "One-command deploys", detail: "render.yaml ships the backend; vercel.json ships the frontend against a single env var." },
    ],
    challenges: [
      {
        challenge: "Financial LLM answers are confidently wrong whenever they come from training data instead of live markets.",
        resolution: "Tool-first system contract: the agent must call data tools before answering and may only reason freely when no tool covers the question.",
      },
      {
        challenge: "Users ask about companies, but every data API needs exact ticker symbols.",
        resolution: "A dedicated ticker-resolution tool queries Yahoo's search API, letting the chain start from natural-language company names.",
      },
      {
        challenge: "Market answers need structure — a table of holders or a price chart — not paragraphs of prose.",
        resolution: "Streaming through Thesys C1's generative-UI endpoint turns the same token stream into native charts, tables, and cards client-side.",
      },
    ],
    outcomes: [
      "Natural-language questions about any listed company get current, source-grounded answers — no stale figures.",
      "Answers arrive as interactive visualisations rendered directly from the model stream, zero manual charting.",
      "Every agent decision and tool call is observable end-to-end in Langfuse traces.",
    ],
    lessons: [
      "Grounding beats guardrails: forcing tool retrieval up front eliminates hallucinated numbers better than asking the model to be careful.",
      "Generative UI changes what an LLM product is — the stream isn't text to display, it's the interface itself.",
      "Thin, uniform tool wrappers with logging pay off immediately when tracing which data source slowed down or failed.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/TickSage",
  },
  {
    title: "BlogBoard",
    slug: "blogboard",
    shortDescription:
      "Multi-agent blog factory — a LangGraph pipeline that rotates evergreen tutorials across six ML domains, researches weekly AI news with live search, and gates every draft through an editorial validator before publishing to Cloudflare R2.",
    category: "Content Automation · LangGraph",
    group: "projects",
    featured: true,
    status: "Private Deployment",
    technologies: [
      "Python",
      "LangGraph",
      "Groq",
      "Tavily",
      "Guardian API",
      "Cloudflare R2",
      "Opik",
      "Sentry",
      "pydantic-settings",
    ],
    problem:
      "Running a technical blog by hand doesn't scale: choosing topics across six ML domains without repeating yourself, staying current on a fast-moving news cycle, and keeping editorial quality consistent are all full-time jobs that compete with actually doing the work.",
    solution:
      "A single LangGraph state machine with two generation tracks and one shared quality gate. The Tutorial Agent autonomously picks the least-recently-updated domain, reads recent publishing history to avoid repeats, and drafts an in-depth tutorial. The News Agent runs a ReAct research loop armed with Tavily and Guardian search tools, then synthesizes the week's stories into a cited roundup. Every draft funnels into a Validator Agent that scores it against editorial standards — rejections route back with actionable feedback (bounded at three loops), approvals generate SEO metadata and publish markdown plus a JSON registry straight to Cloudflare R2 for a zero-build static frontend.",
    architecture: {
      label: "BlogBoard",
      kind: "core",
      children: [
        {
          label: "Router",
          kind: "guard",
          note: "domain == 'ainews' → News track; else Tutorial track",
        },
        {
          label: "Tutorial Agent",
          kind: "agent",
          note: "Stalest-domain rotation · history-aware topic pick · long-form drafting",
          children: [{ label: "Six ML domains", kind: "data" }],
        },
        {
          label: "News Agent",
          kind: "agent",
          note: "ReAct + Tavily/Guardian tools → cited weekly roundup",
        },
        {
          label: "Validator gate",
          kind: "guard",
          note: "Editorial scoring · feedback loop ≤3 revisions · SEO metadata on approval",
        },
        {
          label: "Cloudflare R2",
          kind: "data",
          note: "Markdown + articles.json registry · idempotent upserts",
        },
      ],
    },
    workflow: [
      { step: "Route", detail: "Entry router sends ainews requests to the News Agent; everything else enters the tutorial rotation." },
      { step: "Select", detail: "Tutorial Agent scans per-domain last-updated dates in R2, picks the stalest domain, and reads its recent titles so new topics never collide with old ones." },
      { step: "Research", detail: "News Agent's ReAct loop calls Tavily and Guardian search tools for top-3 stories of the past week, summarized with URL citations." },
      { step: "Draft", detail: "Generation runs on Groq llama-3.3-70b at task-tuned temperatures — 0.8 topic ideation, 0.6 tutorials, 0.4 factual synthesis." },
      { step: "Gate", detail: "The Validator returns strict JSON verdicts; rejected drafts loop back with folded-in critique until approved or the 3-revision budget is spent." },
      { step: "Publish", detail: "Approved posts get title, meta description, slug, and read time, then land in R2 as markdown plus a date-sorted articles.json registry." },
    ],
    aiComponents: [
      { label: "Groq inference", detail: "All agents run on llama-3.3-70b-versatile via Groq — model swappable from settings." },
      { label: "Tool-using researcher", detail: "LangGraph's prebuilt ReAct orchestrator binds custom BaseTool wrappers for Tavily and Guardian into the news workflow." },
      { label: "Editorial validator", detail: "A strict JSON-verdict reviewer producing approval decisions, actionable feedback, and SEO metadata in one structured response." },
    ],
    automationComponents: [
      { label: "Autonomous topic rotation", detail: "Domain selection is driven entirely by R2 registry timestamps — the system decides what to write about next." },
      { label: "Bounded revision loop", detail: "Conditional edges route rejections back to the originating agent with a hard cap, guaranteeing termination." },
      { label: "Zero-build publishing", detail: "A vanilla HTML/CSS/JS frontend renders published markdown directly from the R2 public bucket — no framework, no build step." },
      { label: "Managed prompts", detail: "Prompts versioned in Opik when configured, with local fallbacks baked into the repo so the pipeline never blocks." },
    ],
    challenges: [
      {
        challenge: "Autonomous topic selection could repeat recently covered subjects or fixate on one domain.",
        resolution: "The agent reads the N most recent articles per domain from R2 as negative context, and domain choice is driven by least-recently-updated ordering — coverage rotates naturally.",
      },
      {
        challenge: "News content must be factual, not hallucinated — raw LLM knowledge goes stale immediately.",
        resolution: "The News Agent writes only from live Tavily/Guardian search context synthesized with citations, at reduced temperature for factual fidelity.",
      },
      {
        challenge: "Unbounded revision loops between generator and critic could spin forever or churn quality downward.",
        resolution: "The validator enforces a hard revision budget — after three rejections the best available draft is force-approved instead of the run failing.",
      },
    ],
    outcomes: [
      "One command produces a publish-ready article: topic selection, drafting, critique, revision, and deployment happen without human touch.",
      "Every published draft cleared an explicit editorial bar with SEO metadata generated at approval time.",
      "Coverage self-balances across six ML domains plus a weekly news cadence — no editorial calendar maintained by hand.",
    ],
    lessons: [
      "Routing logic belongs in graph structure, not prompts — conditional edges made the two-track design trivially extensible.",
      "Critics need teeth: returning structured JSON verdicts with mandatory feedback turned revisions from cosmetic into substantive.",
      "Treating the registry as source of truth (timestamps drive topic rotation) let simple data modelling replace complex scheduling code.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/BlogBoard",
  },
  {
    title: "DocSage",
    slug: "docsage",
    shortDescription:
      "Production-grade, event-driven RAG service — PDFs are ingested through durable Inngest workflows, chunked page by page, and answered with inline source-and-page citations.",
    category: "RAG · Event-Driven Backend",
    group: "projects",
    featured: true,
    status: "Private Deployment",
    technologies: [
      "Python",
      "FastAPI",
      "Inngest",
      "LlamaIndex",
      "OpenAI",
      "Qdrant",
      "Streamlit",
      "pytest",
      "Docker",
    ],
    problem:
      "Document collections lose their value when answers can't be trusted: chunk-level RAG loses page context, ingestion pipelines fail silently, and nobody can tell which source an answer came from.",
    solution:
      "An event-driven RAG backend built for reliability. PDFs are ingested through Inngest durable workflows — each stage (load, chunk, embed, upsert) is an independently retriable, observable step with throttling and per-source rate limits. Chunks carry page numbers end to end, so every answer ships with inline [1], [2] citations resolving to source file and page. A Streamlit console handles uploads and questions; queries can be scoped to a single document via payload filtering. Deterministic UUIDv5 ids make re-ingestion idempotent.",
    architecture: {
      label: "DocSage",
      kind: "core",
      children: [
        {
          label: "Input",
          kind: "io",
          children: [
            { label: "PDF upload (UI)", kind: "io" },
            { label: "Inngest event", kind: "io" },
          ],
        },
        {
          label: "Ingest workflow",
          kind: "core",
          note: "Durable steps with retry, throttle, rate limit",
          children: [
            { label: "Load + chunk", kind: "action" },
            { label: "Embed + upsert", kind: "action" },
          ],
        },
        {
          label: "Qdrant",
          kind: "data",
          note: "Source + page payloads, filtered search",
        },
        {
          label: "Answer chain",
          kind: "agent",
          note: "Retrieved context → GPT-4o-mini → inline [n] citations",
        },
      ],
    },
    workflow: [
      { step: "Ingest", detail: "Upload fires a docsage/ingest_pdf event; Inngest runs load-and-chunk and embed-and-upsert as retriable steps." },
      { step: "Guard", detail: "Throttling (2 runs/min) and per-source rate limits (1/4h) prevent accidental embedding storms." },
      { step: "Store", detail: "Page-tagged chunks land in Qdrant with source payloads; deterministic ids make re-ingestion idempotent." },
      { step: "Retrieve", detail: "Queries embed and search top-k chunks, optionally hard-filtered to one source document." },
      { step: "Answer", detail: "GPT-4o-mini answers strictly from numbered context; the response carries citations with source, page, and snippet." },
    ],
    aiComponents: [
      { label: "OpenAI embeddings", detail: "text-embedding-3-large (3072-dim), model and dimensions configurable via env." },
      { label: "Grounded answering", detail: "System prompt restricts answers to numbered context with an explicit not-found fallback." },
      { label: "Citation pipeline", detail: "Source/page payloads flow from chunker to search to answer — provenance is never lost." },
    ],
    automationComponents: [
      { label: "Durable workflows", detail: "Inngest steps retry independently and are observable step-by-step in the dashboard." },
      { label: "Idempotent ingestion", detail: "UUIDv5 ids derived from source + chunk index — re-uploads overwrite, never duplicate." },
      { label: "One-command infra", detail: "Docker Compose ships Qdrant, the Inngest dev server, and the API together." },
    ],
    challenges: [
      {
        challenge: "Naive chunking flattens PDFs and destroys page boundaries, making citations impossible.",
        resolution: "Page-aware chunking: each page is chunked independently and the page number travels in the vector payload end to end.",
      },
      {
        challenge: "Long ingestion jobs fail midway and re-running duplicates vectors or loses work.",
        resolution: "Durable step functions with deterministic ids — failed steps retry in isolation and completed work is never redone.",
      },
      {
        challenge: "Vector stores' evolving client APIs (deprecated search methods) break production code.",
        resolution: "Standardised on the modern query_points API with a thin storage class that also exposes in-memory mode for tests.",
      },
    ],
    outcomes: [
      "Every answer is checkable — inline citations resolve to source file and page in one click.",
      "Ingestion is operationally boring: retries, throttling, and idempotency are built into the workflow, not scripts.",
      "The test suite runs on in-memory Qdrant with zero API keys, so CI stays fast and free.",
    ],
    lessons: [
      "Provenance is a data-modelling problem, not a prompting problem — citations work because page numbers live in payloads.",
      "Durable execution turns 'hope the batch finishes' into an auditable, retryable pipeline.",
      "Storage layers deserve the same abstraction discipline as LLM calls: in-memory mode makes vector logic testable.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/docsage",
  },
  {
    title: "EchoBrief",
    slug: "echobrief",
    shortDescription:
      "End-to-end meeting-intelligence pipeline — transcribes YouTube videos or local recordings, then delivers summaries, action items, and a RAG chat over the transcript.",
    category: "Meeting Intelligence · RAG",
    group: "projects",
    featured: true,
    status: "Private Deployment",
    technologies: [
      "Python",
      "LangChain",
      "Mistral AI",
      "OpenAI Whisper",
      "Sarvam AI",
      "ChromaDB",
      "Sentence-Transformers",
      "Streamlit",
      "yt-dlp",
      "FFmpeg",
    ],
    problem:
      "Long meeting recordings and talks hold decisions and action items that nobody has time to recover. Manually scrubbing hours of audio to find who owns what, and what was actually decided, is slow, error-prone work that never happens.",
    solution:
      "A self-hosted pipeline that turns any YouTube URL or recording into a structured knowledge base: audio is downloaded and chunked, transcribed with Whisper (or Sarvam AI for Hinglish audio, translated to English), then Mistral produces a session title, map-reduce summary, action items with owners and deadlines, key decisions, and open questions. A Chroma + MiniLM RAG layer lets users chat with the transcript and get grounded answers with a strict 'not in the transcript' fallback.",
    architecture: {
      label: "EchoBrief",
      kind: "core",
      children: [
        {
          label: "Input",
          kind: "io",
          children: [
            { label: "YouTube (yt-dlp)", kind: "io" },
            { label: "Local file → WAV", kind: "io", note: "Any audio/video, normalised to 16 kHz mono" },
          ],
        },
        {
          label: "Transcription",
          kind: "core",
          children: [
            { label: "Whisper (English)", kind: "tool", note: "Local model — tiny → large-v3" },
            { label: "Sarvam → English", kind: "tool", note: "Hinglish speech translated while transcribing" },
          ],
        },
        {
          label: "Mistral · LCEL",
          kind: "agent",
          note: "LangChain LCEL orchestration",
          children: [
            { label: "Title + summary", kind: "action", note: "Map-reduce over long transcripts" },
            { label: "Extractions", kind: "action", note: "Action items · key decisions · open questions" },
          ],
        },
        {
          label: "RAG Chat",
          kind: "data",
          children: [
            { label: "Chroma store", kind: "data" },
            { label: "MiniLM → Mistral", kind: "agent", note: "Top-4 retrieval, grounded answers only" },
          ],
        },
        { label: "Streamlit + CLI", kind: "action" },
      ],
    },
    workflow: [
      { step: "Ingest", detail: "Download YouTube audio or convert any local file to 16 kHz mono WAV via pydub/FFmpeg." },
      { step: "Chunk", detail: "Split audio into 10-minute chunks; Hinglish pieces are further sliced to ≤25s to satisfy Sarvam's 30s API limit." },
      { step: "Transcribe", detail: "Route each chunk to Whisper (English) or Sarvam speech-to-text-translate (Hinglish → English) and join the transcript." },
      { step: "Analyse", detail: "LangChain LCEL chains over Mistral generate the title, map-reduce summary, action items, key decisions, and open questions." },
      { step: "Index", detail: "Transcript is split (500 chars, 50 overlap), embedded with MiniLM, and persisted in a local Chroma collection." },
      { step: "Chat", detail: "User questions retrieve the top-4 chunks and stream grounded answers — or an honest 'not found' when context is missing." },
    ],
    aiComponents: [
      { label: "Whisper (local)", detail: "Configurable model size (tiny → large-v3) for offline English transcription." },
      { label: "Sarvam AI STT-translate", detail: "Transcribes Hinglish speech and translates to English in one pass, with 25s slicing to respect API limits." },
      { label: "Mistral Small via LCEL", detail: "Single composable chain style across summarisation, extraction, and chat — temperature-tuned per task." },
      { label: "RAG pipeline", detail: "Chroma + all-MiniLM-L6-v2 embeddings with a strict grounded-answer system prompt to prevent hallucination." },
    ],
    automationComponents: [
      { label: "Format-agnostic intake", detail: "One entry point detects URL vs file path and handles download, conversion, and normalisation automatically." },
      { label: "Chunked batch processing", detail: "Long audio processed chunk-by-chunk with live pipeline status in the UI — no manual steps between stages." },
      { label: "Persistent vector store", detail: "Chroma collection persisted to disk so transcripts stay queryable without re-embedding." },
    ],
    challenges: [
      {
        challenge: "Sarvam's sync API rejects audio longer than 30 seconds, breaking Hinglish transcription on real meetings.",
        resolution: "Pre-slice each chunk into 25-second pieces with a 5s safety margin, send sequentially, and join transcripts — with temp-file cleanup guaranteed in a finally block.",
      },
      {
        challenge: "LLM summaries degrade on hour-long transcripts that exceed the context window.",
        resolution: "Map-reduce summarisation: RecursiveCharacterTextSplitter (3000/200) produces partial summaries that are combined into one professional brief.",
      },
      {
        challenge: "RAG answers risk hallucinating details that were never said in the meeting.",
        resolution: "System prompt constrains answers to retrieved context only, with an explicit fallback message when the answer isn't present.",
      },
    ],
    outcomes: [
      "Hours of meeting audio reduced to a one-screen brief: title, summary, actions with owners, decisions, and open questions.",
      "Transcript becomes queryable — 'what did we decide about X?' returns a grounded, quotable answer in seconds.",
      "Runs fully self-hosted: no transcript data leaves the machine except the LLM calls.",
    ],
    lessons: [
      "Real-world STT APIs fail on edge cases (length limits, codecs) — defensive chunking and cleanup matter more than the happy path.",
      "Grounding prompts need explicit refusal language; 'only use the context' alone is not enough to stop filler answers.",
      "A dual interface (Streamlit + CLI) keeps the same pipeline testable end-to-end without a browser.",
    ],
    githubUrl: "https://github.com/arifhussain-dev/EchoBrief",
  },
  {
    title: "FB Marketplace Automation",
    slug: "fb-marketplace-automation",
    shortDescription:
      "Facebook Marketplace sales assistant on n8n — an AI agent answers buyer messages from live dealership inventory in Google Sheets, qualifies leads, and emails the dealer a summary of every hot lead.",
    category: "Conversational Sales · n8n",
    group: "workflows",
    featured: false,
    status: "In Development",
    technologies: [
      "n8n",
      "Meta Messenger Webhooks",
      "Graph API",
      "OpenRouter",
      "Google Sheets",
      "Gmail",
    ],
    problem:
      "Car dealers get a flood of Facebook Marketplace messages asking about price, availability, and test drives. Replies are slow, the same questions repeat, and promising buyers go cold before anyone follows up.",
    solution:
      "A webhook-driven sales assistant. Meta's verification handshake is answered inside the workflow, and buyer messages are filtered so the page's own replies never trigger a loop. An AI agent with a structured output parser answers only from the live inventory sheet, asks one qualifying question at a time (budget, timeline, test drive), and returns a JSON object with the reply, intent, and buyer details. When a buyer's intent is buy or test drive, the workflow pulls the conversation history, has an LLM summarise it into a lead brief, and emails the dealer.",
    architecture: {
      label: "FB Marketplace Automation",
      kind: "core",
      children: [
        { label: "Messenger webhook", kind: "io", note: "Verify handshake · buyer-message filter" },
        {
          label: "Sales agent",
          kind: "agent",
          note: "Structured JSON reply · one question at a time",
          children: [
            { label: "Inventory lookup", kind: "tool", note: "Google Sheets — answers only from stock" },
            { label: "Short-term memory", kind: "data", note: "Last 10 turns per buyer" },
          ],
        },
        {
          label: "Hot-lead gate",
          kind: "guard",
          note: "Buy or test-drive intent only",
        },
        {
          label: "Lead summary",
          kind: "action",
          note: "Conversation fetch → LLM brief → email to dealer",
        },
      ],
    },
    workflow: [
      { step: "Verify", detail: "The webhook completes Meta's subscription handshake and ignores events that aren't text messages from a buyer." },
      { step: "Answer", detail: "The sales agent replies from the inventory sheet only — it never invents a price, spec, or availability." },
      { step: "Qualify", detail: "It asks one question at a time about budget, timeline, or a test drive, and copies the buyer ID exactly into its output." },
      { step: "Reply", detail: "The reply is sent back through the Graph API as a Messenger message." },
      { step: "Escalate", detail: "Buy or test-drive intent triggers the hot-lead branch: the conversation is fetched and summarised." },
      { step: "Notify", detail: "The dealer receives an email brief with buyer, car of interest, budget, timeline, and recommended next step." },
    ],
    aiComponents: [
      { label: "Grounded sales replies", detail: "The agent is constrained to inventory data, so it declines to quote cars that aren't in stock rather than guessing." },
      { label: "Structured intent output", detail: "A schema-validated JSON object carries reply, intent (buy, test_drive, question, not_interested), and lead fields." },
      { label: "Conversation summarisation", detail: "A separate LLM chain turns raw message history into a short, dealer-readable lead brief." },
    ],
    automationComponents: [
      { label: "Self-verifying webhook", detail: "Verification and inbound filtering happen in one flow, so the bot never answers its own messages." },
      { label: "Sheets as live inventory", detail: "Dealers update stock in a spreadsheet they already use; the bot reads it on every conversation." },
      { label: "Lead routing", detail: "Only qualified intents reach the dealer's inbox, cutting noise from casual enquiries." },
    ],
    challenges: [
      {
        challenge: "A bot replying to Marketplace messages can quote stock that has already sold.",
        resolution: "The agent queries the inventory sheet as a tool on every car-related message and is instructed to say so when a car isn't listed.",
      },
      {
        challenge: "Page-sent replies would re-enter the webhook and create reply loops.",
        resolution: "The filter gate compares the sender against the page ID and drops anything the page itself sent.",
      },
      {
        challenge: "A dealer scanning raw chat logs can't tell which leads are worth a call.",
        resolution: "Intent classification gates the email, and the summary chain condenses each hot lead into a fixed set of fields.",
      },
    ],
    outcomes: [
      "Buyers get an answer from the inventory sheet at any hour, with one qualifying question per reply.",
      "The dealer is emailed only when a buyer signals buy or test-drive intent, with the conversation already summarised.",
    ],
    lessons: [
      "Give an AI sales agent a source of truth it must call; without one, it will confidently quote stock that doesn't exist.",
      "Gate notifications on intent, not on message volume, so the human only sees the leads that matter.",
    ],
    workflowFile: "/workflows/fb-marketplace-automation.json",
  },
  {
    title: "Bookkeeping Ops",
    slug: "bookkeeping-ops",
    shortDescription:
      "Bookkeeping operations pipeline for an accountancy firm — clients email in invoices, receipts, and statements, an AI orchestrator with a RAG knowledge base extracts and reconciles every record, and each client gets a three-file Excel report.",
    category: "Finance Operations · RAG · n8n",
    group: "workflows",
    featured: false,
    status: "In Development",
    technologies: [
      "n8n",
      "OpenRouter",
      "PostgreSQL",
      "pgvector",
      "OpenAI Embeddings",
      "Google Sheets",
      "Gmail",
    ],
    problem:
      "Accounting firms re-key invoice data for every client, check arithmetic by hand, and assemble the same report pack each cycle. Client data is sensitive, and tax answers must come from the firm's own rules, not from a general-purpose model.",
    solution:
      "A webhook-triggered, batch-processing workflow. Before anything reaches the AI, a compliance guardrail redacts emails, phone numbers, national IDs, IBANs, and account numbers. A RAG orchestrator then extracts every readable record and searches a pgvector knowledge base of chart-of-accounts and SOPs before categorising anything. A deterministic validator recomputes subtotal + VAT against total, and a reconciliation tool flags mismatches. Each client is matched against a registry, and results land in their own log sheet. Finally, the workflow builds three XLSX files (transactions, exceptions, summary), runs an output guardrail that blocks leaked PII and absolute tax claims, and emails the client.",
    architecture: {
      label: "Bookkeeping Ops",
      kind: "core",
      children: [
        { label: "Intake webhook", kind: "io", note: "Batch of client submissions" },
        {
          label: "Compliance guardrail",
          kind: "guard",
          note: "Redacts PII before any model call",
        },
        {
          label: "RAG orchestrator",
          kind: "agent",
          note: "Extracts records · must consult knowledge base",
          children: [
            { label: "Knowledge base", kind: "data", note: "pgvector · chart of accounts, tax rules, SOPs" },
            { label: "Reconciliation tool", kind: "tool", note: "Line items vs invoice total" },
          ],
        },
        {
          label: "Validation + registry",
          kind: "guard",
          note: "Arithmetic checks · client matching · flagged records",
        },
        {
          label: "Report + delivery",
          kind: "action",
          note: "Three XLSX files · output guardrail · client email · audit log",
        },
      ],
    },
    workflow: [
      { step: "Intake", detail: "A batch of client submissions arrives by webhook and is processed one item at a time." },
      { step: "Redact", detail: "Emails, phone numbers, CNICs, IBANs, account numbers, and NTNs are replaced with placeholders before the model sees them." },
      { step: "Extract", detail: "The orchestrator pulls vendor, invoice number, date, subtotal, VAT, and total, using null wherever a value can't be read." },
      { step: "Reference", detail: "Categorisation and tax treatment are looked up in the firm's own knowledge base, never answered from general knowledge." },
      { step: "Validate", detail: "Subtotal + VAT is checked against total to the cent; missing fields and mismatches are flagged and set the record to needs_review." },
      { step: "Report", detail: "Transactions, exceptions, and summary are built as XLSX files, checked by an output guardrail, and emailed to the client with an audit row logged." },
    ],
    aiComponents: [
      { label: "RAG over firm rules", detail: "pgvector holds the chart of accounts, tax rules, and SOPs; the agent must search it before categorising." },
      { label: "Pre-model redaction", detail: "Sensitive identifiers are stripped before any text reaches an external model." },
      { label: "Schema-constrained extraction", detail: "Structured output enforces record fields and ISO dates, with a parse-error fallback that routes to review." },
    ],
    automationComponents: [
      { label: "Deterministic arithmetic checks", detail: "Totals are recomputed in code, not by the model, so reconciliation doesn't depend on LLM arithmetic." },
      { label: "Client registry routing", detail: "Submissions match a client by email, then name, and use that client's own sheet, currency, and contact." },
      { label: "Output guardrail", detail: "Outgoing summaries and emails are scanned for leaked PII and unhedged tax claims; blocked messages are replaced with a manual-review notice." },
      { label: "Audit trail", detail: "Every processed submission writes a row to an audit table with status, client, and summary." },
    ],
    challenges: [
      {
        challenge: "Sending client financial data to an external model exposes personal and account identifiers.",
        resolution: "A regex-based guardrail redacts identifiers before the agent sees them, and the output scanner checks again before anything is emailed.",
      },
      {
        challenge: "Models get tax treatment wrong when they rely on general knowledge.",
        resolution: "The orchestrator is instructed to query the firm's knowledge base before any categorisation or tax answer.",
      },
      {
        challenge: "Unregistered clients would otherwise be processed with no owner or currency.",
        resolution: "They still run, but are sent to the shared log, and their email subject is tagged [NEW CLIENT] so the firm can register them.",
      },
    ],
    outcomes: [
      "Each submission produces a consistent three-file report, with exceptions separated from clean records.",
      "Arithmetic and missing-field problems are caught before a client sees the report.",
    ],
    lessons: [
      "Keep the arithmetic in code; let the model extract and explain, not calculate.",
      "A compliance guardrail belongs on both sides of the model: before the prompt and before the outgoing email.",
    ],
    workflowFile: "/workflows/bookkeeping-ops.json",
  },
  {
    title: "Assessments Automation",
    slug: "assessments-automation",
    shortDescription:
      "Gmail-triggered assessment intake — PDF psychometric reports are pulled from Drive links, parsed by an AI extractor, validated, and written into per-client candidate sheets, with an admin alert whenever a report needs a human.",
    category: "Document Extraction · Recruitment Ops · n8n",
    group: "workflows",
    featured: false,
    status: "In Development",
    technologies: [
      "n8n",
      "Gmail API",
      "Google Drive API",
      "Google Sheets API",
      "OpenRouter",
      "GPT-4o mini",
    ],
    problem:
      "Consultants receive candidate assessment reports as PDFs by email and copy dozens of scores by hand into tracking sheets — slow, and easy to mistype across the many fields in each report.",
    solution:
      "A polling Gmail trigger watches for assessment emails. A Drive share link or direct PDF URL is extracted from the body, the file is downloaded and re-uploaded to Drive, and its text is pulled out. An information extractor reads the DISC profile, value scores, dimensional balance, and categories. A deterministic code node then parses the 'Core Attribute List' with a regex, computes stage averages, stress, strongest and weakest attributes, and the coaching priority, and maps everything onto the matching row of the client's applicants template. Each client has its own route, and every run ends with either a success summary or an extraction-failure alert.",
    architecture: {
      label: "Assessments Automation",
      kind: "core",
      children: [
        { label: "Gmail trigger", kind: "io", note: "Polls every minute · parses link from body" },
        {
          label: "Client switch",
          kind: "guard",
          note: "Routes to the matching client lane · unknown mail defaults to a flagged lane",
        },
        {
          label: "PDF pipeline",
          kind: "action",
          note: "Download → Drive copy → text extraction",
        },
        {
          label: "AI extractor",
          kind: "agent",
          note: "DISC · values · balance · categories",
        },
        {
          label: "Deterministic scoring",
          kind: "tool",
          note: "Regex attribute parse · stage means · stress · coach-first",
        },
        {
          label: "Sheets writer",
          kind: "data",
          note: "Transposed template · formulas never overwritten · raw row append",
        },
      ],
    },
    workflow: [
      { step: "Detect", detail: "A Gmail trigger picks up each assessment email and extracts the report's Drive link or PDF URL from it." },
      { step: "Fetch", detail: "The PDF is downloaded and saved to Drive with a dated, client-tagged filename, then its text is extracted." },
      { step: "Extract", detail: "An information extractor reads only the values printed in the report, with null for anything unclear." },
      { step: "Score", detail: "Attribute scores are parsed in code and averaged into six sales-stage scores, with stress, strongest and weakest attributes, and a coaching priority computed deterministically." },
      { step: "Write", detail: "Values are written into the next free applicant column of the client's sheet; formula rows are never touched." },
      { step: "Confirm", detail: "A success summary is emailed to the admin, or an extraction-failure alert is sent with nothing written to the sheet." },
    ],
    aiComponents: [
      { label: "Field-level extraction", detail: "The extractor is told to return null rather than guess, and each value is traced back to a labelled section of the report." },
      { label: "AI for reading, code for maths", detail: "Averages, stress, and rankings are computed deterministically, so the sheet's numbers are reproducible." },
    ],
    automationComponents: [
      { label: "Per-client routing", detail: "Each client has its own sheet and Drive folder, selected by a switch on the sender and subject." },
      { label: "Template-aware writes", detail: "The mapper matches labels in the sheet itself, skips formula rows, and warns about any value it could not read." },
      { label: "Failure-safe", detail: "Failed extractions are reported to the admin and never partially written to the sheet." },
    ],
    challenges: [
      {
        challenge: "Report layouts put values in graph order, not sorted order, so an AI reading by size would mismatch the seven value dimensions.",
        resolution: "The extraction prompt instructs position-based assignment, and the sheet is filled by label rather than by position.",
      },
      {
        challenge: "A sheet with live formulas gets corrupted if an automation writes over calculated cells.",
        resolution: "Formula rows are excluded from every write, and the mapper only writes labelled input cells.",
      },
      {
        challenge: "A mis-routed email could silently land in the wrong client's sheet.",
        resolution: "Unrecognised senders are routed to a default lane and flagged in the success summary for manual checking.",
      },
    ],
    outcomes: [
      "A report arriving by email is in the client's applicant sheet without manual copying.",
      "Scoring is consistent across reports because the arithmetic is deterministic code.",
    ],
    lessons: [
      "Validate AI extraction before writing anywhere; a failed extraction should alert a person, not poison a spreadsheet.",
      "When a template has formulas, the automation should write inputs only and leave the calculations to the sheet.",
    ],
    workflowFile: "/workflows/assessments-automation.json",
  },
  {
    title: "Invoice Processing Automation",
    slug: "invoice-processing-automation",
    shortDescription:
      "Gmail-labelled invoices are OCR'd with LlamaParse, checked by a keyword-scoring classifier, and an AI extractor pulls invoice number, due date, and total into a Google Sheets ledger.",
    category: "Document Intelligence · n8n",
    group: "workflows",
    featured: false,
    status: "In Development",
    technologies: [
      "n8n",
      "Gmail API",
      "LlamaParse",
      "OpenAI GPT-5.2",
      "Structured Output Parsing",
      "Google Sheets API",
    ],
    problem:
      "Invoices reach the inbox as PDF attachments in every layout, and someone retypes the invoice number, due date, and total into a ledger for each one.",
    solution:
      "A label-triggered Gmail flow. Each attachment is sent to LlamaParse, the job is polled until markdown is ready, and a code classifier scores the text for invoice signals (keywords, invoice-number patterns, currency amounts, and an explicit 'invoice' override). Documents that pass are sent to an AI agent with a structured output parser, which extracts invoice number, due date normalised to DD/MM/YYYY, and total as a number. Each record is appended to a sheet with the sender, and the source email is relabelled so it is never processed twice.",
    architecture: {
      label: "Invoice Processing",
      kind: "core",
      children: [
        { label: "Gmail trigger", kind: "io", note: "Label-filtered · unread attachments" },
        {
          label: "LlamaParse job",
          kind: "tool",
          note: "Upload → wait → markdown result",
        },
        {
          label: "Invoice classifier",
          kind: "guard",
          note: "Keyword + pattern score · non-invoices are skipped",
        },
        {
          label: "Field extractor",
          kind: "agent",
          note: "Structured output · invoice no · due date · total",
          children: [{ label: "Output parser", kind: "guard" }],
        },
        {
          label: "Ledger",
          kind: "data",
          note: "Google Sheets append · label moved to processed",
        },
      ],
    },
    workflow: [
      { step: "Trigger", detail: "A Gmail trigger takes each unread labelled email and loops over its attachments." },
      { step: "Parse", detail: "Each attachment is uploaded to LlamaParse and polled until the markdown result is ready." },
      { step: "Classify", detail: "A code node scores the text for invoice signals; anything that isn't an invoice is skipped." },
      { step: "Extract", detail: "The agent returns invoice number, due date (normalised to DD/MM/YYYY), and total as a number, with 'Not found' fallbacks." },
      { step: "Record", detail: "A row is appended to the ledger with the sender's address." },
      { step: "Close", detail: "The source email is relabelled, so the next run skips it." },
    ],
    aiComponents: [
      { label: "OCR before reasoning", detail: "LlamaParse turns scans and PDFs into text, so the LLM never works from pixels." },
      { label: "Typed extraction", detail: "A structured parser enforces the invoice schema and normalises dates and amounts." },
      { label: "Rule-based gate", detail: "A transparent keyword scorer decides what counts as an invoice before any model is called." },
    ],
    automationComponents: [
      { label: "Label-as-queue", detail: "A Gmail label drives intake, and a second label marks processed mail — no duplicates." },
      { label: "Attachment fan-out", detail: "Every attachment on a message is processed independently." },
    ],
    challenges: [
      {
        challenge: "OCR jobs are asynchronous, so reading results too early returns nothing.",
        resolution: "A wait-and-poll step runs before the markdown is requested.",
      },
      {
        challenge: "'Invoice' and 'Due date' or 'Order number' labels are easily confused in OCR output.",
        resolution: "The extraction prompt spells out label disambiguation, and a missing due date is recorded as null rather than guessed.",
      },
    ],
    outcomes: [
      "Invoices labelled in Gmail are in the ledger without manual typing.",
      "Each message is processed once, because its label changes as soon as it's handled.",
    ],
    lessons: [
      "A cheap deterministic classifier in front of an LLM keeps stray attachments out of the ledger.",
      "Label-driven workflows are easy for non-technical staff to operate and debug.",
    ],
    workflowFile: "/workflows/invoice-processing-automation.json",
  },
  {
    title: "Auto Post",
    slug: "auto-post",
    shortDescription:
      "Daily social publishing pipeline on n8n — pulls the next pending video from a Google Sheet, uploads it to Blotato, and publishes it to up to seven social platforms in parallel, then marks the row DONE or ERROR.",
    category: "Social Automation · n8n",
    group: "workflows",
    featured: false,
    status: "In Development",
    technologies: [
      "n8n",
      "Blotato API",
      "Google Sheets API",
      "Instagram",
      "YouTube",
      "TikTok",
      "Facebook",
      "Threads",
      "X",
      "LinkedIn",
    ],
    problem:
      "Posting the same video to several platforms means re-uploading it, rewriting captions and titles for each network, and tracking what has gone out — a repetitive daily chore that is easy to forget or get wrong.",
    solution:
      "A scheduled n8n workflow that reads the content calendar in Google Sheets and selects the next row marked PENDING. Its video is uploaded once to Blotato, which returns a media URL, and that URL is reused across platform-specific publish calls: Instagram, YouTube (unlisted), TikTok, Facebook, Threads, X, and LinkedIn, all in parallel. Each platform's response is merged back together, and the sheet row is set to DONE only when every enabled platform succeeds; otherwise it is set to ERROR for review.",
    architecture: {
      label: "Auto Post",
      kind: "core",
      children: [
        { label: "Daily schedule", kind: "io", note: "Evening trigger" },
        {
          label: "Content calendar",
          kind: "data",
          note: "Google Sheets · next PENDING row",
        },
        {
          label: "Media upload",
          kind: "tool",
          note: "Video → Blotato media URL (once)",
        },
        {
          label: "Platform fan-out",
          kind: "action",
          note: "Instagram · YouTube · TikTok · Facebook · Threads · X · LinkedIn",
        },
        {
          label: "Status guard",
          kind: "guard",
          note: "All succeeded → DONE · otherwise → ERROR",
        },
      ],
    },
    workflow: [
      { step: "Schedule", detail: "A daily evening trigger starts the run." },
      { step: "Select", detail: "The workflow reads the sheet and picks the next row with status PENDING, along with its caption and title." },
      { step: "Upload", detail: "The video is uploaded to Blotato once, and the returned media URL is shared across all platforms." },
      { step: "Publish", detail: "Platform-specific requests fire in parallel, each with its own account ID, caption, and target settings." },
      { step: "Merge", detail: "Responses are merged back, and a check confirms every enabled platform returned a post ID." },
      { step: "Record", detail: "The row is marked DONE on full success or ERROR otherwise, so failures are visible in the sheet." },
    ],
    aiComponents: [],
    automationComponents: [
      { label: "Sheet as content calendar", detail: "Non-technical editors queue posts by adding rows and setting a status." },
      { label: "Upload once, publish everywhere", detail: "One media upload feeds every platform request, avoiding repeated transfers." },
      { label: "Failure isolation", detail: "Each platform call continues on error, so one network outage doesn't block the others." },
      { label: "Status write-back", detail: "The sheet is the audit log: DONE and ERROR states show exactly what happened on each run." },
    ],
    challenges: [
      {
        challenge: "A single platform failing shouldn't stop the other six from publishing.",
        resolution: "Each platform request continues on error, and the merge step counts successes instead of relying on one branch.",
      },
      {
        challenge: "Each network has different required fields, such as YouTube titles and Pinterest boards.",
        resolution: "Platform-specific JSON bodies carry the required fields, and the account IDs are kept in one configuration node.",
      },
    ],
    outcomes: [
      "A queued video is published across the enabled platforms without manual uploads.",
      "Any row that didn't fully publish is marked ERROR in the sheet for follow-up.",
    ],
    lessons: [
      "Use the spreadsheet as both queue and log; it keeps the operator in control without a custom dashboard.",
      "Treat partial success as a state to record, not a reason to silently mark a post as done.",
    ],
    workflowFile: "/workflows/auto-post.json",
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);

export const featuredProjects = projects.filter((p) => p.featured);
