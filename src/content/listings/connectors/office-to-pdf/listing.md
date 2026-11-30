---
id: 427521
name: "Office to PDF"
creatorType: "community"
creatorName: "Camunda / Pierre-Yves Monnet"
creatorUrl: "https://github.com/pierre-yves-monnet"
categories: 
  - "Data & Analytics"
apiAnyIndustry: true
bpmnTypes: 
  - "bpmn:Task"
runtimes: 
  - "self-hosted"
connectorTypes: 
  - "outbound"
compatibleVersions: 
  - "8.3"
  - "8.4"
availability: "open-source"
description: "Automatically create PDFs from documents"
seoDescription: "Create a PDF from any Microsoft Office or Open Office document"
templates: 
  - url: "https://raw.githubusercontent.com/camunda-community-hub/camunda-8-connector-officetopdf/refs/heads/main/element-templates/office-to-PDF.json"
    name: "Office to PDF Outbound Template"
links: 
  github: "https://github.com/camunda-community-hub/camunda-8-connector-officetopdf"
  docs: "https://github.com/camunda-community-hub/camunda-8-connector-officetopdf/blob/main/README.md"
  support: "https://forum.camunda.io/"
lastModified: "2025-02-13"
---

Create a PDF from any Microsoft Office or Open Office document

## Features

### Create a PDF

Create a PDF from Microsoft Office or an Open Office document. A process variable provides the document as a file reference file storage (https://github.com/camunda-community-hub/zebee-cherry-filestorage) or via a load connector.
