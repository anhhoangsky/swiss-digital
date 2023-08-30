import * as React from 'react';

interface IRadioProps extends React.SVGProps<SVGSVGElement> {
  checked?: boolean;
}

const Radio = (props: IRadioProps) =>
  props.checked ? (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 20a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm0-18a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 5a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z"
        fill="#00A7E1"
      />
    </svg>
  ) : (
    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 20a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm0-18a10 10 0 1 0 0 20 10 10 0 0 0 0-20Z" fill="#00A7E1" />
    </svg>
  );
export default Radio;
