import React from 'react';

interface Props {
  value: string;
}

function FieldValue(props: Props) {
  const { value = '' } = props;

  return (
    <div className="bg-muted text-title border-dark-gray flex flex-row items-center justify-between rounded-md border-[1px] p-[13px]">
      <p>{value}</p>
    </div>
  );
}

export default FieldValue;
