import React from 'react';

import { Icons } from '@/components/icons';
import { Input } from '@/components/ui/input';
import type { FCC } from '@/types';

interface Props {}

const SearchBox: FCC<Props> = (props) => {
  return (
    <div className="mx-8">
      <div className="relative">
        <Icons.search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-50" />
        <Input className="w-80 pl-4 " placeholder="Search Token" onChange={() => null} {...props} />
      </div>
    </div>
  );
};

export default SearchBox;
