---
id: 51367808237
name: "PagerDuty Connector"
creatorType: "camunda"
creatorName: "Camunda"
creatorUrl: "https://camunda.com/"
categories: 
  - "Collaboration Tools"
  - "Enterprise Applications"
useCases: 
  - "Microservices orchestration"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
compatibleVersions:
  - "8.11"
availability: "open-source"
description: "Manage incidents from your processes"
seoDescription: "The PagerDuty connector links Camunda processes to your incident response. Create an incident from a process, branch on its status, and resolve it when the work is done. Find who is on call, request more responders, and keep stakeholders up to date with one reusable credential."
templates: 
  - name: "PagerDuty Outbound Connector"
    url: "https://raw.githubusercontent.com/camunda/connectors/main/connectors/pagerduty/element-templates/pagerduty-outbound-connector.json"
smTemplate: "https://github.com/camunda/connectors/tree/main/connectors/pagerduty"
links: 
  github: "https://github.com/camunda/connectors"
  docs: "https://docs.camunda.io/docs/next/components/connectors/out-of-the-box-connectors/pagerduty/"
  support: "https://forum.camunda.io/"
lastModified: "2026-12-23"
---

Make incident response part of your processes. When a process needs people to step in, open an incident on the right PagerDuty service, follow its status to decide what happens next, and resolve it from the same process. Responders see the process steps logged on the incident, stakeholders hear about progress, and extra help can be called in when it is needed.

The connector is part of the Camunda connector runtime, so there is no custom code or extra worker to run.

**Operations**

- **Create incident**: open an incident on a service, with a title, urgency, and optional details. Assign it to users or to an escalation policy, or leave both empty to use the service's own policy.
- **Get incident**: read an incident by its ID or number, for example to branch on its status.
- **List incidents**: find incidents by status, service, team, or incident key, up to 100 per page. Only incidents from the last month are returned unless you set a date range or choose all dates.
- **Update incident**: acknowledge, resolve, or reassign an incident, with an optional resolution note.
- **Add incident note**: log a process step on the incident's timeline.
- **Post status update**: tell stakeholders about progress, with an optional custom HTML email.
- **Request responders**: ask more users or escalation policies to join an incident, with a message.
- **List on-calls**: find who is on call now or in a time range, by schedule, escalation policy, or user.

**Authentication**

Use a PagerDuty REST API key, either a general access key or a user token. Choose a reusable PagerDuty credential, or enter the key on the task. Accounts in the US and EU service regions are supported. Creating or updating an incident, adding a note, and posting a status update also need the email address of a PagerDuty user on the account.

Retries default to three. Set an incident key on Create incident so that a retried job does not open a duplicate while the first incident is still open.

Notes, status updates, responder requests, and incidents without an incident key are not retried after a server error, a timeout, or a lost connection, because PagerDuty may have already applied them.
