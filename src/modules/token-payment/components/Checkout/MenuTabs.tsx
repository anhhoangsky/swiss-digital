import { useRouter } from 'next/router';
import React from 'react';

import Tabs from '@/components/Tabs';
import type { FCC } from '@/types';

interface Props {}

const tabData = [
  {
    label: 'Credit Card',
    value: 'credit-card',
  },
  {
    label: 'Wallet',
    value: 'wallet',
  },
  {
    label: 'Online Banking',
    value: 'online-banking',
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
      <div className="mx-auto max-w-[508px]">
        <Tabs data={tabData} onChange={handleChangeTab} value={tab ?? 'credit-card'} horizontal></Tabs>
      </div>
    </>
  );
};

export default MenuTabs;
