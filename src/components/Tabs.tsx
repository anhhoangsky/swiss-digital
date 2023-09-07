import { motion } from 'framer-motion';
import { type FC, memo, useId } from 'react';

import { cn } from '@/lib/utils';

interface Option {
  label: string;
  value: string | number;
  icon?: JSX.Element;
}
interface Props {
  data: Option[];
  onChange: (value: string | number) => void;
  value: string | number;
  horizontal?: boolean;
}

const Tabs: FC<Props> = ({ data, onChange, value, horizontal = false }) => {
  const id = useId();

  return (
    <div className={cn({ 'rounded-sm shadow-md': !horizontal })}>
      <ul
        className={cn('flex flex-col flex-wrap gap-3 py-5', {
          'flex-row gap-3 border-b-2 py-0 md:justify-between': horizontal,
        })}
      >
        {data.map((tab, i) => (
          <li
            onClick={() => onChange(tab.value)}
            className={cn(
              value === tab.value
                ? 'active text-primary-main relative inline-block bg-blue-100 pb-2'
                : 'text-dark-gray relative inline-block border-transparent pb-2 hover:text-white',
              'flex cursor-pointer items-center gap-2 px-5 py-2 text-center text-sm font-medium',
              { 'bg-transparent text-2xl font-normal': horizontal }
            )}
            key={tab.value}
          >
            {tab.icon}
            {tab.label}
            {value === tab.value ? (
              <motion.div
                layoutId={`${id}}`}
                className={cn(
                  'bg-primary-main absolute right-0 z-10 -mb-[2px] h-full w-1',
                  horizontal ? 'bottom-0 h-1 w-full' : 'right-0'
                )}
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default memo(Tabs);
