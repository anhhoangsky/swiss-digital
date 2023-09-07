import type { FC } from 'react';

import { cn } from '@/lib/utils';

interface Props {
  open: boolean;
}

const BurgerMenu: FC<Props> = ({ open }) => {
  return (
    <>
      <div className={cn('ml-4 mt-1 flex h-6 w-7 flex-col items-center transition-all', open && 'translate-y-1')}>
        <span
          className={cn(
            'bg-muted-foreground block h-1 w-full translate-x-0 translate-y-0 rounded-md transition-all',
            open && 'translate-y-full rotate-45'
          )}
        ></span>
        <span
          className={cn(
            'bg-muted-foreground block h-1 w-full translate-x-0 translate-y-1 rounded-md transition-all',
            open && 'w-0'
          )}
        ></span>
        <span
          className={cn(
            'bg-muted-foreground block h-1 w-full translate-x-0 translate-y-2 rounded-md transition-all',
            open && '-translate-y-full -rotate-45'
          )}
        ></span>
      </div>
    </>
  );
};

export default BurgerMenu;
