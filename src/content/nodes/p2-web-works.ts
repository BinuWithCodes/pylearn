import type { ConceptNode } from '../types';
import { P2_REMAINING_NODES } from './p2-remaining';
import { P2_EXTENDED_NODES } from './p2-extended';

const BASE_P2_NODES: Record<string, ConceptNode> = {
  'p2-dns-resolution': {
    id: 'p2-dns-resolution',
    phase: 'P2',
    track: 'campaign',
    title: {
      en: 'The Internet Phonebook: DNS & IP Addresses',
      ta: 'Internet Phonebook: DNS & IP Addresses',
    },
    estimatedMinutes: 20,
    kadaiTieIn: 'Learn how customers typing `kadai.shop` in their mobile browser find Kadai\'s cloud server IP address before sending any order.',
    prerequisites: ['p0-terminal-basics'],
    tags: ['dns', 'networking', 'ip', 'udp', 'resolvers', 'ttl'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Computers do NOT understand words like "google.com" or "kadai.shop"! They only understand number addresses like 104.21.45.92. DNS is the phone contact book that converts names into numbers.',
        ta: 'Computers-ku "google.com" maadhiri per puriyaadhu! 104.21.45.92 maadhiri numbers thaan puriyum. Perai number-a mathura contact book thaan DNS.',
      },
      initialSnippet: '$ dig +trace kadai.shop\n; <<>> DiG <<>> +trace kadai.shop\n.  IN NS a.root-servers.net.\nshop. IN NS a.nic.shop.\nkadai.shop. 300 IN A 104.21.45.92',
    },
    concept: {
      plain: {
        en: 'The Domain Name System (DNS) translates human names into computer IP numbers.\n• Domain Name: The easy name humans remember (e.g., kadai.shop).\n• IP Address: The exact postal door number of the computer on the Internet (e.g., 104.21.45.92).\n• DNS Resolver: The directory assistant that looks up the IP number for you.\n• TTL (Time To Live): How many seconds your device can cache (save) the phone number before asking again.',
        ta: 'DNS na human perai computer IP address-a mathura system.\n• Domain Name: Namma ninaivu vechikira per (kadai.shop).\n• IP Address: Computer-oda physical kadhavu en (104.21.45.92).\n• DNS Resolver: Phonebook paathu number solra assistant.\n• TTL (Time To Live): Indha number-a evlo seconds phone-la save panni vechikalaam nu solra time.',
      },
      analogy: {
        en: 'Like looking for "Kannan Departmental Store" in Chennai:\n1. You know the name "Kannan Store", but an auto driver needs the exact street door number: "#42, Gandhi Road, Chennai".\n2. DNS is like dialling JustDial: you say the name, they give you the exact door address.',
        ta: 'Chennai-la "Kannan Store" theduradhu maadhiri:\n1. Nammakku per thaan theriyum, aana Auto driver-kku street number venum (#42, Gandhi Road).\n2. JustDial-ku phone panni shop per sonna, avanga exact door number tharuvaanga. Adhu thaan DNS!',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• DNS = Domain Name System (The Internet Phonebook).\n• IP = Internet Protocol (Unique address of every computer on Earth).\n• TTL = Time To Live (Cache lifetime in seconds).\n• A Record = Address Record (Maps a name to an IPv4 address).',
        ta: 'EASY DNS TERMS:\n• DNS = Domain Name System (Internet phonebook).\n• IP = Internet Protocol (computer-oda unique veetu address).\n• TTL = Time To Live (evlo neram cache-la vekkalaam).\n• A Record = Address Record (domain name-kku IP address tharum).',
      },
      cheatSheet: [
        { term: 'DNS', fullForm: 'Domain Name System', meaning: 'The phonebook translating human names (kadai.shop) into computer IPs (104.21.45.92)', badge: 'System' },
        { term: 'IP Address', fullForm: 'Internet Protocol Address', meaning: 'Unique numerical address assigned to every device connected to the web', badge: 'Network' },
        { term: 'TTL', fullForm: 'Time To Live', meaning: 'Duration in seconds that a DNS response may be cached before re-checking', badge: 'Header' },
        { term: 'A Record', fullForm: 'Address Record', meaning: 'The specific DNS record type that points a hostname to an IPv4 address', badge: 'DNS Type' },
      ],
      tinkerSnippet: 'import socket\nprint("kadai.shop IP:", socket.gethostbyname("python.org"))',
    },
    predictOutput: {
      snippet: 'kadai.shop has TTL = 300 seconds.\nA developer changes the server IP from 1.1.1.1 to 2.2.2.2 in DNS settings.\nA customer queries immediately 10 seconds later.',
      question: {
        en: 'Which IP will the customer receive?',
        ta: '10 seconds kazhithu query panna customer-kku entha IP kedaikkum?',
      },
      options: [
        { en: '1.1.1.1, because their local recursive resolver cached the record for 300 seconds (TTL has 290s remaining)', ta: '1.1.1.1, edhukku na local resolver TTL 300s cache-la vachiruku' },
        { en: '2.2.2.2 instantly, because DNS updates worldwide in 0 milliseconds', ta: '2.2.2.2 instant-a kedaikkum' },
        { en: 'Error 500 Server Down', ta: 'Error 500' },
      ],
      answer: 0,
      feedback: {
        en: 'Spot on! TTL (Time To Live) dictates how long resolvers cache records before querying the authoritative nameserver again.',
        ta: 'Correct! TTL mudiyura varaikkum cache-la irundha pazhaiya IP dhaan resolvers tharum.',
      },
    },
    workedExample: {
      title: {
        en: 'Resolving Hostnames in Python',
        ta: 'Python-la hostname resolve panradhu',
      },
      code: 'import socket\n\n# 1. Look up IP from domain\nhostname = "api.kadai.shop"\n# 2. Query DNS via OS resolver\nip_address = socket.gethostbyname("google.com")\nprint(f"{hostname} -> {ip_address}")',
      steps: [
        {
          line: 4,
          explanation: {
            en: 'Standard socket library interfaces with the operating system DNS resolver.',
            ta: 'Python standard socket module OS DNS resolver-a call pannum.',
          },
        },
        {
          line: 6,
          explanation: {
            en: 'Returns the IPv4 string corresponding to the A record.',
            ta: 'Domain-oda A record IPv4 address-a return pannum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the Python DNS resolution check sequence.',
        ta: 'DNS lookup perform panni IP print panra steps-a assemble pannunga.',
      },
      scrambledBlocks: [
        { id: 'd1', code: 'import socket' },
        { id: 'd2', code: 'target_host = "api.kadai.shop"' },
        { id: 'd3', code: 'ip = socket.gethostbyname(target_host)' },
        { id: 'd4', code: 'print("Target IP:", ip)' },
      ],
      canonicalOrder: ['d1', 'd2', 'd3', 'd4'],
    },
    gap: {
      prompt: {
        en: 'Fill in the socket method to resolve a hostname to IPv4.',
        ta: 'Hostname to IPv4 resolve panna method fill pannunga.',
      },
      starterCode: 'import socket\nip = socket.___BLANK_1___("kadai.shop")',
      solutionCode: 'import socket\nip = socket.gethostbyname("kadai.shop")',
      blanks: [
        { id: 'b1', placeholder: 'gethostbyname method', expected: 'gethostbyname' },
      ],
    },
    freeCode: {
      starter: 'import socket\n# Resolve a domain\nprint(socket.gethostbyname("localhost"))',
      solution: 'import socket\nassert socket.gethostbyname("localhost") in ("127.0.0.1", "::1")',
      hints: [
        { en: 'Localhost resolves to loopback IP 127.0.0.1.', ta: 'Localhost 127.0.0.1 loopback address-a point pannum.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Explain what TTL (Time To Live) is in DNS and why dropping TTL to 60 seconds is recommended before a major server migration.',
        ta: 'DNS-la TTL na enna? Server migration-kku munnadi TTL-a 60 seconds-a koraika edhukku recommend panranga?',
      },
      rubricModelAnswer: {
        en: 'TTL controls cache duration. Lowering TTL to 60s before migration ensures resolvers refresh quickly so users migrate to the new IP within a minute of DNS update.',
        ta: 'TTL caching time. Migration munnadi TTL koraicha pudhu IP-kku ella clients-um 1 minute-la shift aaiduvaanga.',
      },
      keyPoints: [
        { en: 'TTL specifies cache lifetime in seconds across recursive resolvers', ta: 'TTL cache lifetime-a define pannum' },
        { en: 'Low TTL enables rapid traffic cutover during server IP migrations', ta: 'Low TTL quick IP cutover-kku udhavum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'A client sends requests to `api.kadai.shop`. The DNS record has TTL=86400 (24 hours). You cut over to a new server IP. How long can some clients continue sending traffic to the old IP?',
          ta: 'TTL 24 hours irukku. Pudhu IP switch pannalum ethana mani neram pazhaiya IP-kku traffic pogalam?',
        },
        snippet: 'TTL = 86400  # seconds\ncutover_time = now()',
        options: [
          { en: 'Up to 24 hours, until each recursive resolver\'s cached record expires', ta: '24 hours varaikkum, cache expire aagura varai' },
          { en: 'Exactly 0 seconds', ta: '0 seconds' },
          { en: 'Only 5 seconds', ta: '5 seconds' },
        ],
        answer: 0,
        explanation: {
          en: 'Resolvers cache records for the full TTL duration specified by the nameserver.',
          ta: 'TTL expire aagura varaikkum cache-la irundha pazhaiya IP tharum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Implement `resolve_dns(records: dict[str, tuple[str, int]], cache: dict[str, tuple[str, int]], host: str, now_s: int) -> str | None` obeying DNS TTL expiry.',
          ta: 'DNS TTL expiry follow panra `resolve_dns` cache lookup ezhudhunga.',
        },
        starter: 'def resolve_dns(records: dict[str, tuple[str, int]], cache: dict[str, tuple[str, int]], host: str, now_s: int) -> str | None:\n    pass\n',
        solution: 'def resolve_dns(records: dict[str, tuple[str, int]], cache: dict[str, tuple[str, int]], host: str, now_s: int) -> str | None:\n    if host in cache:\n        ip, expires_at = cache[host]\n        if now_s < expires_at:\n            return ip\n    if host not in records:\n        return None\n    ip, ttl = records[host]\n    cache[host] = (ip, now_s + ttl)\n    return ip\n',
        visibleTests: 'c = {}; r = {"kadai.in": ("10.0.0.1", 60)}\nassert resolve_dns(r, c, "kadai.in", 100) == "10.0.0.1"\nr["kadai.in"] = ("10.0.0.9", 60)\nassert resolve_dns(r, c, "kadai.in", 120) == "10.0.0.1"\nassert resolve_dns(r, c, "kadai.in", 160) == "10.0.0.9"',
        hiddenTests: 'assert resolve_dns({}, {}, "unknown.in", 0) is None',
        astRules: { required: ['FunctionDef', 'If'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What protocol and port does standard DNS resolution use for lookups?',
        ta: 'DNS lookups standard-a entha protocol and port use pannum?',
      },
      back: {
        en: 'UDP on port 53 (falls back to TCP 53 if payload exceeds 512 bytes or for zone transfers).',
        ta: 'UDP on port 53 (periya payload aana TCP 53-kku fallback aagum).',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of DNS as speed dial on your phone: your phone remembers the contact name, but dials the actual numeric phone number.',
        ta: 'Speed dial maathiri: peru therinjukitu phone number call panradhu.',
      },
    },
  },

  'p2-http-anatomy': {
    id: 'p2-http-anatomy',
    phase: 'P2',
    track: 'campaign',
    title: {
      en: 'The Language of the Web: HTTP Requests & Status Codes',
      ta: 'Internet Language: HTTP Requests & Status Codes',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'Understand how the Kadai mobile app talks to our backend server using HTTP to place orders, and how the server replies with status numbers like 200 OK or 404 Not Found.',
    prerequisites: ['p2-dns-resolution'],
    tags: ['http', 'methods', 'headers', 'status-codes', 'idempotency', 'rest'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Whenever you open an app or order food online, your phone sends a formatted text letter called an HTTP Request, and the server replies with a letter called an HTTP Response with a 3-digit status code.',
        ta: 'Phone-la Swiggy-lo Kadai-lo order panna, unga phone server-kku HTTP Request nu oru text letter anuppum. Server adhukku HTTP Response letter tharum.',
      },
      initialSnippet: 'POST /api/v1/orders HTTP/1.1\nHost: api.kadai.shop\nContent-Type: application/json\nContent-Length: 28\n\n{"item_id": 42, "qty": 1}',
    },
    concept: {
      plain: {
        en: 'HTTP is the universal grammar of web communication.\n• HTTP Methods: What action you want (GET = Read, POST = Create, PUT = Replace, DELETE = Remove).\n• Status Codes (The 3-digit traffic lights):\n  - 2xx: Success! (200 OK, 201 Created)\n  - 3xx: Redirect (The resource moved to another link)\n  - 4xx: Client Mistake! (400 Bad Input, 404 Not Found)\n  - 5xx: Server Crash! (500 Internal Server Error)',
        ta: 'HTTP na Internet-la apps and servers pesikira podhu mozhi.\n• Methods: Enna seyal pannanum (GET = paaru, POST = pudhusa create pannu, DELETE = azhichidu).\n• Status Codes (Traffic Light Signals):\n  - 2xx: Super! (200 OK, 201 Created).\n  - 3xx: Redirect (Vera address-ku po).\n  - 4xx: Customer side thappu! (404 Not Found - item illa).\n  - 5xx: Server side crash! (500 Server error).',
      },
      analogy: {
        en: 'Like ordering at a restaurant table:\n1. GET /menu: Asking the waiter to see what food is available.\n2. POST /order: Handing the waiter your food order slip.\n3. 200 OK: Waiter brings your hot Dosa!\n4. 404 Not Found: Waiter says: "Sorry, Parotta is finished today!"\n5. 500 Error: Kitchen caught fire!',
        ta: 'Restaurant-la order panra maadhiri:\n1. GET /menu: Menu card kaatunga nu kekuradhu.\n2. POST /order: 2 Idly parcel podunga nu order slip tharuradhu.\n3. 200 OK: Suda suda Idly vandhuduchu!\n4. 404 Not Found: "Sombu-la Chutney theendhuduchu" nu waiter solradhu.\n5. 500 Error: Kitchen-la gas theendhu poiduchu!',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• HTTP = HyperText Transfer Protocol (Web rules).\n• GET / POST / PUT / DELETE = Action verbs.\n• 2xx = All good! 4xx = You gave wrong input! 5xx = Server crashed!',
        ta: 'EASY HTTP TERMS:\n• HTTP = HyperText Transfer Protocol (Web mozhi).\n• GET = Data vaangu, POST = Data anuppu.\n• 200 = Success, 404 = Thedunadhu illa, 500 = Server crash aaiduchu.',
      },
      cheatSheet: [
        { term: 'HTTP', fullForm: 'HyperText Transfer Protocol', meaning: 'The standard protocol browsers and mobile apps use to talk to backend servers', badge: 'Protocol' },
        { term: 'GET / POST', fullForm: 'HTTP Request Methods', meaning: 'GET retrieves data without modifying it; POST submits new data (e.g. creating an order)', badge: 'Method' },
        { term: '200 / 201', fullForm: 'Success Status Codes', meaning: '200 = OK (standard success); 201 = Created (new resource saved)', badge: 'Status 2xx' },
        { term: '400 / 404', fullForm: 'Client Error Codes', meaning: '400 = Bad Request (invalid data); 404 = Not Found (item missing)', badge: 'Status 4xx' },
        { term: '500', fullForm: 'Internal Server Error', meaning: 'The backend crashed or raised an unhandled exception while processing', badge: 'Status 5xx' },
      ],
      tinkerSnippet: 'status = 201\nprint("201 means:", "Created")\nprint("404 means:", "Not Found")\nprint("500 means:", "Internal Server Error")',
    },
    predictOutput: {
      snippet: 'A customer double-clicks "Pay Order" button.\nThe browser sends two identical requests:\n1. POST /payments (with Idempotency-Key: abc-123)\n2. POST /payments (with Idempotency-Key: abc-123)',
      question: {
        en: 'How should a properly designed backend handle the second request?',
        ta: 'Backend second request-a epdi handle pannanum?',
      },
      options: [
        { en: 'Recognize the duplicate Idempotency-Key and return the cached payment receipt without charging the customer twice', ta: 'Same Idempotency-Key paathu duplicate charge pannama cached receipt tharanum' },
        { en: 'Debit the bank account a second time automatically', ta: 'Rendaavadhu thadavaiyum kaasu edukanum' },
        { en: 'Crash the server with status 500', ta: 'Server crash pannanum' },
      ],
      answer: 0,
      feedback: {
        en: 'Spot on! Idempotency ensures that retried or duplicate requests produce the exact same outcome without harmful side effects.',
        ta: 'Super! Idempotency double charge aagama safe-a thadukkum.',
      },
    },
    workedExample: {
      title: {
        en: 'Parsing HTTP Status Codes and Headers',
        ta: 'HTTP Status Codes and Headers parse panradhu',
      },
      code: '# Sample HTTP response status line\nstatus_line = "HTTP/1.1 201 Created"\nparts = status_line.split(" ")\ncode = int(parts[1])\nprint("Status Code:", code)\nprint("Is Success?", 200 <= code < 300)',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'First line of every HTTP response specifies protocol version, status code, and reason phrase.',
            ta: 'HTTP response-oda first line protocol, code, and reason phrase tharum.',
          },
        },
        {
          line: 5,
          explanation: {
            en: '2xx range represents successful transaction fulfillment.',
            ta: '2xx range success-a indicate pannum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the structure of an HTTP response from top to bottom.',
        ta: 'HTTP response layout-a top-to-bottom order pannunga.',
      },
      scrambledBlocks: [
        { id: 'r1', code: 'HTTP/1.1 200 OK' },
        { id: 'r2', code: 'Content-Type: application/json' },
        { id: 'r3', code: '' },
        { id: 'r4', code: '{"status": "ready"}' },
      ],
      canonicalOrder: ['r1', 'r2', 'r3', 'r4'],
    },
    gap: {
      prompt: {
        en: 'Fill in the HTTP status code representing Resource Created.',
        ta: 'Resource successfully created nu kaatta status code fill pannunga.',
      },
      starterCode: 'status_code = ___BLANK_1___  # Created',
      solutionCode: 'status_code = 201  # Created',
      blanks: [
        { id: 'b1', placeholder: '201 status code', expected: '201' },
      ],
    },
    freeCode: {
      starter: 'def is_client_error(code: int) -> bool:\n    # Return True if status code is in 4xx range\n    pass',
      solution: 'def is_client_error(code: int) -> bool:\n    return 400 <= code < 500',
      hints: [
        { en: 'Client errors occupy the 400 through 499 range.', ta: '400 to 499 range client errors.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Explain why GET, PUT, and DELETE methods are classified as Idempotent in HTTP, while POST is not.',
        ta: 'GET, PUT, DELETE methods edhukku Idempotent nu solludhu, POST edhukku idempotent kedayadhu?',
      },
      rubricModelAnswer: {
        en: 'Idempotent methods produce the same end-state on the server whether executed once or 10 times. POST creates a new resource on each execution, so repeated calls create duplicate resources.',
        ta: 'Idempotent methods ethana thadava run pannalum ore final state tharum. POST ovvoru call-kum pudhu resource create panni side-effects tharum.',
      },
      keyPoints: [
        { en: 'GET, PUT, DELETE result in identical server state on multiple executions', ta: 'Repeated executions result in same state' },
        { en: 'POST produces side-effects (e.g. creating multiple order records) unless guarded by idempotency keys', ta: 'POST duplicate resources create pannum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'A payment gateway webhook delivers `POST /webhooks/payment` when customer payment succeeds. Due to network glitch, the gateway sends the same webhook 3 times. What HTTP status should Kadai return on the 2nd and 3rd delivery?',
          ta: 'Network glitch-ala ore payment webhook 3 thadava varudhu. 2nd and 3rd webhook-kku Kadai enna status code tharanum?',
        },
        snippet: 'delivery_count = 3\nidempotency_check = True',
        options: [
          { en: '200 OK (or 204), acknowledging receipt without double-crediting customer balance', ta: '200 OK, duplicate credit pannama receipt acknowledge pannanum' },
          { en: '500 Server Error to punish the webhook sender', ta: '500 Server Error' },
          { en: '301 Moved Permanently', ta: '301 Moved' },
        ],
        answer: 0,
        explanation: {
          en: 'Webhooks expect 2xx acknowledgement. Acknowledging with 200 prevents infinite webhook delivery retries.',
          ta: '200 OK kudutha dhaan gateway thirumba thirumba retry pannama stop pannum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Parse raw HTTP start line `split_http_status(line: str) -> tuple[int, str]` returning `(status_code, reason)`.',
          ta: 'HTTP status line-la irundhu `(status_code, reason)` extract pannunga.',
        },
        starter: 'def split_http_status(line: str) -> tuple[int, str]:\n    pass\n',
        solution: 'def split_http_status(line: str) -> tuple[int, str]:\n    _, code, reason = line.strip().split(" ", 2)\n    return (int(code), reason)\n',
        visibleTests: 'assert split_http_status("HTTP/1.1 201 Created") == (201, "Created")',
        hiddenTests: 'assert split_http_status("HTTP/1.1 404 Not Found") == (404, "Not Found")',
        astRules: { required: ['FunctionDef', 'Return'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What separates HTTP headers from the HTTP body on the wire?',
        ta: 'HTTP headers-ayum body-ayum entha character separate pannum?',
      },
      back: {
        en: 'An empty line consisting of CRLF (\\r\\n\\r\\n).',
        ta: 'Empty blank line (CRLF \\r\\n\\r\\n) dhaan headers and body-a pirikkum.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of 4xx as "You forgot your wallet at the counter" and 5xx as "The kitchen oven exploded".',
        ta: '4xx na customer thappu. 5xx na kitchen-la fire accident aana maathiri server thappu.',
      },
    },
  },
};

export const P2_NODES: Record<string, ConceptNode> = {
  ...BASE_P2_NODES,
  ...P2_REMAINING_NODES,
  ...P2_EXTENDED_NODES,
};
