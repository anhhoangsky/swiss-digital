import type { SVGProps } from 'react';
import * as React from 'react';

const IconNotTick = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 48 48" fill="none" {...props}>
    <path
      d="M16 2v14H2V2h14Zm0-2H2C.9 0 0 .9 0 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2Z"
      fill="#00A7E1"
    />
  </svg>
);

export default IconNotTick;
