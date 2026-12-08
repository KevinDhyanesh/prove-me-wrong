# Graph Report - gcode  (2026-12-08)

## Corpus Check
- Corpus is ~4,733 words - fits in a single context window. You may not need a graph.

## Summary
- 86 nodes · 117 edges · 11 communities (4 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 4
- Community 5
- Community 6
- Community 7

## God Nodes (most connected - your core abstractions)
1. `Analyzer()` - 5 edges
2. `Results()` - 5 edges
3. `verifyResult()` - 5 edges
4. `analyze()` - 4 edges
5. `SourceRecord` - 4 edges
6. `quoteAppearsIn()` - 4 edges
7. `checkClaims()` - 4 edges
8. `search()` - 4 edges
9. `Decision()` - 3 edges
10. `normaliseWhitespace()` - 3 edges

## Surprising Connections (you probably didn't know these)
- `Page()` --calls--> `Analyzer()`  [EXTRACTED]
  app/src/app/page.tsx → app/src/app/Analyzer.tsx
- `analyze()` --calls--> `verifyResult()`  [EXTRACTED]
  app/src/lib/analyze.ts → app/src/lib/verify.ts

## Import Cycles
- None detected.

## Communities (11 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.19
Nodes (12): checkClaims(), CheckedClaim, CheckedQuote, CheckedResult, normaliseWhitespace(), quoteAppearsIn(), RawClaim, RawQuote (+4 more)

### Community 1 - "Community 1"
Cohesion: 0.17
Nodes (8): Analyzer(), Claim, Decision(), Feature, Quote, Result, Results(), Page()

### Community 2 - "Community 2"
Cohesion: 0.22
Nodes (7): analyze(), buildPrompt(), claim, model(), quote, schema, RawResult

### Community 6 - "Community 6"
Cohesion: 0.50
Nodes (3): bad(), maxDuration, POST()

## Knowledge Gaps
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `SourceRecord` connect `Community 0` to `Community 2`, `Community 4`?**
  _High betweenness centrality (0.012) - this node is a cross-community bridge._