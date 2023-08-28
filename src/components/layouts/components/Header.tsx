import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@radix-ui/react-dropdown-menu';
import Link from 'next/link';
import React from 'react';

import Logo from '@/components/Logo';
import { Button } from '@/components/ui/button';
import { Ring, User } from '@/icons';
import { ROUTE } from '@/types';

import Navbar from './Navbar';
import NotificationItem from './NotificationItem';

const NotificationsItem = [
  {
    title: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur',
    time: '5 min ago',
  },
  {
    title: 'Neque porro quisquam est, qui dolorem ipsum quia ',
    time: '1 hour ago',
  },
  {
    title: 'Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut al',
    time: '2 hours ago',
  },
  {
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore ',
    time: '3 hours ago',
  },
];

const Header = () => {
  return (
    <header className="h-header z-header fixed left-0 top-0 flex w-full items-center justify-between shadow-md backdrop-blur-lg">
      <div className={'container flex items-center justify-between'}>
        <div className="min-w-[150px]">
          <Link href={ROUTE.HOME}>
            <Logo />
          </Link>
        </div>
        <>
          <div className="">
            <Navbar />
          </div>
          <div className="flex min-w-[150px] gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none">
                <div>
                  <Ring />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="m-2 rounded-md bg-slate-50 py-2 shadow-md">
                <DropdownMenuItem className="outline-none">
                  {NotificationsItem.map((item) => {
                    return <NotificationItem key={item.title} time={item.time} title={item.title} />;
                  })}
                </DropdownMenuItem>
                <DropdownMenuItem className="flex justify-end pr-5 outline-none">
                  <Button className="border-primary text-primary" variant="outline">
                    Show all Notification
                  </Button>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger className="outline-none">
                <div>
                  <User />
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="m-2 rounded-md bg-slate-50 py-2 shadow-md"></DropdownMenuContent>
            </DropdownMenu>
          </div>
        </>
      </div>
    </header>
  );
};

export default Header;
