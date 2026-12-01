---
id: 46630170705
name: "Snowflake Connector"
creatorType: "camunda"
creatorName: "Camunda"
creatorUrl: "https://camunda.com/"
categories: 
  - "Data & Analytics"
useCases: 
  - "Microservices orchestration"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
availability: "open-source"
description: "Run Snowflake SQL from processes"
seoDescription: "Query and write Snowflake data as a process step: run SQL statements with bound parameters, poll long-running statements and cancel them from Camunda."
templates: 
  - name: "Snowflake Outbound Connector"
    url: "https://raw.githubusercontent.com/camunda/connectors/main/connectors/snowflake/element-templates/snowflake-connector.json"
smTemplate: "https://github.com/camunda/connectors/tree/main/connectors/snowflake"
links: 
  github: "https://github.com/camunda/connectors"
  docs: "https://docs.camunda.io/docs/next/components/connectors/out-of-the-box-connectors/snowflake/"
  support: "https://forum.camunda.io/"
lastModified: "2026-12-01"
---

Read and write Snowflake data as a process step: look up customer or risk data before a decision, write a process result back to a table, or run a data job and wait for it to finish.

**Requires Camunda 8.11 or later.** The connector is an element template on the Camunda REST Connector, using the Snowflake SQL API, so there is no JDBC driver, custom code or extra worker to run.

**Operations**

- **Run SQL statement**: run a query or a write. Pass process variables as bindings, so they are never concatenated into the SQL text.
- **Get statement status**: poll a statement that runs asynchronously and fetch large results one partition at a time.
- **Cancel statement**: stop a long-running statement, for example from a timer boundary event.

**Authentication**

Use a programmatic access token or an External OAuth token. A reusable Snowflake credential holds the token and your account URL, or you can enter both on the task.

Retries default to 0, because a retried statement runs again.
