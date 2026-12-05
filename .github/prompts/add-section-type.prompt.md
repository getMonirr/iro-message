---
description: Add a brand-new reusable section type end to end (type, component, renderer, admin, data)
agent: agent
---
# Add section type: ${input:name:camelCase type name, e.g. faq}

Description: ${input:description:What the section shows and which fields are editable}

Follow the `cms-content-model` and `section-replication` skills. In one change: add `XData` and the union member in `types/content.ts`; build the component in `components/sections/`; add the `SectionRenderer` case; add the admin editor; add sample data in `data/pages.ts`; add message keys (`en`, `bn`). If a screenshot is attached, replicate it; otherwise design it with existing tokens and components. Run typecheck and lint and summarize.
