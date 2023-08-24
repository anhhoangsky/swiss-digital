import type { SVGProps } from 'react';
import * as React from 'react';

interface ICheckProps extends SVGProps<SVGSVGElement> {
  checked?: boolean;
}
const Check = (props: ICheckProps) =>
  props.checked ? (
    <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none" {...props}>
      <g clipPath="url(#a)">
        <path
          d="M6 1C3.24 1 1 3.24 1 6s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5ZM5 8.5 2.5 6l.705-.705L5 7.085 8.795 3.29 9.5 4 5 8.5Z"
          fill="#138808"
        />
      </g>
      <defs>
        <clipPath id="a">
          <path fill="#fff" d="M0 0h12v12H0z" />
        </clipPath>
      </defs>
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 12 12" fill="none" {...props}>
      <g clipPath="url(#a)">
        <path
          d="M8.295 3.79 5 7.085l-1.795-1.79L2.5 6 5 8.5l4-4-.705-.71ZM6 1C3.24 1 1 3.24 1 6s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5Zm0 9c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4Z"
          fill="currentColor"
        />
      </g>
      <defs>
        <clipPath id="a">
          <path fill="#fff" d="M0 0h12v12H0z" />
        </clipPath>
      </defs>
    </svg>
  );

export default Check;
