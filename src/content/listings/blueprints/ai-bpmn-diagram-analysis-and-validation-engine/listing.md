---
id: 874110
name: "AI BPMN Diagram Analysis & Validation Engine"
legacySlug: "ai-bpmn-diagram-analysis-validation-engine"
creatorType: "partner"
creatorName: "ilume Informatik AG"
creatorUrl: "https://ilume.de/camunda"
categories: 
  - "Patterns"
industries: 
  - "Technology"
useCases: 
  - "Agentic AI orchestration"
compatibleVersions: 
  - "8.9"
  - "8.10"
availability: "listing-only"
description: "AI-powered validation for BPMN diagrams"
seoDescription: "This Chrome extension for Web Modeler analyzes BPMN diagrams for silent FEEL errors and hard-coded credentials while you model, so you catch them before deployment. An optional second-opinion review by Claude on Amazon Bedrock explains a finding and suggests a concrete fix."
video: "https://www.youtube.com/watch?v=lrEtnspJUss"
links: 
  support: "https://forum.camunda.io/"
lastModified: "2026-11-10"
---

This Chrome extension for Web Modeler analyzes BPMN diagrams for silent FEEL errors and hard-coded credentials while you model, so you catch them before deployment. An optional second-opinion review by Claude on Amazon Bedrock explains a finding and suggests a concrete fix.

## Features

### Catch errors while you model

The extension sits right alongside your other extensions, with nothing separate to set up. One click on the icon in the Modeler toolbar opens the side panel and starts the analysis, right where you are already working.

### Silent failure detection

Finds wrong-path field accesses and read-before-write ordering errors in FEEL expressions: the kind of bug that evaluates to null at runtime without ever raising an incident in Operate.

### Diagram-linked findings

Every finding card is tied directly to the diagram. Open a card and the exact element it refers to lights up on the canvas. Click that element instead, and the matching card opens. Only one card stays open at a time.

### Second opinion via Claude on Amazon Bedrock

For findings that call for deeper judgment, "How to fix" sends what the analysis already found to Claude on Amazon Bedrock. The response comes back as a verdict, the reasoning behind it, and a concrete fix in code, with a best-practice note added where it matters.

### Hard-coded credential detection

A separate detector flags values matching known credential patterns, such as AWS access keys, directly in the diagram. A secret that belongs in a vault no longer sits unnoticed in plain BPMN XML.
