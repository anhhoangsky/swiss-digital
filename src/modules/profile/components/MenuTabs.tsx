import { useRouter } from 'next/router';
import React from 'react';

import Tabs from '@/components/Tabs';
import { History, Lock, User, Verified } from '@/icons';
import WalletSolid from '@/icons/WalletSolid';
import type { FCC } from '@/types';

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
  const tab = router.query.tab as string;
  const handleChangeTab = (newValue: number | string) => {
    router.replace({ pathname: router.pathname, query: { ...router.query, tab: newValue } }, undefined, {
      shallow: true,
    });
  };
  return (
    <>
      <Tabs data={tabData} onChange={handleChangeTab} value={tab ?? 'profile'}></Tabs>
    </>
  );
};

export default MenuTabs;
