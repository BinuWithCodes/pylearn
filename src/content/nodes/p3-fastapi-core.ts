import type { ConceptNode } from '../types';
import { P3_CORE_ROUTE_NODES } from './p3-core-routes';
import { P3_PROD_SHIPPING_NODES } from './p3-prod-shipping';
import { P3_EXTENDED_NODES } from './p3-extended';

const BASE_P3_NODES: Record<string, ConceptNode> = {
  'p3-fastapi-params': {
    id: 'p3-fastapi-params',
    phase: 'P3',
    track: 'campaign',
    title: {
      en: 'Building APIs: FastAPI & Data Checking (Pydantic)',
      ta: 'Building APIs: FastAPI & Data Checking (Pydantic)',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'Build Kadai\'s checkout API endpoint with strict quantity and price checks so bad data never reaches our database.',
    prerequisites: ['p2-http-anatomy'],
    tags: ['fastapi', 'pydantic', 'validation', 'rest', 'json', 'type-hints'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'What happens if a user submits negative quantity "-5" or letters in the price field? Without validation, your app crashes! FastAPI + Pydantic acts like a strict security guard at the door.',
        ta: 'Oru customer quantity-la "-5" nu text potta server crash aagidum! FastAPI + Pydantic vasal-laye check panni sariyaana data-va mattum ulla anuppum.',
      },
      initialSnippet: 'from pydantic import BaseModel, Field\n\nclass OrderItem(BaseModel):\n    product_id: int\n    quantity: int = Field(gt=0, le=100)\n    unit_price: float = Field(gt=0)',
    },
    concept: {
      plain: {
        en: 'FastAPI is a modern Python framework for building lightning-fast web APIs.\n• API (Application Programming Interface): The restaurant waiter that delivers orders from the customer\'s app to the backend server.\n• Pydantic: The data validator. It inspects incoming data (like JSON) and ensures quantity is a positive number, prices are floats, etc.\n• 422 Unprocessable Entity: If the customer sends bad data, FastAPI automatically stops them and explains what field was wrong.',
        ta: 'FastAPI na Python-la ultra-fast Web APIs build panna koodiya framework.\n• API (Application Programming Interface): Customer phone app-kku backend server-kku naduvula order kondu pora waiter.\n• Pydantic: Data inspector. Varra data sariyaana number-a, text-a nu check pannum.\n• 422 Error: Data thappa irundha, automatic-a 422 error kaatti stop pannidum.',
      },
      analogy: {
        en: 'Like a security guard at the Kadai grocery shop entrance:\n1. Customer approaches with an order slip.\n2. Security guard (Pydantic) checks the slip: "Did you write your phone number? Is the quantity greater than 0?"\n3. If valid: The guard lets the customer proceed directly to the cashier.\n4. If invalid: The guard stops them immediately at the door without wasting the cashier\'s time.',
        ta: 'Kadai vasal-la irukura security guard maadhiri:\n1. Customer order slip eduthu varaaru.\n2. Guard (Pydantic) check panraaru: "Phone number ezhudhirukingala? Quantity positive number-a?"\n3. Sariya irundha cashier kitta anupuvaaru.\n4. Thappa irundha vasal-laye stop panni sariya ezhudha solluvaaru.',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• API = Application Programming Interface (Messenger between apps).\n• JSON = JavaScript Object Notation (The standard text format for web data).\n• 422 = Unprocessable Entity (You sent data in the wrong format).\n• Path Parameter = Part of the URL (/items/42).\n• Query Parameter = Extra filters (?limit=10).',
        ta: 'EASY FASTAPI TERMS:\n• API = Application Programming Interface (Apps pesikira paalam).\n• JSON = Web data text format.\n• 422 = Data format thappu.\n• Path Param = URL-la vara id (/items/42).\n• Query Param = Filter panra options (?limit=10).',
      },
      cheatSheet: [
        { term: 'API', fullForm: 'Application Programming Interface', meaning: 'The communication channel allowing client apps (mobile/web) to talk to backend servers', badge: 'Core' },
        { term: 'FastAPI', fullForm: 'Modern Python Web Framework', meaning: 'High-performance Python library for building production REST APIs with automatic docs', badge: 'Framework' },
        { term: 'Pydantic', fullForm: 'Data Validation Library', meaning: 'Ensures incoming JSON payload matches exact declared data types and constraints', badge: 'Validation' },
        { term: 'JSON', fullForm: 'JavaScript Object Notation', meaning: 'Lightweight, human-readable text format used to exchange data over HTTP', badge: 'Data Format' },
        { term: '422', fullForm: 'Unprocessable Entity', meaning: 'Automatic HTTP error returned when client submits data failing Pydantic checks', badge: 'Status 4xx' },
      ],
      tinkerSnippet: 'from pydantic import BaseModel\nclass Cart(BaseModel):\n    item: str\n    qty: int\n\nc = Cart(item="Parle-G", qty=5)\nprint(c.model_dump())',
    },
    predictOutput: {
      snippet: 'class Product(BaseModel):\n    id: int\n    price: float\n\n# Client sends: {"id": "42", "price": "19.99"}\np = Product.model_validate({"id": "42", "price": "19.99"})\nprint(type(p.id), type(p.price))',
      question: {
        en: 'What are the Python types of p.id and p.price after validation?',
        ta: 'Validation-ku apparam p.id and p.price-oda Python types enna?',
      },
      options: [
        { en: '<class \'int\'> and <class \'float\'>, because Pydantic coerces compatible string representations into declared types', ta: 'int and float, edhukku na Pydantic compatible strings-a declared types-kku coerce pannidum' },
        { en: '<class \'str\'> and <class \'str\'> without conversion', ta: 'str and str' },
        { en: 'Raises ValidationError immediately', ta: 'ValidationError' },
      ],
      answer: 0,
      feedback: {
        en: 'Spot on! Pydantic automatically coerces compatible string data (like "42" into 42) into the target type annotation.',
        ta: 'Super! Pydantic type coercion panni strict types-a convert pannidum.',
      },
    },
    workedExample: {
      title: {
        en: 'Defining a Type-Safe FastAPI Endpoint',
        ta: 'Type-safe FastAPI endpoint define panradhu',
      },
      code: 'from fastapi import FastAPI\nfrom pydantic import BaseModel, Field\n\napp = FastAPI()\n\nclass CreateOrder(BaseModel):\n    customer_id: int\n    total_amount: float = Field(gt=0)\n\n@app.post("/orders", status_code=201)\ndef submit_order(order: CreateOrder):\n    return {"status": "created", "order_id": order.customer_id}',
      steps: [
        {
          line: 6,
          explanation: {
            en: 'Pydantic model enforces schema shape and value constraints (gt=0).',
            ta: 'Pydantic model data shape and constraints-a enforce pannum.',
          },
        },
        {
          line: 9,
          explanation: {
            en: 'FastAPI inspects the order: CreateOrder parameter and automatically parses the JSON body.',
            ta: 'FastAPI automatically JSON body-a parse panni model instance-a route-kku inject pannum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the FastAPI endpoint declaration to create a product.',
        ta: 'Product create panna FastAPI route blocks-a assemble pannunga.',
      },
      scrambledBlocks: [
        { id: 'f1', code: 'class NewProduct(BaseModel):' },
        { id: 'f2', code: '    title: str' },
        { id: 'f3', code: '@app.post("/products", status_code=201)' },
        { id: 'f4', code: 'def create_product(p: NewProduct):' },
        { id: 'f5', code: '    return p.model_dump()' },
      ],
      canonicalOrder: ['f1', 'f2', 'f3', 'f4', 'f5'],
    },
    gap: {
      prompt: {
        en: 'Fill in the FastAPI route decorator for handling HTTP POST requests.',
        ta: 'HTTP POST handle panna decorator fill pannunga.',
      },
      starterCode: '@app.___BLANK_1___("/orders", status_code=201)\ndef place_order():\n    return {"ok": True}',
      solutionCode: '@app.post("/orders", status_code=201)\ndef place_order():\n    return {"ok": True}',
      blanks: [
        { id: 'b1', placeholder: 'post HTTP verb decorator', expected: 'post' },
      ],
    },
    freeCode: {
      starter: 'from pydantic import BaseModel\n# Define Item with id: int and name: str\nclass Item(BaseModel):\n    pass',
      solution: 'from pydantic import BaseModel\nclass Item(BaseModel):\n    id: int\n    name: str',
      hints: [
        { en: 'Add id: int and name: str as class attributes.', ta: 'id: int and name: str attributes serunga.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Explain why returning HTTP 422 instead of HTTP 500 when receiving malformed JSON is essential for API contract quality.',
        ta: 'Malformed JSON vandha HTTP 500 kudukaama HTTP 422 kudukuradhu edhukku mukkiyam?',
      },
      rubricModelAnswer: {
        en: '422 indicates the client sent invalid input, protecting server error logs from false alarms. 500 indicates server bugs, which triggers pager duty alerts.',
        ta: '422 na client thappana data anupitaanga. 500 kudutha server crash nu on-call alert adikume!',
      },
      keyPoints: [
        { en: '422 communicates client-side validation fault with exact field error details', ta: '422 client validation fault-a field details-oda sollum' },
        { en: '500 triggers PagerDuty / Sentry alerts for engineering hotfixes', ta: '500 engineering on-call siren adikura bug' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'A client sends `POST /orders` with body `{"quantity": -5}`. The Pydantic model declares `quantity: int = Field(gt=0)`. What HTTP response will FastAPI send?',
          ta: 'Quantity -5 nu client anupuna FastAPI enna status response tharum?',
        },
        snippet: 'class Order(BaseModel):\n    quantity: int = Field(gt=0)',
        options: [
          { en: '422 Unprocessable Entity with a structured JSON detailing that quantity must be greater than 0', ta: '422 Unprocessable Entity, quantity > 0 irukanum nu exact detail-oda' },
          { en: '200 OK with negative items added', ta: '200 OK' },
          { en: '500 Internal Server Error crash', ta: '500 crash' },
        ],
        answer: 0,
        explanation: {
          en: 'FastAPI catches Pydantic validation failures and maps them to standard 422 error contracts automatically.',
          ta: 'FastAPI Pydantic validation failure-a 422 status contract-a convert pannidum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Write an OrderItem BaseModel requiring quantity > 0 and unit_price > 0, and return a validated subtotal.',
          ta: 'quantity > 0, unit_price > 0 rules ulla OrderItem BaseModel + calc_subtotal(data) ezhuthunga.',
        },
        starter: 'from pydantic import BaseModel, Field\n\nclass OrderItem(BaseModel):\n    quantity: int\n    unit_price: float\n\ndef calc_subtotal(payload: dict) -> float:\n    pass\n',
        solution: 'from pydantic import BaseModel, Field\n\nclass OrderItem(BaseModel):\n    quantity: int = Field(gt=0)\n    unit_price: float = Field(gt=0)\n\ndef calc_subtotal(payload: dict) -> float:\n    item = OrderItem(**payload)\n    return round(item.quantity * item.unit_price, 2)\n',
        visibleTests: 'assert calc_subtotal({"quantity": 2, "unit_price": 45.0}) == 90.0',
        hiddenTests: 'import pytest\nfrom pydantic import ValidationError\nassert calc_subtotal({"quantity": 3, "unit_price": 19.5}) == 58.5\nwith pytest.raises(ValidationError):\n    calc_subtotal({"quantity": 0, "unit_price": 10.0})',
        astRules: { required: ['ClassDef', 'FunctionDef', 'ImportFrom:pydantic'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What HTTP status code does FastAPI return by default when Pydantic request validation fails?',
        ta: 'Pydantic request validation fail aana FastAPI default-a enna status code tharum?',
      },
      back: {
        en: 'HTTP 422 Unprocessable Entity.',
        ta: 'HTTP 422 Unprocessable Entity.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of Pydantic as a coin slot on a vending machine: if you drop a wooden token, it spits it back out before turning the motor.',
        ta: 'Vending machine coin slot maathiri: sariyaana coin pottadha motor run aagum, illana 422-la reject aagum.',
      },
    },
  },

  'p3-fastapi-di': {
    id: 'p3-fastapi-di',
    phase: 'P3',
    track: 'campaign',
    title: {
      en: 'Dependency Injection: Clean Architectural Decoupling',
      ta: 'Dependency Injection: Clean Architectural Decoupling',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'Inject database connections and authenticated seller sessions into Kadai order endpoints using `Depends()`.',
    prerequisites: ['p3-fastapi-params'],
    tags: ['fastapi', 'dependency-injection', 'depends', 'testing', 'architecture'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Inspect how FastAPI builds a Directed Acyclic Graph (DAG) of dependencies and executes them before the route runs.',
        ta: 'FastAPI dependency graph build panni epdi database session-a provide pannudhu nu paarkalaam.',
      },
      initialSnippet: 'from fastapi import Depends\n\ndef get_db():\n    db = DatabaseSession()\n    try:\n        yield db\n    finally:\n        db.close()',
    },
    concept: {
      plain: {
        en: 'Dependency Injection (DI) allows routes to declare what resources they need (database sessions, auth tokens, configs) rather than hardcoding how to create them. FastAPI resolves the dependency graph automatically and handles clean teardown.',
        ta: 'Dependency Injection vazhiya route-kku thevaiyana database or auth token-a parameter-a declare panna podhum, FastAPI automatic-a create panni clean-a close pannidum.',
      },
      analogy: {
        en: 'Like a chef at Kadai asking for "fresh chopped onions": the chef does not go to the farm or chop them mid-cooking; a kitchen prep worker prepares them beforehand and cleans up afterwards.',
        ta: 'Kitchen-la chef onion keta helper vetikuduthutu clean panra maadhiri: chef cooking-a mattum focus pannuvanga.',
      },
      tanglishCard: {
        en: '`yield` dependencies enable context-manager behavior: code before `yield` runs before the request; code after `yield` runs after the response (ideal for db.close()).',
        ta: '`yield` dependencies cleanup-kku super: yield munnadi request open aagum, yield apparam db.close() cleanup nadakkum.',
      },
      tinkerSnippet: 'def get_current_user():\n    return {"username": "priya", "role": "admin"}\n\n# @app.get("/me")\n# def read_me(user = Depends(get_current_user)): ...',
    },
    predictOutput: {
      snippet: 'def get_session():\n    print("1: OPEN")\n    yield "DB_CONN"\n    print("3: CLOSE")\n\n# When request finishes:',
      question: {
        en: 'When does print("3: CLOSE") execute?',
        ta: 'print("3: CLOSE") eppodhu execute aagum?',
      },
      options: [
        { en: 'After the route handler finishes and the HTTP response is sent back to the client', ta: 'Route mudinju client-kku response anupiya pinbu' },
        { en: 'Before the route handler executes', ta: 'Route-kku munnadi' },
        { en: 'Never, yield blocks forever', ta: 'Yield block pannidum' },
      ],
      answer: 0,
      feedback: {
        en: 'Exactly! The `finally` block or post-yield code executes during response teardown, guaranteeing connection safety.',
        ta: 'Correct! Response client-kku pona apram dhaan post-yield teardown code odum.',
      },
    },
    workedExample: {
      title: {
        en: 'Wiring a Database Session with Yield Dependency',
        ta: 'Yield dependency vechu DB session wire panradhu',
      },
      code: 'from fastapi import Depends\n\ndef get_db():\n    db = {"status": "connected"}\n    try:\n        yield db\n    finally:\n        db["status"] = "closed"\n\n# In route:\n# def get_orders(db = Depends(get_db)):\n#     return db["status"]',
      steps: [
        {
          line: 4,
          explanation: {
            en: 'Initializes resource before route begins.',
            ta: 'Route call aaguradhukku munnadi connection open aagum.',
          },
        },
        {
          line: 6,
          explanation: {
            en: 'Yield provides the connection value to the route parameter.',
            ta: 'Yield connection-a route parameter-kku provide pannum.',
          },
        },
        {
          line: 8,
          explanation: {
            en: 'Guaranteed cleanup in finally block even if route raises an exception.',
            ta: 'Route-la exception vandhalum finally block cleanup ensure pannum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the yield dependency function for safe resource lifecycle management.',
        ta: 'Safe resource lifecycle thevaiyana yield dependency-a assemble pannunga.',
      },
      scrambledBlocks: [
        { id: 'y1', code: 'def get_connection():' },
        { id: 'y2', code: '    conn = open_connection()' },
        { id: 'y3', code: '    try:' },
        { id: 'y4', code: '        yield conn' },
        { id: 'y5', code: '    finally:' },
        { id: 'y6', code: '        conn.close()' },
      ],
      canonicalOrder: ['y1', 'y2', 'y3', 'y4', 'y5', 'y6'],
    },
    gap: {
      prompt: {
        en: 'Fill in the FastAPI dependency declaration helper.',
        ta: 'FastAPI dependency inject panna thevaiyana function-a fill pannunga.',
      },
      starterCode: 'from fastapi import __BLANK_1__\ndef route(db = __BLANK_1__(get_db)): pass',
      solutionCode: 'from fastapi import Depends\ndef route(db = Depends(get_db)): pass',
      blanks: [
        { id: 'b1', placeholder: 'Depends function', expected: 'Depends' },
      ],
    },
    freeCode: {
      starter: 'def get_api_key():\n    return "secret-token"\n\n# Write a dependency returning the key',
      solution: 'def get_api_key():\n    return "secret-token"',
      hints: [
        { en: 'Any callable function can serve as a FastAPI dependency.', ta: 'Enthe callable function-ayum Depends() kulla pass panlam.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Why is Dependency Injection superior to global database connection singletons for unit testing?',
        ta: 'Unit testing-kku global connection use panradha vida Dependency Injection edhukku romba nalladhu?',
      },
      rubricModelAnswer: {
        en: 'In tests, you can easily override dependencies (`app.dependency_overrides[get_db] = get_test_db`) with in-memory SQLite without modifying route source code.',
        ta: 'Testing-la `app.dependency_overrides` vechu production DB-kku badhila mock SQLite test DB-a easy-a replace panna mudiyum.',
      },
      keyPoints: [
        { en: 'Allows overriding dependencies with test fakes/mocks without editing routes', ta: 'Routes edit pannama test DB replace panna mudiyum' },
        { en: 'Prevents race conditions caused by shared global mutable state', ta: 'Global mutable state problems-a thadukkum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'You want to run integration tests against FastAPI without touching the real Postgres database. What is the standard FastAPI mechanism for swapping the database session?',
          ta: 'Real database-a touch pannama test database swap panna FastAPI-la standard mechanism enna?',
        },
        snippet: 'app = FastAPI()\n# How to swap get_db for testing?',
        options: [
          { en: 'Use app.dependency_overrides[get_db] = get_test_db in your test fixture', ta: 'app.dependency_overrides[get_db] = get_test_db use pannanum' },
          { en: 'Modify production python code before running tests', ta: 'Production code edit pannanum' },
          { en: 'Disconnect your computer from WiFi', ta: 'WiFi disconnect pannanum' },
        ],
        answer: 0,
        explanation: {
          en: 'app.dependency_overrides is FastAPI\'s built-in dictionary for replacing dependencies in testing.',
          ta: 'app.dependency_overrides test fixtures-kaga FastAPI kudukura official dictionary.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Write a FastAPI route `/health-di` injected with `get_store` using `Depends`, returning `{"store": store}`.',
          ta: '`Depends(get_store)` vazhiya `/health-di` route ezhuthi `{"store": store}` return pannunga.',
        },
        starter: 'from fastapi import FastAPI, Depends\n\napp = FastAPI()\n\ndef get_store() -> str:\n    return "kadai-prod"\n\n@app.get("/health-di")\ndef health_di(store: str = ""):\n    return {"store": store}\n',
        solution: 'from fastapi import FastAPI, Depends\n\napp = FastAPI()\n\ndef get_store() -> str:\n    return "kadai-prod"\n\n@app.get("/health-di")\ndef health_di(store: str = Depends(get_store)):\n    return {"store": store}\n',
        visibleTests: 'assert app is not None',
        hiddenTests: 'import asyncio, httpx\napp.dependency_overrides[get_store] = lambda: "kadai-test"\nasync def _check():\n    async with httpx.AsyncClient(transport=httpx.ASGITransport(app=app), base_url="http://test") as c:\n        r = await c.get("/health-di")\n        assert r.status_code == 200\n        assert r.json() == {"store": "kadai-test"}\nasyncio.run(_check())\napp.dependency_overrides.clear()',
        astRules: { required: ['FunctionDef', 'ImportFrom:fastapi'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What FastAPI helper declares that a route parameter should be resolved by a dependency function?',
        ta: 'Route parameter dependency function vazhiya varum nu declare panna enna helper use pannanum?',
      },
      back: {
        en: '`Depends()` from `fastapi` (e.g. `db = Depends(get_db)`).',
        ta: '`Depends(get_db)` from `fastapi`.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of Depends() as ordering room service: you don\'t care which chef cooked the meal, you just receive it on your tray.',
        ta: 'Room service maathiri: ulla epdi cook aachu nu theva illa, tray-la direct-a ready-a kedaikkum.',
      },
    },
  },
};

export const P3_NODES: Record<string, ConceptNode> = {
  ...BASE_P3_NODES,
  ...P3_CORE_ROUTE_NODES,
  ...P3_PROD_SHIPPING_NODES,
  ...P3_EXTENDED_NODES,
};
