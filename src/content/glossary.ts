export type GlossaryCategory = 'Basics' | 'Python' | 'Web' | 'Database' | 'Architecture' | 'Async';

export interface GlossaryTerm {
  id: string;
  term: string;
  fullForm?: string;
  category: GlossaryCategory;
  keywords: string[];
  englishDefinition: string;
  tanglishExplanation: string;
  kadaiAnalogy: string;
}

export const BACKEND_GLOSSARY: GlossaryTerm[] = [
  // ── Basics & Developer Desk (P0) ──
  {
    id: 'terminal-cli',
    term: 'Terminal / CLI',
    fullForm: 'Command Line Interface',
    category: 'Basics',
    keywords: ['terminal', 'cli', 'shell', 'bash', 'pwd', 'ls', 'cd'],
    englishDefinition: 'A text window where you type short words (like pwd, ls, cd) to control your computer instead of clicking icons with a mouse. Cloud servers only have a terminal!',
    tanglishExplanation: 'Mouse illama short words type panni computer-a control panra black text screen. Cloud servers-la mouse-o screen-o irukaadhu, so terminal romba mukkiyam!',
    kadaiAnalogy: 'Typing quick short codes on a billing keypad instead of pointing at every shelf with your finger.',
  },
  {
    id: 'directory',
    term: 'Directory',
    fullForm: 'Folder on your computer',
    category: 'Basics',
    keywords: ['directory', 'folder', 'filesystem', 'path', 'pwd', 'cd'],
    englishDefinition: '"Directory" is simply the programmer word for a Folder. "Working Directory" means the folder you are currently standing inside.',
    tanglishExplanation: '"Directory" na vera onnum illa — namma normal-aa solra "Folder" thaan! Working Directory na neenga ipo endha folder-kulla irukkeenga nu artham.',
    kadaiAnalogy: 'Sections inside Kadai store (Vegetables room, Snacks room, Billing desk) — each room is a directory.',
  },
  {
    id: 'git-commit',
    term: 'Git & Commit',
    fullForm: 'Version Control Snapshot',
    category: 'Basics',
    keywords: ['git', 'commit', 'staging', 'sha', 'log', 'branch', 'merge', 'rebase'],
    englishDefinition: 'Git is a time-machine save system for code. A Commit is one saved snapshot (like a checkpoint in a video game) so you can always go back if something breaks.',
    tanglishExplanation: 'Git na code-kku Time-Machine Save Game system! Oru Commit na game checkpoint maadhiri — appo appo save panni vacha, bug vandha pazhaiya working version-ku thirumba pogalam.',
    kadaiAnalogy: 'Taking a dated CCTV photo of the shop shelves at closing time so you always know what changed on which day.',
  },
  {
    id: 'env-secrets',
    term: '.env & Secrets',
    fullForm: 'Environment Variables File',
    category: 'Basics',
    keywords: ['env', 'secrets', 'gitignore', 'ssh', 'dotfiles', 'config'],
    englishDefinition: 'A hidden file named .env that stores passwords, database links, and API keys safely outside your code so you never accidentally share secrets publicly on GitHub.',
    tanglishExplanation: 'Passwords, API keys ellam code-kulla direct-aa ezhudhama `.env` nu oru private file-la vaippom. Adha `.gitignore`-la potta GitHub-kku leak aagaadhu!',
    kadaiAnalogy: 'Your code is the public shop menu anyone can read; `.env` is the locked cash-box key kept strictly inside the shop.',
  },
  {
    id: 'venv',
    term: 'Virtual Environment (venv)',
    fullForm: 'Isolated Python Workspace',
    category: 'Basics',
    keywords: ['venv', 'virtualenv', 'pip', 'package', 'pyproject'],
    englishDefinition: 'A separate mini-folder of Python tools for one project so Project A using FastAPI v1 never clashes with Project B using an older version.',
    tanglishExplanation: 'Ovvoru project-kum thani Python toolbox! Project A-la install panra libraries Project B-ya disturb pannaama thaniya irukkum.',
    kadaiAnalogy: 'Keeping separate spice jars for Tea stall and Biryani kitchen so flavours never mix by mistake.',
  },
  {
    id: 'traceback',
    term: 'Traceback (Stack Trace)',
    fullForm: 'Python Error Trail',
    category: 'Basics',
    keywords: ['traceback', 'error', 'debug', 'pdb', 'exception', 'bug'],
    englishDefinition: 'Python\'s step-by-step breadcrumb trail showing which file and line number caused a crash. Always read the LAST line first to see what happened!',
    tanglishExplanation: 'Code crash aana Python kaattura route map! Bayapadaadhinga — kadaisi (LAST) line modhalla padinga, adhulaye exact enna thappu nu solli irukkum.',
    kadaiAnalogy: 'A receipt showing which counter and which step stopped the billing machine.',
  },
  {
    id: 'curl-ports',
    term: 'Port & curl',
    fullForm: 'Network Door Number & CLI Tester',
    category: 'Basics',
    keywords: ['port', 'curl', 'jq', 'lsof', 'localhost', '8000', 'pid'],
    englishDefinition: 'A Port (like :8000) is a numbered door on your computer where an app listens for requests. curl is a terminal command to knock on that door and test an API without a browser.',
    tanglishExplanation: 'Port (`:8000`) na unga computer-la oru app open panni vechirkira door number. Browser illaama terminal-laye API test panra command thaan `curl`!',
    kadaiAnalogy: 'Your street address is the IP; the specific counter window (#8000 for orders, #5432 for storage) is the Port.',
  },

  // ── Python Fundamentals (P1) ──
  {
    id: 'variable-reference',
    term: 'Variable & Reference',
    fullForm: 'Name Tag Pointing to Memory',
    category: 'Python',
    keywords: ['variables', 'pointers', 'memory', 'aliasing', 'references', 'id', 'is'],
    englishDefinition: 'In Python, a variable is NOT a box holding data — it is a sticky name tag pointing to an object in computer memory (RAM). Assigning b = a sticks a second name tag onto the same object!',
    tanglishExplanation: 'Python-la variable na box illa — adhu memory-la irukura object mela ottura sticky name tag! `b = a` sonna data copy aagaadhu, orey object-ku rendu sticker ottura maadhiri.',
    kadaiAnalogy: 'Sticking two labels ("Shelf A" and "Offer Shelf") on the SAME physical grocery rack — adding Chai to one shows up on both!',
  },
  {
    id: 'mutability',
    term: 'Mutable vs Immutable',
    fullForm: 'Changeable vs Unchangeable Data',
    category: 'Python',
    keywords: ['mutable', 'immutable', 'copy', 'deepcopy', 'list', 'tuple', 'str'],
    englishDefinition: 'Mutable types (list, dict, set) can be changed in place without creating a new object. Immutable types (int, float, str, tuple) can never be altered after creation — any change makes a fresh copy.',
    tanglishExplanation: 'Mutable (list, dict, set) na ulla irukura items-a direct-aa maathalaam. Immutable (int, str, tuple) na oru thadava create panna maatha mudiyaadhu — pudhusa thaan create pannanum.',
    kadaiAnalogy: 'A whiteboard (Mutable — erase and rewrite) vs a printed bill (Immutable — must print a new slip to change anything).',
  },
  {
    id: 'mutable-default',
    term: 'Mutable Default Argument',
    fullForm: 'Shared Default List/Dict Trap',
    category: 'Python',
    keywords: ['mutable-default', 'none-pattern', 'defaults', 'cart=[]'],
    englishDefinition: 'Writing def add(item, cart=[]): creates ONE shared list when Python loads the file, so every caller shares the same list! Fix it by writing cart=None and creating [] inside.',
    tanglishExplanation: '`def add(item, cart=[]):` nu ezhudhina file load aagumbodhey OREY list create aagidum — ella customers-kum adhe bag share aagum! Fix: `cart=None` pottu function kulla `cart = []` create pannunga.',
    kadaiAnalogy: 'The cashier reusing one plastic bag on the counter for every customer instead of giving each customer a fresh bag.',
  },
  {
    id: 'list-index-slice',
    term: 'List, Index & Slice',
    fullForm: 'Ordered Sequence (0-indexed)',
    category: 'Python',
    keywords: ['list', 'indexing', 'slicing', 'append', 'pop', 'deque', 'array'],
    englishDefinition: 'A list holds items in order, starting at position 0 (not 1!). Negative index -1 means the last item. Slicing items[1:4] grabs positions 1, 2, 3 (stops before 4).',
    tanglishExplanation: 'List na line-aa items vechu irukkura shelf! Counting 0-la start aagum (`items[0]` first item, `items[-1]` last item). `items[1:4]` na index 1, 2, 3 mattum eduthukkum.',
    kadaiAnalogy: 'A numbered grocery rack starting from slot #0; checking the last item (`-1`) or grabbing items #1 to #3 in one sweep.',
  },
  {
    id: 'dict-hash-map',
    term: 'Dictionary (dict) & Hash Map',
    fullForm: 'Key-Value Lookup Table',
    category: 'Python',
    keywords: ['dict', 'hash', 'hashmap', 'hash-map', 'set', 'key', 'value', 'get'],
    englishDefinition: 'A dictionary stores pairs like {"rice": 60} so you can look up a price instantly in 1 step (O(1)) using its key, without scanning the whole list. Always use .get(key, default) to avoid crashes on missing keys.',
    tanglishExplanation: 'Dictionary na `"rice": 60` maadhiri label + value pair! Loop pottu thedaama direct-aa `prices["rice"]` sonna 1 second-la rate kedaikkum. Safe-aa eduka `.get("rice", 0)` use pannunga.',
    kadaiAnalogy: 'A price lookup board where looking up "Rice" immediately tells you ₹60 without walking down every aisle.',
  },
  {
    id: 'tuple-unpacking',
    term: 'Tuple & Unpacking',
    fullForm: 'Locked Read-Only Sequence',
    category: 'Python',
    keywords: ['tuple', 'unpacking', 'immutable'],
    englishDefinition: 'A tuple like (13.08, 80.27) is like a locked list that cannot be changed after creation. Unpacking lets you grab parts into variables in one line: lat, lon = coords.',
    tanglishExplanation: 'Tuple na lock panna list — create pannadhuku apram change panna mudiyaadhu (GPS coordinates maadhiri). `a, b = pair` nu oru line-laye values-a thani variables-la pirikkalaam.',
    kadaiAnalogy: 'A laminated combo pack whose items cannot be swapped out once sealed.',
  },
  {
    id: 'function-scope',
    term: 'Function, Scope & LEGB',
    fullForm: 'Reusable Block & Variable Visibility',
    category: 'Python',
    keywords: ['function', 'def', 'return', 'scope', 'legb', 'closure', 'local', 'global'],
    englishDefinition: 'A function (def name():) is a reusable mini-machine that takes inputs and returns a result. Scope decides where a variable can be seen: Python searches Local -> Enclosing -> Global -> Built-in (LEGB).',
    tanglishExplanation: 'Function (`def`) na inputs kudutha velai mudichu answer `return` panra mini machine. LEGB na Python variable thedura order: modhalla function ulla (Local), apram veliya (Global).',
    kadaiAnalogy: 'A billing counter machine: variables written on the counter sticky note (Local) stay private to that counter, while the shop board (Global) is visible everywhere.',
  },
  {
    id: 'oop-class-self',
    term: 'Class, Object & self',
    fullForm: 'Blueprint & Instance',
    category: 'Python',
    keywords: ['oop', 'class', 'object', 'self', 'init', 'inheritance', 'mro', 'dunder', 'dataclass'],
    englishDefinition: 'A Class is a blueprint/form template (like "Customer"). An Object is one real item built from that blueprint (like "Priya"). `self` simply means "this specific object itself".',
    tanglishExplanation: 'Class na empty application form design (blueprint). Object na adha fill panni create panra real item! `self` na "indha specific object-oda sondha data" nu artham.',
    kadaiAnalogy: 'A cookie cutter (Class) vs each actual biscuit (Object) stamped from it — `self` refers to the specific biscuit in your hand.',
  },
  {
    id: 'exception-try',
    term: 'Exception & try / except',
    fullForm: 'Graceful Error Handling',
    category: 'Python',
    keywords: ['exception', 'try', 'except', 'finally', 'raise', 'valueerror', 'keyerror'],
    englishDefinition: 'Code inside `try:` is watched for problems. If a specific error occurs, `except ValueError:` catches it safely instead of crashing the whole app. `finally:` always runs for cleanup.',
    tanglishExplanation: '`try:` ulla risky code poduvom; error vandha app full-aa crash aagama `except:` pidichu handle pannum. `finally:` error vandhalum varalanaalum kandippa cleanup seiyyum.',
    kadaiAnalogy: 'Keeping a backup generator ready: if power trips (`try` fails), switch to backup (`except`) without shutting down the shop.',
  },
  {
    id: 'generator-yield',
    term: 'Generator & yield',
    fullForm: 'Lazy One-at-a-Time Stream',
    category: 'Python',
    keywords: ['generator', 'iterator', 'yield', 'lazy', 'streaming'],
    englishDefinition: 'Unlike `return` which builds and hands back a giant list all at once, `yield` pauses the function and hands back ONE item at a time, saving huge amounts of RAM.',
    tanglishExplanation: '10 lakh items-a ore nerathula memory-la load pannaama, `yield` ovvoru item-aa thevai padumbodhu mattum tharum — RAM full aagaama save aagum!',
    kadaiAnalogy: 'Serving hot dosas one by one as customers eat (`yield`), instead of cooking 1,000 dosas onto a giant mountain first (`return list`).',
  },
  {
    id: 'decorator',
    term: 'Decorator (@)',
    fullForm: 'Wrapper Adding Extra Power',
    category: 'Python',
    keywords: ['decorator', 'wraps', 'closure', 'wrapper'],
    englishDefinition: 'A decorator (`@timer` or `@app.get`) wraps extra behavior (like timing, logging, or security checks) around a function without rewriting the function itself.',
    tanglishExplanation: 'Original function code-a maathaama adhukku mela `@decorator` pottu extra power (timing, login check, routing) wrap panradhu!',
    kadaiAnalogy: 'Putting a gift wrapper or barcode sticker onto a Kadai product box — the item inside stays the same, now with extra tracking.',
  },
  {
    id: 'context-manager',
    term: 'Context Manager (with)',
    fullForm: 'Auto-Open & Auto-Close Block',
    category: 'Python',
    keywords: ['with', 'context-manager', 'open', 'file', 'json', 'cleanup'],
    englishDefinition: 'Using `with open("file.json") as f:` guarantees Python automatically closes the file or database connection when the block ends — even if an error happened inside.',
    tanglishExplanation: '`with` keyword use panna file/database open pannittu close panna marandhaalum Python automatic-aa safe-aa close pannidum!',
    kadaiAnalogy: 'An automatic spring door at Kadai that closes itself behind you every time so you never forget to shut it.',
  },
  {
    id: 'decimal-money',
    term: 'Decimal vs Float',
    fullForm: 'Exact Base-10 Money Math',
    category: 'Python',
    keywords: ['decimal', 'float', 'money', 'currency', 'datetime', 'utc'],
    englishDefinition: 'Normal `float` numbers have tiny binary rounding glitches (`0.1 + 0.2 = 0.30000000000000004`). Always use `Decimal("0.10")` (with quotes!) for money so every paisa matches.',
    tanglishExplanation: 'Normal `float` use panna `0.1 + 0.2` weird-aa `0.30000000000000004` varum! Kaasu hisaab-kku eppovum quotes-oda `Decimal("0.10")` podunga — 1 paisa kooda miss aagaadhu.',
    kadaiAnalogy: 'Using an exact digital jewellery weighing scale (`Decimal`) instead of estimating by hand (`float`).',
  },
  {
    id: 'big-o',
    term: 'Big-O Notation',
    fullForm: 'Speed & Growth Measure',
    category: 'Python',
    keywords: ['big-o', 'complexity', 'o(1)', 'o(n)', 'o(n^2)', 'amortized', 'contiguous'],
    englishDefinition: 'Big-O measures how much slower your code gets as data grows from 10 items to 1,000,000 items. O(1) = instant always; O(N) = 1 pass; O(N²) = slow nested loops.',
    tanglishExplanation: 'Data 10-la irundhu 10 lakh aana code evlo slow aagum nu solra measure! `O(1)` na eppovum instant, `O(N)` na oru round check, `O(N²)` na loop-kulla loop (romba slow!).',
    kadaiAnalogy: 'Reading the total count from a counter sign (`O(1)`) vs counting every person one by one (`O(N)`) vs making everyone shake hands (`O(N²)`).',
  },

  // ── Web & HTTP (P2) ──
  {
    id: 'dns',
    term: 'DNS',
    fullForm: 'Domain Name System',
    category: 'Web',
    keywords: ['dns', 'domain', 'ip', 'ttl', 'a-record'],
    englishDefinition: 'The Internet phonebook that translates easy website names (kadai.shop) into computer IP numbers (104.21.45.92). TTL controls how long your phone caches that number.',
    tanglishExplanation: 'Computers-ku "kadai.shop" maadhiri per puriyaadhu, numbers (IP address) thaan puriyum. Perai IP number-a maathura Internet phonebook thaan DNS!',
    kadaiAnalogy: 'Dialling JustDial: you ask for "Kannan Store" and get the exact street door number.',
  },
  {
    id: 'tcp-handshake',
    term: 'TCP 3-Way Handshake',
    fullForm: 'SYN -> SYN-ACK -> ACK',
    category: 'Web',
    keywords: ['tcp', 'handshake', 'syn', 'ack', 'socket', 'keep-alive', 'timeout'],
    englishDefinition: 'Before sending web data, two computers verify they can hear each other in 3 quick steps: SYN ("Hello?"), SYN-ACK ("Yes, hear you!"), ACK ("Great, sending data!").',
    tanglishExplanation: 'Data anupuradhukku munna rendu computers phone-la "Hello ketkudha?" (`SYN`) -> "Ketkudhu" (`SYN-ACK`) -> "Okay start!" (`ACK`) nu 3-step confirmation panradhu.',
    kadaiAnalogy: 'Confirming "Are you ready to note down my order?" before reading out your 20 grocery items on a phone call.',
  },
  {
    id: 'tls-https',
    term: 'TLS & HTTPS',
    fullForm: 'Encrypted Web Traffic',
    category: 'Web',
    keywords: ['tls', 'https', 'ssl', 'certificate', 'encryption'],
    englishDefinition: 'HTTPS wraps normal HTTP inside TLS encryption so passwords, OTPs, and payments are scrambled while travelling over public Wi-Fi.',
    tanglishExplanation: 'Normal HTTP plain postcard maadhiri yaar venalum padikkalaam; HTTPS (TLS) adha locked steel box-la pottu encrypt panni anuppum — Wi-Fi hacker-ala read panna mudiyaadhu!',
    kadaiAnalogy: 'Sending cash/OTPs inside a sealed tamper-proof courier pouch instead of writing them on an open postcard.',
  },
  {
    id: 'http-anatomy',
    term: 'HTTP Request & Status Codes',
    fullForm: 'Web Request & 3-Digit Reply Codes',
    category: 'Web',
    keywords: ['http', 'status', '200', '404', '422', '500', 'get', 'post', 'rest', 'headers', 'cookies'],
    englishDefinition: 'HTTP is how apps talk to servers. Methods state the action (GET = read, POST = create). Replies carry status codes: 2xx = Success (200 OK), 4xx = Client mistake (404 Not Found, 422 Bad Input), 5xx = Server crash (500).',
    tanglishExplanation: 'App-um server-um pesikira language! `GET` na data kedu, `POST` na pudhu order anuppu. Status codes: `200` = Super OK, `404` = Item illa, `422` = Thappana input, `500` = Server bug!',
    kadaiAnalogy: 'Order slips between customer and kitchen: 200 = Order ready, 404 = Dish sold out, 422 = You wrote -5 plates, 500 = Kitchen stove broke!',
  },
  {
    id: 'idempotency',
    term: 'Idempotency',
    fullForm: 'Safe Repeat Requests',
    category: 'Web',
    keywords: ['idempotency', 'idempotent', 'retry', 'webhook', 'payments'],
    englishDefinition: 'An operation that gives the exact same result whether you accidentally click/run it 1 time or 5 times — preventing double charges on retries.',
    tanglishExplanation: 'Network slow-aa irundhu customer "Pay" button-a 5 thadava click pannaalum, account-la ORU thadava mattum kaasu edukkura safety rule!',
    kadaiAnalogy: 'Showing the same receipt #101 five times at the counter still bills you once, never five times.',
  },
  {
    id: 'json-api',
    term: 'API & JSON',
    fullForm: 'App Messenger & Data Format',
    category: 'Web',
    keywords: ['api', 'json', 'rest', 'payload', 'serialization', 'url'],
    englishDefinition: 'An API is the menu/waiter letting a mobile app request data from a backend server. JSON is the lightweight text format (`{"item": "rice", "price": 60}`) they use to pass data cleanly.',
    tanglishExplanation: 'API na mobile app-kum backend server-kum naduvula order kondu pora waiter! Avanga pesikira clean text format (key-value pairs) thaan JSON.',
    kadaiAnalogy: 'Waiter (API) carrying a neatly written standard order slip (JSON) from the dining table to the kitchen.',
  },

  // ── FastAPI & Backend Patterns (P3) ──
  {
    id: 'fastapi-asgi',
    term: 'FastAPI & ASGI',
    fullForm: 'Modern Python API Framework',
    category: 'Web',
    keywords: ['fastapi', 'asgi', 'uvicorn', 'openapi', 'swagger', 'route'],
    englishDefinition: 'FastAPI is a Python library that builds fast web APIs and auto-creates interactive `/docs` pages. ASGI is simply the standard plug connecting Python servers (like Uvicorn) to FastAPI.',
    tanglishExplanation: 'FastAPI na Python-la fast-aa API build panra framework (free interactive `/docs` test page-oda!). ASGI na server-um FastAPI-um connect aagura standard plug.',
    kadaiAnalogy: 'FastAPI is a modular billing counter kit; ASGI is the standard 3-pin power socket that plugs it into any web server.',
  },
  {
    id: 'pydantic',
    term: 'Pydantic Validation',
    fullForm: 'Automatic Input Guard',
    category: 'Python',
    keywords: ['pydantic', 'basemodel', 'validation', 'field', 'coercion', '422'],
    englishDefinition: 'Pydantic acts like a strict security guard: you declare expected types (qty: int > 0) and it automatically checks incoming JSON, converts valid strings like "5" -> 5, or blocks bad data with HTTP 422.',
    tanglishExplanation: 'Pydantic na security guard! Neenga rules (`qty: int > 0`) sonna podhum, varra data sariyaa irukka nu check panni thappu irundha automatic-aa `422` error sollidum.',
    kadaiAnalogy: 'A gatekeeper checking every delivery slip for valid item numbers and positive quantities before it reaches the cashier.',
  },
  {
    id: 'depends-di',
    term: 'Dependency Injection (Depends)',
    fullForm: 'Plug-and-Play Shared Helpers',
    category: 'Architecture',
    keywords: ['depends', 'dependency-injection', 'di', 'dag', 'dependency_overrides'],
    englishDefinition: 'Instead of every API route manually opening DB connections or checking login tokens, `Depends(get_db)` tells FastAPI to prepare and hand over what the route needs automatically (and makes testing easy!).',
    tanglishExplanation: 'Ella route-layum database connect panra code thirumba thirumba ezhudhama, `Depends(get_db)` nu sonna FastAPI automatic-aa ready panni kaiyila kuduthudum!',
    kadaiAnalogy: 'Like a kitchen assistant automatically placing chopped veggies and clean pans on the chef\'s table before each dish starts.',
  },
  {
    id: 'middleware',
    term: 'Middleware',
    fullForm: 'Request/Response Security Checkpoint',
    category: 'Architecture',
    keywords: ['middleware', 'cors', 'logging', 'rate-limit'],
    englishDefinition: 'Code that wraps around EVERY API request before it reaches your route and after the response leaves — perfect for logging request times, adding request IDs, or checking CORS.',
    tanglishExplanation: 'Ella request-um route-kulla poradhukku munnaadiyum response veliya varumbodhum pass aagura common checkpoint (logging, timing, CORS check ellaam inga podalam).',
    kadaiAnalogy: 'The main entrance security & exit receipt-check desk that every single customer passes through.',
  },

  // ── Database, Async & Architecture (P4–P12) ──
  {
    id: 'b-tree-index',
    term: 'B-Tree Index',
    fullForm: 'Sorted Database Lookup Tree',
    category: 'Database',
    keywords: ['b-tree', 'index', 'sql', 'sqlite', 'explain'],
    englishDefinition: 'A sorted tree structure inside a database that lets searches jump straight to matching rows in O(log N) instead of reading every single row one by one (Full Table Scan).',
    tanglishExplanation: 'Table full-a line-by-line thedaama (Full Table Scan), book index page maadhiri sort panni fast-aa row kandupidikira system.',
    kadaiAnalogy: 'Using the alphabetical index page of Kadai\'s ledger book to jump straight to "Rice" instead of flipping all 1,000 pages.',
  },
  {
    id: 'acid',
    term: 'ACID Transactions',
    fullForm: 'Atomicity, Consistency, Isolation, Durability',
    category: 'Database',
    keywords: ['acid', 'transaction', 'lock', 'double-spend', 'sqlite', 'postgres'],
    englishDefinition: 'Safety rules guaranteeing a database update happens 100% completely or rolls back 100% cleanly — never half-finished even if two users buy the last item simultaneously.',
    tanglishExplanation: 'All-or-Nothing safety! Money debit aagi order save aagala na, mothama undo (rollback) aagidum — half-aa corrupt aagaadhu.',
    kadaiAnalogy: 'Either both cash and groceries exchange hands cleanly, or the deal cancels and cash returns — never half-done!',
  },
  {
    id: 'n-plus-one',
    term: 'N+1 Query Problem',
    fullForm: 'Hidden Loop Database Trap',
    category: 'Database',
    keywords: ['n+1', 'orm', 'sqlalchemy', 'select_related', 'prefetch_related'],
    englishDefinition: 'A classic slow bug where code runs 1 query to fetch N orders, then accidentally runs N separate extra queries inside a loop to fetch each customer\'s name (1 + N total trips!).',
    tanglishExplanation: '100 orders edukka 1 query, apram loop-kulla ovvoru order customer perai edukka 100 thani queries anupuradhu — moththam 101 calls aagi server slow aagidum!',
    kadaiAnalogy: 'Going to the storeroom 10 separate times for 10 items instead of carrying one basket and fetching all 10 in one trip.',
  },
  {
    id: 'event-loop',
    term: 'AsyncIO Event Loop',
    fullForm: 'Single-Thread Non-Blocking Coordinator',
    category: 'Async',
    keywords: ['asyncio', 'async', 'await', 'event-loop', 'coroutine', 'gil'],
    englishDefinition: 'A smart single-threaded loop that switches to another waiting user whenever the current task pauses (`await`) for a slow database or network reply.',
    tanglishExplanation: 'Oru waiter coffee boil aagura varaikkum summa nikkama, adutha customer order eduthu velai seira maadhiri — `await` wait pannumbodhu CPU vera request handle pannum!',
    kadaiAnalogy: 'A tea master brewing tea while simultaneously toasting buns for the next customer instead of staring at the kettle.',
  },
  {
    id: 'circuit-breaker',
    term: 'Circuit Breaker',
    fullForm: 'Auto-Trip Overload Shield',
    category: 'Architecture',
    keywords: ['circuit-breaker', 'resilience', 'timeout', 'fallback', 'rate-limit'],
    englishDefinition: 'A safety switch that stops calling a failing external service for a few seconds so your whole app doesn\'t freeze waiting for timeouts, returning a safe fallback instead.',
    tanglishExplanation: 'Payment/AI service down aana thirumba thirumba call panni wait panni hang aagama, konja neram switch-a cut panni safe fallback message kaatturadhu.',
    kadaiAnalogy: 'Closing Kadai\'s shutter temporarily when the shop is overcrowded so existing customers inside can finish billing safely.',
  },
];

/**
 * Automatically finds the most relevant glossary entries for a ConceptNode based on
 * its tags, phase, and text — ensuring every node (even without an explicit cheatSheet)
 * surfaces clear layman definitions and Tanglish meanings.
 */
export function getRelevantGlossaryTerms(tags: string[], textHint = '', maxCount = 4): GlossaryTerm[] {
  const lowerTags = new Set(tags.map((t) => t.toLowerCase()));
  const lowerText = textHint.toLowerCase();

  const scored = BACKEND_GLOSSARY.map((term) => {
    let score = 0;
    for (const kw of term.keywords) {
      if (lowerTags.has(kw)) score += 3;
      else if (lowerText.includes(kw)) score += 1;
    }
    return { term, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, maxCount).map((e) => e.term);
}
