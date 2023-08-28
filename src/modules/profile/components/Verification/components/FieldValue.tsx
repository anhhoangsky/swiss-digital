import React from 'react';

interface Props {
  value: string;
}

function FieldValue(props: Props) {
  const { value = '' } = props;

  return (
    <div className="flex flex-row items-center justify-between rounded-md border-[1px] border-[#B4B4B4] bg-[#E9E9E9] p-[13px]">
      <p>{value}</p>
    </div>
  );
}

export default FieldValue;
