import React from 'react';
import { Badge } from '@camunda/design-system/components/ui/badge.js';

// Map creator type to a distinct DS badge variant. The variants carry the
// colour intent: accent = indigo (purple), info = sky (blue), success = green.
const CREATOR_VARIANT = { camunda: 'accent', partner: 'info', community: 'success' };

/**
 * Colored creator badge (Camunda / Partner / Community).
 *
 * `interactive` renders the badge as a <button> via the DS Badge's `asChild`
 * slot — the browse page uses it to filter by creator type. Remaining props
 * (data-pill-*, title, ...) are forwarded to that button.
 */
export function CreatorBadge({ creatorType, interactive = false, ...rest }) {
  if (!creatorType) return null;
  const label = creatorType[0].toUpperCase() + creatorType.slice(1);
  const variant = CREATOR_VARIANT[creatorType] ?? 'neutral';
  if (!interactive) return <Badge variant={variant}>{label}</Badge>;
  return (
    <Badge variant={variant} asChild>
      <button type="button" {...rest}>
        {label}
      </button>
    </Badge>
  );
}

/** Neutral facet pill (creator name, version, availability, ...). */
export function Pill({ children }) {
  return <Badge variant="neutral">{children}</Badge>;
}
