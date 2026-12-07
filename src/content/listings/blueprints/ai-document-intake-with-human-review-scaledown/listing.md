---
id: 874180
name: "AI Document Intake with Human Review (ScaleDown)"
creatorType: "community"
creatorName: "Rajesh Ponna"
creatorUrl: "https://github.com/rajeshponna"
promoted: true
categories:
  - "Quick Start"
useCases:
  - "Human Task orchestration"
resourceTypes:
  - "BPMN"
  - "Form"
compatibleVersions:
  - "8.9"
availability: "open-source"
description: "Read documents with AI review"
seoDescription: "Classify, extract, and summarize uploaded documents with ScaleDown AI and OCR, score the customer message, and compress policy text, all in parallel. A person reviews every result in a user task before the process continues. A sample invoice is included for your first run."
templates:
  - name: "AI Document Intake process"
    url: "https://raw.githubusercontent.com/rajeshponna/camunda-scaledown-connector/main/example-bpmn/sclae-down.bpmn"
  - name: "Start form"
    url: "https://raw.githubusercontent.com/rajeshponna/camunda-scaledown-connector/main/example-bpmn/scalefrom.form"
smTemplate: "https://github.com/rajeshponna/camunda-scaledown-connector"
resources:
  - title: "Sample invoice (PDF)"
    url: "https://raw.githubusercontent.com/rajeshponna/camunda-scaledown-connector/main/example-bpmn/doc_file_sample_invoice.pdf"
links:
  github: "https://github.com/rajeshponna/camunda-scaledown-connector"
  docs: "https://github.com/rajeshponna/camunda-scaledown-connector#readme"
  preview: "https://raw.githubusercontent.com/rajeshponna/camunda-scaledown-connector/main/example-bpmn/sclae-down.bpmn"
  support: "https://github.com/rajeshponna/camunda-scaledown-connector/issues"
lastModified: "2026-12-02"
---

A ready-to-run Camunda process that reads a customer message and an uploaded document with ScaleDown's task-specific AI models, then hands the results to a person for review.

A user starts the process with a form: a customer message, a policy text, and a document upload (PDF, JPEG, PNG, or TIFF). Five ScaleDown tasks then run in parallel. Classify identifies the document type, Extract pulls out the name, document number, amount, and date, and Summarize writes a short brief. All three read the file with OCR built in. Decisions scores the customer message for category, churn risk, and severity in one call, and Compress shrinks the policy text for a later LLM step.

A review user task at the end lets a person check the AI results before anything happens. The AI suggests and the process decides.

The repository includes the BPMN, the start form, a sample invoice to upload, and screenshots of the forms in Tasklist. It uses the open source ScaleDown connector, and the README explains setup and every connector field.

## Features

### Five AI tasks in parallel

Classify, Extract, Summarize, Decisions, and Compress run at the same time on the same input, then join before the review step, so results arrive fast.

### Document upload with OCR

Users upload a PDF or image in the start form. ScaleDown reads it with OCR built in, with no separate OCR service needed.

### Human review built in

A review user task after the parallel AI tasks lets a person check every result before the process continues.

### Sample invoice included

A sample invoice PDF is included, so you can upload it in the start form and see ScaleDown classify, extract and summarize it on your first run.

### Easy to adapt

Change the labels, fields, and questions in the properties panel to fit your own documents, or add a gateway on needsReview so only unclear cases go to a person.
