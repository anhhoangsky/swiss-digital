import React from 'react';

import { Icons } from '@/components/icons';
import type { FCC } from '@/types';

interface Props {}

const SearchBox: FCC<Props> = (props) => {
  return (
    <div className="">
      <div className="border-dark-gray flex w-80 flex-row items-center rounded-md border-[1px] px-[15px] py-[10px]">
        <input
          className="w-[90%] border-0 focus:border-transparent focus:outline-0 focus:ring-0"
          placeholder="Search Token"
          onChange={() => null}
          {...props}
        />
        <Icons.search className="h-4 w-4 opacity-50" />
      </div>
    </div>
  );
};

export default SearchBox;
