import { motion } from 'framer-motion';
import type { FC } from 'react';

import { cn } from '@/lib/utils';

interface Option {
  label: string;
  value: string | number;
  icon: JSX.Element;
}
interface Props {
  data: Option[];
  onChange: (value: string | number) => void;
  value: string | number;
}

const Tabs: FC<Props> = ({ data, onChange, value }) => {
  return (
    <div className="rounded-sm shadow-md">
      <ul className="flex flex-col flex-wrap gap-3 py-5">
        {data.map((tab) => (
          <li
            onClick={() => onChange(tab.value)}
            className={cn(
              value === tab.value
                ? 'active text-primary-main relative inline-block bg-blue-100 pb-2'
                : 'text-dark-gray relative inline-block border-transparent pb-2 hover:text-white',
              'flex cursor-pointer items-center gap-2 px-5 py-2 text-center text-sm font-medium'
            )}
            key={tab.value}
          >
            {tab.icon}
            {tab.label}
            {value === tab.value ? (
              <motion.div
                layoutId="underline"
                className="bg-primary-main absolute right-0 z-10 h-full w-1"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            ) : null}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Tabs;
