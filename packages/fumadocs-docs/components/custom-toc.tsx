'use client';

import { TableOfContents } from '@ctesibius/meccs-ui';

/**
 * Custom TOC component with circuit variant
 * Uses autoDetect to automatically find headings in the page
 */
export function CustomTOC() {
  return (
    <TableOfContents
      autoDetect
      variant="circuit"
      title="On this page"
      headingSelector="h2, h3, h4"
      enableScrollSpy
      smoothScroll
    />
  );
}

