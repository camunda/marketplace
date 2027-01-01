---
id: 53097607941
name: "ArabyBot WhatsApp Connector"
creatorType: "community"
creatorName: "ArabyBot"
creatorUrl: "https://arabybot.com/?lang=en"
categories: 
  - "Automation Services"
  - "Collaboration Tools"
useCases: 
  - "Microservices orchestration"
runtimes: 
  - "bundle"
  - "self-hosted"
connectorTypes: 
  - "outbound"
compatibleVersions: 
  - "8.8"
  - "8.9"
  - "8.10"
availability: "open-source"
description: "Send WhatsApp messages exactly once"
seoDescription: "Send WhatsApp order confirmations, invoices, and reminders from your Camunda processes, from your own business number, and read whether each message arrived."
templates: 
  - name: "ArabyBot WhatsApp Connector"
    url: "https://raw.githubusercontent.com/arabybot/camunda-whatsapp-connector/main/element-templates/arabybot-whatsapp-connector.json"
  - name: "Order confirmation example"
    url: "https://raw.githubusercontent.com/arabybot/camunda-whatsapp-connector/main/examples/order-confirmation.bpmn"
smTemplate: "https://github.com/arabybot/camunda-whatsapp-connector"
links: 
  github: "https://github.com/arabybot/camunda-whatsapp-connector"
  docs: "https://github.com/arabybot/camunda-whatsapp-connector/blob/main/README.md"
  support: "https://arabybot.com/contact?lang=en"
  website: "https://arabybot.com/developers?lang=en"
lastModified: "2027-01-01"
---

Your process knows when an order is confirmed, an invoice is due, or an appointment is tomorrow. This connector tells the customer on WhatsApp, from your own business number, and lets the process continue with the answer to one question: did the message arrive?

Every message carries a reference of your own. The same reference is never sent twice, so a retried job or a repeated process does not write to the customer again. When a customer cannot be reached, the process takes another path, for example a user task to call them.

It is an element template on top of the REST connector, so there is nothing to host. You need an ArabyBot account whose plan includes the developer tools, with your WhatsApp number connected.

## Features

### Send approved templates at any time

Fill in the template's name, language, and variables. Pictures, documents, and buttons in the template are supported.

### Send free text in a conversation

Answer a customer within 24 hours after their last message, the time WhatsApp allows for free text.

### Read the status of each message

Get accepted, sent, delivered, read, or failed, and use it in a gateway.

### No message goes out twice

The reference you build from the event, such as the order number, protects every send. A repeated send returns the first message.

### Clear paths for errors

An unreachable customer and a missing answer from WhatsApp are two separate BPMN errors for your boundary events. Wrong settings raise an incident with the reason in plain words. Busy moments are retried.
