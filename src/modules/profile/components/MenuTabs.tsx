import { useRouter } from 'next/router';
import React, { useState } from 'react';

import BurgerMenu from '@/components/layouts/components/BurgerMenu';
import Tabs from '@/components/Tabs';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { History, Lock, User, Verified } from '@/icons';
import WalletSolid from '@/icons/WalletSolid';
import type { FCC } from '@/types';
import { MAPPING_ROUTE_TITLE } from '@/types/routes';

interface Props {}

const tabData = [
  {
    label: 'Profile setting',
    value: 'profile',
    icon: <User />,
  },
  {
    label: 'Password',
    value: 'password',
    icon: <Lock />,
  },
  {
    label: 'Verification',
    value: 'verification',
    icon: <Verified />,
  },
  {
    label: 'Wallet',
    value: 'wallet',
    icon: <WalletSolid />,
  },
  {
    label: 'Transaction History',
    value: 'transaction-history',
    icon: <History />,
  },
];

const MenuTabs: FCC<Props> = () => {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const tab = router.query.tab as string;
  const handleChangeTab = (newValue: number | string) => {
    router.replace({ pathname: router.pathname, query: { ...router.query, tab: newValue } }, undefined, {
      shallow: true,
    });
  };
  return (
    <>
      <div className="block lg:hidden">
        <DropdownMenu onOpenChange={setOpen}>
          <div className="flex items-end gap-4">
            <DropdownMenuTrigger>
              <BurgerMenu open={open} />
            </DropdownMenuTrigger>
            <p className="text-lg font-normal">
              {tab === 'profile' && MAPPING_ROUTE_TITLE.PROFILE}
              {tab === 'verification' && MAPPING_ROUTE_TITLE.VERIFICATION}
              {tab === 'wallet' && MAPPING_ROUTE_TITLE.WALLET}
              {tab === 'password' && MAPPING_ROUTE_TITLE.PASSWORD}
              {tab === 'transaction-history' && MAPPING_ROUTE_TITLE.TRANSACTION_HISTORY}
            </p>
          </div>
          <DropdownMenuPortal>
            <DropdownMenuContent className="min-w-max translate-x-1/4 translate-y-2 p-0">
              <DropdownMenuItem className="p-0">
                <Tabs data={tabData} onChange={handleChangeTab} value={tab ?? 'profile'} />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenuPortal>
        </DropdownMenu>
      </div>
      <div className="hidden lg:block">
        <Tabs data={tabData} onChange={handleChangeTab} value={tab ?? 'profile'} />
      </div>
    </>
  );
};

export default MenuTabs;
