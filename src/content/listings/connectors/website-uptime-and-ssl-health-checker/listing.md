---
id: 50820112459
name: "Website Uptime & SSL Health Checker"
creatorType: "community"
creatorName: "SitePulse Labs"
creatorUrl: "https://github.com/sitepulse-connectors/camunda-website-health-connector"
categories: 
  - "Automation Services"
useCases: 
  - "Microservices orchestration"
runtimes: 
  - "bundle"
connectorTypes: 
  - "outbound"
compatibleVersions: 
  - "8.8"
availability: "open-source"
description: "Monitor website uptime and SSL"
seoDescription: "Verify public website availability, measure HTTP response latency, and monitor HTTPS SSL/TLS certificate expiration directly in your Camunda 8 workflows."
templates: 
  - name: "Website Health Connector Element Template"
    url: "https://raw.githubusercontent.com/sitepulse-connectors/camunda-website-health-connector/main/element-templates/website-health-connector.json"
smTemplate: "https://github.com/sitepulse-connectors/camunda-website-health-connector"
links: 
  github: "https://github.com/sitepulse-connectors/camunda-website-health-connector.git"
  docs: "https://github.com/sitepulse-connectors/camunda-website-health-connector/blob/main/README.md"
  support: "https://github.com/sitepulse-connectors/camunda-website-health-connector/issues"
lastModified: "2026-12-21"
---

## Overview

Website Uptime & SSL Health Checker is a custom outbound connector for Camunda 8, developed and maintained by SitePulse Labs.

It enables automated website availability monitoring, HTTP response latency measurement, and HTTPS SSL/TLS certificate expiration checks directly within BPMN workflows.

The connector helps organizations verify the health of public websites and HTTP/HTTPS endpoints before executing downstream business operations.

## Key Features

### Website Availability Monitoring
- Supports HTTP GET and HEAD requests.
- Validates HTTP responses against configurable expected status codes.
- Supports automatic HTTP redirects.
- Provides configurable request timeouts.

### Response Latency Monitoring
- Measures HTTP round-trip response time in milliseconds.
- Supports configurable performance thresholds.
- Identifies slow endpoints using a DEGRADED health status.

### SSL/TLS Certificate Monitoring
- Validates HTTPS SSL/TLS certificates.
- Reports certificate expiration timestamps in UTC.
- Calculates remaining days until certificate expiration.
- Provides certificate issuer information.
- Supports configurable expiration warning thresholds.

### Security
- Restricts requests to HTTP and HTTPS protocols.
- Blocks loopback, private network, and link-local addresses.
- Includes anti-SSRF security validation.
- Uses standard Java HTTP and SSL capabilities without requiring paid monitoring APIs.

### Camunda 8 Workflow Integration
- Integrates with Camunda 8 BPMN processes.
- Returns structured monitoring results.
- Supports FEEL expressions and exclusive gateway routing.
- Enables automated fallback and escalation workflows.

## Health Status Results

The connector provides four health status values:

- HEALTHY: Website is reachable, HTTP response is acceptable, latency is within the configured threshold, and SSL validation succeeds.
- DEGRADED: Website is reachable but response latency exceeds the configured threshold or the SSL certificate is approaching expiration.
- DOWN: Website is unreachable, times out, returns an unexpected HTTP status, or fails SSL validation.
- INVALID_URL: Website URL is malformed or blocked by security validation.

## Configuration Options

The connector supports:

- Website URL
- HTTP Method (GET or HEAD)
- Follow Redirects
- Timeout in Seconds
- Slow Response Threshold in Milliseconds
- Expected HTTP Status Codes
- SSL Expiry Warning in Days
- Result Variable
- Result Expression

## Output

The connector returns structured monitoring information including:

- Checked website URL
- Overall health status
- Website reachability
- HTTP response status code
- Response time in milliseconds
- SSL certificate validation status
- SSL certificate expiration date
- Remaining certificate validity days
- SSL certificate issuer
- Warning messages
- Error details
- UTC execution timestamp

The results can be stored in a Camunda process variable and evaluated using FEEL expressions.

## Use Cases

### Scheduled Website Monitoring
Use BPMN Timer Start Events to periodically verify website availability and SSL certificate health.

### Pre-Execution Health Verification
Check whether an external website or API endpoint is available before executing downstream service tasks.

### SSL Certificate Expiration Monitoring
Identify certificates approaching expiration and trigger appropriate workflow actions.

### Automated Incident Management
Route unhealthy or degraded website results to notification, escalation, or fallback processes.

### Multi-Endpoint Monitoring
Use BPMN parallel multi-instance activities to monitor multiple public websites within a single workflow.

## Technical Requirements

- Camunda 8.8 or later
- Java 21
- Custom Connector Runtime
- Network access to public HTTP/HTTPS endpoints

Supported environments include Camunda 8 Self-Managed and Camunda 8 SaaS with a custom Connector Runtime.

## Installation

1. Clone the public GitHub repository.
2. Build the connector using Maven.
3. Deploy the generated connector JAR to the custom Connector Runtime.
4. Import the provided connector element template into Camunda Modeler.
5. Configure the website URL and monitoring thresholds.
6. Execute the BPMN workflow and evaluate the monitoring results.

## License

Apache License 2.0

## Maintainer

SitePulse Labs

## Support

For documentation, technical questions, bug reports, and feature requests, contact SitePulse Labs or create an issue in the project's GitHub repository.
