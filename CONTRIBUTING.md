# Contributing a listing

This guide tells you what a good Marketplace submission contains. A connector or blueprint lives in a GitHub repository. The Marketplace listing describes that project and links to it. The code stays in your repository. A solution accelerator has no downloadable content. Its listing describes an offering and links to its documentation.

## Listing types

| Type | What it is | Downloadable content |
|---|---|---|
| **Connector** | Lets a process integrate with an external tool or system. | Yes, or listing only |
| **Blueprint** | A starting-point process model that users import into Modeler. | Always |
| **Solution accelerator** | An offering built by a partner, such as an AI agent or a migration service. | Never, always listing only |

A blueprint always has downloadable content: resources or a Self-Managed template. A solution accelerator never has downloadable content and is always listing only. A connector can also be listing only, and stays a connector. The submission form and CI reject a blueprint without downloadable content, a listing-only blueprint, and a solution accelerator with downloadable content.

Categories such as Agentic Solutions and Data & Analytics are not types. They are labels for browsing and filtering. Add them with the field Categories. To appear under AI Agents in the navigation, choose the use case Agentic AI orchestration.

A listing without downloadable content has the availability `listing-only`. Leave the resources, the Self-Managed template, and the connector fields empty, add a link to further documentation, and add a demo video if you have one. Recognized migration partners are not self-service. The Technical Partner Manager team vets the partner and the Marketplace team adds the listing.

## How to submit

Choose one path:

- **Agent skill (recommended).** The [`camunda-marketplace` skill](https://github.com/camunda/skills/tree/main/skills/camunda-marketplace) works with your AI coding agent. Give it the URL of your repository or your README, or a description of your offering. It writes and checks your `listing.md` with the rules in this guide. It can also open the pull request for you, but only after you approve it.
- **Issue template (new listings only).** Open the [new listing form](https://github.com/camunda/marketplace/issues/new?template=new-listing.yml). Enter the name of your listing as the issue title, then fill in the fields. Fields marked with an asterisk are required. All other fields are optional. Give the URL of your repository for the source code link, and a different page for the documentation, such as the rendered README or a docs site. Provide a public URL for your icon. A pull request is created for you. The form always creates a new listing, so do not use it to change an existing one. It also removes links, images, and HTML from the text, so do not rely on them.
- **Pull request.** Use this path to change an existing listing. On the page of an existing listing, **Edit this page** opens its file in GitHub's editor and proposes the change as a pull request. Fork this repository. Add a folder `src/content/listings/<type>s/<slug>/` that contains `listing.md` and your images. Open a pull request against `main`. To change a listing, edit its existing folder and keep its slug and `id`. Use the fields in this guide and in [`src/content.config.ts`](src/content.config.ts).

By contributing, you agree to the [Terms of use for Camunda Marketplace](https://legal.camunda.com/licensing-and-other-legal-terms#terms-of-use-camunda-marketplace).

Do not run a local build. CI checks the file. A preview of the site is built for pull requests with the label `deploy`. Ask a maintainer to add it, or add it yourself if you can, and look at the preview before you ask for a review.

## What a good submission contains

Most of this content already exists in your README. Reuse the facts, but write them for a visitor who is choosing a product: outcomes in the intro, technical detail in the features.

| Part | What to provide |
|---|---|
| **Name** | The product name. A connector name must contain the word "Connector". A blueprint name describes the process. No ending punctuation. |
| **Short description** | About five words, in sentence case. No ending punctuation. Example: `Integrate people in your processes`. |
| **SEO description** | One or two full sentences, about 160 characters. Search engines show this text. Do not copy the intro. |
| **Intro** | Several sentences. Say what problem the product solves, what it does, and what benefit the reader gets. |
| **Features** | A `## Features` section. Each feature has a `###` title and one or two sentences. Put technical detail here: endpoints, authentication, configuration, setup. |
| **Creator** | Your name or company, and your type: partner or community. The type `camunda` and the name `Camunda` are only for official Camunda out-of-the-box connectors. Camunda employees who submit other content: use community with the name `Camunda / First Last`. In the issue form, choose Community Member and enter that name. Never use `Camunda Services GmbH` or `Camunda Inc.`. |
| **Repository link** | Set `links.github` to your repository. |
| **Documentation link** | An https link to a different page than the repository link, because the listing page shows each URL only once. Community members and partners link to the rendered README of their repository or to their own docs. Make sure the README explains what the project does, how to install it, and how to configure it. |
| **Templates** | Only for listings with downloadable content. The raw download URLs of the files that users import into Web Modeler. For a connector, the element template file. For a blueprint, the `.bpmn`, `.dmn`, and `.form` files. The "Use in SaaS" button uses these URLs. |
| **Icon** | `icon.<ext>` (required). Use `png`, `jpg`, `gif`, `svg`, or `webp`, and keep the real format of the file. Use a square image. In a pull request, add the file next to `listing.md`. In the issue form, give a public URL, and the form downloads the image for you. |
| **Gallery** | `gallery-1.<ext>`, `gallery-2.<ext>`, and so on (optional), in the same formats as the icon. Use screenshots that show the product at work. Screenshots in your README are a good source. |
| **License and legal terms** | For an open-source listing, add a `LICENSE.md` to your repository and put the legal terms below before your license terms. Not needed for a listing without downloadable content. |
| **Compatibility** | Set `compatibleVersions` in the metadata. Do not write version numbers in the text. |

Add this text before your license terms in `LICENSE.md`. For a blueprint, replace "Connector" with "Blueprint".

> [!NOTE]
> This Connector is developed by Camunda's partners or independent third-party developers. To receive assistance or support for the Connector [Name of Connector], contact [Your Name] directly using the contact information provided. Camunda disclaims any support obligation for the Connector.
>
> By installing this connector, you consent to Camunda sharing your contact information with the developer of this connector so that you can receive more information about it directly from the developer.

The complete list of fields is in [`src/content.config.ts`](src/content.config.ts). Only `id`, `name`, and `description` are required, but a listing with more detail is easier to approve.

## Writing rules

- Use American English: `optimize`, `behavior`, `license`.
- Write "Camunda", not "Camunda 8". Use a version only where it is the point, for example in a migration listing.
- Write "connector" in lowercase, except in the product name.
- Write "process", not "workflow".
- Do not use em dashes.
- Use sentence case in the short description, the lead paragraph, and the feature titles.
- Do not use marketing claims that you cannot support. Every claim must be true for the current version.
- Do not call something an "AI agent" if it only calls a model once. A connector can feed an agent, but it is not an agent.
- Metadata values are plain text. Do not use bold, bullets, or line breaks in them.

## Review

A Camunda maintainer reviews each submission. The maintainer can ask you to change the copy, the images, or the tags. Reply on your pull request or issue. If your project changes later, open a new pull request that updates `listing.md`. Your listing is published automatically after a maintainer merges the pull request. An approved pull request that is not merged yet is not published.
