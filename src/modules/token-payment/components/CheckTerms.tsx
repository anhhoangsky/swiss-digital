import React from 'react';

import { IconNotTick, IconTick } from '@/icons';

interface Props {
  isChoose: boolean;
  onClick: () => void;
}

function CheckTerms(props: Props) {
  const { isChoose, onClick } = props;

  return (
    <div className="flex cursor-pointer gap-1" onClick={onClick}>
      <div>{isChoose ? <IconTick /> : <IconNotTick />}</div>
      <p className="text-border text-sm">
        I hereby confirm that I have read and understood the terms outlined in{' '}
        <b>“The Hashgraph Association Brochure”</b>, <b>“Investor Prospectus”</b> and <b>“Subscription Booklet”</b> as
        published on the official fund website www.The Hashgraph Association-narrative.li. I agree to all the terms and
        conditions contained therein.
      </p>
    </div>
  );
}

export default CheckTerms;
