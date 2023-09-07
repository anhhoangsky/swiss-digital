import { useRouter } from 'next/router';

import { ArrowRight } from '@/icons';
import type { FCC } from '@/types';

interface Props {
  title: string;
  time: string;
}
const NotificationItem: FCC<Props> = ({ time, title }) => {
  const router = useRouter();

  return (
    <>
      <div className="flex max-w-sm flex-row items-center justify-between gap-6 border-b border-slate-100 px-6 hover:bg-slate-100 sm:max-w-md md:max-w-none">
        <div className="flex flex-col py-2">
          <p className="cursor-pointer">{title}</p>
          <p className="cursor-pointer">{time}</p>
        </div>
        <ArrowRight />
      </div>
    </>
  );
};

export default NotificationItem;
