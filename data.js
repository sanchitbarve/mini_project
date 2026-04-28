const COURSE_DATA = {
  "SEMESTER_SUBJECTS": {
    "3": ["Automata"]
  },
  "COURSE_MODULES": {
    "Automata": [
      "Module 1: Introduction and Regular Languages",
      "Module 2: Finite Automata",
      "Module 3: Context Free Grammars",
      "Module 4: Push Down Automata",
      "Module 5: Turing Machine",
      "Module 6: Applications of Automata"
    ]
  },
  "COURSE_VIDEOS": {
    "Module 1: Introduction and Regular Languages": "https://www.youtube-nocookie.com/embed/YmgA7GkgaPY",
    "Module 2: Finite Automata": "https://www.youtube-nocookie.com/embed/k_CeCgDL3e4",
    "Module 3: Context Free Grammars": "https://www.youtube-nocookie.com/embed/d6X4fvufrww",
    "Module 4: Push Down Automata": "https://www.youtube-nocookie.com/embed/cw47faIonBc",
    "Module 5: Turing Machine": "https://www.youtube-nocookie.com/embed/m2r65t-rgJ4",
    "Module 6: Applications of Automata": "https://www.youtube-nocookie.com/embed/I9MqQOnOe2o"
  },
  "MODULE_DETAILS": {
    "Module 1: Introduction and Regular Languages": {
      "instructor": "Dr. Sarah Chen",
      "duration": "2h 15m",
      "level": "Introductory",
      "description": "Learn the fundamentals of formal languages, alphabets, and the mathematical definitions of Regular Languages.",
      "objectives": ["Understand Alphabets and Strings", "Define Regular Expressions", "Learn Closure Properties"]
    },
    "Module 2: Finite Automata": {
      "instructor": "Dr. Sarah Chen",
      "duration": "3h 45m",
      "level": "Intermediate",
      "description": "Deep dive into Deterministic (DFA) and Non-Deterministic (NFA) Finite Automata and their equivalences.",
      "objectives": ["Design DFAs and NFAs", "Convert NFA to DFA", "Minimize DFAs"]
    },
    "Module 3: Context Free Grammars": {
      "instructor": "Prof. Alan Turing",
      "duration": "4h 10m",
      "level": "Intermediate",
      "description": "Explore the power of Context-Free Grammars (CFG) and how they define programming language structures.",
      "objectives": ["Define CFGs", "Derivations and Parse Trees", "Ambiguity in Grammars"]
    },
    "Module 4: Push Down Automata": {
      "instructor": "Prof. Alan Turing",
      "duration": "2h 50m",
      "level": "Advanced",
      "description": "Extend finite automata with a stack to recognize Context-Free Languages via Push Down Automata (PDA).",
      "objectives": ["PDA Formal Definition", "Deterministic vs Non-Deterministic PDA", "Equivalence of PDA and CFG"]
    },
    "Module 5: Turing Machine": {
      "instructor": "Prof. Grace Hopper",
      "duration": "5h 20m",
      "level": "Advanced",
      "description": "The ultimate computational model. Study the Church-Turing thesis and the limits of modern computing.",
      "objectives": ["TM Design and Tape Head Movement", "Variants of TMs", "Decidability and Undecidability"]
    },
    "Module 6: Applications of Automata": {
      "instructor": "Prof. Grace Hopper",
      "duration": "1h 45m",
      "level": "Applied",
      "description": "See how automata theory is used in compilers, text processing, and network protocols.",
      "objectives": ["Lexical Analysis in Compilers", "Pattern Matching Algorithms", "State Machine in Systems Design"]
    }
  },
  "QUIZ_DATA": {
    "Module 1: Introduction and Regular Languages": [
      {
        "question": "Which of the following is a characteristic of a Regular Language?",
        "options": ["Can be recognized by a Finite Automaton", "Always contains an infinite number of strings", "Cannot be described by a Regular Expression", "Requires a stack for recognition"],
        "answer": 0
      },
      {
        "question": "What is the result of the intersection of two regular languages?",
        "options": ["Non-regular language", "Finite language only", "Regular language", "Context-free language"],
        "answer": 2
      }
    ],
    "Module 2: Finite Automata": [
      {
        "question": "In a Deterministic Finite Automaton (DFA), for each state and every input symbol, there is/are ___ transition(s).",
        "options": ["Zero", "Exaclty one", "Multiple", "At most one"],
        "answer": 1
      },
      {
        "question": "Which automaton can recognize the language {a^n | n is even}?",
        "options": ["PDA", "Turing Machine", "DFA", "All of the above"],
        "answer": 3
      }
    ],
    "Module 3: Context Free Grammars": [
      {
        "question": "Which of these is NOT part of a Context-Free Grammar definition?",
        "options": ["Set of Non-Terminals", "Set of Terminals", "Set of Input States", "Set of Production Rules"],
        "answer": 2
      },
      {
        "question": "Context-Free Languages are closed under which operation?",
        "options": ["Intersection", "Complement", "Union", "All of the above"],
        "answer": 2
      }
    ],
    "Module 4: Push Down Automata": [
      {
        "question": "A PDA is essentially an NFA with an added ___.",
        "options": ["Tape", "Queue", "Stack", "Register"],
        "answer": 2
      },
      {
        "question": "How many stacks does a standard Deterministic PDA have?",
        "options": ["Zero", "One", "Two", "Unlimited"],
        "answer": 1
      }
    ],
    "Module 5: Turing Machine": [
      {
        "question": "Which machine is considered the most powerful in terms of language recognition?",
        "options": ["DFA", "PDA", "Turing Machine", "LBA"],
        "answer": 2
      },
      {
        "question": "A Turing Machine can ___ on its tape.",
        "options": ["Only Read", "Only Write", "Read and Write", "Neither Read nor Write"],
        "answer": 2
      }
    ],
    "Module 6: Applications of Automata": [
      {
        "question": "Which of these is a common application of Finite Automata?",
        "options": ["Lexical Analysis in Compilers", "Calculating complex integrals", "Database indexing", "Image processing"],
        "answer": 0
      },
      {
        "question": "Pattern matching in text editors typically uses ___.",
        "options": ["PDAs", "Regular Expressions and Automata", "Turing Machines", "Recursive Functions"],
        "answer": 1
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = COURSE_DATA;
} else {
  window.COURSE_DATA = COURSE_DATA;
}
