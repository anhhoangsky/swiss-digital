import type { SVGProps } from 'react';
import * as React from 'react';

const PersonalDetail = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={48} height={48} viewBox="0 0 48 48" fill="none" {...props}>
    <path
      d="M44 6H4a4.149 4.149 0 0 0-4 4v28a4.149 4.149 0 0 0 4 4h40a4.149 4.149 0 0 0 4-4V10a4.148 4.148 0 0 0-4-4Zm0 32H4V10h40v28Zm-16-4v-2.5c0-3.32-6.68-5-10-5-3.32 0-10 1.68-10 5V34h20ZM18 14a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm10 0v2h12v-2H28Zm0 4v2h12v-2H28Zm0 4v2h8v-2h-8Z"
      fill={props.fill ?? '#585858'}
    />
  </svg>
);

export default PersonalDetail;
