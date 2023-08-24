import type { SVGProps } from 'react';
import * as React from 'react';

const Webcam = (props: SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={80} height={80} viewBox="0 0 80 80" fill="none" {...props}>
    <path
      d="M40 6.667a23.334 23.334 0 1 1 0 46.667 23.334 23.334 0 0 1 0-46.667Zm0 6.666a16.667 16.667 0 1 0 0 33.334 16.667 16.667 0 0 0 0-33.334ZM40 20a10 10 0 1 1 0 20 10 10 0 0 1 0-20ZM20 73.333a6.667 6.667 0 0 1-6.667-6.666c0-1.267.334-2.434.967-3.434L20.367 52.7A30.024 30.024 0 0 0 40 60c7.5 0 14.367-2.767 19.633-7.3L65.7 63.233c.633 1 .967 2.167.967 3.434A6.667 6.667 0 0 1 60 73.333H20Z"
      fill="#74777A"
    />
  </svg>
);

export default Webcam;
