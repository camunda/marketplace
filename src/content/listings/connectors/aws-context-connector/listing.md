---
id: 50833425989
name: "AWS Context Connector"
creatorType: "camunda"
creatorName: "Camunda"
creatorUrl: "https://camunda.com/"
categories: 
  - "AI Services"
  - "Data & Analytics"
useCases: 
  - "Agentic AI orchestration"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
compatibleVersions:
  - "8.11"
availability: "open-source"
description: "Query and curate agent context"
seoDescription: "The AWS Context connector links Camunda processes to an AWS Context agent context in both directions. Read operations serve process steps and AI agent tools alike, while write-back operations let specialists correct definitions and decide on curation proposals."
templates: 
  - name: "AWS Context Connector"
    url: "https://raw.githubusercontent.com/camunda/connectors/main/connectors/aws/aws-context/element-templates/aws-context-outbound-connector.json"
smTemplate: "https://github.com/camunda/connectors/tree/main/connectors/aws/aws-context"
links: 
  github: "https://github.com/camunda/connectors"
  docs: "https://docs.camunda.io/docs/next/components/connectors/out-of-the-box-connectors/aws-context/"
  support: "https://forum.camunda.io/"
lastModified: "2026-12-21"
---

Bring AWS Context into your processes. Look up entities and how they connect before a decision, get answers with citations, or query the data tables linked to an agent context, and give the same lookups to an AI agent as tools. When a specialist corrects a definition or adds a new one, send it back to AWS Context and review the resulting curation proposals as fixed process steps, so a human stays in the loop on every change.

The connector is part of the Camunda connector runtime, so there is no custom code or extra worker to run.

**Operations**

- **Search**: find entities by keywords or a natural-language question, with keyword, semantic, or automatic matching. It returns up to 50 results per call, with a token for the next page.
- **Traverse**: follow the edges of a node, for example a node from a search result, up to three hops in either direction. Optionally follow only edges of the types you name.
- **Ask**: answer a question from the agent context, with citations and the retrieved context behind the answer. Related questions can share a session.
- **Run SQL query**: run one read-only SELECT or WITH statement on up to 10 Glue tables connected to the agent context. AWS Context returns at most 50,000 rows and refuses results over 5 MiB.
- **Send change set**: send a specialist's correction or new definition as a list of changes that put, update, or delete nodes.
- **List curation proposals**: find proposals by status, for example the ones pending review.
- **Get curation proposal**: read a proposal and its changes, up to 100 changes per page.
- **Accept curation proposal**: approve the revision of a proposal the reviewer saw. AWS Context refuses the request if the proposal has changed since.
- **Reject curation proposal**: decline the revision of a proposal the reviewer saw, with the same check.

**Authentication**

Choose a saved AWS credential, which can hold a default region, or enter an IAM access key, secret key, and region on the task. In Hybrid and Self-Managed setups, the connector can also use the default AWS credentials chain. Each task works on one agent context, set by its ID or ARN.

Ask can take up to 100 seconds to answer, and the job fails if it has not finished after 150 seconds.

AWS error codes, for example AccessDeniedException, become the error code of the job, so an error expression can match them.

Retries default to three. Set an idempotency token on Send change set, Accept curation proposal, and Reject curation proposal, so that a retried job does not repeat the change.
