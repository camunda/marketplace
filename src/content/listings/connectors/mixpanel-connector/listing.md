---
id: 46630166564
name: "Mixpanel Connector"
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
description: "Process milestones in Mixpanel analytics"
seoDescription: "Record process milestones as Mixpanel events next to your product analytics, and read saved Mixpanel reports from your Camunda processes."
templates: 
  - name: "Mixpanel Outbound Connector"
    url: "https://raw.githubusercontent.com/camunda/connectors/main/connectors/mixpanel/element-templates/mixpanel-connector.json"
smTemplate: "https://github.com/camunda/connectors/tree/main/connectors/mixpanel"
links: 
  github: "https://github.com/camunda/connectors"
  docs: "https://docs.camunda.io/docs/next/components/connectors/out-of-the-box-connectors/mixpanel/"
  support: "https://forum.camunda.io/"
lastModified: "2026-12-01"
---

Show process milestones (signed up, onboarded, order shipped, case closed) in Mixpanel next to your product analytics, and use saved reports to drive decisions in a process.

**Requires Camunda 8.11 or later.** The connector is an element template on the Camunda REST Connector, so there is no custom code or extra worker to run.

**Operations**

- **Import event**: record a process milestone as a Mixpanel event. Each event gets a time and an insert ID when the task starts, so a retried job does not create a duplicate. Invalid events fail the job instead of being dropped.
- **Query saved report**: read a saved Insights report, for example from a scheduled process that checks a KPI. The Mixpanel query API allows 60 queries per hour, so use it for scheduled checks rather than once per process instance.

**Authentication**

Use a Mixpanel service account, the method Mixpanel recommends for server-side integrations. Choose a reusable Mixpanel credential, or enter the service account on the task. US, EU and India data residency are supported.
