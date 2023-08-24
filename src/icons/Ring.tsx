import * as React from 'react';

interface IRing extends React.SVGProps<SVGSVGElement> {
  checked?: boolean;
}

const Ring = (props: IRing) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={62} height={62} viewBox="0 0 62 62" fill="none" {...props}>
    <path
      d="M25 37.5v-9a6 6 0 1 1 12 0v9m-12 0h12m-12 0h-2m14 0h2m-9 3h2"
      stroke="#585858"
      strokeLinecap="round"
      strokeWidth={2}
      strokeLinejoin="round"
    />
    <path d="M31 22.5a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" stroke="#585858" />
    {props.checked && <circle cx={5} cy={5} r={5} transform="matrix(1 0 0 -1 33 40.5)" fill="#fff" />}
    {props.checked && (
      <circle cx={4.167} cy={4.167} r={4.167} transform="matrix(1 0 0 -1 33.833 39.666)" fill="#138808" />
    )}
  </svg>
);
export default Ring;
