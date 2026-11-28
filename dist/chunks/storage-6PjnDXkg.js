var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
const COMPLEXITY_ORDER = [
  "O(1)",
  "O(log n)",
  "O(n)",
  "O(n log n)",
  "O(n²)",
  "O(n³)",
  "O(2^n)",
  "O(n!)",
  "Unknown"
];
const scriptRel = "modulepreload";
const assetsURL = function(dep) {
  return "/" + dep;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
    promise = Promise.allSettled(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e = new Event("vite:preloadError", {
      cancelable: true
    });
    e.payload = err;
    window.dispatchEvent(e);
    if (!e.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
async function parseCode(code, language) {
  const rawLines = code.split("\n").filter((l) => l.trim().length > 0);
  const lines = rawLines.map((l) => l.trim());
  const base = {
    language,
    raw: code,
    lines,
    rawLines,
    astAvailable: false
  };
  if (language === "javascript" || language === "typescript") {
    try {
      const acorn = await __vitePreload(() => import("./acorn-BS5pOjt0.js"), true ? [] : void 0);
      const ast = acorn.parse(code, {
        ecmaVersion: 2022,
        sourceType: "module",
        allowReserved: true
      });
      return { ...base, ast, astAvailable: true };
    } catch {
      return base;
    }
  }
  return base;
}
function dominantOf(complexities) {
  if (complexities.length === 0) return "O(1)";
  const known = complexities.filter((c) => c !== "Unknown");
  if (known.length === 0) return "Unknown";
  let maxIdx = 0;
  for (const c of known) {
    const idx = COMPLEXITY_ORDER.indexOf(c);
    if (idx > maxIdx) maxIdx = idx;
  }
  return COMPLEXITY_ORDER[maxIdx];
}
function depthToComplexity(depth) {
  switch (depth) {
    case 0:
      return "O(1)";
    case 1:
      return "O(n)";
    case 2:
      return "O(n²)";
    case 3:
      return "O(n³)";
    default:
      return "O(n³)";
  }
}
function multiplyComplexity(a, b) {
  if (b === "Unknown") return "Unknown";
  const table = {
    "O(1)": {
      "O(1)": "O(1)",
      "O(log n)": "O(log n)",
      "O(n)": "O(n)",
      "O(n log n)": "O(n log n)",
      "O(n²)": "O(n²)",
      "O(n³)": "O(n³)",
      "O(2^n)": "O(2^n)",
      "O(n!)": "O(n!)"
    },
    "O(log n)": {
      "O(1)": "O(log n)",
      "O(log n)": "O(log n)",
      // log²n ≈ O(log n) practically
      "O(n)": "O(n log n)",
      "O(n log n)": "O(n log n)",
      "O(n²)": "O(n²)",
      "O(n³)": "O(n³)",
      "O(2^n)": "O(2^n)",
      "O(n!)": "O(n!)"
    },
    "O(n)": {
      "O(1)": "O(n)",
      "O(log n)": "O(n log n)",
      "O(n)": "O(n²)",
      "O(n log n)": "O(n²)",
      "O(n²)": "O(n³)",
      "O(n³)": "O(n³)",
      "O(2^n)": "O(2^n)",
      "O(n!)": "O(n!)"
    },
    "O(n log n)": {
      "O(1)": "O(n log n)",
      "O(log n)": "O(n log n)",
      "O(n)": "O(n²)",
      "O(n log n)": "O(n²)",
      "O(n²)": "O(n³)",
      "O(n³)": "O(n³)",
      "O(2^n)": "O(2^n)",
      "O(n!)": "O(n!)"
    },
    "O(n²)": {
      "O(1)": "O(n²)",
      "O(log n)": "O(n²)",
      "O(n)": "O(n³)",
      "O(n log n)": "O(n³)",
      "O(n²)": "O(n³)",
      "O(n³)": "O(n³)",
      "O(2^n)": "O(2^n)",
      "O(n!)": "O(n!)"
    },
    "O(n³)": {
      "O(1)": "O(n³)",
      "O(log n)": "O(n³)",
      "O(n)": "O(n³)",
      "O(n log n)": "O(n³)",
      "O(n²)": "O(n³)",
      "O(n³)": "O(n³)",
      "O(2^n)": "O(2^n)",
      "O(n!)": "O(n!)"
    },
    "O(2^n)": {
      "O(1)": "O(2^n)",
      "O(log n)": "O(2^n)",
      "O(n)": "O(2^n)",
      "O(n log n)": "O(2^n)",
      "O(n²)": "O(2^n)",
      "O(n³)": "O(2^n)",
      "O(2^n)": "O(2^n)",
      "O(n!)": "O(n!)"
    },
    "O(n!)": {
      "O(1)": "O(n!)",
      "O(log n)": "O(n!)",
      "O(n)": "O(n!)",
      "O(n log n)": "O(n!)",
      "O(n²)": "O(n!)",
      "O(n³)": "O(n!)",
      "O(2^n)": "O(n!)",
      "O(n!)": "O(n!)"
    }
  };
  return table[a]?.[b] ?? dominantOf([a, b]);
}
const PYTHON_LOOP = /^([ \t]*(for|while)\s+)/;
const JS_LOOP = /^[ \t]*(for\s*\(|while\s*\(|for\s+(const|let|var)\s+\w+\s+(of|in)\s+)|\.forEach\s*\(|\.map\s*\(|\.filter\s*\(|\.reduce\s*\(|\.find\s*\(|\.some\s*\(|\.every\s*\(/;
const JAVA_LOOP = /^[ \t]*(for\s*\(|while\s*\(|for\s*\(\s*\w+\s+\w+\s*:\s*)|\.forEach\s*\(|\.stream\s*\(\s*\)\s*\./;
const CPP_LOOP = /^[ \t]*(for\s*\(|while\s*\(|do\s*\{)|for_each\s*\(/;
function isLoopLine(line, language) {
  if (language === "python" || language === "python3") return PYTHON_LOOP.test(line);
  if (language === "java") return JAVA_LOOP.test(line);
  if (language === "cpp" || language === "c") return CPP_LOOP.test(line);
  return JS_LOOP.test(line);
}
const LOG_PATTERNS = [
  /\bn\s*\/\/=?\s*2\b/,
  /\bn\s*>>=\s*1\b/,
  /\bi\s*\*=\s*2\b/,
  /\bi\s*<<=\s*1\b/,
  /\/\/\s*2\b/,
  />>>\s*1|>>\s*1/,
  /Math\.floor\s*\([^)]+\/\s*2\s*\)/,
  /\bmid\s*=\s*[^;=\n]+\/\/?\s*2/,
  /\bMath\.floor\s*\(\s*\(\s*\w+\s*\+\s*\w+\s*\)\s*\/\s*2\s*\)/
];
function isLogLoop(lines, startIdx) {
  for (let i = startIdx; i < Math.min(startIdx + 9, lines.length); i++) {
    if (LOG_PATTERNS.some((p) => p.test(lines[i]))) return true;
  }
  return false;
}
function getIndent(line) {
  const match = line.match(/^(\s*)/);
  if (!match) return 0;
  return match[1].replace(/\t/g, "    ").length;
}
function extractPythonLoops(rawLines) {
  const loops = [];
  const loopIndentStack = [];
  for (let i = 0; i < rawLines.length; i++) {
    const line = rawLines[i];
    if (!line.trim()) continue;
    const indent = getIndent(line);
    const isLoop = /^\s*(for|while)\s+/.test(line);
    while (loopIndentStack.length > 0 && loopIndentStack[loopIndentStack.length - 1] >= indent) {
      loopIndentStack.pop();
    }
    if (isLoop) {
      const depth = loopIndentStack.length + 1;
      const isLog = isLogLoop(rawLines, i);
      loops.push({ depth, isLog, lineIndex: i });
      loopIndentStack.push(indent);
    }
  }
  return loops;
}
function extractBraceLoops(lines, language) {
  const loops = [];
  const braceStack = [];
  let currentLoopDepth = 0;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const isLoop = isLoopLine(line, language);
    if (isLoop) {
      const depth = currentLoopDepth + 1;
      const isLog = isLogLoop(lines, i);
      loops.push({ depth, isLog, lineIndex: i });
    }
    const opens = (line.match(/\{/g) || []).length;
    const closes = (line.match(/\}/g) || []).length;
    for (let j = 0; j < opens; j++) {
      const isThisLoop = isLoop && j === 0;
      braceStack.push({ isLoop: isThisLoop, loopDepth: currentLoopDepth });
      if (isThisLoop) currentLoopDepth++;
    }
    for (let j = 0; j < closes; j++) {
      const top = braceStack.pop();
      if (top?.isLoop) currentLoopDepth = Math.max(0, currentLoopDepth - 1);
    }
  }
  return loops;
}
function extractLoops(parsed) {
  const { rawLines, language } = parsed;
  if (language === "python" || language === "python3") {
    const sourceLines2 = rawLines ?? parsed.raw.split("\n").filter((l) => l.trim().length > 0);
    return extractPythonLoops(sourceLines2);
  }
  const sourceLines = rawLines ?? parsed.raw.split("\n").filter((l) => l.trim().length > 0);
  return extractBraceLoops(sourceLines, language);
}
function analyzeLoops(parsed) {
  const loops = extractLoops(parsed);
  if (loops.length === 0) {
    return {
      timeComplexity: "O(1)",
      confidence: "high",
      operations: [],
      explanation: []
    };
  }
  const groups = [];
  let currentGroup = [];
  for (const loop of loops) {
    if (loop.depth === 1) {
      if (currentGroup.length > 0) groups.push(currentGroup);
      currentGroup = [loop];
    } else {
      currentGroup.push(loop);
    }
  }
  if (currentGroup.length > 0) groups.push(currentGroup);
  const operations = [];
  const explanation = [];
  const topLevelComplexities = [];
  for (const group of groups) {
    const outerLoop = group[0];
    const maxNestDepth = Math.max(...group.map((l) => l.depth));
    let groupComplexity;
    if (outerLoop.isLog) {
      groupComplexity = "O(log n)";
      if (maxNestDepth > 1) {
        const innerC = depthToComplexity(maxNestDepth - 1);
        groupComplexity = multiplyComplexity("O(log n)", innerC);
      }
      explanation.push(`Loop at line ~${outerLoop.lineIndex + 1}: halving pattern → O(log n)`);
    } else {
      const allLines = parsed.raw ? parsed.raw.split("\n") : parsed.lines || [];
      const isBucketLoop = maxNestDepth === 2 && allLines.some(
        (l) => /for\s+\w+\s+in\s+(?:freq|buckets?|count|lists?)\s*\[\s*\w+\s*\]/i.test(l) || /for\s+\w+\s+in\s+\w+\[\w+\]\s*:/i.test(l)
      ) && allLines.some((l) => /\[\s*\[\s*\]\s*for|defaultdict\(list\)|new\s+List\[/i.test(l));
      if (isBucketLoop) {
        groupComplexity = "O(n)";
        explanation.push(
          "Bucket Sort traversal: inner loop visits each element at most once total across all buckets → O(n)"
        );
      } else {
        groupComplexity = depthToComplexity(maxNestDepth);
        if (maxNestDepth === 1) explanation.push("Single loop → O(n)");
        else if (maxNestDepth === 2) explanation.push(`Nested loop (depth ${maxNestDepth}) → O(n²)`);
        else if (maxNestDepth >= 3) explanation.push(`Triple/deep nested loop (depth ${maxNestDepth}) → O(n³)`);
      }
    }
    topLevelComplexities.push(groupComplexity);
    operations.push({
      label: group.length > 1 ? `Nested loops (depth ${maxNestDepth})` : "Loop",
      complexity: groupComplexity
    });
  }
  const finalComplexity = dominantOf(topLevelComplexities);
  const maxDepth = Math.max(...loops.map((l) => l.depth));
  if (groups.length > 1 && maxDepth === 1) {
    explanation.push(
      `${groups.length} sequential top-level loops → dominant term is O(n), not O(n²)`
    );
  }
  const confidence = maxDepth <= 2 ? "high" : maxDepth === 3 ? "medium" : "low";
  return {
    timeComplexity: finalComplexity,
    confidence,
    operations,
    explanation
  };
}
const PYTHON_FUNC_DEF = /^(\s*)def\s+(\w+)\s*\(/;
const JS_FUNC_DEF = /(?:^|\n)\s*(?:function\s+(\w+)\s*\(|(?:const|let|var)\s+(\w+)\s*=\s*(?:function|\([^)]*\)\s*=>))/;
const JAVA_FUNC_DEF = /(?:public|private|protected|static|\s)+[\w<>[\]]+\s+(\w+)\s*\([^)]*\)\s*(?:throws\s+\w+\s*)?\{/;
const CPP_FUNC_DEF = /\b\w[\w\s*&<>[\]:,]*\s+(\w+)\s*\([^)]*\)\s*(?:const\s*)?\{/;
const HALVING_PATTERNS = [
  /\bn\s*\/\/?\s*2\b/,
  /\bmid\b/,
  /\bleft\s*\+\s*right\s*\)\s*\/\/?\s*2/,
  /\blo\s*\+\s*hi\s*\)\s*\/\/?\s*2/,
  /\bhalf\b/i,
  /\bn\s*>>\s*1\b/,
  /Math\.floor\s*\([^)]+\/\s*2\s*\)/,
  /len\s*\([^)]+\)\s*\/\/\s*2/
];
const EXCLUSIVE_BRANCH_PATTERNS = [
  /\belif\b/,
  // Python elif
  /\belse\s+if\b/,
  // Java/JS/C++ else if
  /\belse\s*\{/
  // brace-based else
];
function hasMutuallyExclusiveBranches(bodyText) {
  return EXCLUSIVE_BRANCH_PATTERNS.some((p) => p.test(bodyText));
}
const COMBINE_PATTERNS = [
  /\bmerge\s*\(/i,
  /\bconcat\s*\(/i,
  /\bextend\s*\(/i,
  /result\s*=.*\+.*\w+\s*\(/,
  /return.*\+.*\w+\s*\(/
];
function countRecursiveCalls(funcName, bodyText) {
  const lines = bodyText.split("\n");
  const bodyOnly = lines.slice(1).join("\n");
  const callPattern = new RegExp(`\\b${funcName}\\s*\\(`, "g");
  return (bodyOnly.match(callPattern) || []).length;
}
function extractPythonFunctions(rawLines) {
  const funcs = /* @__PURE__ */ new Map();
  let currentFunc = null;
  let baseIndent = 0;
  const bodyLines = [];
  for (const line of rawLines) {
    if (!line.trim()) continue;
    const match = line.match(PYTHON_FUNC_DEF);
    if (match) {
      if (currentFunc && bodyLines.length > 0) {
        funcs.set(currentFunc, bodyLines.join("\n"));
      }
      currentFunc = match[2];
      baseIndent = match[1].replace(/\t/g, "    ").length;
      bodyLines.length = 0;
      bodyLines.push(line);
      continue;
    }
    if (currentFunc) {
      const lineIndent = (line.match(/^(\s*)/) ?? ["", ""])[1].replace(/\t/g, "    ").length;
      if (lineIndent > baseIndent || line.trim() === "") {
        bodyLines.push(line);
      } else {
        funcs.set(currentFunc, bodyLines.join("\n"));
        currentFunc = null;
        bodyLines.length = 0;
      }
    }
  }
  if (currentFunc && bodyLines.length > 0) {
    funcs.set(currentFunc, bodyLines.join("\n"));
  }
  return funcs;
}
function extractBraceFunctions(rawLines, funcDefPattern) {
  const funcs = /* @__PURE__ */ new Map();
  let currentFunc = null;
  let braceDepth = 0;
  let funcStartDepth = 0;
  const bodyLines = [];
  for (const line of rawLines) {
    const match = line.match(funcDefPattern);
    if (match && braceDepth === 0) {
      if (currentFunc && bodyLines.length > 0) {
        funcs.set(currentFunc, bodyLines.join("\n"));
      }
      currentFunc = match[1] || match[2] || null;
      funcStartDepth = braceDepth;
      bodyLines.length = 0;
    }
    const opens = (line.match(/\{/g) || []).length;
    const closes = (line.match(/\}/g) || []).length;
    braceDepth += opens - closes;
    if (currentFunc) {
      bodyLines.push(line);
      if (braceDepth <= funcStartDepth && bodyLines.length > 1) {
        funcs.set(currentFunc, bodyLines.join("\n"));
        currentFunc = null;
        bodyLines.length = 0;
      }
    }
  }
  if (currentFunc && bodyLines.length > 0) {
    funcs.set(currentFunc, bodyLines.join("\n"));
  }
  return funcs;
}
function extractFunctions(parsed) {
  const { language, rawLines } = parsed;
  if (language === "python" || language === "python3") {
    return extractPythonFunctions(rawLines);
  }
  if (language === "java") {
    return extractBraceFunctions(rawLines, JAVA_FUNC_DEF);
  }
  if (language === "cpp" || language === "c") {
    return extractBraceFunctions(rawLines, CPP_FUNC_DEF);
  }
  return extractBraceFunctions(rawLines, JS_FUNC_DEF);
}
function classifyRecursion(funcName, bodyText) {
  const branches = countRecursiveCalls(funcName, bodyText);
  const isHalving = HALVING_PATTERNS.some((p) => p.test(bodyText));
  const isExclusive = hasMutuallyExclusiveBranches(bodyText);
  const isDivideAndConquer = isHalving && !isExclusive && COMBINE_PATTERNS.some((p) => p.test(bodyText));
  const info = {
    functionName: funcName,
    branches,
    isHalving,
    isDivideAndConquer
  };
  const explanation = [];
  let complexity = "Unknown";
  let confidence = "medium";
  if (branches === 0) {
    complexity = "Unknown";
    confidence = "low";
    explanation.push(`${funcName}: No recursive call found in body (may be indirect)`);
  } else if (branches === 1) {
    if (isHalving) {
      complexity = "O(log n)";
      confidence = "high";
      explanation.push(`${funcName}: 1 recursive call with halving → O(log n)`);
    } else {
      complexity = "O(n)";
      confidence = "high";
      explanation.push(`${funcName}: 1 recursive call without halving → O(n)`);
    }
  } else if (branches === 2) {
    if (isHalving && isExclusive) {
      complexity = "O(log n)";
      confidence = "high";
      explanation.push(`${funcName}: 2 mutually exclusive recursive calls (if/elif) + halving → O(log n) (binary search pattern)`);
    } else if (isDivideAndConquer) {
      complexity = "O(n log n)";
      confidence = "medium";
      explanation.push(`${funcName}: 2 recursive calls + halving + combine → O(n log n) (merge sort pattern)`);
    } else if (isHalving) {
      complexity = "O(n)";
      confidence = "medium";
      explanation.push(`${funcName}: 2 recursive calls with halving → O(n) (binary tree pattern)`);
    } else {
      complexity = "O(2^n)";
      confidence = "high";
      explanation.push(`${funcName}: 2 recursive calls without halving → O(2^n) (e.g. naive Fibonacci)`);
    }
  } else {
    complexity = "O(2^n)";
    confidence = branches <= 4 ? "medium" : "low";
    explanation.push(`${funcName}: ${branches} recursive calls → likely exponential`);
  }
  return { info, complexity, confidence, explanation };
}
const COMPLEXITY_ORDER_LOCAL = [
  "O(1)",
  "O(log n)",
  "O(n)",
  "O(n log n)",
  "O(n²)",
  "O(n³)",
  "O(2^n)",
  "O(n!)",
  "Unknown"
];
function analyzeRecursion(parsed) {
  const functions = extractFunctions(parsed);
  const recursiveResults = [];
  for (const [name, body] of functions) {
    const calls = countRecursiveCalls(name, body);
    if (calls > 0) {
      recursiveResults.push(classifyRecursion(name, body));
    }
  }
  if (recursiveResults.length === 0) {
    return {
      detected: false,
      timeComplexity: "O(1)",
      confidence: "high",
      operations: [],
      explanation: [],
      recursionInfos: []
    };
  }
  const worstComplexity = recursiveResults.reduce((worst, r) => {
    if (worst === "Unknown" || r.complexity === "Unknown") return "Unknown";
    const wi = COMPLEXITY_ORDER_LOCAL.indexOf(worst);
    const ri = COMPLEXITY_ORDER_LOCAL.indexOf(r.complexity);
    return ri > wi ? r.complexity : worst;
  }, "O(1)");
  const worstConfidence = recursiveResults.reduce((worst, r) => {
    if (worst === "low" || r.confidence === "low") return "low";
    if (worst === "medium" || r.confidence === "medium") return "medium";
    return "high";
  }, "high");
  return {
    detected: true,
    timeComplexity: worstComplexity,
    confidence: worstConfidence,
    operations: recursiveResults.map((r) => ({
      label: `Recursive function: ${r.info.functionName}`,
      complexity: r.complexity
    })),
    explanation: recursiveResults.flatMap((r) => r.explanation),
    recursionInfos: recursiveResults.map((r) => r.info)
  };
}
const KNOWN_OPERATIONS = [
  // ─── Sorting ─────────────────────────────────────────────
  {
    name: "Built-in Sort",
    complexity: "O(n log n)",
    patterns: [
      /\.sort\s*\(/,
      /\bsorted\s*\(/,
      /Arrays\.sort\s*\(/,
      /Collections\.sort\s*\(/,
      /std::sort\s*\(/,
      /std::stable_sort\s*\(/,
      /sort\.Slice\s*\(/
    ],
    minMatches: 1,
    explanation: "Built-in sort (Timsort/introsort) → O(n log n)"
  },
  // ─── Binary Search ────────────────────────────────────────
  {
    name: "Binary Search (built-in)",
    complexity: "O(log n)",
    patterns: [
      /\bbisect\b/,
      /\bbisect_left\b|\bbisect_right\b/,
      /Arrays\.binarySearch\s*\(/,
      /Collections\.binarySearch\s*\(/,
      /std::binary_search\s*\(/,
      /std::lower_bound\s*\(/,
      /std::upper_bound\s*\(/
    ],
    minMatches: 1,
    explanation: "Built-in binary search → O(log n)"
  },
  // ─── String Operations ────────────────────────────────────
  {
    name: "String Join",
    complexity: "O(n)",
    patterns: [/\.join\s*\(/, /String\.join\s*\(/],
    minMatches: 1,
    explanation: "String join traverses all elements → O(n)"
  },
  {
    name: "Substring Check",
    complexity: "O(n)",
    patterns: [/\bin\b.*str|\.contains\s*\(|\.indexOf\s*\(|\.includes\s*\(/],
    minMatches: 1,
    explanation: "Substring search → O(n) in worst case"
  },
  // ─── Heap Operations ──────────────────────────────────────
  {
    name: "Heap / Priority Queue",
    complexity: "O(log n)",
    patterns: [
      /heapq\./,
      /heappush\s*\(|heappop\s*\(/,
      /PriorityQueue\s*\(/,
      /priority_queue\s*</,
      /\.heapify\s*\(/
    ],
    minMatches: 1,
    explanation: "Heap push/pop → O(log n) per operation"
  },
  // ─── Hash Map / Set (O(1) average) ────────────────────────
  {
    name: "Hash Map Lookup",
    complexity: "O(1)",
    patterns: [
      /\bmap\s*\[|\.get\s*\(|\.containsKey\s*\(/,
      /\bdict\s*\[|\.get\s*\(/,
      /\bhas\s*\(|\.contains\s*\(/,
      /unordered_map|unordered_set/
    ],
    minMatches: 1,
    explanation: "Hash map/set lookup → O(1) average"
  },
  // ─── Tree Map (O(log n)) ──────────────────────────────────
  {
    name: "Balanced BST (TreeMap/TreeSet)",
    complexity: "O(log n)",
    patterns: [
      /\bnew\s+TreeMap\s*\(/,
      /\bnew\s+TreeSet\s*\(/,
      /SortedDict\s*\(/,
      /SortedList\s*\(/,
      /std::map\b|std::set\b/
    ],
    minMatches: 1,
    explanation: "Tree map/set operations → O(log n)"
  }
];
function analyzeOperations(parsed) {
  const { lines } = parsed;
  const detectedOps = [];
  const explanation = [];
  const detectedComplexities = [];
  const seenOps = /* @__PURE__ */ new Set();
  for (const op of KNOWN_OPERATIONS) {
    let matchCount = 0;
    for (const pattern of op.patterns) {
      const hasMatch = lines.some((line) => pattern.test(line));
      if (hasMatch) matchCount++;
    }
    const minRequired = op.minMatches ?? 1;
    if (matchCount >= minRequired && !seenOps.has(op.name)) {
      seenOps.add(op.name);
      detectedOps.push({ label: op.name, complexity: op.complexity });
      explanation.push(op.explanation);
      detectedComplexities.push(op.complexity);
    }
  }
  if (detectedOps.length === 0) {
    return {
      timeComplexity: "O(1)",
      confidence: "high",
      operations: [],
      explanation: []
    };
  }
  const sortOrder = [
    "O(1)",
    "O(log n)",
    "O(n)",
    "O(n log n)",
    "O(n²)",
    "O(n³)",
    "O(2^n)",
    "O(n!)",
    "Unknown"
  ];
  let maxIdx = 0;
  for (const c of detectedComplexities) {
    const idx = sortOrder.indexOf(c);
    if (idx > maxIdx) maxIdx = idx;
  }
  return {
    timeComplexity: sortOrder[maxIdx],
    confidence: "high",
    operations: detectedOps,
    explanation
  };
}
const SPACE_PATTERNS = [
  // O(n) structures
  {
    name: "Array/List allocation",
    space: "O(n)",
    patterns: [
      /=\s*\[\]/,
      /=\s*\[\s*\w+\s*\*\s*\w+\s*\]/,
      // [0] * n
      /=\s*new\s+(?:Array|ArrayList|LinkedList|Vector)\s*[<(]/,
      /=\s*list\s*\(\)/,
      /=\s*\[\s*(?:None|0|False|True|-1|'')\s*\]\s*\*\s*\w+/,
      // [None]*n
      /\.append\s*\(|\.push\s*\(|\.add\s*\(/,
      /result\s*=\s*\[\]|ans\s*=\s*\[\]|res\s*=\s*\[\]/
    ]
  },
  {
    name: "Hash Map / Dictionary",
    space: "O(n)",
    patterns: [
      /=\s*\{\}/,
      /=\s*new\s+(?:HashMap|HashSet|LinkedHashMap|Hashtable)\s*[<(]/,
      /=\s*(?:defaultdict|Counter|OrderedDict)\s*\(/,
      /=\s*new\s+(?:Map|Set)\s*\(/,
      /unordered_map|unordered_set/
    ]
  },
  {
    name: "Stack / Queue",
    space: "O(n)",
    patterns: [
      /=\s*deque\s*\(\)|=\s*\[\]\s*#.*queue|=\s*\[\]\s*#.*stack/i,
      /=\s*new\s+(?:Stack|Queue|Deque|ArrayDeque|LinkedList)\s*[<(]/,
      /=\s*Collections\.deque\s*\(/
    ]
  },
  {
    name: "StringBuilder",
    space: "O(n)",
    patterns: [
      /new\s+StringBuilder\s*\(/,
      /new\s+StringBuffer\s*\(/,
      /=\s*''\s*$|=\s*""\s*$/
    ]
  },
  {
    name: "2D Array / Matrix",
    space: "O(n²)",
    patterns: [
      /\[\s*\[\s*(?:\w+|None|0|False)\s*\]\s*\*\s*[^\]\n]+\s*\]\s*\*\s*\w+/,
      // [[0]*n]*n
      /new\s+(?:int|long|double|boolean)\s*\[\s*\w+\s*\]\s*\[\s*\w+\s*\]/,
      // new int[n][n]
      /\[\s*\[\s*(?:[0-9a-zA-Z_]+|None|False|True)\s*\]\s*\*\s*[^f\n]+for\s+\w+\s+in\s+range/i,
      // [[0]*(n+1) for _ in range(m+1)]
      /\[\s*\[\s*[^\]\s]+\s+for\s+\w+\s+in\s+range\([^)]+\)\]\s+for\s+\w+\s+in\s+range/i
      // [[0 for j in range(n)] for i in range(n)]
    ]
  },
  {
    name: "Bucket Array / List of Lists",
    space: "O(n)",
    patterns: [
      /\[\s*\[\s*\]\s*for\s+\w*\s+in\s+range/,
      /\[\s*\[\s*\]\s*\*\s*\w+/
    ]
  },
  // O(1) patterns — simple variable assignments
  {
    name: "Simple variables",
    space: "O(1)",
    isConstant: true,
    patterns: [
      /^\s*(?:let|const|var|int|long|double|float|bool|char)\s+\w+\s*=/,
      /^\s*\w+\s*=\s*(?:0|1|-1|True|False|None|null|"")\s*$/
    ]
  }
];
function estimateStackSpace(hasRecursion, isHalving, branches) {
  if (!hasRecursion) {
    return { space: "O(1)", explanation: "No recursion → no call stack overhead" };
  }
  if (isHalving) {
    return { space: "O(log n)", explanation: "Recursive calls halve input → O(log n) stack depth" };
  }
  if (branches >= 2) {
    return { space: "O(n)", explanation: "Exponential recursion → call stack depth O(n) in worst case" };
  }
  return { space: "O(n)", explanation: "Linear recursion → call stack depth O(n)" };
}
function rank(c) {
  const order = ["O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)", "O(n³)", "O(2^n)", "O(n!)", "Unknown"];
  return order.indexOf(c);
}
function maxSpace(...complexities) {
  return complexities.reduce(
    (best, curr) => rank(curr) > rank(best) ? curr : best
  );
}
function analyzeSpace(parsed, hasRecursion = false, recursionIsHalving = false, recursionBranches = 1) {
  const { lines } = parsed;
  const operations = [];
  const explanation = [];
  const detectedSpaces = [];
  const seenPatterns = /* @__PURE__ */ new Set();
  for (const sp of SPACE_PATTERNS) {
    if (seenPatterns.has(sp.name)) continue;
    let matched = false;
    for (const pattern of sp.patterns) {
      if (lines.some((line) => pattern.test(line))) {
        matched = true;
        break;
      }
    }
    if (matched) {
      seenPatterns.add(sp.name);
      if (!sp.isConstant) {
        operations.push({ label: sp.name, complexity: sp.space });
        explanation.push(`${sp.name} → ${sp.space} auxiliary space`);
        detectedSpaces.push(sp.space);
      }
    }
  }
  const stackInfo = estimateStackSpace(hasRecursion, recursionIsHalving, recursionBranches);
  if (hasRecursion) {
    operations.push({ label: "Recursion call stack", complexity: stackInfo.space });
    explanation.push(stackInfo.explanation);
    detectedSpaces.push(stackInfo.space);
  }
  const auxiliarySpace = detectedSpaces.filter((c) => c !== stackInfo.space).length > 0 ? detectedSpaces.filter((c) => c !== stackInfo.space).reduce((best, curr) => rank(curr) > rank(best) ? curr : best, "O(1)") : "O(1)";
  const recursionStackSpace = hasRecursion ? stackInfo.space : "O(1)";
  const totalSpace = maxSpace(auxiliarySpace, recursionStackSpace);
  if (detectedSpaces.length === 0 && !hasRecursion) {
    explanation.push("No significant data structures detected → O(1) auxiliary space");
  }
  const confidence = detectedSpaces.some((c) => c === "Unknown") ? "low" : "high";
  return {
    spaceComplexity: totalSpace,
    auxiliarySpace,
    recursionStackSpace,
    confidence,
    operations,
    explanation
  };
}
const ALGORITHMIC_PATTERNS = [
  // ─── Sorting ──────────────────────────────────────────────
  {
    id: "sort-builtin",
    name: "Built-in Sort",
    description: "Built-in sort (typically Timsort/introsort) → O(n log n)",
    timeComplexity: "O(n log n)",
    linePatterns: [
      /\.sort\s*\(/i,
      /\bsorted\s*\(/i,
      /Arrays\.sort\s*\(/i,
      /Collections\.sort\s*\(/i,
      /std::sort\s*\(/i,
      /sort\.Slice\s*\(/i,
      /\.sort_by\s*\(/i
    ],
    minMatches: 1
  },
  // ─── Binary Search ────────────────────────────────────────
  {
    id: "binary-search-builtin",
    name: "Binary Search (built-in)",
    description: "Built-in binary search → O(log n)",
    timeComplexity: "O(log n)",
    linePatterns: [
      /bisect[._]/i,
      /binary[_\s]search/i,
      /Arrays\.binarySearch/i,
      /Collections\.binarySearch/i,
      /std::binary_search/i,
      /lower_bound|upper_bound/i
    ],
    minMatches: 1
  },
  {
    id: "binary-search-manual",
    name: "Binary Search (manual)",
    description: "Manual binary search pattern → O(log n)",
    timeComplexity: "O(log n)",
    linePatterns: [
      /\bmid\s*=\s*[\w.]+\s*[+\-]\s*[\w.]+\s*\/\/?\s*2/,
      /\bmid\s*=\s*[\w.]+\s*>>\s*1/,
      /\bleft\b.*\bright\b/,
      /while\s*\(\s*\w+\s*[<>]=?\s*\w+\s*\)/
    ],
    minMatches: 2
  },
  // ─── Hash Map / Set ───────────────────────────────────────
  {
    id: "hashmap",
    name: "Hash Map / Dictionary",
    description: "Hash map operations (avg O(1) per operation)",
    timeComplexity: "O(1)",
    linePatterns: [
      /\bnew\s+(?:HashMap|HashSet|LinkedHashMap|TreeMap)\b/,
      /\{\s*\}/,
      /\bdefaultdict\b|\bCounter\b|\bOrderedDict\b/,
      /Map\s*<|Set\s*</,
      /\bunordered_map\b|\bunordered_set\b/
    ],
    minMatches: 1
  },
  // ─── Two Pointers ─────────────────────────────────────────
  {
    id: "two-pointers",
    name: "Two Pointers",
    description: "Two pointer technique → O(n)",
    timeComplexity: "O(n)",
    linePatterns: [
      /\bleft\s*=\s*0\b/,
      /\bright\s*=\s*\w+\s*(?:\.\s*length|-\s*1)\b/,
      /\bleft\s*[<>]=?\s*\bright\b/,
      /\bleft\s*\+\+|right\s*--|left\s*\+=|right\s*-=/
    ],
    minMatches: 3
  },
  // ─── Sliding Window ───────────────────────────────────────
  {
    id: "sliding-window",
    name: "Sliding Window",
    description: "Sliding window technique → O(n)",
    timeComplexity: "O(n)",
    linePatterns: [
      /\bwindow\b|\bsliding\b/i,
      /\bstart\s*=\s*0\b/,
      /\bend\s*(?:\+\+|=\s*\w+\s*[-+])/,
      /\bmax(?:Len|Length|Size|Win)\b/i
    ],
    minMatches: 2
  },
  // ─── Dynamic Programming ──────────────────────────────────
  {
    id: "dp-1d",
    name: "Dynamic Programming (1D)",
    description: "1D DP table → O(n) space",
    timeComplexity: "O(n)",
    linePatterns: [/\bdp\s*=\s*\[/, /\bdp\s*=\s*new\s+(?:int|long|double)\s*\[/, /\bmemo\b|\bcache\b/i],
    minMatches: 1
  },
  {
    id: "dp-2d",
    name: "Dynamic Programming (2D)",
    description: "2D DP table → O(n²) space and time",
    timeComplexity: "O(n²)",
    linePatterns: [
      /\bdp\s*=\s*\[\s*\[/,
      /\bdp\s*=\s*new\s+(?:int|long)\s*\[\w+\]\s*\[\w+\]/,
      /\bdp\s*\[\s*\w+\s*\]\s*\[\s*\w+\s*\]/
    ],
    minMatches: 2
  },
  // ─── Monotonic Stack ─────────────────────────────────────
  {
    id: "monotonic-stack",
    name: "Monotonic Stack",
    description: "Monotonic stack / queue → O(n)",
    timeComplexity: "O(n)",
    linePatterns: [
      /\bstack\s*=\s*\[\]|\bstack\s*=\s*new\s+Stack/i,
      /\bstack\s*\.\s*(?:push|append|pop)\b/,
      /while\s+\bstack\b/
    ],
    minMatches: 2
  },
  // ─── Bucket Sort ──────────────────────────────────────────
  {
    id: "bucket-sort",
    name: "Bucket Sort",
    description: "Bucket sort / frequency buckets → O(n) time, O(n) space",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    linePatterns: [
      /\[\s*\[\]\s*for\s+\w+\s+in\s+range\(/i,
      /\bfreq\s*\[\s*\w+\s*\]\s*\.\s*append\(/i,
      /\bbuckets?\s*\[\s*\w+\s*\]\s*\.\s*append\(/i,
      /for\s+\w+\s+in\s+(?:freq|buckets?)\s*\[\s*\w+\s*\]/i
    ],
    minMatches: 2
  },
  // ─── DFS / BFS ────────────────────────────────────────────
  {
    id: "bfs",
    name: "BFS (Breadth-First Search)",
    description: "Breadth-first search → O(V + E)",
    timeComplexity: "O(n)",
    linePatterns: [
      /\bqueue\s*=\s*(?:deque|\[\]|new\s+(?:Queue|LinkedList|ArrayDeque))/i,
      /\bqueue\s*\.\s*(?:append|push|offer|add)\b/,
      /\bqueue\s*\.\s*(?:popleft|poll|remove|shift)\b/
    ],
    minMatches: 2
  },
  {
    id: "dfs",
    name: "DFS (Depth-First Search)",
    description: "Depth-first search → O(V + E)",
    timeComplexity: "O(n)",
    linePatterns: [
      /\bdef\s+dfs\b|\bfunction\s+dfs\b|\bconst\s+dfs\b/i,
      /\bdfs\s*\(/,
      /\bvisited\b/
    ],
    minMatches: 2
  }
];
function detectPatterns(code) {
  const detected = [];
  const lines = code.split("\n");
  for (const pattern of ALGORITHMIC_PATTERNS) {
    let matchCount = 0;
    for (const linePattern of pattern.linePatterns) {
      const matches = lines.some((line) => linePattern.test(line));
      if (matches) matchCount++;
    }
    const minRequired = pattern.minMatches ?? 1;
    if (matchCount >= minRequired) {
      detected.push({
        name: pattern.name,
        description: pattern.description,
        timeComplexity: pattern.timeComplexity
      });
    }
  }
  return detected;
}
function generateSuggestions(parsed, timeComplexity, spaceComplexity, operations, patterns, loopResult, recursionResult) {
  const suggestions = [];
  const { raw: code, lines, language } = parsed;
  const lowerCode = code.toLowerCase();
  if (recursionResult.detected && (recursionResult.timeComplexity === "O(2^n)" || timeComplexity === "O(2^n)")) {
    const isPython = language === "python" || language === "python3";
    const memoHint = isPython ? "Use `@functools.lru_cache(None)` or a `memo = {}` dictionary" : "Use a memoization table/Map or iterative Dynamic Programming (DP)";
    suggestions.push({
      title: "Add Memoization or Dynamic Programming",
      description: `Your recursive function exhibits exponential branching without caching overlapping subproblems. ${memoHint} to avoid re-evaluating states.`,
      type: "time",
      potentialImprovement: "O(2^n) → O(n) or O(n · state_space)"
    });
  }
  if (timeComplexity === "O(n²)" || timeComplexity === "O(n³)") {
    const hasLinearLookup = lines.some(
      (l) => /(?:in\s+\w+|\.indexOf|\.includes|\.contains|indexOf\(|find\()/i.test(l)
    ) || lines.some((l) => /for\s+.*\s+in\s+.*:\s*for\s+.*in\s+/i.test(l));
    if (hasLinearLookup) {
      suggestions.push({
        title: "Use a Hash Set / Hash Map for O(1) Lookups",
        description: "Nested linear searches or checking pairs inside nested loops cause quadratic complexity. Store elements in a Hash Set or Hash Map beforehand to perform lookups in O(1) average time.",
        type: "time",
        potentialImprovement: "O(n²) → O(n)"
      });
    }
    if (timeComplexity === "O(n³)") {
      suggestions.push({
        title: "Optimize 3-Level Nesting via Sorting & Two Pointers",
        description: "Triple-nested loops yield cubic time. If searching for triplets (e.g. 3Sum), sorting the array once (O(n log n)) and using a Two-Pointer traversal reduces the nested dimensions to O(n²).",
        type: "time",
        potentialImprovement: "O(n³) → O(n²)"
      });
    } else if (!hasLinearLookup) {
      suggestions.push({
        title: "Explore Two Pointers or Sliding Window",
        description: "If the nested loops are iterating over subarrays or pairs, check if the problem can be solved in a single pass using the Two Pointers or Sliding Window technique.",
        type: "pattern",
        potentialImprovement: "O(n²) → O(n)"
      });
    }
  }
  const hasSlowPop = (language === "python" || language === "python3") && lines.some((l) => /\.pop\s*\(\s*0\s*\)/.test(l));
  const hasSlowShift = (language === "javascript" || language === "typescript") && lines.some((l) => /\.shift\s*\(\s*\)/.test(l));
  if (hasSlowPop) {
    suggestions.push({
      title: "Replace list.pop(0) with collections.deque",
      description: "`list.pop(0)` takes O(n) time because all remaining elements must shift left in memory. Use `from collections import deque` and `queue.popleft()` for O(1) removals.",
      type: "time",
      potentialImprovement: "O(n) per pop → O(1)"
    });
  } else if (hasSlowShift) {
    suggestions.push({
      title: "Optimize Array.prototype.shift()",
      description: "`array.shift()` runs in O(n) time. For BFS or queue workloads, maintain an integer pointer index (e.g. `let head = 0`) instead of shifting the array.",
      type: "time",
      potentialImprovement: "O(n) per dequeue → O(1)"
    });
  }
  const hasStringConcatInLoop = lines.some((l) => /(?:\+=|\+)\s*["'\w]+\s*;?$/.test(l)) && loopResult.timeComplexity !== "O(1)";
  if (hasStringConcatInLoop) {
    if (language === "python" || language === "python3") {
      suggestions.push({
        title: "Use list.append() and ''.join() for Strings",
        description: "Strings in Python are immutable. Appending (`+=`) in a loop creates new string copies each time (O(n²)). Append characters to a list and use `''.join(chars)` at the end for O(n).",
        type: "best-practice",
        potentialImprovement: "Reduces string allocation overhead"
      });
    } else if (language === "java" || language === "csharp") {
      suggestions.push({
        title: "Use StringBuilder for String Building",
        description: "Repeated string concatenation inside loops allocates new strings. Use `StringBuilder` to accumulate output in O(n) total time.",
        type: "best-practice",
        potentialImprovement: "Avoids O(n²) string copy allocations"
      });
    }
  }
  const hasSort = patterns.some((p) => p.name.toLowerCase().includes("sort"));
  if (hasSort && !lowerCode.includes("binary") && !lowerCode.includes("merge")) {
    suggestions.push({
      title: "Use a Heap / Priority Queue for Top-K Elements",
      description: "If the problem only requires finding the K largest or smallest elements, maintaining a Min/Max Heap of size K takes O(n log k) time instead of sorting the whole array in O(n log n).",
      type: "time",
      potentialImprovement: "O(n log n) → O(n log k)"
    });
  }
  if (spaceComplexity === "O(n)" && !recursionResult.detected && patterns.some((p) => p.name === "Two Pointers" || p.name === "Sliding Window")) {
    suggestions.push({
      title: "Reduce Auxiliary Space with In-Place Pointers",
      description: "If problem constraints allow modifying the input array in-place, you can eliminate auxiliary data structure allocations to reach O(1) extra space.",
      type: "space",
      potentialImprovement: "O(n) space → O(1) auxiliary space"
    });
  }
  if ((timeComplexity === "O(1)" || timeComplexity === "O(log n)" || timeComplexity === "O(n)" && spaceComplexity === "O(1)") && suggestions.length === 0) {
    suggestions.push({
      title: "Optimal Time & Space Complexity",
      description: "Your solution has optimal asymptotic complexity. Make sure to test edge cases: empty inputs, single element, negative numbers, and integer bounds.",
      type: "best-practice"
    });
  }
  return suggestions;
}
function lowerConfidence(a, b) {
  if (a === "low" || b === "low") return "low";
  if (a === "medium" || b === "medium") return "medium";
  return "high";
}
function dominantComplexity(complexities) {
  const known = complexities.filter((c) => c !== "Unknown");
  if (known.length === 0) return "Unknown";
  let maxIdx = 0;
  for (const c of known) {
    const idx = COMPLEXITY_ORDER.indexOf(c);
    if (idx > maxIdx) maxIdx = idx;
  }
  return COMPLEXITY_ORDER[maxIdx];
}
function analyzeComplexitySync(code, language) {
  const rawLines = code.split("\n").filter((l) => l.trim().length > 0);
  const lines = rawLines.map((l) => l.trim());
  const parsed = {
    language,
    raw: code,
    lines,
    rawLines
  };
  return runAnalysis(parsed);
}
async function analyzeComplexity(code, language) {
  const parsed = await parseCode(code, language);
  return runAnalysis(parsed);
}
function runAnalysis(parsed) {
  const { raw: code, language } = parsed;
  const loopResult = analyzeLoops(parsed);
  const recursionResult = analyzeRecursion(parsed);
  const opResult = analyzeOperations(parsed);
  const patterns = detectPatterns(code);
  const recursionInfo = recursionResult.recursionInfos[0];
  const spaceResult = analyzeSpace(
    parsed,
    recursionResult.detected,
    recursionInfo?.isHalving ?? false,
    recursionInfo?.branches ?? 1
  );
  const allTimeCandidates = [];
  const allExplanations = [];
  if (loopResult.timeComplexity !== "O(1)" || loopResult.operations.length > 0) {
    allTimeCandidates.push(loopResult.timeComplexity);
    allExplanations.push(...loopResult.explanation);
  }
  if (recursionResult.detected) {
    allTimeCandidates.push(recursionResult.timeComplexity);
    allExplanations.push(...recursionResult.explanation);
  }
  if (opResult.timeComplexity !== "O(1)" || opResult.operations.length > 0) {
    allTimeCandidates.push(opResult.timeComplexity);
    allExplanations.push(...opResult.explanation);
  }
  for (const p of patterns) {
    if (!opResult.operations.some((o) => o.label === p.name)) {
      allTimeCandidates.push(p.timeComplexity);
    }
  }
  const finalTime = allTimeCandidates.length === 0 ? "O(1)" : dominantComplexity(allTimeCandidates);
  let finalConfidence = lowerConfidence(
    loopResult.confidence,
    recursionResult.detected ? recursionResult.confidence : "high"
  );
  finalConfidence = lowerConfidence(finalConfidence, spaceResult.confidence);
  if (language !== "javascript" && language !== "typescript" && finalConfidence === "high") {
    finalConfidence = "medium";
  }
  const allOperations = [
    ...loopResult.operations,
    ...recursionResult.operations,
    ...opResult.operations,
    ...spaceResult.operations
  ];
  const uncertainties = [];
  if (finalTime === "Unknown") {
    uncertainties.push("Unable to confidently determine time complexity — code may use indirect recursion or complex dynamic dispatch.");
  }
  if (language !== "javascript" && language !== "typescript") {
    uncertainties.push(
      `Analysis for ${language} uses regex-based pattern matching (no full AST). Confidence may be lower than indicated.`
    );
  }
  if (finalConfidence === "low") {
    uncertainties.push("Multiple uncertain factors detected. Consider manual analysis.");
  }
  if (allTimeCandidates.length > 1) {
    allExplanations.push(
      `Overall time complexity (dominant term): ${finalTime}`
    );
  } else if (allTimeCandidates.length === 0) {
    allExplanations.push("No loops, recursion, or expensive operations detected → O(1)");
  }
  allExplanations.push(...spaceResult.explanation);
  const suggestions = generateSuggestions(
    parsed,
    finalTime,
    spaceResult.spaceComplexity,
    allOperations,
    patterns,
    loopResult,
    recursionResult
  );
  return {
    time: finalTime,
    space: spaceResult.spaceComplexity,
    confidence: finalConfidence,
    explanation: [...new Set(allExplanations)],
    // deduplicate
    operations: allOperations,
    patterns,
    suggestions: suggestions.length > 0 ? suggestions : void 0,
    uncertainties: uncertainties.length > 0 ? uncertainties : void 0,
    aiUsed: false
  };
}
const complexityAnalyzer = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  analyzeComplexity,
  analyzeComplexitySync
}, Symbol.toStringTag, { value: "Module" }));
class StaticAnalyzer {
  analyze(code, language) {
    if (!code || code.trim().length === 0) {
      return {
        time: "O(1)",
        space: "O(1)",
        confidence: "low",
        explanation: ["No code provided for analysis."],
        operations: [],
        patterns: [],
        uncertainties: ["Empty code submitted."]
      };
    }
    try {
      return analyzeComplexitySync(code, language);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown analysis error";
      return {
        time: "Unknown",
        space: "Unknown",
        confidence: "low",
        explanation: [`Analysis failed: ${msg}`],
        operations: [],
        patterns: [],
        uncertainties: ["Internal analysis error — please try again."]
      };
    }
  }
}
const DEFAULT_MODELS = {
  gemini: "gemini-1.5-flash",
  openai: "gpt-4o-mini",
  groq: "llama3-8b-8192",
  claude: "claude-3-5-haiku-20241022",
  ollama: "llama3",
  custom: "gpt-4o-mini"
};
const PROVIDER_MODELS = {
  gemini: ["gemini-1.5-flash", "gemini-2.0-flash", "gemini-1.5-pro"],
  groq: [
    "llama3-8b-8192",
    "llama3-70b-8192",
    "mixtral-8x7b-32768",
    "gemma2-9b-it",
    "deepseek-r1-distill-llama-70b",
    "llama-3.2-3b-preview",
    "llama-3.2-11b-vision-preview",
    "llama-3.1-8b-instant",
    "llama-3.1-70b-versatile"
  ],
  openai: ["gpt-4o-mini", "gpt-4o", "o3-mini", "gpt-3.5-turbo"],
  claude: [
    "claude-3-5-haiku-20241022",
    "claude-3-haiku-20240307",
    "claude-3-5-sonnet-20241022"
  ],
  ollama: ["llama3", "codellama", "mistral", "qwen2.5-coder"],
  custom: ["gpt-4o-mini", "llama3-8b-8192"]
};
async function fetchLiveModels(provider, apiKey, customEndpoint) {
  try {
    if (provider === "groq" || provider === "openai" || provider === "custom") {
      const url = provider === "groq" ? "https://api.groq.com/openai/v1/models" : provider === "openai" ? "https://api.openai.com/v1/models" : customEndpoint ? customEndpoint.replace(/\/chat\/completions\/?$/, "/models") : "https://api.openai.com/v1/models";
      const headers = {};
      if (apiKey) headers["Authorization"] = `Bearer ${apiKey}`;
      const res = await fetch(url, { headers });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data?.data)) {
          const ids = data.data.map((m) => m.id).filter((id) => typeof id === "string" && !id.includes("whisper") && !id.includes("embedding") && !id.includes("tts") && !id.includes("dall-e") && !id.includes("guard"));
          if (ids.length > 0) return ids.sort();
        }
      }
    }
  } catch (e) {
    console.warn("Could not fetch live models:", e);
  }
  return PROVIDER_MODELS[provider] || [];
}
const DEFAULT_ENDPOINTS = {
  gemini: "https://generativelanguage.googleapis.com/v1beta/models/",
  openai: "https://api.openai.com/v1/chat/completions",
  groq: "https://api.groq.com/openai/v1/chat/completions",
  claude: "https://api.anthropic.com/v1/messages",
  ollama: "http://localhost:11434/v1/chat/completions",
  custom: "https://api.openai.com/v1/chat/completions"
};
class AIAnalyzer {
  constructor(config) {
    __publicField(this, "config");
    this.config = config;
  }
  analyze(code, language) {
    console.warn("AIAnalyzer.analyze called synchronously — use analyzeAsync");
    return this.fallback();
  }
  async analyzeAsync(code, language) {
    const { provider, apiKey } = this.config;
    if (!apiKey && provider !== "ollama") {
      return {
        ...this.fallback(),
        explanation: [
          "AI analysis requires an API key. Please configure your key in extension Settings ⚙️."
        ]
      };
    }
    try {
      if (provider === "gemini") {
        return await this.callGemini(code, language);
      } else if (provider === "claude") {
        return await this.callClaude(code, language);
      } else {
        return await this.callOpenAICompatible(code, language);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Unknown AI error";
      return {
        ...this.fallback(),
        explanation: [`AI analysis request failed: ${msg}`]
      };
    }
  }
  // ─── Gemini API Handler ──────────────────────────────────
  async callGemini(code, language) {
    const model = this.config.model || DEFAULT_MODELS.gemini;
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${this.config.apiKey}`;
    const prompt = buildAnalysisPrompt(code, language);
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: "application/json"
        }
      })
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Gemini API error (${response.status}): ${errText}`);
    }
    const data = await response.json();
    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) throw new Error("Empty response received from Gemini");
    return parseAIResponse(rawText);
  }
  // ─── Claude API Handler ──────────────────────────────────
  async callClaude(code, language) {
    const model = this.config.model || DEFAULT_MODELS.claude;
    const url = this.config.endpoint || DEFAULT_ENDPOINTS.claude;
    const prompt = buildAnalysisPrompt(code, language);
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": this.config.apiKey,
        "anthropic-version": "2023-06-01",
        "anthropic-dangerous-direct-browser-access": "true"
      },
      body: JSON.stringify({
        model,
        max_tokens: 1500,
        messages: [{ role: "user", content: prompt }]
      })
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Claude API error (${response.status}): ${errText}`);
    }
    const data = await response.json();
    const rawText = data.content?.[0]?.text;
    if (!rawText) throw new Error("Empty response received from Claude");
    return parseAIResponse(rawText);
  }
  // ─── OpenAI-Compatible Handler (OpenAI, Groq, Ollama) ─────
  async callOpenAICompatible(code, language) {
    const provider = this.config.provider;
    const url = this.config.endpoint || DEFAULT_ENDPOINTS[provider] || DEFAULT_ENDPOINTS.openai;
    const model = this.config.model || DEFAULT_MODELS[provider] || "gpt-4o-mini";
    const prompt = buildAnalysisPrompt(code, language);
    const headers = {
      "Content-Type": "application/json"
    };
    if (this.config.apiKey) {
      headers["Authorization"] = `Bearer ${this.config.apiKey}`;
    }
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: "You are an expert computational complexity analyst. You must analyze the asymptotic Time and Space Complexity of code with mathematical precision and respond ONLY with valid JSON."
          },
          { role: "user", content: prompt }
        ],
        temperature: 0.1,
        response_format: { type: "json_object" }
      })
    });
    if (!response.ok) {
      const errText = await response.text();
      throw new Error(
        `${provider.toUpperCase()} API error (${response.status}): ${errText}`
      );
    }
    const data = await response.json();
    const rawText = data.choices?.[0]?.message?.content;
    if (!rawText) throw new Error("Empty response from AI endpoint");
    return parseAIResponse(rawText);
  }
  fallback() {
    return {
      time: "Unknown",
      space: "Unknown",
      confidence: "low",
      explanation: ["AI analysis unavailable."],
      operations: [],
      patterns: [],
      aiUsed: true
    };
  }
}
function normalizeBigO(raw) {
  if (typeof raw !== "string") return "Unknown";
  const s = raw.trim().replace(/\s+/g, " ").toLowerCase();
  if (/o\(1\)/.test(s) || s === "constant" || s === "1") return "O(1)";
  if (/o\(log\s*n\)/.test(s) || /o\(logn\)/.test(s)) return "O(log n)";
  if (/o\(n\s*log\s*n\)/.test(s) || /o\(n\*log\s*n\)/.test(s) || /o\(nlogn\)/.test(s) || /o\(n\s*log\s*k\)/.test(s) || /o\(n\s*log\s*u\)/.test(s))
    return "O(n log n)";
  if (/o\(n\^?2\)/.test(s) || /o\(n²\)/.test(s) || /o\(n\*n\)/.test(s)) return "O(n²)";
  if (/o\(n\^?3\)/.test(s) || /o\(n³\)/.test(s)) return "O(n³)";
  if (/o\(2\^?n\)/.test(s) || /o\(2ⁿ\)/.test(s)) return "O(2^n)";
  if (/o\(n!\)/.test(s)) return "O(n!)";
  if (/o\(n\)/.test(s) || /o\(n\s*\+\s*k\)/.test(s) || /o\(n\s*\+\s*m\)/.test(s) || s === "linear") return "O(n)";
  const validBigO = /* @__PURE__ */ new Set([
    "O(1)",
    "O(log n)",
    "O(n)",
    "O(n log n)",
    "O(n²)",
    "O(n³)",
    "O(2^n)",
    "O(n!)",
    "Unknown"
  ]);
  for (const v of validBigO) {
    if (s.includes(v.toLowerCase())) return v;
  }
  return "Unknown";
}
function buildAnalysisPrompt(code, language) {
  return `You are an expert computational algorithm analyst for competitive programming (LeetCode / NeetCode).
Analyze the asymptotic Time Complexity and Auxiliary Space Complexity of the following ${language} code with mathematical precision.

\`\`\`${language}
${code}
\`\`\`

IMPORTANT ASYMPTOTIC RULES:
1. Python's \`sorted()\` / \`list.sort()\` or Java/C++ \`Arrays.sort()\` / \`std::sort()\` takes O(m log m) where m is the number of elements being sorted.
2. Grouping/counting elements into a hash table or defaultdict takes O(n) time and O(n) space.
3. Sorting the unique frequencies/keys of an array of size n with u unique values takes O(u log u) which is O(n log n) worst-case.
4. BUCKET SORT / FLATTENED NESTED LOOPS: When a nested loop iterates over frequency buckets (e.g. \`for i in range(len(freq)-1, 0, -1): for num in freq[i]:\`), the sum of lengths of all buckets \`freq[i]\` across ALL iterations is at most n (each element was placed in exactly one bucket). Thus, the inner loop executes at most n times in TOTAL across the entire execution. The total time complexity is O(n), NOT O(n²).
5. Total Time = (Time of loops/preprocessing) + (Time of sorting/nested operations). The dominant term determines the final Big-O.
6. Auxiliary Space = extra memory allocated (excluding the output container unless specified).

You MUST reason step-by-step FIRST before giving the final time and space complexity.

Respond ONLY with valid JSON in this structure:
{
  "step_by_step_analysis": [
    "Step 1: Loop through nums takes O(n) time to populate defaultdict with frequencies.",
    "Step 2: unique.values() has u unique elements. Sorting them with sorted() takes O(u log u) = O(n log n) time.",
    "Step 3: Slicing the first k elements and list comprehension takes O(k) time.",
    "Step 4: Dominant term is O(n log n) time."
  ],
  "time": "O(n log n)",
  "space": "O(n)",
  "confidence": "high",
  "operations": [
    {"label": "Frequency collection loop", "complexity": "O(n)"},
    {"label": "Built-in Timsort (sorted)", "complexity": "O(n log n)"},
    {"label": "Hash Map storage", "complexity": "O(n)"}
  ],
  "patterns": [
    {"name": "Sorting / Hash Table", "description": "Frequency grouping with Timsort", "timeComplexity": "O(n log n)"}
  ],
  "suggestions": [
    {
      "title": "Use Bucket Sort / Min-Heap for Optimal Efficiency",
      "description": "Concrete explanation of how the optimal algorithm works and why it reduces time or space.",
      "type": "time",
      "potentialImprovement": "O(n log n) → O(n)",
      "suggestedCode": "def optimalSolution(nums, k):
    # Complete, production-ready solution in ${language}
    pass"
    }
  ]
}

Available time and space values: "O(1)", "O(log n)", "O(n)", "O(n log n)", "O(n²)", "O(n³)", "O(2^n)", "O(n!)", "Unknown"
Available confidence values: "high", "medium", "low"`;
}
function parseAIResponse(text) {
  try {
    let clean = text.trim();
    if (clean.startsWith("```")) {
      clean = clean.replace(/^```(?:json)?\n?/, "").replace(/```$/, "").trim();
    }
    const json = JSON.parse(clean);
    const time = normalizeBigO(json.time);
    const space = normalizeBigO(json.space);
    const confidence = ["high", "medium", "low"].includes(json.confidence) ? json.confidence : "high";
    let explanation = [];
    if (Array.isArray(json.step_by_step_analysis) && json.step_by_step_analysis.length > 0) {
      explanation = json.step_by_step_analysis.map(String);
    } else if (Array.isArray(json.explanation) && json.explanation.length > 0) {
      explanation = json.explanation.map(String);
    } else {
      explanation = [`Time: ${time}, Space: ${space}`];
    }
    const operations = Array.isArray(json.operations) ? json.operations.map((op) => ({
      label: String(op.label || "Operation"),
      complexity: normalizeBigO(op.complexity)
    })) : [];
    const patterns = Array.isArray(json.patterns) ? json.patterns.map((p) => ({
      name: String(p.name || "Pattern"),
      description: String(p.description || ""),
      timeComplexity: normalizeBigO(p.timeComplexity || p.complexity)
    })) : [];
    const suggestions = Array.isArray(json.suggestions) ? json.suggestions.map((s) => ({
      title: String(s.title || "Optimization Tip"),
      description: String(s.description || ""),
      type: ["time", "space", "pattern", "best-practice"].includes(s.type) ? s.type : "time",
      potentialImprovement: s.potentialImprovement ? String(s.potentialImprovement) : void 0,
      suggestedCode: s.suggestedCode ? String(s.suggestedCode).trim() : void 0
    })) : [];
    return {
      time,
      space,
      confidence,
      explanation,
      operations,
      patterns,
      suggestions: suggestions.length > 0 ? suggestions : void 0,
      aiUsed: true
    };
  } catch (err) {
    return {
      time: "Unknown",
      space: "Unknown",
      confidence: "low",
      explanation: [`Could not parse AI response: ${text.slice(0, 100)}...`],
      operations: [],
      patterns: [],
      aiUsed: true
    };
  }
}
const _HybridAnalyzer = class _HybridAnalyzer {
  constructor(settings) {
    __publicField(this, "settings");
    this.settings = settings;
  }
  async analyze(code, language) {
    const { aiEnabled, analysisMode, aiApiKey, aiProvider, aiEndpoint, aiModel } = this.settings;
    if (!aiEnabled || analysisMode === "static" || !aiApiKey && aiProvider !== "ollama") {
      return _HybridAnalyzer.staticAnalyzer.analyze(code, language);
    }
    const aiConfig = {
      provider: aiProvider || "groq",
      apiKey: aiApiKey || "",
      endpoint: aiEndpoint,
      model: aiModel
    };
    const aiAnalyzer = new AIAnalyzer(aiConfig);
    try {
      const aiResult = await aiAnalyzer.analyzeAsync(code, language);
      if (aiResult.time !== "Unknown" && !aiResult.explanation?.[0]?.includes("failed")) {
        return {
          ...aiResult,
          aiUsed: true,
          confidence: "high"
        };
      }
      const staticFallback = _HybridAnalyzer.staticAnalyzer.analyze(code, language);
      return {
        ...staticFallback,
        uncertainties: [
          ...staticFallback.uncertainties || [],
          aiResult.explanation?.[0] || "AI request failed. Showing local static analysis."
        ]
      };
    } catch (e) {
      console.warn("AI analysis failed, falling back to static analysis:", e);
      const staticFallback = _HybridAnalyzer.staticAnalyzer.analyze(code, language);
      return {
        ...staticFallback,
        uncertainties: [
          ...staticFallback.uncertainties || [],
          `AI request error: ${e instanceof Error ? e.message : String(e)}`
        ]
      };
    }
  }
};
__publicField(_HybridAnalyzer, "staticAnalyzer", new StaticAnalyzer());
let HybridAnalyzer = _HybridAnalyzer;
const DEFAULT_SETTINGS = {
  aiEnabled: false,
  aiProvider: "gemini",
  aiApiKey: "",
  aiEndpoint: "",
  aiModel: "gemini-1.5-flash",
  analysisMode: "hybrid",
  theme: "auto"
};
function getStorageArea() {
  if (typeof chrome === "undefined" || !chrome.storage) {
    return null;
  }
  return chrome.storage.sync || chrome.storage.local;
}
async function loadExtensionSettings() {
  const storage = getStorageArea();
  if (!storage) {
    return { ...DEFAULT_SETTINGS };
  }
  return new Promise((resolve) => {
    storage.get(
      ["aiEnabled", "aiProvider", "aiApiKey", "aiEndpoint", "aiModel", "analysisMode", "theme"],
      (res) => {
        if (!res || Object.keys(res).length === 0) {
          if (chrome.storage?.local && storage !== chrome.storage.local) {
            chrome.storage.local.get(
              ["aiEnabled", "aiProvider", "aiApiKey", "aiEndpoint", "aiModel", "analysisMode", "theme"],
              (localRes) => {
                if (localRes && Object.keys(localRes).length > 0) {
                  resolve({ ...DEFAULT_SETTINGS, ...localRes });
                } else {
                  resolve({ ...DEFAULT_SETTINGS });
                }
              }
            );
            return;
          }
          resolve({ ...DEFAULT_SETTINGS });
          return;
        }
        resolve({
          aiEnabled: res.aiEnabled ?? DEFAULT_SETTINGS.aiEnabled,
          aiProvider: res.aiProvider ?? DEFAULT_SETTINGS.aiProvider,
          aiApiKey: res.aiApiKey ?? DEFAULT_SETTINGS.aiApiKey,
          aiEndpoint: res.aiEndpoint ?? DEFAULT_SETTINGS.aiEndpoint,
          aiModel: res.aiModel ?? DEFAULT_SETTINGS.aiModel,
          analysisMode: res.analysisMode ?? DEFAULT_SETTINGS.analysisMode,
          theme: res.theme ?? DEFAULT_SETTINGS.theme
        });
      }
    );
  });
}
async function saveExtensionSettings(settings) {
  if (typeof chrome === "undefined" || !chrome.storage) {
    return false;
  }
  return new Promise((resolve) => {
    const dataToSave = { ...settings };
    if (chrome.storage.sync) {
      try {
        chrome.storage.sync.set(dataToSave, () => {
          if (chrome.storage.local) {
            chrome.storage.local.set(dataToSave, () => resolve(true));
          } else {
            resolve(true);
          }
        });
        return;
      } catch (e) {
        console.warn("Sync storage failed, falling back to local:", e);
      }
    }
    if (chrome.storage.local) {
      chrome.storage.local.set(dataToSave, () => resolve(true));
    } else {
      resolve(false);
    }
  });
}
export {
  AIAnalyzer as A,
  DEFAULT_SETTINGS as D,
  HybridAnalyzer as H,
  PROVIDER_MODELS as P,
  __vitePreload as _,
  analyzeComplexitySync as a,
  DEFAULT_MODELS as b,
  DEFAULT_ENDPOINTS as c,
  complexityAnalyzer as d,
  fetchLiveModels as f,
  loadExtensionSettings as l,
  saveExtensionSettings as s
};
