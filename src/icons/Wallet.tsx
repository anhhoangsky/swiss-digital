import type { SVGProps } from 'react';
import * as React from 'react';

const Wallet = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 48 48" fill="none" {...props}>
    <path
      d="M40.5 38h.5V16H10.5a3.97 3.97 0 0 1-1.333-.228l-.667-.237V36a2 2 0 0 0 2 2h30Zm-30-24h30a2.5 2.5 0 0 1 2.5 2.5v21a2.5 2.5 0 0 1-2.5 2.5h-30a4 4 0 0 1-4-4V12a4 4 0 0 1 4-4H36a1 1 0 1 1 0 2H10.5a2 2 0 1 0 0 4ZM32 26.25a1.75 1.75 0 1 1 3.5 0 1.75 1.75 0 0 1-3.5 0Z"
      fill="#585858"
      stroke="#585858"
    />
  </svg>
);

export default Wallet;
