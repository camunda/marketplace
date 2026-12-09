import React from 'react';
import { Button } from '@camunda/design-system/components/ui/button.js';

/**
 * A call-to-action rendered as a DS Button wrapping a link.
 * `primary` maps to the default variant, secondary actions to "secondary".
 *
 * `onDark` is for CTAs sitting on the site's dark bands (the home hero, the
 * contributor banner). The default variant's fill is `--primary-action-default`
 * (zinc-950), which is effectively invisible on those near-black gradients, so
 * the primary action inverts to the light "secondary" variant there instead.
 */
export function Cta({ href, primary = false, onDark = false, external = false, size, children }) {
  return (
    <Button variant={primary && !onDark ? 'default' : 'secondary'} size={size} asChild>
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
        {children}
      </a>
    </Button>
  );
}
