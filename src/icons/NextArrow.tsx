import * as React from 'react';

const NextArrow = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <path
      d="m9.005 12.993 4.59 4.59a.997.997 0 1 0 1.41-1.41l-3.88-3.89 3.88-3.88a.997.997 0 1 0-1.41-1.41l-4.59 4.59a.996.996 0 0 0 0 1.41Z"
      fill="#fff"
    />
  </svg>
);
export default NextArrow;
