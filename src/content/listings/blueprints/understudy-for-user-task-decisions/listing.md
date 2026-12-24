---
id: 50796338168
name: "Understudy for User Task Decisions"
creatorType: "community"
creatorName: "Prajwal Havalagi"
creatorUrl: "https://github.com/skeleteonviper"
categories: 
  - "Automation Services"
useCases: 
  - "Human Task orchestration"
compatibleVersions: 
  - "8.10"
availability: "open-source"
description: "Automate proven user task decisions"
seoDescription: "Learn how people decide routine user tasks, prove a DMN table agrees with them, and automate only the clear cases. Open source for Camunda."
templates: 
  - name: "Claim triage process"
    url: "https://raw.githubusercontent.com/skeleteonviper/understudy/v0.5.0/understudy-demo/src/main/resources/bpmn/claim-triage.bpmn"
  - name: "Claim triage form"
    url: "https://raw.githubusercontent.com/skeleteonviper/understudy/v0.5.0/understudy-demo/src/main/resources/forms/claim-triage.form"
smTemplate: "https://github.com/skeleteonviper/understudy"
links: 
  docs: "https://github.com/skeleteonviper/understudy/blob/main/docs/15-connect-your-camunda.md"
  support: "https://github.com/skeleteonviper/understudy/issues"
lastModified: "2026-12-21"
---

Many user tasks are routine decisions: triage a claim, approve a small refund, route a request. Before you automate one, you want to know whether the automation decides the way your people do. Understudy answers that with evidence from your own running processes. It runs next to Camunda, learns from the decisions people make, and predicts each new case in silence. Once the agreement is proven, a person can hand the clear cases to a DMN decision table. Unclear cases still go to people.

This blueprint contains a claim triage process to try it on, and the open-source Understudy service that you host yourself.

## Features

### Start without changing your process

A global user task listener sends user task events to Understudy. You choose the tasks to learn from and list the input variables it may store.

### Prove agreement before you automate

Understudy trains a readable decision tree and compares each prediction with the decision a person makes afterwards. Automation stays locked until the agreement you require is proven with 95% statistical certainty. The dashboard shows the measures, the rules, and recent disagreements.

### Get models that you can review

When a person graduates a task, Understudy generates a DMN decision table, a child process, a changed parent process in which a call activity replaces the user task, and an evidence report. Review them as files or as a pull request. Nothing is deployed until a person chooses to.

### Keep people in control

Uncertain cases and a random audit sample still go to people. If agreement drops, Understudy sends all cases back to people. An operator can do the same at any time, without a new deployment. You can also name decisions that only a person may make.

### Run it in your own environment

Install the service with the container image, the Helm chart, or the jar. It needs a PostgreSQL database and connects to Camunda with OIDC or basic authentication. It is tested on Self-Managed. A setup guide for SaaS is included, but that setup has not been tested on a live SaaS cluster yet.
