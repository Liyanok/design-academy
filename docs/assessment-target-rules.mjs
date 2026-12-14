// Design Academy M01-U02: isolated reference simulation, not production scoring.
// All inputs are synthetic, mentor-verified decisions. No private answers or keys.
// Run: node docs/assessment-target-rules.mjs
function derive(r) {
  if (!r || r.version !== "0.4" || !["A01","A06","A08"].includes(r.activity)) return "review_record";
  if (r.activity === "A01") return "diagnostic_only";
  if (r.activity === "A08") return "supported_revision_only";
  if (r.reviewed !== true || r.calibrated !== true) return "await_review";
  if (!["none","open","resolved"].includes(r.flag)) return "review_record";
  if (r.flag === "open") return "clarify_flag";
  if (!["suitable","unsuitable","unknown"].includes(r.conditions) || !["submitted","interrupted","unknown"].includes(r.attempt)) return "review_record";
  if (!Array.isArray(r.criteria) || r.criteria.length !== 4 || !r.criteria.every(c=>c && ((c.state==="not_assessed"&&c.score===null)||(["final","provisional"].includes(c.state)&&[0,1,2].includes(c.score))))) return "review_record";
  if (r.conditions !== "suitable" || r.attempt !== "submitted" || r.criteria.some(c=>c.state==="not_assessed")) return "insufficient_evidence";
  if (![r.observations,r.pairs].every(n=>Number.isInteger(n)&&n>=0&&n<=3)||r.pairs>r.observations) return "review_record";
  const expectedR03=r.observations===3?2:r.observations===0?0:1;
  if (r.criteria[2].state==="final" && r.criteria[2].score!==expectedR03) return "review_record";
  // A provisional R04 on a submitted, reviewed shortfall is not a second penalty.
  if (r.criteria.some((c,i)=>c.state==="provisional" && !(i===3&&r.pairs<3))) return "insufficient_evidence";
  if (r.criteria.some(c=>c.state==="final"&&c.score<2) || r.pairs<3) return "reinforcement";
  if (!r.criteria.every(c=>c.state==="final"&&c.score===2)) return "insufficient_evidence";
  return "target_candidate";
}
const base = {
  "version": "0.4",
  "activity": "A06",
  "reviewed": true,
  "calibrated": true,
  "flag": "none",
  "conditions": "suitable",
  "attempt": "submitted",
  "observations": 3,
  "pairs": 3,
  "criteria": [
    {
      "score": 2,
      "state": "final"
    },
    {
      "score": 2,
      "state": "final"
    },
    {
      "score": 2,
      "state": "final"
    },
    {
      "score": 2,
      "state": "final"
    }
  ]
};
const cases = [
  [
    "complete",
    {},
    "target_candidate"
  ],
  [
    "resolved flag",
    {
      "flag": "resolved"
    },
    "target_candidate"
  ],
  [
    "R01 partial",
    {
      "criteria": [
        {
          "score": 1,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        }
      ]
    },
    "reinforcement"
  ],
  [
    "R02 zero",
    {
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 0,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        }
      ]
    },
    "reinforcement"
  ],
  [
    "duplicate observations",
    {
      "observations": 2,
      "pairs": 2,
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 1,
          "state": "final"
        },
        {
          "score": 2,
          "state": "provisional"
        }
      ]
    },
    "reinforcement"
  ],
  [
    "three observations two complete pairs",
    {
      "pairs": 2,
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "provisional"
        }
      ]
    },
    "reinforcement"
  ],
  [
    "R04 weak",
    {
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 1,
          "state": "final"
        }
      ]
    },
    "reinforcement"
  ],
  [
    "no pairs",
    {
      "observations": 0,
      "pairs": 0,
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 0,
          "state": "final"
        },
        {
          "score": 0,
          "state": "final"
        }
      ]
    },
    "reinforcement"
  ],
  [
    "interrupted with partial",
    {
      "attempt": "interrupted",
      "observations": 2,
      "pairs": 2,
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 1,
          "state": "provisional"
        },
        {
          "score": 2,
          "state": "provisional"
        }
      ]
    },
    "insufficient_evidence"
  ],
  [
    "not attempted",
    {
      "attempt": "interrupted",
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": null,
          "state": "not_assessed"
        },
        {
          "score": null,
          "state": "not_assessed"
        }
      ]
    },
    "insufficient_evidence"
  ],
  [
    "not assessed despite submitted",
    {
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": null,
          "state": "not_assessed"
        },
        {
          "score": null,
          "state": "not_assessed"
        }
      ]
    },
    "insufficient_evidence"
  ],
  [
    "unknown conditions",
    {
      "conditions": "unknown"
    },
    "insufficient_evidence"
  ],
  [
    "disallowed help",
    {
      "conditions": "unsuitable"
    },
    "insufficient_evidence"
  ],
  [
    "unknown attempt",
    {
      "attempt": "unknown"
    },
    "insufficient_evidence"
  ],
  [
    "provisional with three pairs",
    {
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "provisional"
        }
      ]
    },
    "insufficient_evidence"
  ],
  [
    "other provisional",
    {
      "criteria": [
        {
          "score": 2,
          "state": "provisional"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        }
      ]
    },
    "insufficient_evidence"
  ],
  [
    "open flag with high ratings",
    {
      "flag": "open"
    },
    "clarify_flag"
  ],
  [
    "open flag with interrupted attempt",
    {
      "flag": "open",
      "attempt": "interrupted"
    },
    "clarify_flag"
  ],
  [
    "review pending",
    {
      "reviewed": false
    },
    "await_review"
  ],
  [
    "calibration pending",
    {
      "calibrated": false
    },
    "await_review"
  ],
  [
    "baseline",
    {
      "activity": "A01"
    },
    "diagnostic_only"
  ],
  [
    "supported revision",
    {
      "activity": "A08"
    },
    "supported_revision_only"
  ],
  [
    "historical rubric",
    {
      "version": "0.3"
    },
    "review_record"
  ],
  [
    "invalid score 3",
    {
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 3,
          "state": "final"
        }
      ]
    },
    "review_record"
  ],
  [
    "invalid score string",
    {
      "criteria": [
        {
          "score": "2",
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        }
      ]
    },
    "review_record"
  ],
  [
    "absent criterion",
    {
      "criteria": [
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        }
      ]
    },
    "review_record"
  ],
  [
    "invalid evidence state",
    {
      "criteria": [
        {
          "score": 2,
          "state": "unknown"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        }
      ]
    },
    "review_record"
  ],
  [
    "missing status with score",
    {
      "criteria": [
        {
          "score": 0,
          "state": "not_assessed"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        },
        {
          "score": 2,
          "state": "final"
        }
      ]
    },
    "review_record"
  ],
  [
    "contradictory R03",
    {
      "observations": 2,
      "pairs": 2
    },
    "review_record"
  ],
  [
    "pairs exceed observations",
    {
      "observations": 1,
      "pairs": 2
    },
    "review_record"
  ],
  [
    "invalid pair count",
    {
      "pairs": 3.5
    },
    "review_record"
  ],
  [
    "flag unknown",
    {
      "flag": "unknown"
    },
    "review_record"
  ],
  [
    "unsupported activity",
    {
      "activity": "A05"
    },
    "review_record"
  ],
  [
    "qualitative strength irrelevant",
    {
      "strength": "extra reasoning"
    },
    "target_candidate"
  ]
];
let failures=0;
for (const [name,patch,expected] of cases) { const actual=derive({...base,...patch}); if(actual!==expected){console.error(name,expected,actual);failures++;} }
console.log("Named cases",cases.length-failures,"/",cases.length);
let checked=0,violations=0,targets=0;
for(let o=0;o<=3;o++)for(let p=0;p<=o;p++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)for(let c=0;c<3;c++)for(let d=0;d<3;d++){
 const actual=derive({...base,observations:o,pairs:p,criteria:[a,b,c,d].map(score=>({score,state:"final"}))})==="target_candidate";
 const expected=o===3&&p===3&&[a,b,c,d].every(x=>x===2);checked++;if(actual)targets++;if(actual!==expected)violations++;
}
console.log("Invariant combinations",checked,"targets",targets,"violations",violations);
if(failures||violations)process.exitCode=1;
