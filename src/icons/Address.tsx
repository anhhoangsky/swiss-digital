import type { SVGProps } from 'react';
import * as React from 'react';

const Address = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 48 48" fill="none" {...props}>
    <path
      d="M24 13a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0-9a14 14 0 0 1 14 14c0 10.5-14 26-14 26S10 28.5 10 18A14 14 0 0 1 24 4Zm0 4a10 10 0 0 0-10 10c0 2 0 6 10 19.42C34 24 34 20 34 18A10 10 0 0 0 24 8Z"
      fill="#585858"
    />
  </svg>
);

export default Address;
