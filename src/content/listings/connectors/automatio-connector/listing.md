---
id: 52707202392
name: "Automatio Connector"
creatorType: "community"
creatorName: "Automatio"
creatorUrl: "https://automatio.ai"
categories: 
  - "AI Services"
  - "Agentic Solutions"
  - "Automation Services"
useCases: 
  - "Agentic AI orchestration"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
compatibleVersions: 
  - "8.9"
  - "8.10"
availability: "open-source"
description: "Hand tasks to an agent"
seoDescription: "Give Automatio's AI agent a goal from a Camunda process and use the finished result in the next step, or search the web, read a page, and take a screenshot."
templates: 
  - name: "Automatio Connector"
    url: "https://raw.githubusercontent.com/automatio-co/automatio-camunda/main/element-templates/automatio-connector.json"
  - name: "Run a task and wait BPMN"
    url: "https://raw.githubusercontent.com/automatio-co/automatio-camunda/main/bpmn/automatio-run-task-and-wait.bpmn"
smTemplate: "https://github.com/automatio-co/automatio-camunda/tree/main/element-templates"
video: "https://www.youtube.com/watch?v=zNoDI-1UKBs"
links: 
  github: "https://github.com/automatio-co/automatio-camunda"
  docs: "https://github.com/automatio-co/automatio-camunda/blob/main/README.md"
  support: "https://github.com/automatio-co/automatio-camunda/issues"
  website: "https://automatio.ai"
lastModified: "2026-12-30"
---

Some steps in a process need work on the open web: look something up, read a page, compare what several sites say, or put findings into a short text. With the Automatio Connector, a service task describes that job in plain words. The Automatio agent opens a real browser, does the research, writes and runs code where it helps, and brings back the finished result as a process variable.

The connector is an element template on top of the Camunda REST connector, so there is no extra runtime to install.

## Features

### Run a task

Give the agent a goal. The task starts at once and returns a job ID. A retried job sends the same idempotency key, so the task starts only once.

### Get a task

Read the status of a task, its result, and the credits it used. If the agent has a question, you get the question.

### Run a task and wait

The included process starts a task, checks it every five seconds, and ends with the result. Add it to your own process as a call activity. It ends with a BPMN error if the task does not complete.

### Search the web

Get a list of results with title, address, and description. Country and language are optional.

### Read a page

Get the title and the text of a page as Markdown.

### Take a screenshot

Get the address of a picture of a page, for a desktop or a phone, of the visible part or the whole page.

## Authentication

Create an API key in your Automatio account and save it as the connector secret AUTOMATIO_API_KEY. An account is free to start, with 1,000 credits and no card.

A wrong key, a wrong value, or missing credits end the job with an incident that holds the message from Automatio. Network errors are retried, three times by default.
