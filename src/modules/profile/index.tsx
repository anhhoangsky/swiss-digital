import { useRouter } from 'next/router';
import React from 'react';

import type { FCC } from '@/types';

import MenuTabs from './components/MenuTabs';
import PasswordTab from './components/PasswordTab';
import ProfileInfo from './components/ProfileSetting';
import TransactionHistory from './components/TransactionHistory/indext';
import VerificaionTab from './components/Verification';
import Wallet from './components/Wallet';

interface Props {}

const ProfilePage: FCC<Props> = () => {
  const router = useRouter();
  const tab = router.query.tab as string;

  return (
    <div className="mx-8">
      <h1 className="my-5 text-3xl">Account Setting</h1>
      <div className="grid grid-cols-5 gap-5">
        <div className="col-span-5 lg:col-span-1">
          <MenuTabs />
        </div>
        <div className="col-span-5 rounded-sm shadow-md lg:col-span-4">
          {(!tab || tab === 'profile') && <ProfileInfo />}
          {tab === 'verification' && <VerificaionTab />}
          {tab === 'wallet' && <Wallet />}
          {tab === 'transaction-history' && <TransactionHistory />}
          {tab === 'password' && <PasswordTab />}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
