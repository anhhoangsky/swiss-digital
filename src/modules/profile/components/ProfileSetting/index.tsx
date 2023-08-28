import React, { useState } from 'react';

import type { FCC } from '@/types';

import AvatarImg from './Avatar';
import ProfileForm from './ProfileForm';

interface Props {}

const ProfileInfo: FCC<Props> = () => {
  const [file, setFile] = useState<File | null>(null);
  return (
    <>
      <div className="flex flex-col p-5 sm:flex-row">
        <div className="w-full sm:w-1/3">
          <AvatarImg onChange={setFile} file={file} initUrl="" />
        </div>
        <div className="w-full sm:w-2/3">
          <ProfileForm />
        </div>
      </div>
    </>
  );
};

export default ProfileInfo;
