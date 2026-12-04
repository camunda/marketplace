---
id: 47364325582
name: "Notion Connector"
creatorType: "camunda"
creatorName: "Camunda"
creatorUrl: "https://camunda.com/"
categories: 
  - "Collaboration Tools"
useCases: 
  - "Microservices orchestration"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
description: "Manage Notion pages from processes"
seoDescription: "Bring Notion into your Camunda processes. Create database items and documents, update properties such as a status, and find items by filter or title. Read page content as Markdown, and add results and approval notes as page content or comments, all with one reusable credential."
templates: 
  - name: "Notion Outbound Connector"
    url: "https://raw.githubusercontent.com/camunda/connectors/main/connectors/notion/element-templates/notion-connector.json"
smTemplate: "https://github.com/camunda/connectors/tree/main/connectors/notion"
links: 
  github: "https://github.com/camunda/connectors"
  docs: "https://docs.camunda.io/docs/next/components/connectors/out-of-the-box-connectors/notion/"
  support: "https://forum.camunda.io/"
lastModified: "2026-12-04"
---

Keep Notion in step with your processes. Add a database item for each new case, for example a task for each new employee, set its status as the process moves on, and find the items a step needs to work on. Give an AI agent the content of a page as Markdown, and write results and review notes back to Notion.

The connector is an element template on the Camunda REST connector, so there is no custom code or extra worker to run.

**Operations**

- **Create page**: add an item to a database, or a page under another page, with its properties and optional Markdown content.
- **Get page**: read the properties of a page or database item, for example to branch on its status.
- **Update page**: change properties such as a status. Properties you leave out keep their values.
- **Query data source**: find database items with a filter and sorts, up to 100 results per call with a cursor for the next page. Name the properties to return, or each result holds only its title.
- **Search by title**: find a page or data source by title, for example to look up the data source ID that other operations need.
- **Get page as Markdown**: read the content of a page as Markdown, for example to pass it to an AI agent.
- **Append content**: add Markdown to the end of a page, for example a process result. The response holds the whole page, so keep what you need with a result expression.
- **Add comment**: leave a review or approval note on a page.

**Authentication**

Use a Notion personal access token, which acts as the user who created it, or the token of an internal connection, which only sees the pages and databases shared with it. Choose a reusable Notion credential, or enter the token on the task.

Notion answers with a 404 error for a page the token cannot access, and the job fails.

Retries default to 0, because a retried request would create a page, append content, or add a comment twice.
