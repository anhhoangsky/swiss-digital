import type { SVGProps } from 'react';
import * as React from 'react';

const Signature = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={80} height={80} viewBox="0 0 80 80" fill="none" {...props}>
    <path
      d="m65.667 43-19 19H39v-7.667l19-19L65.667 43ZM77 40.333c0 1-1 2-2 3l-8.333 8.334-3-3L72.333 40l-2-2L68 40.333l-7.667-7.666 7.334-7c.666-.667 2-.667 3 0l4.666 4.666c.667.667.667 2 0 3-.666.667-1.333 1.334-1.333 2 0 .667.667 1.334 1.333 2 1 1 2 2 1.667 3ZM10 66.667V13.333h23.333V30H50v5l6.667-6.667v-1.666l-20-20H10c-3.667 0-6.667 3-6.667 6.666v53.334c0 3.666 3 6.666 6.667 6.666h40c3.667 0 6.667-3 6.667-6.666H10ZM36.667 57c-.667 0-1.334.333-1.667.333L33.333 50h-5l-7 5.667 2-9h-5L15 63.333h5l9.667-8.666 2 7.666H35L36.667 62v-5Z"
      fill="#74777A"
    />
  </svg>
);

export default Signature;
