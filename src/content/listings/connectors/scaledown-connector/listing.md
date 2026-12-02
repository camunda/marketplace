---
id: 874179
name: "ScaleDown Connector"
creatorType: "community"
creatorName: "Rajesh Ponna"
creatorUrl: "https://github.com/rajeshponna"
categories:
  - "AI Services"
useCases:
  - "Human Task orchestration"
resourceTypes:
  - "Connector Template"
runtimes:
  - "bundle"
connectorTypes:
  - "outbound"
compatibleVersions:
  - "8.9"
availability: "open-source"
description: "Classify, extract and summarize documents"
seoDescription: "Connector for ScaleDown task-specific AI models. Classify, extract, summarize, and compress text, PDFs, and images in your Camunda processes, with built-in OCR and confidence scores. Weak results go to a person for review, so Camunda stays in control."
templates:
  - name: "ScaleDown Connector"
    url: "https://raw.githubusercontent.com/rajeshponna/camunda-scaledown-connector/main/element-templates/scaledown-connector.json"
smTemplate: "https://github.com/rajeshponna/camunda-scaledown-connector"
links:
  github: "https://github.com/rajeshponna/camunda-scaledown-connector"
  docs: "https://github.com/rajeshponna/camunda-scaledown-connector#readme"
  support: "https://github.com/rajeshponna/camunda-scaledown-connector/issues"
lastModified: "2026-12-02"
---

Bring ScaleDown's task-specific AI models into your BPMN processes. One outbound connector gives you five operations: Classify a message or document with your own yes/no rubrics, answer several choice, yes/no, and scoring questions at once with Decisions, Extract fields and line items from invoices and forms, Summarize long documents for reviewers, and Compress long context before an LLM or AI agent call.

It works on plain text, PDF, JPEG, PNG, and TIFF, with OCR built into the same call, so a file uploaded in a Camunda form can go straight to the task. Every answer comes back as structured data with a confidence score, ready for gateways, DMN, and user task forms, with no prompt parsing or JSON repair.

Camunda stays in control: set a minimum confidence per task, and low-confidence results set needsReview so a person can check them in a user task, or raise a BPMN error if you prefer. Clear error codes separate permanent problems (bad input, bad key, no credits), which fail at once, from temporary ones (rate limits, timeouts, outages), which are retried with backoff. The API key is stored as a Camunda secret.

The repository includes the element template, an example process with a start form and sample invoice, and a detailed README explaining every template field.

## Features

### Five AI operations in one connector

Classify, Decisions, Extract, Summarize, and Compress from a single service task. Pick the operation from a dropdown and only its fields are shown in the properties panel.

### Documents and OCR built in

Send text, PDF, JPEG, PNG, or TIFF. A file uploaded in a Camunda form goes straight to the task, and ScaleDown reads it with OCR in the same call. The extracted text can be returned for audits.

### Structured output, no parsing

Constrained decoding returns exactly the labels, fields, and answer types you define, ready for gateways, DMN, and user task forms. No prompt parsing or JSON repair.

### Confidence and human review

Every answer has a confidence score. Set a minimum per task and weak results set needsReview so a person checks them in a user task, or raise a BPMN error instead. Camunda stays in control.

### Smart errors and retries

Clear error codes for every failure. Bad input, a bad API key, or missing credits fail at once, while rate limits, timeouts, and outages are retried with backoff and honor Retry-After.

### Lower LLM cost with Compress

Shrink long policies, retrieved documents, or chat history before they reach an LLM or AI agent. Your question is kept intact and the connector reports the tokens saved.
