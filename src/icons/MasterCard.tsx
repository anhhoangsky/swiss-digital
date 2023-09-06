import * as React from 'react';

const MasterCard = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={25} height={16} viewBox="0 0 25 16" fill="none" {...props}>
    <g clipPath="url(#a)">
      <path d="M15.88 13.808H9.12V1.653h6.76v12.155Z" fill="#FF5D00" />
      <path
        d="M9.55 7.73a7.719 7.719 0 0 1 2.95-6.077A7.69 7.69 0 0 0 7.725 0 7.728 7.728 0 0 0 0 7.73a7.728 7.728 0 0 0 7.725 7.731 7.69 7.69 0 0 0 4.775-1.653 7.719 7.719 0 0 1-2.95-6.077Z"
        fill="#D83939"
      />
      <path
        d="M25 7.73a7.728 7.728 0 0 1-12.5 6.078 7.718 7.718 0 0 0 2.951-6.077A7.718 7.718 0 0 0 12.5 1.653 7.728 7.728 0 0 1 25 7.73Z"
        fill="#F79E1B"
      />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h25v15.556H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default MasterCard;
