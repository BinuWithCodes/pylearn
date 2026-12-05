import type { ConceptNode } from '../types';
import { P0_EXTENDED_NODES } from './p0-extended';

export const P0_NODES: Record<string, ConceptNode> = {
  'p0-terminal-basics': {
    id: 'p0-terminal-basics',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Terminal Basics: Moving in Folders Without a Mouse',
      ta: 'Terminal Basics: Mouse illama Folders-la nadakkaradhu',
    },
    estimatedMinutes: 20,
    kadaiTieIn: 'In our Kadai store, real backend servers running in the cloud do not have a mouse or screen! Before running Python code, we must know how to explore folders and find our inventory files using simple typed commands.',
    prerequisites: [],
    tags: ['terminal', 'cli', 'pwd', 'ls', 'cd', 'shell'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Why do backend engineers use a black terminal box instead of clicking folders? Because cloud servers in AWS or Google Cloud have no mouse or monitor! You control them 100% by typing short commands like pwd, ls, and cd.',
        ta: 'Yen engineers black screen terminal use panraanga? Yenna cloud servers-la mouse-o screen-o irukaadhu! pwd, ls, cd maadhiri short words type panni thaan server-oda pesa mudiyum.',
      },
      initialSnippet: '$ pwd\n/workspace/hearthstack\n$ ls\nREADME.md  kadai/  tests/\n$ cd kadai\n$ pwd\n/workspace/hearthstack/kadai',
    },
    concept: {
      plain: {
        en: 'The Terminal is a text window to control your computer without a mouse.\n• pwd = Print Working Directory: Tells you the exact folder you are standing in right now (Programmers say "Directory", which just means "Folder"!).\n• ls = List: Shows you all the files and folders inside your current room.\n• cd = Change Directory: Walks you into another folder (e.g., "cd kadai" opens the kadai folder, and "cd .." takes you one step backwards).',
        ta: 'Terminal na mouse illama computer-a control panna koodiya text window.\n• pwd = Print Working Directory: Naan ipo endha folder-la nikkaren nu kaattum ("Directory" na vera onnum illa, "Folder" thaan!).\n• ls = List: Indha folder-kulla enna enna files irukku nu list pannum.\n• cd = Change Directory: Adutha folder-kulla nadanthu pogum ("cd kadai" na kadai folder-kulla po, "cd .." na oru step veliya va).',
      },
      analogy: {
        en: 'Imagine you are walking inside a massive shopping mall blindfolded, holding a walkie-talkie:\n1. pwd: You ask: "Which shop or floor am I standing in right now?"\n2. ls: You ask: "What products are on the shelves around me?"\n3. cd kadai: You tell your feet: "Walk through the door into the Kadai grocery shop!"\n4. cd ..: You tell your feet: "Step backwards out the door back to the main hallway!"',
        ta: 'Oru periya grocery super-market-la irukradha nenaichukonga:\n1. pwd: "Naan ipo endha section-la nikkaren?" (Vegetables-a? Snacks-a?)\n2. ls: "Indha shelf-la enna enna items irukku?" (Rice, Dhal, Oil)\n3. cd kadai: "Kadai store room-kulla ulla po!"\n4. cd ..: "Thirumba oru step veliya hallway-kku va!"',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• pwd = Print Working Directory ("Directory" = Folder. Answers: "Where am I?").\n• ls = List (Answers: "What files are here?").\n• cd = Change Directory (Answers: "Open this folder").\n• cd .. = Move 1 step back up (the two dots ".." mean the parent folder above).',
        ta: 'EASY FULL FORMS:\n• pwd = Print Working Directory ("Directory" na "Folder"! Naan enga nikkaren nu sollu).\n• ls = List (Inga enna enna files irukku nu list pannu).\n• cd = Change Directory (Adutha folder-kku maaru).\n• cd .. = Oru step pinnadi / mela va (".." na mela irukra periya folder).',
      },
      cheatSheet: [
        { term: 'pwd', fullForm: 'Print Working Directory', meaning: 'Answers: "Where am I right now?" (Directory = Folder)', badge: 'Command' },
        { term: 'ls', fullForm: 'List', meaning: 'Answers: "What files and folders are here?"', badge: 'Command' },
        { term: 'cd', fullForm: 'Change Directory', meaning: 'Answers: "Walk into another folder" (or step out with ..)', badge: 'Command' },
      ],
      tinkerSnippet: '# 1. Check current folder\npwd\n\n# 2. List all items\nls\n\n# 3. Enter the kadai folder\ncd kadai\n\n# 4. Check folder again\npwd',
    },
    predictOutput: {
      snippet: '$ pwd\n/workspace/hearthstack\n$ cd kadai\n$ pwd\n/workspace/hearthstack/kadai\n$ cd ..\n$ pwd',
      question: {
        en: 'We were in "/workspace/hearthstack/kadai" and then ran "cd ..". What will the final pwd print?',
        ta: 'Namma "/workspace/hearthstack/kadai"-la irundhom, appo "cd .." run pannom. Final pwd enna print pannum?',
      },
      options: [
        { en: '/workspace/hearthstack (Stepped back out one folder)', ta: '/workspace/hearthstack (Oru folder veliya vanthuduchu)' },
        { en: '/workspace/hearthstack/kadai (Stayed in the same folder)', ta: '/workspace/hearthstack/kadai (Adhey folder-la irukku)' },
        { en: '/workspace/hearthstack/kadai/.. (Prints the dots)', ta: '/workspace/hearthstack/kadai/.. (Dots print aagum)' },
        { en: '/ (Jumped to the very top root)', ta: '/ (Direct-a root-ku poiduchu)' },
      ],
      answer: 0,
      feedback: {
        en: 'Spot on! Remember: ".." always means "step back out into the parent folder". So from "/workspace/hearthstack/kadai", "cd .." brings you right back to "/workspace/hearthstack"!',
        ta: 'Kandupichiteenga! ".." na eppovum "oru step veliya / parent folder-ku va" nu artham. "/workspace/hearthstack/kadai"-la irundhu "cd .." panna "/workspace/hearthstack"-ku vanthudum!',
      },
    },
    workedExample: {
      title: {
        en: 'Navigating to the Kadai App Directory',
        ta: 'Kadai App folder-kku navigate panrathu',
      },
      code: '# 1. Check current folder (pwd = Print Working Directory)\npwd\n\n# 2. List all files & folders (ls = List)\nls -la\n\n# 3. Walk into the kadai project folder (cd = Change Directory)\ncd kadai\n\n# 4. Confirm where we are now\npwd',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'pwd (Print Working Directory): Prints the exact folder path so you never run commands in the wrong place.',
            ta: 'pwd (Print Working Directory): Namma endha folder-la irukkom nu exact path kaattum.',
          },
        },
        {
          line: 5,
          explanation: {
            en: 'ls -la (List All): Lists every file including hidden settings files (like .env or .git).',
            ta: 'ls -la (List All): Ella files-ayum, maraivaana configuration files (.env, .git) kooda serthu kaattum.',
          },
        },
        {
          line: 8,
          explanation: {
            en: 'cd kadai (Change Directory): Moves your working location into the "kadai" folder.',
            ta: 'cd kadai (Change Directory): Namma location-a "kadai" folder-kulla mathum.',
          },
        },
        {
          line: 11,
          explanation: {
            en: 'pwd: Now confirms you are standing inside /workspace/hearthstack/kadai.',
            ta: 'pwd: Ipo namma kadai folder-kulla irukkom nu confirm pannum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Assemble the bash commands to verify the current folder, enter kadai, list its python scripts, and run the CLI.',
        ta: 'Current folder verify panni, kadai kulla poi, python scripts list panni, CLI-a run panna commands-a arrange pannunga.',
      },
      scrambledBlocks: [
        { id: 'b1', code: 'pwd' },
        { id: 'b2', code: 'cd kadai' },
        { id: 'b3', code: 'ls -l *.py' },
        { id: 'b4', code: 'python cli.py --help' },
      ],
      canonicalOrder: ['b1', 'b2', 'b3', 'b4'],
    },
    gap: {
      prompt: {
        en: 'Fill in the correct Unix commands to navigate and inspect Kadai folders.',
        ta: 'Folder navigate panna sariyaana command-a fill pannunga.',
      },
      starterCode: '# Print current working directory:\n___BLANK_1___\n\n# Change into backend directory:\n___BLANK_2___ src/backend',
      solutionCode: '# Print current working directory:\npwd\n\n# Change into backend directory:\ncd src/backend',
      blanks: [
        { id: 'b1', placeholder: 'command to print working directory', expected: 'pwd' },
        { id: 'b2', placeholder: 'command to change directory', expected: 'cd' },
      ],
    },
    freeCode: {
      starter: 'import pathlib\n\ndef kadai_cwd_name(path_str: str) -> str:\n    # Return the final directory name (basename) cleanly using pathlib.PurePosixPath\n    return ""\n',
      solution: 'import pathlib\n\ndef kadai_cwd_name(path_str: str) -> str:\n    return pathlib.PurePosixPath(path_str).name\n',
      hints: [
        { en: 'Wrap path_str in pathlib.PurePosixPath(path_str).', ta: 'pathlib.PurePosixPath(path_str) use pannunga.' },
        { en: 'Access `.name` to get the last directory/file segment.', ta: '`.name` attribute last folder name tharum.' },
        { en: 'Return `pathlib.PurePosixPath(path_str).name`.', ta: '`return pathlib.PurePosixPath(path_str).name` ezhudhunga.' },
      ],
      visibleTests: 'assert kadai_cwd_name("/workspace/hearthstack/kadai") == "kadai"',
    },
    explainItBack: {
      prompt: {
        en: 'Explain why an SDE-2 always verifies their current directory with pwd before running destructive file commands like rm or git clean.',
        ta: 'Oru SDE-2 destructive command run panrathukku munnadi yen eppovum pwd check panraanga nu unga words-la sollu.',
      },
      rubricModelAnswer: {
        en: 'Running commands in the wrong directory can accidentally delete production files or root repository configs. Checking pwd establishes situational awareness.',
        ta: 'Thappaana folder-la rm run panna project files azhinju poidum. pwd paatha thaan sariyaana edathula irukkom nu uruthi panna mudiyum.',
      },
      keyPoints: [
        { en: 'Prevents accidental data deletion in root/parent dirs', ta: 'Parent dirs-la data delete aaguratha thadukkum' },
        { en: 'Relative paths depend strictly on the current working directory', ta: 'Relative paths current directory-a poruthu maarum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'You are in /workspace/hearthstack/kadai/tests. Which command takes you directly to /workspace/hearthstack with a single command?',
          ta: 'Neenga /workspace/hearthstack/kadai/tests-la irukkeenga. Orey command-la /workspace/hearthstack-ku eppadi povenga?',
        },
        snippet: '$ pwd\n/workspace/hearthstack/kadai/tests\n$ ???',
        options: [
          { en: 'cd ../..', ta: 'cd ../..' },
          { en: 'cd ..', ta: 'cd ..' },
          { en: 'cd /workspace', ta: 'cd /workspace' },
          { en: 'cd hearthstack', ta: 'cd hearthstack' },
        ],
        answer: 0,
        explanation: {
          en: 'cd .. goes up to kadai, and cd ../.. goes up two levels to /workspace/hearthstack.',
          ta: 'cd .. kadai-ku pogum, cd ../.. rendu level mela /workspace/hearthstack-ku pogum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Implement `resolve_cd(cwd: str, step: str) -> str` handling `.` and `..` POSIX navigation.',
          ta: 'POSIX `cd ..` navigation simulate panra `resolve_cd(cwd, step)` function ezhudhunga.',
        },
        starter: 'def resolve_cd(cwd: str, step: str) -> str:\n    # Hint: split cwd by "/", pop on "..", append folder otherwise\n    pass\n',
        solution: 'def resolve_cd(cwd: str, step: str) -> str:\n    parts = [p for p in cwd.split("/") if p]\n    for seg in step.split("/"):\n        if seg in ("", "."):\n            continue\n        if seg == "..":\n            if parts:\n                parts.pop()\n        else:\n            parts.append(seg)\n    return "/" + "/".join(parts)\n',
        visibleTests: 'assert resolve_cd("/workspace/kadai/tests", "../..") == "/workspace"\nassert resolve_cd("/workspace", "kadai") == "/workspace/kadai"',
        hiddenTests: 'assert resolve_cd("/workspace/kadai", ".") == "/workspace/kadai"\nassert resolve_cd("/workspace", "../../..") == "/"',
        astRules: { required: ['FunctionDef', 'For'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'What does the combination of flags in "ls -la" do in Unix shells?',
        ta: 'Unix shell-la "ls -la" flags enna seiyyum?',
      },
      back: {
        en: '-l outputs long format (permissions, owner, size, timestamp). -a outputs all files including hidden dotfiles.',
        ta: '-l long format details tharum. -a hidden dotfiles (.env, .git) serthu kaattum.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of folders as nested boxes. cd moves your hands into a box, and cd .. pulls your hands out to the enclosing box.',
        ta: 'Folders-a oru petti kulla innoru petti maathiri ninainga. cd petti kulla pogum, cd .. veliye edukkum.',
      },
    },
  },

  'p0-git-commits': {
    id: 'p0-git-commits',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Git Basics: Saving History (Commits & Staging)',
      ta: 'Git Basics: History Save Panrathu (Commits & Staging)',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'In our Kadai shop, if a bug breaks checkout today, Git lets us travel back in time to yesterday\'s working code. We will save our first permanent snapshot of the Kadai inventory script.',
    prerequisites: ['p0-terminal-basics'],
    tags: ['git', 'commit', 'staging', 'sha', 'dag', 'log'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Instead of making backup files like "app_final.py" or "app_final_v2_really_final.py", programmers use Git! Git takes a clean, timestamped photograph of your entire project called a Commit.',
        ta: '"app_final.py", "app_final_v2.py" nu manual-a copy panrathukku badhila, Git oru timestamped photo eduthu save pannum. Adhukku peru thaan Commit.',
      },
      initialSnippet: '$ git status\nUntracked files:\n  kadai/inventory.py\n$ git add kadai/inventory.py\n$ git commit -m "feat: initialize kadai inventory CLI"',
    },
    concept: {
      plain: {
        en: 'Git is a time-machine save system for code.\n• Working Directory: Your active project folder where you edit files.\n• Staging Area (git add): The packing table where you choose which files belong in this save.\n• Commit (git commit): The sealed, permanent snapshot with your notes describing what changed.',
        ta: 'Git na code-kku oru Time-Machine Save Game system.\n• Working Directory: Namma ipo edit panra ordinary files.\n• Staging Area (git add): Enna enna saman-a parcel panna porom nu table mela vekkuradhu.\n• Commit (git commit): Parcel-a seal panni photo eduthu permanent-a record panradhu.',
      },
      analogy: {
        en: 'Like taking a photograph of the Kadai grocery shop at closing time:\n1. git status: Checking which shelves were moved today.\n2. git add: Calling the specific products you want to feature into the photo frame.\n3. git commit: Clicking the camera shutter and stamping the date on the photo so you can look back anytime.',
        ta: 'Kadai closing time-la CCTV photo edukkura maadhiri:\n1. git status: Inniki endha endha items change aachu nu paakuradhu.\n2. git add: Indha photo-la vara vendiya items-a mattum table mela arrange panradhu.\n3. git commit: Click! Photo eduthu date stamp pottu album-la save panradhu.',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• git status = Check what changed in your folder.\n• git add = Put files into the Staging Area (the packing table).\n• git commit = Save the permanent snapshot into history.\n• git log = Show the timeline of all past snapshots.',
        ta: 'EASY GIT TERMS:\n• git status = Folder-la enna maari irukku nu paaru.\n• git add = Parcel table (staging area) mela file-a vai.\n• git commit = Photo eduthu sealed snapshot-a save pannu.\n• git log = Idhuvaraikkum edutha ella photo timeline-ayum kaattu.',
      },
      cheatSheet: [
        { term: 'git', fullForm: 'Version Control System', meaning: 'Time-machine for code; tracks every change and lets you undo mistakes', badge: 'Tool' },
        { term: 'git status', fullForm: 'Status Check', meaning: 'Answers: "What files did I edit or create since the last save?"', badge: 'Command' },
        { term: 'git add', fullForm: 'Stage Changes', meaning: 'Places files on the packing table before saving', badge: 'Command' },
        { term: 'git commit', fullForm: 'Commit Snapshot', meaning: 'Permanently records the snapshot into history with a message', badge: 'Command' },
        { term: 'git log', fullForm: 'Commit Log', meaning: 'Displays the timeline of past commits with dates and authors', badge: 'Command' },
      ],
      tinkerSnippet: 'git status\ngit add .\ngit commit -m "feat: init"\ngit log --oneline',
    },
    predictOutput: {
      snippet: '$ git add kadai/app.py\n$ echo "print(1)" >> kadai/app.py\n$ git commit -m "add app"',
      question: {
        en: 'Will the line `print(1)` be included in the commit snapshot?',
        ta: '`print(1)` line commit snapshot-kulla seruma?',
      },
      options: [
        { en: 'No, because print(1) was added after `git add` and was never staged', ta: 'Kedayadhu, edhukku na `git add`-kku apram dhaan adhu add aachu, stage aagala' },
        { en: 'Yes, git commit always commits all working tree edits automatically', ta: 'Aama, git commit ella modifications-ayum commit pannum' },
        { en: 'Git will throw an error and refuse to commit', ta: 'Git error tharum' },
      ],
      answer: 0,
      feedback: {
        en: 'Exactly! Git commits only what is in the staging area at the moment `git add` was called.',
        ta: 'Correct! `git add` pannumbodhu staging area-la enna irundhadho adhu mattum dhaan snapshot aagum.',
      },
    },
    workedExample: {
      title: {
        en: 'Composing Clean Commits',
        ta: 'Clean commits create panradhu',
      },
      code: '# 1. Check working directory status\ngit status\n# 2. Stage only inventory file\ngit add kadai/inventory.py\n# 3. Create snapshot with imperative message\ngit commit -m "feat: add inventory lookup CLI"',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'Inspect modified and untracked files before staging anything.',
            ta: 'Enna files change aagirukku nu status paathu therinjukonga.',
          },
        },
        {
          line: 4,
          explanation: {
            en: 'Stage specifically what belongs to this logical change.',
            ta: 'Indha feature-kku thevaiyana files-a mattum specifically stage pannunga.',
          },
        },
        {
          line: 6,
          explanation: {
            en: 'Commit with a clear summary describing what happens when this commit is applied.',
            ta: 'Clear message-oda snapshot save pannunga.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Arrange the Git workflow steps to inspect changes, stage files, commit, and verify git history.',
        ta: 'Diff check panni, stage panni, commit panni, log paarkira steps-a arrange pannunga.',
      },
      scrambledBlocks: [
        { id: 'g1', code: 'git diff' },
        { id: 'g2', code: 'git add kadai/models.py' },
        { id: 'g3', code: 'git commit -m "feat: add product model"' },
        { id: 'g4', code: 'git log -n 1' },
      ],
      canonicalOrder: ['g1', 'g2', 'g3', 'g4'],
    },
    gap: {
      prompt: {
        en: 'Fill in the Git commands to stage changes and commit.',
        ta: 'Stage panni commit panna command-a fill pannunga.',
      },
      starterCode: '# Stage modified file:\n___BLANK_1___ kadai/cart.py\n\n# Commit with message:\n___BLANK_2___ -m "fix: cart"',
      solutionCode: '# Stage modified file:\ngit add kadai/cart.py\n\n# Commit with message:\ngit commit -m "fix: cart"',
      blanks: [
        { id: 'b1', placeholder: 'git add command', expected: 'git add' },
        { id: 'b2', placeholder: 'git commit command', expected: 'git commit' },
      ],
    },
    freeCode: {
      starter: '# View git log\ngit log',
      solution: 'git log --oneline',
      hints: [
        { en: 'git log by itself shows full multiline commit logs.', ta: 'git log full details tharum.' },
        { en: 'Add --oneline to view compact SHA and commit title.', ta: '--oneline flag sethu compact-a paarkalaam.' },
      ],
    },
    explainItBack: {
      prompt: {
        en: 'Explain why Git uses a staging area (index) instead of committing all file edits directly.',
        ta: 'Ella file-ayum direct-a commit panradhukku badhila Git edhukku staging area vechirukku?',
      },
      rubricModelAnswer: {
        en: 'The staging area allows crafting focused, atomic commits containing only changes related to a single logical feature or fix.',
        ta: 'Staging area focused atomic commits create panna udhavum. Debug prints/secrets kalarama thadukkum.',
      },
      keyPoints: [
        { en: 'Enables atomic, self-contained logical commits', ta: 'Atomic logical commits panna mudiyum' },
        { en: 'Prevents unintended debug files from leaking into Git history', ta: 'Debug/unrelated files commit aaguradha thadukkum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'You modified `kadai/cart.py` and ran `git commit -m "fix: cart"` directly without `git add`. What happened?',
          ta: 'Files edit pannitu `git add` pannama direct-a `git commit` pannirukinga. Enna aagum?',
        },
        snippet: '$ git commit -m "fix: cart"\nOn branch main\nChanges not staged for commit:\n  modified: kadai/cart.py\nno changes added to commit (use "git add" to track)',
        options: [
          { en: 'Nothing was staged into the index, so Git created no commit', ta: 'Staging area-la edhuvum podala, so Git commit create pannala' },
          { en: 'Git automatically deleted the modified file', ta: 'Git file-a delete panniduchu' },
          { en: 'Git made a commit on a secret backup branch', ta: 'Secret branch-la commit aachu' },
        ],
        answer: 0,
        explanation: {
          en: 'Git commits solely from the staging area. Without git add, the staging area is empty.',
          ta: 'Staging area-la irukradhu mattum dhaan commit aagum.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Write `format_conventional_commit(kind: str, msg: str) -> str` raising ValueError for empty messages.',
          ta: 'Conventional commit message formatter `format_conventional_commit` ezhudhunga.',
        },
        starter: 'def format_conventional_commit(kind: str, msg: str) -> str:\n    # Return "<kind>: <trimmed_msg>" or raise ValueError if msg is blank\n    pass\n',
        solution: 'def format_conventional_commit(kind: str, msg: str) -> str:\n    clean = msg.strip()\n    if not clean:\n        raise ValueError("Commit message cannot be empty")\n    return f"{kind.strip()}: {clean}"\n',
        visibleTests: 'assert format_conventional_commit("feat", " add kadai cli ") == "feat: add kadai cli"',
        hiddenTests: 'try:\n    format_conventional_commit("fix", "   ")\n    assert False, "Expected ValueError"\nexcept ValueError:\n    pass',
        astRules: { required: ['FunctionDef', 'Raise'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'Is a Git commit a delta diff or a full tree snapshot?',
        ta: 'Git commit verum diff-a illa full snapshot-a?',
      },
      back: {
        en: 'A Git commit is a complete snapshot of the repository tree pointing to parent commit hashes.',
        ta: 'Git commit full tree snapshot. Diffs dynamically compute aagum.',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of git add as loading groceries into a cart, and git commit as swiping your card at the checkout counter.',
        ta: 'git add saman-a cart-la vaikuradhu. git commit counter-la bill pottu confirm panradhu.',
      },
    },
  },

  'p0-venvs': {
    id: 'p0-venvs',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Virtual Environments: Isolated Toolboxes (venv & pip)',
      ta: 'Virtual Environments: Thani Toolbox (venv & pip)',
    },
    estimatedMinutes: 20,
    kadaiTieIn: 'In our Kadai shop, we need external libraries (like Pydantic for data checks and Pytest for testing). A virtual environment gives Kadai its own private toolbox so other Python projects don\'t collide.',
    prerequisites: ['p0-terminal-basics'],
    tags: ['venv', 'pip', 'isolation', 'packages', 'sys.path'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'What if Shop A needs Python tool v1, but Shop B needs v2? If you install them globally on your laptop, one breaks the other! A Virtual Environment (venv) creates a separate lunchbox for each project.',
        ta: 'Oru project-kku pazhaiya version thevai, innoru project-kku pudhiya version thevai na rendu collide aagi break aagidum. Virtual Environment ovvoru project-kkum thani lunchbox kudukkum.',
      },
      initialSnippet: '$ python -m venv .venv\n$ source .venv/bin/activate\n(.venv) $ which python\n/workspace/.venv/bin/python',
    },
    concept: {
      plain: {
        en: 'A Virtual Environment is a private folder containing its own copy of Python and installed packages.\n• venv = Virtual Environment: The dedicated private sandbox for this project.\n• pip = Package Installer for Python: The app store used to download and install libraries.\n• activate: The switch that tells your terminal to use this project\'s private sandbox.',
        ta: 'Virtual Environment na indha project-kku mattume uriyadhaana thani Python folder.\n• venv = Virtual Environment (thani sandbox).\n• pip = Package Installer for Python (Python app store).\n• activate = Terminal-kku "indha project private tools mattum use pannu" nu solra switch.',
      },
      analogy: {
        en: 'Imagine living in an apartment with roommates:\n1. If everyone puts their spices in one shared box, someone will use up or replace your salt with sugar!\n2. A virtual environment is giving every roommate their own locked kitchen cabinet with their own ingredients.',
        ta: 'Roommates serndhu samikira kitchen maadhiri:\n1. Ella masalavaiyum ore box-la potta confusion aagi samayal spoil aagidum.\n2. Virtual environment na ovvoru roommate-kum thani thani locked drawer kudukkuradhu.',
      },
      tanglishCard: {
        en: 'FULL FORMS & MEANINGS:\n• venv = Virtual Environment (private folder for libraries).\n• pip = Package Installer for Python (downloads packages from PyPI).\n• .gitignore = Tells Git to NEVER upload the heavy .venv folder to GitHub!',
        ta: 'EASY VENV TERMS:\n• venv = Virtual Environment (thani toolbox folder).\n• pip = Package Installer for Python (pudhu libraries download panra tool).\n• .gitignore = Periya .venv folder-a GitHub-ku anupama thadukkum.',
      },
      cheatSheet: [
        { term: 'venv', fullForm: 'Virtual Environment', meaning: 'Isolated private folder for one specific Python project', badge: 'Concept' },
        { term: 'pip', fullForm: 'Package Installer for Python', meaning: 'Tool to download and install packages (e.g. pip install fastapi)', badge: 'CLI Tool' },
        { term: 'activate', fullForm: 'Environment Activation', meaning: 'Switches your shell to point to the virtual environment', badge: 'Command' },
        { term: 'requirements.txt', fullForm: 'Dependencies Manifest', meaning: 'Text file listing all the libraries your project needs to run', badge: 'File' },
      ],
      tinkerSnippet: 'python -m venv .venv\nsource .venv/bin/activate\npip list',
    },
    predictOutput: {
      snippet: 'Project A needs pydantic==1.10\nProject B needs pydantic==2.8\nBoth install globally via `pip install` without virtual environments.',
      question: {
        en: 'What happens to Project A when Project B is installed globally?',
        ta: 'Rendu project-ayum global-a install panna Project A-kku enna aagum?',
      },
      options: [
        { en: 'Project A breaks because pydantic was overwritten by version 2.8', ta: 'Project A break aagidum, edhukku na pydantic 2.8 global-a overwrite pannidum' },
        { en: 'Python seamlessly runs both versions simultaneously in the same process', ta: 'Python rendu versions-ayum automatic-a manage pannum' },
        { en: 'The OS prompts you to choose which version to use on every import', ta: 'OS ovvoru import-kkum question kekkum' },
      ],
      answer: 0,
      feedback: {
        en: 'Correct! Global site-packages can only hold one version of any package. Without venvs, version collisions break production.',
        ta: 'Super! Global-a oru version dhaan irukka mudiyum. Venv illana version conflict aagi crash aagum.',
      },
    },
    workedExample: {
      title: {
        en: 'Setting Up Kadai Virtual Environment',
        ta: 'Kadai Venv setup panradhu',
      },
      code: '# 1. Create isolated environment\npython -m venv .venv\n# 2. Activate it in the current shell\nsource .venv/bin/activate\n# 3. Install Kadai dependencies\npip install -r requirements.txt',
      steps: [
        {
          line: 2,
          explanation: {
            en: 'Creates the .venv folder containing isolated bin/ and site-packages/ directories.',
            ta: '.venv folder create panni isolated site-packages ready pannum.',
          },
        },
        {
          line: 4,
          explanation: {
            en: 'Points your shell PATH to prioritize .venv/bin/python over system python.',
            ta: 'Shell PATH variable-a .venv/bin-kku point pannum.',
          },
        },
        {
          line: 6,
          explanation: {
            en: 'Installs locked library versions into the project site-packages.',
            ta: 'Locked versions-a site-packages-kulla download panni install pannum.',
          },
        },
      ],
    },
    parsons: {
      prompt: {
        en: 'Order the commands to create a virtual environment, activate it, install packages, and freeze dependencies.',
        ta: 'Venv create panni, activate panni, install panni, requirements freeze panra steps-a order pannunga.',
      },
      scrambledBlocks: [
        { id: 'v1', code: 'python -m venv .venv' },
        { id: 'v2', code: 'source .venv/bin/activate' },
        { id: 'v3', code: 'pip install fastapi' },
        { id: 'v4', code: 'pip freeze > requirements.txt' },
      ],
      canonicalOrder: ['v1', 'v2', 'v3', 'v4'],
    },
    gap: {
      prompt: {
        en: 'Fill in the pip command to freeze installed dependencies.',
        ta: 'Dependencies freeze panna command fill pannunga.',
      },
      starterCode: '# Export installed versions:\npip ___BLANK_1___ > requirements.txt',
      solutionCode: '# Export installed versions:\npip freeze > requirements.txt',
      blanks: [
        { id: 'b1', placeholder: 'pip freeze keyword', expected: 'freeze' },
      ],
    },
    freeCode: {
      starter: 'import sys\n\ndef is_virtualenv(prefix: str, base_prefix: str) -> bool:\n    # Return True when prefix differs from base_prefix\n    return False\n',
      solution: 'import sys\n\ndef is_virtualenv(prefix: str, base_prefix: str) -> bool:\n    return prefix != base_prefix\n',
      hints: [
        { en: 'sys.prefix points to current Python environment.', ta: 'sys.prefix current environment-a point pannum.' },
        { en: 'sys.base_prefix points to base OS Python.', ta: 'sys.base_prefix base OS Python-a point pannum.' },
        { en: 'Return prefix != base_prefix.', ta: 'prefix != base_prefix return pannunga.' },
      ],
      visibleTests: 'assert is_virtualenv("/proj/.venv", "/usr/bin") is True\nassert is_virtualenv("/usr", "/usr") is False',
    },
    explainItBack: {
      prompt: {
        en: 'Why must `.venv` never be committed to a shared Git repository?',
        ta: 'Git repo-la `.venv` folder-a edhukku eppovume commit panna koodadhu?',
      },
      rubricModelAnswer: {
        en: 'Virtual environments contain machine-specific compiled binaries, absolute path symlinks, and OS C-extensions. They do not run across different machines.',
        ta: 'Venv machine-specific compiled binaries and paths kooda irukum. Adha Git-la podaama requirements.txt dhaan share pannanum.',
      },
      keyPoints: [
        { en: 'Contains platform-specific C-extensions and binaries', ta: 'Platform-specific binaries irukkum' },
        { en: 'Bloats repository size with hundreds of megabytes', ta: 'Repo size romba perusa aaidum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: {
          en: 'A developer clones Kadai on Linux, but someone checked in a `.venv` created on Windows. Why does running python inside it fail?',
          ta: 'Windows-la create panna `.venv`-a Linux-la clone panni run panna edhukku fail aagum?',
        },
        snippet: '$ .venv/bin/python\nbash: .venv/bin/python: cannot execute binary file: Exec format error',
        options: [
          { en: 'The virtualenv contains Windows PE binaries (.exe/.dll) incompatible with Linux ELF format', ta: 'Windows PE binaries Linux ELF format-kku match aagadhu' },
          { en: 'Linux prohibits Python from running', ta: 'Linux Python thadukkum' },
          { en: 'The developer needs to restart their computer', ta: 'Restart pannanum' },
        ],
        answer: 0,
        explanation: {
          en: 'Virtual environments are tied to the host OS architecture and cannot be ported across operating systems.',
          ta: 'Venv OS architecture-kku tie aagirukum. Cross-platform copy panna mudiyadhu.',
        },
      },
      codeChallenge: {
        prompt: {
          en: 'Parse `requirements.txt` lines ignoring comments (`#`) and blank lines into a clean list of package specs.',
          ta: 'Comments `#` & blank lines skip panni clean requirements list return panra function ezhudhunga.',
        },
        starter: 'def parse_requirements(raw: str) -> list[str]:\n    pass\n',
        solution: 'def parse_requirements(raw: str) -> list[str]:\n    out = []\n    for line in raw.splitlines():\n        s = line.strip()\n        if s and not s.startswith("#"):\n            out.append(s)\n    return out\n',
        visibleTests: 'assert parse_requirements("# core\\nfastapi==0.139.0\\n\\npydantic==2.10.5") == ["fastapi==0.139.0", "pydantic==2.10.5"]',
        hiddenTests: 'assert parse_requirements("  # only comments  \\n   ") == []',
        astRules: { required: ['FunctionDef', 'For'] },
      },
    },
    fsrsCard: {
      front: {
        en: 'How do you check if Python code is running inside a virtual environment?',
        ta: 'Python venv-kulla run aagudha nu eppadi check pannuvenga?',
      },
      back: {
        en: 'sys.prefix != sys.base_prefix returns True inside a virtual environment.',
        ta: 'sys.prefix != sys.base_prefix True thandha venv-kulla run aagudhu!',
      },
    },
    notYet: {
      altExplanation: {
        en: 'Think of venvs as private hotel rooms: you bring your own toiletries (packages), without changing the hotel plumbing (system Python).',
        ta: 'Venv unga thani room maadhiri: unga saman-a mattum vachikalam, hotel building-a change panna thevai illa.',
      },
    },
  },

  'p0-filesystem': {
    id: 'p0-filesystem',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Filesystem & Paths: Organizing Project Folders',
      ta: 'Filesystem & Paths — Folders Structure Create Panrathu',
    },
    estimatedMinutes: 20,
    kadaiTieIn: 'Scaffold Kadai directories (`src/`, `tests/`, `data/`) cleanly using absolute vs relative POSIX paths.',
    prerequisites: ['p0-terminal-basics'],
    tags: ['filesystem', 'mkdir', 'touch', 'paths', 'pathlib'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Create directories and files inside the HearthOS workspace terminal using `mkdir`, `touch`, and Python `pathlib.Path`.',
        ta: 'Workspace terminal-la `mkdir`, `touch` and `pathlib` use panni Kadai folders organize pannunga.',
      },
      initialSnippet: '$ mkdir -p kadai/src kadai/tests kadai/data\n$ touch kadai/src/__init__.py',
    },
    concept: {
      plain: {
        en: 'An absolute path starts from root `/` (`/workspace/kadai`), while a relative path resolves from your current directory (`src/cli.py`). Always prefer `pathlib.Path` over string concatenation so paths work reliably across OSes.',
        ta: 'Absolute path `/` la start aagum; relative path current folder-la irundhu pogum. String `/` join pannaama `pathlib.Path` use pannunga.',
      },
      analogy: {
        en: 'Absolute path = full postal address with PIN code. Relative path = "walk two doors down the street from where you stand".',
        ta: 'Absolute path na full home address; relative path na "inga irundhu rendu veedu thalli po" nu solradhu.',
      },
      tanglishCard: {
        en: 'mkdir -p creates nested folders in one step; pathlib.Path("/workspace") / "kadai" safely joins segments.',
        ta: '`mkdir -p` nested folders onna create pannum; Python-la `/` operator vachu Path join pannalam.',
      },
    },
    predictOutput: {
      snippet: 'from pathlib import PurePosixPath\np = PurePosixPath("/workspace/kadai/src/cli.py")\nprint(p.parent.name, p.suffix)',
      question: { en: 'What will `p.parent.name` and `p.suffix` print?', ta: '`p.parent.name` and `p.suffix` enna print pannum?' },
      options: [
        { en: 'src .py', ta: 'src .py' },
        { en: 'kadai cli', ta: 'kadai cli' },
        { en: 'cli.py .py', ta: 'cli.py .py' },
      ],
      answer: 0,
      feedback: {
        en: '`.parent` is `/workspace/kadai/src` whose `.name` is `src`, and `.suffix` is `.py`!',
        ta: '`.parent.name` parent folder name (`src`) tharum; `.suffix` file extension (`.py`) tharum.',
      },
    },
    workedExample: {
      title: { en: 'Scaffolding Kadai Folders in Python & CLI', ta: 'Kadai Folders Create Panrathu' },
      code: 'from pathlib import Path\nbase = Path("/workspace/kadai")\nfor sub in ["src", "tests", "data"]:\n    (base / sub).mkdir(parents=True, exist_ok=True)',
      steps: [
        { line: 2, explanation: { en: 'Create base Path object pointing to Kadai workspace.', ta: 'Kadai root Path create pannunga.' } },
        { line: 4, explanation: { en: '`parents=True, exist_ok=True` behaves just like `mkdir -p` without crashing if folders exist.', ta: 'Already folder irundhalum crash aagama safely create pannum.' } },
      ],
    },
    parsons: {
      prompt: { en: 'Arrange commands to scaffold Kadai folders and inspect hidden configs.', ta: 'Folders create panni inspect panna lines arrange pannunga.' },
      scrambledBlocks: [
        { id: 'f1', code: 'from pathlib import Path' },
        { id: 'f2', code: 'root = Path("/workspace/kadai")' },
        { id: 'f3', code: '(root / "tests").mkdir(parents=True, exist_ok=True)' },
      ],
      canonicalOrder: ['f1', 'f2', 'f3'],
    },
    gap: {
      prompt: { en: 'Complete safe nested directory creation in pathlib.', ta: 'Nested directory create panra flags fill pannunga.' },
      starterCode: 'Path("/tmp/kadai/logs").mkdir(___BLANK_1___=True, ___BLANK_2___=True)',
      solutionCode: 'Path("/tmp/kadai/logs").mkdir(parents=True, exist_ok=True)',
      blanks: [
        { id: 'b1', placeholder: 'create parent dirs', expected: 'parents' },
        { id: 'b2', placeholder: 'ignore if exists', expected: 'exist_ok' },
      ],
    },
    freeCode: {
      starter: 'from pathlib import PurePosixPath\n\ndef get_test_path(root: str, module_name: str) -> str:\n    pass\n',
      solution: 'from pathlib import PurePosixPath\n\ndef get_test_path(root: str, module_name: str) -> str:\n    return str(PurePosixPath(root) / "tests" / f"test_{module_name}.py")\n',
      hints: [
        { en: 'Use PurePosixPath(root) / "tests" / f"test_{module_name}.py".', ta: 'PurePosixPath `/` operator vachu path build pannunga.' },
      ],
      visibleTests: 'assert get_test_path("/workspace/kadai", "cart") == "/workspace/kadai/tests/test_cart.py"',
    },
    explainItBack: {
      prompt: { en: 'Why is `exist_ok=True` essential in deployment automation scripts?', ta: 'Deployment scripts-la `exist_ok=True` yen important?' },
      rubricModelAnswer: { en: 'It makes directory setup idempotent so re-running the script never crashes with FileExistsError.', ta: 'Script-a thirumba run pannalum `FileExistsError` varama idempotent-aa irukkum.' },
      keyPoints: [
        { en: 'Idempotency across repeated runs', ta: 'Repeated runs safe-aa irukkum' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: { en: 'Which flag makes `mkdir` create missing parent folders safely?', ta: 'Missing parent folders serthu create panna endha flag use aagum?' },
        snippet: 'mkdir ??? kadai/src/api',
        options: [
          { en: '-p', ta: '-p' },
          { en: '-r', ta: '-r' },
          { en: '-f', ta: '-f' },
        ],
        answer: 0,
        explanation: { en: '`mkdir -p` creates parent directories and stays silent if they already exist.', ta: '`mkdir -p` missing parent folders-ayum create pannidum.' },
      },
      codeChallenge: {
        prompt: { en: 'Write `list_python_files(paths: list[str]) -> list[str]` returning sorted `.py` filenames only.', ta: '`.py` files mattum sorted list-la return panra function ezhudhunga.' },
        starter: 'from pathlib import PurePosixPath\n\ndef list_python_files(paths: list[str]) -> list[str]:\n    pass\n',
        solution: 'from pathlib import PurePosixPath\n\ndef list_python_files(paths: list[str]) -> list[str]:\n    return sorted(PurePosixPath(p).name for p in paths if PurePosixPath(p).suffix == ".py")\n',
        visibleTests: 'assert list_python_files(["/a/cli.py", "/a/README.md", "/a/app.py"]) == ["app.py", "cli.py"]',
        hiddenTests: 'assert list_python_files(["/a/data.json"]) == []',
        astRules: { required: ['FunctionDef', 'ImportFrom:pathlib'] },
      },
    },
    fsrsCard: {
      front: { en: 'Why does `Path.mkdir(parents=True, exist_ok=True)` beat manual string checks?', ta: 'String check vida `exist_ok=True` yen better?' },
      back: { en: 'It avoids race conditions (TOCTOU) and makes folder creation atomic and idempotent.', ta: 'Race conditions thavirkkum and script idempotent-aa irukkum.' },
    },
    notYet: {
      altExplanation: { en: 'Think of `/` on a `Path` object as snapping Lego blocks into a clean POSIX address.', ta: 'Path `/` operator Lego blocks connect panra maadhiri clean path build pannum.' },
    },
  },

  'p0-linux-essentials': {
    id: 'p0-linux-essentials',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Linux Essentials: Pipes, grep & Permissions',
      ta: 'Linux Essentials — Logs Search & Permissions',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'Filter Kadai access logs with `grep` and pipes, and understand executable `chmod` modes.',
    prerequisites: ['p0-filesystem'],
    tags: ['linux', 'grep', 'pipe', 'chmod', 'stdout'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'When Kadai logs 50,000 lines per minute, engineers combine small Linux tools with pipes (`|`) to isolate errors in 1 second.',
        ta: '50,000 log lines-la irundhu exact error-a `|` pipe vachu 1 second-la filter pannalaam.',
      },
      initialSnippet: '$ cat kadai.log | grep "ERROR" | wc -l',
    },
    concept: {
      plain: {
        en: 'Unix philosophy chains focused filters with `|` (stdout of left feeds stdin of right). `grep` filters matching lines; `chmod +x script.sh` or `0o755` grants execute permission.',
        ta: 'Pipe `|` oru command output-a adutha command input-kku anuppum. `grep` pattern match panra lines mattum filter pannum.',
      },
      analogy: {
        en: 'An assembly line: Box 1 scans receipts, passes matching ones on a conveyor belt (`|`) to Box 2 which counts them (`wc -l`).',
        ta: 'Conveyor belt maadhiri: first machine filter pannum, pipe valiya next machine count pannum.',
      },
      tanglishCard: {
        en: '`grep` = search lines. `|` = pipe output forward. `chmod 600 .env` keeps secrets private to the owner!',
        ta: '`grep` = search; `|` = connect commands; `.env` secrets-ku `chmod 600` podunga.',
      },
    },
    predictOutput: {
      snippet: 'logs = ["INFO ok", "ERROR db", "INFO ok", "ERROR timeout"]\nprint(sum(1 for l in logs if "ERROR" in l))',
      question: { en: 'How many matching ERROR lines does the pipeline count?', ta: 'Pipeline ethana ERROR lines count pannum?' },
      options: [
        { en: '2', ta: '2' },
        { en: '4', ta: '4' },
        { en: '1', ta: '1' },
      ],
      answer: 0,
      feedback: { en: 'Only 2 lines contain `"ERROR"`, matching `grep ERROR | wc -l` returning 2.', ta: 'Rendu lines-la mattum `"ERROR"` irukku.' },
    },
    workedExample: {
      title: { en: 'Streaming Log Filter & Alert Counter', ta: 'Log Filter Pipeline in Python' },
      code: 'def count_log_level(lines: list[str], level: str) -> int:\n    matches = [ln for ln in lines if ln.startswith(level)]\n    return len(matches)',
      steps: [
        { line: 2, explanation: { en: 'Filter only lines matching the desired severity prefix (`ERROR`, `WARN`).', ta: 'Desired severity prefix match panra lines filter pannunga.' } },
      ],
    },
    parsons: {
      prompt: { en: 'Order the filter -> count pipeline cleanly.', ta: 'Filter panni count panra function order pannunga.' },
      scrambledBlocks: [
        { id: 'l1', code: 'def grep_errors(lines):' },
        { id: 'l2', code: '    hits = [l for l in lines if "ERROR" in l]' },
        { id: 'l3', code: '    return len(hits)' },
      ],
      canonicalOrder: ['l1', 'l2', 'l3'],
    },
    gap: {
      prompt: { en: 'Fill in the list comprehension filter and length call.', ta: 'List filter fill pannunga.' },
      starterCode: 'def count_errors(lines):\n    return ___BLANK_1___([l for l in lines ___BLANK_2___ "ERROR" in l])',
      solutionCode: 'def count_errors(lines):\n    return len([l for l in lines if "ERROR" in l])',
      blanks: [
        { id: 'b1', placeholder: 'count items', expected: 'len' },
        { id: 'b2', placeholder: 'filter keyword', expected: 'if' },
      ],
    },
    freeCode: {
      starter: 'def grep_lines(log_text: str, pattern: str) -> list[str]:\n    pass\n',
      solution: 'def grep_lines(log_text: str, pattern: str) -> list[str]:\n    return [ln for ln in log_text.splitlines() if pattern in ln]\n',
      hints: [
        { en: 'Split log_text with `.splitlines()` and keep lines where `pattern in ln`.', ta: '`.splitlines()` panni `if pattern in ln` filter pannunga.' },
      ],
      visibleTests: 'assert grep_lines("INFO boot\\nERROR 502\\nINFO ok", "ERROR") == ["ERROR 502"]',
    },
    explainItBack: {
      prompt: { en: 'Why do production servers store `.env` secrets with permission `600` (`rw-------`)?', ta: 'Server `.env` secrets file-ku yen `600` permission vaikiradhu?' },
      rubricModelAnswer: { en: '600 grants read/write ONLY to the file owner, blocking other OS users and web processes from reading API keys.', ta: 'Owner mattum read/write panna mudiyum; mathavanga API keys paaka mudiyadhu.' },
      keyPoints: [{ en: 'Least-privilege access control', ta: 'Owner-only least privilege access' }],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: { en: 'What does `|` do in `cat access.log | grep 500`?', ta: '`cat access.log | grep 500`-la `|` enna seiyyum?' },
        snippet: '$ cat access.log | grep 500',
        options: [
          { en: 'Pipes stdout of `cat` directly into stdin of `grep`', ta: '`cat` output-a `grep` input-ku anuppum' },
          { en: 'Runs both commands even if `cat` fails independently', ta: 'OR condition check pannum' },
        ],
        answer: 0,
        explanation: { en: 'A Unix pipe streams stdout from left command directly into stdin of right command.', ta: 'Left output stream right stdin-la direct-aa pogum.' },
      },
      codeChallenge: {
        prompt: { en: 'Implement `tail_n(log_text: str, n: int) -> list[str]` returning the last `n` non-empty lines.', ta: 'Last `n` log lines return panra `tail_n` function ezhudhunga.' },
        starter: 'def tail_n(log_text: str, n: int) -> list[str]:\n    pass\n',
        solution: 'def tail_n(log_text: str, n: int) -> list[str]:\n    if n <= 0:\n        return []\n    lines = [ln for ln in log_text.splitlines() if ln.strip()]\n    return lines[-n:]\n',
        visibleTests: 'assert tail_n("a\\nb\\nc\\nd", 2) == ["c", "d"]',
        hiddenTests: 'assert tail_n("a\\nb", 0) == []\nassert tail_n("x", 5) == ["x"]',
        astRules: { required: ['FunctionDef', 'Return'] },
      },
    },
    fsrsCard: {
      front: { en: 'What permissions does `chmod 600` set in octal?', ta: '`chmod 600` octal permissions enna?' },
      back: { en: 'Owner can read+write (4+2=6); group and others have zero permissions (0).', ta: 'Owner read/write (6); group/others zero access.' },
    },
    notYet: {
      altExplanation: { en: 'Think of `|` as a kitchen pass-through window: one chef chops logs, the next chef counts errors.', ta: 'Oru chef chop panna vegetables-a pass window valiya adutha chef cook panra maadhiri.' },
    },
  },

  'p0-git-branches': {
    id: 'p0-git-branches',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Git Branches & Merging: Safe Parallel Features',
      ta: 'Git Branches — Parallel-a Feature Build Panrathu',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'Build Kadai discount logic on `feat/discount` without destabilizing `main`, then merge cleanly.',
    prerequisites: ['p0-git-commits'],
    tags: ['git', 'branch', 'merge', 'checkout'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Watch branches diverge and merge cleanly in the explainer, then test `git checkout -b` in the sandbox terminal.',
        ta: 'Explainer-la branch split & merge paathutu `git checkout -b` run pannunga.',
      },
      initialSnippet: '$ git checkout -b feat/discount\n$ git commit -m "feat: 10% off coupon"',
    },
    concept: {
      plain: {
        en: 'A Git branch is a safe side-lane for working on a new feature without touching the live `main` code. Running `git checkout -b feat/discount` creates that branch and switches you onto it so you can test freely and merge later.',
        ta: 'Branch na live-la odra `main` code-a disturb pannaama, pudhu feature-a test panra oru safe side-lane! `git checkout -b feat/discount` potta pudhu branch open aagi adhukulla switch aagiduveenga — ellam ready aanadhum `main` kooda join (merge) panlam.',
      },
      analogy: {
        en: 'Like drafting a new menu in pencil on a duplicate sheet before pasting changes onto the printed restaurant menu.',
        ta: 'Original menu-va kedukkaama rough sheet-la pudhu dishes try panni confirm aana piragu main menu-la serkuradhu.',
      },
      tanglishCard: {
        en: 'Fast-forward merge happens when main had no new commits; 3-way merge combines two branches when both moved.',
        ta: 'Main branch maarala na Git pointer direct-aa munnadi move aagidum (fast-forward). Rendu branch-layum pudhu commits irundha, Git rendayum serthu oru merge commit create pannum!',
      },
      explainerId: 'git-commit-graph',
    },
    predictOutput: {
      snippet: '# main is at c1; feat branches from c1 to c2; main stays at c1\n# What happens on `git checkout main && git merge feat`?',
      question: { en: 'How does Git merge `feat` when `main` never diverged?', ta: '`main` diverge aagadha podhu merge eppadi nadakkum?' },
      options: [
        { en: 'Fast-forward: `main` pointer simply slides forward to c2', ta: 'Fast-forward: `main` pointer direct-aa c2-ku move aagum' },
        { en: 'Git deletes commit c2', ta: 'Git c2 delete pannidum' },
      ],
      answer: 0,
      feedback: { en: 'No divergence means Git just slides the `main` label forward (fast-forward)!', ta: 'Divergence illana pointer slide mattum pannum — adhuthan fast-forward.' },
    },
    workedExample: {
      title: { en: 'Feature Branch & Clean Merge', ta: 'Branch Create & Merge' },
      code: 'def fast_forward_needed(main_idx: int, feat_base_idx: int) -> bool:\n    return main_idx == feat_base_idx',
      steps: [
        { line: 2, explanation: { en: 'When `main` is still at the ancestor commit where the feature branched, fast-forward works.', ta: '`main` branch point-la irundha fast-forward clean-aa pogum.' } },
      ],
    },
    parsons: {
      prompt: { en: 'Arrange branch creation and clean merge.', ta: 'Branch create panni merge panra steps order pannunga.' },
      scrambledBlocks: [
        { id: 'gb1', code: 'git checkout -b feat/discount' },
        { id: 'gb2', code: 'git commit -m "add discount"' },
        { id: 'gb3', code: 'git checkout main && git merge feat/discount' },
      ],
      canonicalOrder: ['gb1', 'gb2', 'gb3'],
    },
    gap: {
      prompt: { en: 'Complete the branch creation flag and merge command.', ta: 'Branch flag & merge command fill pannunga.' },
      starterCode: 'git checkout ___BLANK_1___ feat/tax\ngit checkout main && git ___BLANK_2___ feat/tax',
      solutionCode: 'git checkout -b feat/tax\ngit checkout main && git merge feat/tax',
      blanks: [
        { id: 'b1', placeholder: 'create new branch flag', expected: '-b' },
        { id: 'b2', placeholder: 'combine branch verb', expected: 'merge' },
      ],
    },
    freeCode: {
      starter: 'def merge_configs(base: dict, feature: dict) -> dict:\n    # Return combined dict with feature keys overriding base WITHOUT mutating base\n    pass\n',
      solution: 'def merge_configs(base: dict, feature: dict) -> dict:\n    return {**base, **feature}\n',
      hints: [{ en: 'Use dict unpacking `{**base, **feature}` or `base | feature`.', ta: '`{**base, **feature}` return pannunga.' }],
      visibleTests: 'b = {"tax": 0.05}\nassert merge_configs(b, {"promo": True}) == {"tax": 0.05, "promo": True}\nassert b == {"tax": 0.05}',
    },
    explainItBack: {
      prompt: { en: 'Why is a Git branch near-instantaneous to create even in massive repos?', ta: 'Periya repo-la kooda Git branch create panradhu seconds-la yen mudiyudhu?' },
      rubricModelAnswer: { en: 'Branches are lightweight pointers to a commit hash, not full folder copies.', ta: 'Branch na folder copy illa — commit hash pointer mattum thaan!' },
      keyPoints: [{ en: 'Pointer vs full directory duplication', ta: 'Pointer file vs full copy' }],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: { en: 'Which command creates AND switches to `feat/tax` in one step?', ta: 'Orey command-la branch create panni switch panna edhu?' },
        snippet: 'git ??? feat/tax',
        options: [
          { en: 'checkout -b (or switch -c)', ta: 'checkout -b (or switch -c)' },
          { en: 'commit -b', ta: 'commit -b' },
        ],
        answer: 0,
        explanation: { en: '`git checkout -b` (or modern `git switch -c`) creates the branch and updates HEAD.', ta: '`git checkout -b` pudhu branch create panni switch pannum.' },
      },
      codeChallenge: {
        prompt: { en: 'Write `three_way_merge(base: dict, ours: dict, theirs: dict) -> dict` raising ValueError on conflicting keys.', ta: 'Conflict illana 3-way merge, conflict irundha ValueError raise pannunga.' },
        starter: 'def three_way_merge(base: dict, ours: dict, theirs: dict) -> dict:\n    pass\n',
        solution: 'def three_way_merge(base: dict, ours: dict, theirs: dict) -> dict:\n    merged = dict(base)\n    all_keys = set(ours) | set(theirs)\n    for k in all_keys:\n        o_changed = k in ours and ours[k] != base.get(k)\n        t_changed = k in theirs and theirs[k] != base.get(k)\n        if o_changed and t_changed and ours[k] != theirs[k]:\n            raise ValueError(f"Conflict on {k}")\n        if t_changed:\n            merged[k] = theirs[k]\n        elif k in ours:\n            merged[k] = ours[k]\n    return merged\n',
        visibleTests: 'assert three_way_merge({"a": 1, "b": 2}, {"a": 9, "b": 2}, {"a": 1, "b": 8}) == {"a": 9, "b": 8}',
        hiddenTests: 'try:\n    three_way_merge({"a": 1}, {"a": 2}, {"a": 3})\n    assert False\nexcept ValueError:\n    pass',
        astRules: { required: ['FunctionDef', 'Raise'] },
      },
    },
    fsrsCard: {
      front: { en: 'What is `HEAD` in Git?', ta: 'Git-la `HEAD` na enna?' },
      back: { en: 'A pointer indicating the currently checked-out branch (or commit SHA if detached).', ta: 'Currently active branch or commit-a kaattura pointer.' },
    },
    notYet: {
      altExplanation: { en: 'A branch is a sticky note attached to a commit ID; creating a branch just writes a new sticky note.', ta: 'Branch oru sticky note maadhiri — commit ID mela label podradhu mattum thaan.' },
    },
  },

  'p0-git-rebase': {
    id: 'p0-git-rebase',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Git Rebase & Clean Linear History',
      ta: 'Git Rebase — Clean Commit History Vachikkaradhu',
    },
    estimatedMinutes: 30,
    kadaiTieIn: 'Replay your Kadai feature commits onto the latest `main` before opening a team PR.',
    prerequisites: ['p0-git-branches'],
    tags: ['git', 'rebase', 'squash', 'history'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'See how `git rebase main` moves your feature branch onto the tip of `main` without noisy merge bubbles.',
        ta: '`git rebase main` epdi feature commits-a latest `main` mela replay pannuthu nu paarunga.',
      },
      initialSnippet: '$ git checkout feat/ui\n$ git rebase main',
    },
    concept: {
      plain: {
        en: 'Rebase takes commits unique to your branch and replays them one-by-one onto a new base commit (producing fresh commit SHAs). Golden rule: NEVER rebase commits already pushed to a shared `main` branch!',
        ta: 'Rebase unga feature commits-a pudhu `main` base mela replay pannum. Shared `main` branch-a eppovum rebase pannaadhinga!',
      },
      analogy: {
        en: 'Picking up your bookmark from Chapter 3 and re-applying your margin notes onto the revised Chapter 4 edition.',
        ta: 'Pazhaya book-la irundha notes-a pudhu revised edition pages-la clean-aa maathi ezhudhuradhu.',
      },
      tanglishCard: {
        en: 'Merge preserves every parallel timestamp; Rebase tells a crisp step-by-step story for code reviewers.',
        ta: 'Rebase PR reviewer-ku clean story kaattum; aana already shared public branch rebase pannaadhinga.',
      },
      explainerId: 'git-rebase-visual',
    },
    predictOutput: {
      snippet: '# Before rebase: main has [c1, c2], feat has [c1, f1]\n# After `git rebase main` on feat:',
      question: { en: 'Does `f1` keep the exact same SHA hash after rebase?', ta: 'Rebase pannadhuku appuram `f1` commit SHA same-aa irukkuma?' },
      options: [
        { en: 'No — replaying onto new parent `c2` computes a new commit SHA', ta: 'Illa — parent maarunadhala pudhu SHA hash generate aagum' },
        { en: 'Yes — SHA hashes never depend on parent commits', ta: 'Aamam — SHA maaradhu' },
      ],
      answer: 0,
      feedback: { en: 'Every commit SHA hashes its tree AND parent SHA, so changing parent creates a brand-new commit SHA!', ta: 'Parent SHA hash kulla serndhu irukkum — so pudhu commit SHA create aagum.' },
    },
    workedExample: {
      title: { en: 'Simulating Linear Rebase Order', ta: 'Rebase Commit Order Simulation' },
      code: 'def rebase_commits(main_log: list[str], feat_only: list[str]) -> list[str]:\n    return main_log + [f"{c}\'" for c in feat_only]',
      steps: [
        { line: 2, explanation: { en: 'Latest main commits stay anchored, while feature commits replay cleanly on top with new IDs.', ta: 'Latest main commits apdiye irukka, feature commits mela replay aagum.' } },
      ],
    },
    parsons: {
      prompt: { en: 'Order steps to sync and rebase a local feature branch.', ta: 'Feature branch rebase panna steps order pannunga.' },
      scrambledBlocks: [
        { id: 'r1', code: 'git fetch origin' },
        { id: 'r2', code: 'git checkout feat/api' },
        { id: 'r3', code: 'git rebase origin/main' },
      ],
      canonicalOrder: ['r1', 'r2', 'r3'],
    },
    gap: {
      prompt: { en: 'Fill in the rebase command and safety rule flag.', ta: 'Rebase & force-with-lease fill pannunga.' },
      starterCode: 'git ___BLANK_1___ main\ngit push ___BLANK_2___',
      solutionCode: 'git rebase main\ngit push --force-with-lease',
      blanks: [
        { id: 'b1', placeholder: 'replay onto base', expected: 'rebase' },
        { id: 'b2', placeholder: 'safe force flag', expected: '--force-with-lease' },
      ],
    },
    freeCode: {
      starter: 'def replay_onto_main(main_commits: list[str], branch_commits: list[str]) -> list[str]:\n    # Keep branch commits NOT already in main_commits, appended after main_commits\n    pass\n',
      solution: 'def replay_onto_main(main_commits: list[str], branch_commits: list[str]) -> list[str]:\n    seen = set(main_commits)\n    replayed = [c for c in branch_commits if c not in seen]\n    return main_commits + replayed\n',
      hints: [{ en: 'Filter branch_commits using `set(main_commits)` then concatenate.', ta: '`set(main_commits)` vachu common base skip panni concat pannunga.' }],
      visibleTests: 'assert replay_onto_main(["c1", "c2"], ["c1", "f1", "f2"]) == ["c1", "c2", "f1", "f2"]',
    },
    explainItBack: {
      prompt: { en: 'Explain the Golden Rule of Rebasing in your own words.', ta: 'Rebase Golden Rule yen shared branches-ku apply aagudhu?' },
      rubricModelAnswer: { en: 'Rebasing rewrites commit hashes; doing so on a shared branch forces teammates histories to diverge painfully.', ta: 'Rebase history rewrite pannum; shared branch-la panna teammates sync break aagidum.' },
      keyPoints: [{ en: 'Rewrites commit SHAs -> avoid on shared public branches', ta: 'SHA rewrite pannum -> shared branch-la panna koodadhu' }],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: { en: 'Why use `--force-with-lease` instead of `--force` after rebasing your own PR branch?', ta: 'Rebase panni push pannumbodhu `--force` vida `--force-with-lease` yen safe?' },
        snippet: 'git push --force-with-lease',
        options: [
          { en: 'It aborts if a teammate pushed new commits you haven\'t fetched yet', ta: 'Teammate pudhu commit push panni irundha overwrite pannaama stop pannidum' },
          { en: 'It skips running tests in GitHub Actions', ta: 'Tests skip pannum' },
        ],
        answer: 0,
        explanation: { en: '`--force-with-lease` verifies remote HEAD matches your last fetch before updating.', ta: 'Remote-la unga expected commit irundha mattum push aagum.' },
      },
      codeChallenge: {
        prompt: { en: 'Write `squash_messages(commits: list[str]) -> str` combining non-empty commit lines cleanly.', ta: 'Multi-commit messages-a single squash summary-aa join panra function ezhudhunga.' },
        starter: 'def squash_messages(commits: list[str]) -> str:\n    pass\n',
        solution: 'def squash_messages(commits: list[str]) -> str:\n    cleaned = [c.strip() for c in commits if c.strip()]\n    return " | ".join(cleaned)\n',
        visibleTests: 'assert squash_messages(["wip", " fix typo ", ""]) == "wip | fix typo"',
        hiddenTests: 'assert squash_messages(["   "]) == ""',
        astRules: { required: ['FunctionDef', 'Return'] },
      },
    },
    fsrsCard: {
      front: { en: 'When should you NEVER run `git rebase`?', ta: 'Eppovum `git rebase` panna koodaadha scenario enna?' },
      back: { en: 'On commits already pushed to a shared branch (`main` / shared team branches).', ta: 'Teammates kooda share panna `main` or public branches mela.' },
    },
    notYet: {
      altExplanation: { en: 'Think of rebase as unplugging your branch tree and replanting it at the top of `main`.', ta: 'Unga branch tree-a pudhu `main` root-la maathi nadra maadhiri.' },
    },
  },

  'p0-traceback-reading': {
    id: 'p0-traceback-reading',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'Calm Traceback Reading: Bottom-to-Top Investigation',
      ta: 'Calm Traceback Reading — Bayapadaama Error Padikaradhu',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'Read a production Kadai stack trace calmly bottom-to-top to spot the exact failing file, line, and exception.',
    prerequisites: ['p0-venvs'],
    tags: ['traceback', 'error', 'stack-trace', 'exception'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Step through how Python unwinds frames into a Traceback and learn why the bottom line always holds the answer.',
        ta: 'Python traceback bottom line-la irundhu mela eppadi padikanum nu explainer-la paarunga.',
      },
      initialSnippet: 'Traceback (most recent call last):\n  File "kadai.py", line 12, in checkout\n    return prices[sku]\nKeyError: \'cardamom\'',
    },
    concept: {
      plain: {
        en: 'Never panic when you see a long Traceback error! Python prints errors with the "most recent call LAST" — meaning the VERY BOTTOM line tells you the exact error name (`KeyError`, `ValueError`), and the lines right above it show your file name and line number.',
        ta: 'Long error message paarthu bayapadaadhinga! Traceback-la KADAISI (bottom) line-la thaan exact enna error (`KeyError`, `ValueError`) nu irukkum. Adhukku mela irukra lines endha file, endha line number-la crash aachu nu kaattum.',
      },
      analogy: {
        en: 'Like detective footprints leading to the crime scene: the last footprint (`bottom line`) is where the glass actually shattered.',
        ta: 'Detective footprints maadhiri — last footprint enga mudiyudho anga dhaan accident nadandhuchu, so bottom-la irundhu mela padinga!',
      },
      tanglishCard: {
        en: 'Rule of Thumb: Read Bottom Line FIRST (`ZeroDivisionError`), then scan upward until you hit YOUR file (`kadai/`).',
        ta: 'Easy Shortcut: Modhalla KIZHA kadaisi line padinga (adhu enna error nu sollum), apram mela paarthu unga own file name + line number enga irukku nu kandupidinga!',
      },
      explainerId: 'traceback-anatomy',
    },
    predictOutput: {
      snippet: 'def a(): return b()\ndef b(): return 10 / 0\na()',
      question: { en: 'Which function appears LAST (bottom frame) in the traceback?', ta: 'Traceback-la kadaisi frame-aa endha function varum?' },
      options: [
        { en: '`b` (where `10 / 0` actually executed)', ta: '`b` (`10 / 0` nadandha idam)' },
        { en: '`a` (where execution started)', ta: '`a` (call start panna idam)' },
      ],
      answer: 0,
      feedback: { en: '"Most recent call last" places the deepest failing frame (`b`) right above the exception line!', ta: 'Deepest failing function `b` thaan bottom-la varum.' },
    },
    workedExample: {
      title: { en: 'Parsing Exception & Line from Traceback Text', ta: 'Traceback Extract Panrathu' },
      code: 'def extract_error_line(tb: str) -> str:\n    lines = [l.strip() for l in tb.splitlines() if l.strip()]\n    return lines[-1] if lines else ""',
      steps: [
        { line: 3, explanation: { en: 'The final non-empty line in a Python traceback always contains `<ErrorType>: <message>`.', ta: 'Last non-empty line eppovume ErrorType & message tharum.' } },
      ],
    },
    parsons: {
      prompt: { en: 'Assemble the helper to read the exception summary cleanly from a traceback.', ta: 'Traceback bottom line extract panra helper assemble pannunga.' },
      scrambledBlocks: [
        { id: 'tb1', code: 'def parse_bottom_error(tb: str) -> tuple[str, str]:' },
        { id: 'tb2', code: '    last = tb.strip().splitlines()[-1]' },
        { id: 'tb3', code: '    kind, _, msg = last.partition(": ")' },
        { id: 'tb4', code: '    return kind.strip(), msg.strip()' },
      ],
      canonicalOrder: ['tb1', 'tb2', 'tb3', 'tb4'],
    },
    gap: {
      prompt: { en: 'Extract the final line and split on `": "` safely.', ta: 'Bottom line split panra parts fill pannunga.' },
      starterCode: 'last_line = tb.strip().splitlines()[___BLANK_1___]\nerror_type, _, msg = last_line.___BLANK_2___(": ")',
      solutionCode: 'last_line = tb.strip().splitlines()[-1]\nerror_type, _, msg = last_line.partition(": ")',
      blanks: [
        { id: 'b1', placeholder: 'last index', expected: '-1' },
        { id: 'b2', placeholder: 'safe 3-part split', expected: 'partition' },
      ],
    },
    freeCode: {
      starter: 'def summarize_traceback(tb: str) -> dict:\n    # Return {"error_type": str, "line": int | None}\n    pass\n',
      solution: 'import re\n\ndef summarize_traceback(tb: str) -> dict:\n    lines = [l.strip() for l in tb.splitlines() if l.strip()]\n    last = lines[-1] if lines else ""\n    err_type = last.split(":", 1)[0].strip()\n    matches = re.findall(r"line (\\d+)", tb)\n    line_no = int(matches[-1]) if matches else None\n    return {"error_type": err_type, "line": line_no}\n',
      hints: [
        { en: 'Last line split at `":"` gives the error class; `re.findall(r"line (\\d+)", tb)` finds line numbers.', ta: 'Last line-la error class edukalam; `line (\\d+)` pattern last line number tharum.' },
      ],
      visibleTests: 'sample = "Traceback (most recent call last):\\n  File \\"app.py\\", line 42, in run\\nKeyError: \'tea\'"\nassert summarize_traceback(sample) == {"error_type": "KeyError", "line": 42}',
    },
    explainItBack: {
      prompt: { en: 'Why does Python say "Traceback (most recent call last)" instead of first?', ta: 'Python yen "most recent call last" order-la traceback kaattuthu?' },
      rubricModelAnswer: { en: 'Putting the deepest frame at the bottom keeps the exact failure point and error message immediately visible in your terminal without scrolling up.', ta: 'Scroll pannaama terminal bottom-la exact crash point & message udaney paaka mudiyum.' },
      keyPoints: [{ en: 'Crash site stays nearest to the prompt bottom', ta: 'Exact crash site bottom-la udaney theriyum' }],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: { en: 'Your traceback shows 15 frames inside FastAPI/Starlette and 2 inside `kadai/app.py`. Where do you inspect FIRST?', ta: '15 framework frames & 2 `kadai/app.py` frames irundha modhalla edha paapenga?' },
        snippet: 'File "starlette/routing.py" ... File "kadai/app.py", line 27 ... KeyError: "rice"',
        options: [
          { en: 'Bottom exception message + the lowest frame inside `kadai/app.py`', ta: 'Bottom exception line + `kadai/app.py`-oda lowest frame' },
          { en: 'First line inside `starlette/routing.py`', ta: '`starlette/routing.py` top line' },
        ],
        answer: 0,
        explanation: { en: 'Skip framework plumbing first — inspect your own lowest frame + the exception message at the bottom.', ta: 'Framework files skip panni unga own `kadai/app.py` line + bottom exception paakanum.' },
      },
      codeChallenge: {
        prompt: { en: 'Implement `extract_user_frame(tb: str, project_dir: str) -> str | None` returning the last `File "..."` line belonging to `project_dir`.', ta: '`project_dir`-kku belong panra last File frame line-a kandupudikira function ezhudhunga.' },
        starter: 'def extract_user_frame(tb: str, project_dir: str) -> str | None:\n    pass\n',
        solution: 'def extract_user_frame(tb: str, project_dir: str) -> str | None:\n    hits = [ln.strip() for ln in tb.splitlines() if "File " in ln and project_dir in ln]\n    return hits[-1] if hits else None\n',
        visibleTests: 'sample = "  File \\"/lib/starlette.py\\", line 9\\n  File \\"/workspace/kadai/app.py\\", line 14, in pay\\nValueError: bad"\nassert "app.py" in extract_user_frame(sample, "kadai/")',
        hiddenTests: 'assert extract_user_frame("ValueError: x", "kadai/") is None',
        astRules: { required: ['FunctionDef', 'Return'] },
      },
    },
    fsrsCard: {
      front: { en: 'What direction should you read a Python traceback?', ta: 'Python traceback endha direction-la padikanum?' },
      back: { en: 'Bottom-to-top: error type/message on the last line, then deepest frame in your codebase.', ta: 'Bottom-to-top: last line error type, apram unga codebase frame.' },
    },
    notYet: {
      altExplanation: { en: 'Ignore scary internal library paths on your first pass—look straight at the last line, then find your own filename above it.', ta: 'Library lines paathu bayapadaama last line padinga, apram unga file name paarunga.' },
    },
  },

  'p0-pdb-debugging': {
    id: 'p0-pdb-debugging',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: 'pdb Debugging: Stepping & Inspecting Live State',
      ta: 'pdb Debugging — Code-a Pause Panni Variables Check Panrathu',
    },
    estimatedMinutes: 25,
    kadaiTieIn: 'Drop `breakpoint()`, step line-by-line with `n`/`s`, print values (`p total`), and fix a silent Kadai rounding bug.',
    prerequisites: ['p0-traceback-reading'],
    tags: ['pdb', 'breakpoint', 'step', 'next', 'debugging'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Stop scattering 20 `print()` statements everywhere. Learn `breakpoint()`, `n` (next), `s` (step into), `p` (print), and `c` (continue).',
        ta: 'Engayum `print()` podaama `breakpoint()` vachu exact state check panradha kaththukonga.',
      },
      initialSnippet: 'def apply_tax(paise):\n    breakpoint()  # pdb: n (next), p paise, c (continue)\n    return int(paise * 1.05)',
    },
    concept: {
      plain: {
        en: 'Python\'s built-in `breakpoint()` pauses execution and opens `pdb`: `n` executes the next line in the current function, `s` steps INTO a function call, `p expr` evaluates any expression live, and `c` resumes execution.',
        ta: '`breakpoint()` code-a pause pannum. `n` = next line, `s` = function ulla po, `p var` = value kaattu, `c` = continue run.',
      },
      analogy: {
        en: 'Like pausing a cricket replay frame-by-frame to check whether the bat touched the ball before the ball reached the keeper.',
        ta: 'Cricket third-umpire frame-by-frame pause panni replay paakura maadhiri.',
      },
      tanglishCard: {
        en: '`n` steps OVER helper functions; `s` steps INSIDE helper functions; `l` lists lines around the pause point.',
        ta: '`n` line step over pannum; `s` helper function kulla erangum; `c` run resume pannum.',
      },
    },
    predictOutput: {
      snippet: '# Paused at line: total = calculate_bill(cart)\n# You want to inspect variables INSIDE calculate_bill(). Press `n` or `s`?',
      question: { en: 'Which pdb command enters `calculate_bill()` instead of jumping over it?', ta: '`calculate_bill()` ulla poga endha pdb command adikanum?' },
      options: [
        { en: '`s` (step into)', ta: '`s` (step into)' },
        { en: '`n` (next / step over)', ta: '`n` (step over)' },
      ],
      answer: 0,
      feedback: { en: '`s` (step) enters called Python functions; `n` runs the entire call on one step.', ta: '`s` helper function ulla pogum; `n` call mudichutu adutha line pogum.' },
    },
    workedExample: {
      title: { en: 'Finding a Silent Logic Defect with pdb Checkpoints', ta: 'Silent Logic Defect Fix Panrathu' },
      code: 'def net_paise(gross: int, discount_pct: int) -> int:\n    # Bug found via `p discount`: integer division dropped fraction!\n    discount = round(gross * (discount_pct / 100))\n    return gross - discount',
      steps: [
        { line: 3, explanation: { en: 'Inspecting `p discount` in pdb reveals when `%` math truncates silently.', ta: '`p discount` check panna calculation enga thappaachunu theriyum.' } },
      ],
    },
    parsons: {
      prompt: { en: 'Order the safe tax + discount calculation for Kadai.', ta: 'Clean discount logic steps order pannunga.' },
      scrambledBlocks: [
        { id: 'pdb1', code: 'def compute_net(gross: int, discount_pct: int) -> int:' },
        { id: 'pdb2', code: '    if not (0 <= discount_pct <= 100): raise ValueError("Invalid %")' },
        { id: 'pdb3', code: '    return gross - round(gross * discount_pct / 100)' },
      ],
      canonicalOrder: ['pdb1', 'pdb2', 'pdb3'],
    },
    gap: {
      prompt: { en: 'Complete the pdb built-in hook call.', ta: 'Missing function call fill pannunga.' },
      starterCode: 'def trigger_debug():\n    ___BLANK_1___()  # built-in Python 3.7+ debugger hook',
      solutionCode: 'def trigger_debug():\n    breakpoint()  # built-in Python 3.7+ debugger hook',
      blanks: [{ id: 'b1', placeholder: 'built-in debugger call', expected: 'breakpoint' }],
    },
    freeCode: {
      starter: 'def discounted_total(price: int, coupon_pct: int) -> int:\n    # Buggy: floor division // 100 drops paise unfairly or miscomputes!\n    discount = (price // 100) * coupon_pct\n    return price - discount\n',
      solution: 'def discounted_total(price: int, coupon_pct: int) -> int:\n    discount = round((price * coupon_pct) / 100)\n    return price - discount\n',
      hints: [
        { en: 'Multiply `price * coupon_pct` BEFORE dividing by `100` so small prices like `50` aren\'t truncated to `0`!', ta: 'Modhalla `price * coupon_pct` multiply panni apram `/ 100` pottu `round()` pannunga.' },
      ],
      visibleTests: 'assert discounted_total(50, 10) == 45\nassert discounted_total(200, 15) == 170',
    },
    explainItBack: {
      prompt: { en: 'When is `pdb` strictly superior to adding `print()` calls?', ta: '`print()` vida `pdb` eppo romba useful?' },
      rubricModelAnswer: { en: 'pdb lets you interactively evaluate arbitrary expressions (`p obj.__dict__`) and step into libraries without editing/re-running source repeatedly.', ta: 'Code thirumba thirumba edit pannaama live pause-la endha expression venalum inspect pannalaam.' },
      keyPoints: [{ en: 'Interactive inspection without repeated edit-run cycles', ta: 'Live inspection without repeated edits' }],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: { en: 'You finished inspecting variables at a `breakpoint()` and want the script to resume normally until finish. Which key?', ta: 'Debug mudichutu normal-aa run resume panna endha command?' },
        snippet: '(Pdb) ???',
        options: [
          { en: 'c (continue)', ta: 'c (continue)' },
          { en: 'q (quit / crash with BdbQuit)', ta: 'q (quit)' },
        ],
        answer: 0,
        explanation: { en: '`c` continues normal execution; `q` aborts immediately by raising `BdbQuit`.', ta: '`c` continue pannum; `q` program-a stop pannidum.' },
      },
      codeChallenge: {
        prompt: { en: 'Fix the buggy tax calculator (`gst_total(items: list[tuple[int, int]]) -> int`) where qty was ignored in the loop.', ta: 'Qty ignore aana buggy loop-a repair pannunga (`price * qty`).' },
        starter: 'def gst_total(items: list[tuple[int, int]]) -> int:\n    # Each tuple is (unit_price, qty). Fix subtotal + 5% rounded tax!\n    subtotal = 0\n    for price, qty in items:\n        subtotal += price\n    return round(subtotal * 1.05)\n',
        solution: 'def gst_total(items: list[tuple[int, int]]) -> int:\n    subtotal = 0\n    for price, qty in items:\n        subtotal += price * qty\n    return round(subtotal * 1.05)\n',
        visibleTests: 'assert gst_total([(100, 2)]) == 210\nassert gst_total([(40, 5)]) == 210',
        hiddenTests: 'assert gst_total([]) == 0\nassert gst_total([(60, 1), (40, 1)]) == 105',
        astRules: { required: ['FunctionDef', 'For'] },
      },
    },
    fsrsCard: {
      front: { en: 'Difference between `n` and `s` in Python `pdb`?', ta: 'pdb-la `n` vs `s` difference enna?' },
      back: { en: '`n` steps OVER function calls; `s` steps INTO function calls.', ta: '`n` step over pannum; `s` function ulla pogum.' },
    },
    notYet: {
      altExplanation: { en: 'Remember `N` = Next line (stay at same depth); `S` = Submerge into the function call.', ta: '`n` adhe level-la next line; `s` submerge aagi function kulla.' },
    },
  },

  'p0-boss-merge-conflict': {
    id: 'p0-boss-merge-conflict',
    phase: 'P0',
    track: 'campaign',
    title: {
      en: '⚔️ Boss: The Merge Conflict Lockout',
      ta: '⚔️ Boss: Merge Conflict Lockout — Repo Rescue',
    },
    estimatedMinutes: 35,
    kadaiTieIn: 'Priya and Karthik both modified `kadai/config.py`. Resolve every conflict marker cleanly in Python & Git to unlock shipping.',
    prerequisites: ['p0-git-rebase', 'p0-pdb-debugging'],
    tags: ['boss', 'git', 'merge-conflict', 'resolution'],
    playFirstHook: {
      engine: 'interactive-preview',
      prompt: {
        en: 'Trigger a real merge conflict in the Git sandbox below (`Simulate Merge Conflict`), pick the right resolution, stage, and commit!',
        ta: 'Git sandbox-la `Simulate Merge Conflict` click panni conflict resolve panni commit pannunga!',
      },
      initialSnippet: '<<<<<<< HEAD\nTAX_RATE = 0.05\n=======\nMAX_RETRIES = 3\n>>>>>>> feat/resilience',
    },
    concept: {
      plain: {
        en: 'Git pauses a merge whenever two branches modified the exact same lines differently. Between `<<<<<<< HEAD` and `=======` is YOUR current branch; between `=======` and `>>>>>>>` is INCOMING. Remove all three marker lines, keep the right code, `git add`, then `git commit`.',
        ta: '`<<<<<<< HEAD` to `=======` unga code; `=======` to `>>>>>>>` teammate code. Marker lines delete panni clean code vachitu `git add` + `git commit` pannunga.',
      },
      analogy: {
        en: 'Two editors suggested competing edits on paragraph 2 of a menu. You read both, combine the valid items, erase the red ink brackets, and publish.',
        ta: 'Rendu editors oru paragraph-la maatham sonnanga; rendayum padichu best version vachu red marks azhikuradhu.',
      },
      tanglishCard: {
        en: 'NEVER commit unresolved `<<<<<<<` markers — Python immediately crashes with `SyntaxError`!',
        ta: '`<<<<<<<` markers appadiye commit panna Python `SyntaxError` pottu server-a stop pannidum!',
      },
      explainerId: 'git-commit-graph',
    },
    predictOutput: {
      snippet: '# File contains:\n# <<<<<<< HEAD\n# tax = 0.05\n# =======\n# tax = 0.12\n# >>>>>>> feat',
      question: { en: 'What happens if you run `python config.py` before resolving those markers?', ta: 'Conflict markers remove pannaama `python config.py` run panna enna aagum?' },
      options: [
        { en: '`SyntaxError`: `<<` markers are invalid Python syntax', ta: '`SyntaxError` vandhu Python crash aagum' },
        { en: 'Python automatically picks the higher tax', ta: 'Python auto-pick pannum' },
      ],
      answer: 0,
      feedback: { en: 'Unresolved conflict markers break Python parsing immediately with SyntaxError.', ta: 'Git markers Python-ku syntax error thaan!' },
    },
    workedExample: {
      title: { en: 'Parsing & Merging Conflicting Config Lines', ta: 'Config Conflict Clean-up' },
      code: 'def strip_markers(text: str) -> list[str]:\n    return [l for l in text.splitlines() if not l.startswith(("<<<<<<<", "=======", ">>>>>>>"))]',
      steps: [
        { line: 2, explanation: { en: 'Filter out all three git marker prefixes while retaining valid config assignments.', ta: 'Three marker lines-a neekitu config lines mattum retain pannunga.' } },
      ],
    },
    parsons: {
      prompt: { en: 'Assemble the exact git recovery flow after resolving conflict markers in an editor.', ta: 'Conflict clean pannadhuku apram git rescue steps order pannunga.' },
      scrambledBlocks: [
        { id: 'mc1', code: 'git add kadai/config.py' },
        { id: 'mc2', code: 'git status' },
        { id: 'mc3', code: 'git commit -m "chore: resolve config conflict"' },
      ],
      canonicalOrder: ['mc1', 'mc2', 'mc3'],
    },
    gap: {
      prompt: { en: 'Complete the helper that detects unresolved conflict markers in CI.', ta: 'CI conflict detector blanks fill pannunga.' },
      starterCode: 'def has_conflicts(src: str) -> bool:\n    return "___BLANK_1___" in src or "___BLANK_2___" in src',
      solutionCode: 'def has_conflicts(src: str) -> bool:\n    return "<<<<<<<" in src or ">>>>>>>" in src',
      blanks: [
        { id: 'b1', placeholder: 'start marker', expected: '<<<<<<<' },
        { id: 'b2', placeholder: 'end marker', expected: '>>>>>>>' },
      ],
    },
    freeCode: {
      starter: 'def merge_non_conflicting(raw_text: str) -> dict[str, str]:\n    # Parse key=value lines skipping <<<<<<<, =======, >>>>>>> markers\n    pass\n',
      solution: 'def merge_non_conflicting(raw_text: str) -> dict[str, str]:\n    out: dict[str, str] = {}\n    for line in raw_text.splitlines():\n        s = line.strip()\n        if not s or s.startswith(("<<<<<<<", "=======", ">>>>>>>")):\n            continue\n        if "=" in s:\n            k, v = s.split("=", 1)\n            out[k.strip()] = v.strip()\n    return out\n',
      hints: [
        { en: 'Skip lines starting with `"<<<<<<<"`, `"======="`, or `">>>>>>>"`.', ta: 'Conflict marker prefixes start aana line skip pannunga.' },
      ],
      visibleTests: 's = "<<<<<<< HEAD\\nMODE=prod\\n=======\\nPORT=8000\\n>>>>>>> feat"\nassert merge_non_conflicting(s) == {"MODE": "prod", "PORT": "8000"}',
    },
    explainItBack: {
      prompt: { en: 'Explain what each of the 3 git merge markers (`<<<<<<<`, `=======`, `>>>>>>>`) represents.', ta: 'Moonu git conflict markers edha kaattuthu nu explain pannunga.' },
      rubricModelAnswer: { en: '`<<<<<<<` starts HEAD (current branch), `=======` separates the two versions, and `>>>>>>>` ends the incoming merged branch.', ta: '`<<<<<<<` current branch, `=======` separator, `>>>>>>>` incoming branch end.' },
      keyPoints: [
        { en: 'Current HEAD vs separator vs incoming branch', ta: 'Current vs separator vs incoming' },
      ],
    },
    masteryCheck: {
      passMark: 0.85,
      challenge: {
        prompt: { en: 'After removing conflict markers in `kadai.py`, `git commit` refuses because the file is unmerged. What did you forget?', ta: 'Conflict markers edit panniyum `git commit` work aagala — enna miss pannenga?' },
        snippet: 'U  kadai.py\nerror: Committing is not possible because you have unmerged files.',
        options: [
          { en: 'Run `git add kadai.py` to mark the conflict as resolved in the index', ta: '`git add kadai.py` run panni resolved nu mark panna marandhuteenga' },
          { en: 'Run `git rebase --abort`', ta: 'Rebase abort pannanum' },
        ],
        answer: 0,
        explanation: { en: 'Git tracks conflict resolution when you explicitly stage the resolved file via `git add`.', ta: 'Resolved file-a `git add` panna thaan commit panna mudiyum.' },
      },
      codeChallenge: {
        prompt: { en: 'Write `resolve_config_conflict(raw: str) -> dict` keeping BOTH `tax_rate` (float) and `max_retries` (int) from conflict regions cleanly.', ta: 'Conflict regions-la irundhu `tax_rate` & `max_retries` rendum extract panra function ezhudhunga.' },
        starter: 'def resolve_config_conflict(raw: str) -> dict:\n    pass\n',
        solution: 'def resolve_config_conflict(raw: str) -> dict:\n    cfg = {}\n    for ln in raw.splitlines():\n        s = ln.strip()\n        if not s or s.startswith(("<<<<<<<", "=======", ">>>>>>>")):\n            continue\n        if "=" in s:\n            k, v = s.split("=", 1)\n            k, v = k.strip(), v.strip()\n            cfg[k] = float(v) if "." in v else int(v)\n    return cfg\n',
        visibleTests: 'raw = "<<<<<<< HEAD\\ntax_rate=0.05\\n=======\\nmax_retries=3\\n>>>>>>> feat"\nassert resolve_config_conflict(raw) == {"tax_rate": 0.05, "max_retries": 3}',
        hiddenTests: 'raw2 = "<<<<<<< HEAD\\ntax_rate=0.18\\n=======\\nmax_retries=7\\n>>>>>>> feat"\nassert resolve_config_conflict(raw2) == {"tax_rate": 0.18, "max_retries": 7}',
        astRules: { required: ['FunctionDef', 'For'] },
      },
    },
    fsrsCard: {
      front: { en: 'What command tells Git a merge conflict in `file.py` has been manually resolved?', ta: 'Conflict manual-aa fix pannadhuku apram Git-ku eppadi solluvenga?' },
      back: { en: '`git add file.py` followed by `git commit`.', ta: '`git add file.py` apram `git commit`.' },
    },
    notYet: {
      altExplanation: { en: 'Don\'t panic at `<<<<<<<`! Think of them as temporary divider brackets Git drew so you wouldn\'t lose either teammate\'s edit.', ta: '`<<<<<<<` paathu bayapadaadhinga — yaar edit-um loss aagama irukka Git kaattura brackets thaan adhu.' },
    },
  },
  ...P0_EXTENDED_NODES,
};
