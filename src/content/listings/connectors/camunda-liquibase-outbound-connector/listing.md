---
id: 52158015290
name: "Camunda-Liquibase-Outbound-Connector"
creatorType: "community"
creatorName: "Charan Teja Choppavarapu"
creatorUrl: "https://www.linkedin.com/in/charanteja-choppavarapu/"
categories: 
  - "Migration Solutions"
useCases: 
  - "Simplified case management"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
compatibleVersions: 
  - "8.7"
availability: "open-source"
description: "Liquibase"
seoDescription: "Automate SQL and YAML Liquibase migrations on PostgreSQL directly from Camunda 8 BPMN workflows with zero manual format setup."
templates: 
  - url: "https://raw.githubusercontent.com/charanteja469/Liquibase-Outbound-Connector/main/element-templates/Liquibase%20Outbound%20Connector.json"
links: 
  github: "https://github.com/charanteja469/Liquibase-Outbound-Connector/tree/main"
  docs: "https://github.com/charanteja469/Liquibase-Outbound-Connector/blob/main/README.md"
lastModified: "2026-12-27"
---

### **Camunda 8 Liquibase Outbound Connector**
Automate PostgreSQL database schema changes directly from Camunda 8 BPMN workflows. Built with Java, Spring Boot, and Liquibase, this outbound connector turns database migrations into an orchestrated step inside your business processes—keeping schema evolution traceable, repeatable, and aligned with workflow execution.

**Workflow-Driven Schema Migrations**: Trigger Liquibase migrations directly from BPMN service tasks so database updates happen at the exact point your process requires them.

**Automatic Script Format Detection:** Recognizes SQL and YAML change scripts automatically, eliminating the need for manual format flags or extra configuration fields in BPMN models.

**Liquibase Engine Execution**: Runs change scripts through Liquibase's CommandScope execution model to apply structured changesets reliably.

**PostgreSQL Target Integration:** Executes schema updates against PostgreSQL databases over JDBC, supporting standard table, column, and constraint changes.

**Auditable Change Tracking**: Relies on Liquibase's databasechangelog tracking to record executed changesets and prevent unintended re-application.
