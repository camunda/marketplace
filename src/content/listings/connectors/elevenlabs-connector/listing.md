---
id: 46630158372
name: "ElevenLabs Connector"
creatorType: "camunda"
creatorName: "Camunda"
creatorUrl: "https://camunda.com/"
categories: 
  - "AI Services"
useCases: 
  - "Agentic AI orchestration"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
availability: "open-source"
description: "Voice AI for your processes"
seoDescription: "Generate speech, transcribe audio and run AI voice calls with ElevenLabs from your Camunda processes, using a reusable credential and no custom code."
templates: 
  - name: "ElevenLabs Outbound Connector"
    url: "https://raw.githubusercontent.com/camunda/connectors/main/connectors/elevenlabs/element-templates/elevenlabs-connector.json"
smTemplate: "https://github.com/camunda/connectors/tree/main/connectors/elevenlabs"
links: 
  github: "https://github.com/camunda/connectors"
  docs: "https://docs.camunda.io/docs/next/components/connectors/out-of-the-box-connectors/elevenlabs/"
  support: "https://forum.camunda.io/"
lastModified: "2026-12-01"
---

Bring ElevenLabs voice AI into your processes: turn text into speech, transcribe recordings, and place AI voice calls as process steps.

**Requires Camunda 8.11 or later.** The connector is an element template on the Camunda REST Connector, so there is no custom code or extra worker to run.

**Operations**

- **Text to speech**: generate audio from text. The audio is stored in the document store and returned as a document reference.
- **List voices**: find the voice to use.
- **Transcribe audio** and **Get transcript**: turn a recording or a document from the process into text.
- **Submit batch call** and **Get batch call**: place outbound calls with an ElevenLabs agent and track their progress.
- **Get conversation**: read the transcript and outcome of an agent conversation.

**Authentication**

Use a reusable ElevenLabs credential, or enter the API key on the task. Global, EU, India and Singapore data residency servers are supported.

Retries default to 0, because a retried call or generation is placed and billed again.
