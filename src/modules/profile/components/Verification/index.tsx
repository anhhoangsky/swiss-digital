import React from 'react';

import type { FCC } from '@/types';

import FieldValue from './components/FieldValue';

const VerificationTab: FCC = () => {
  return (
    <div className="p-5">
      <p className="mb-5 text-2xl">Verification</p>
      <div className="md:grid md:grid-cols-2 md:gap-4">
        <div className="w-full">
          <p className="mb-1.5 text-xs font-normal">Type of Proof/ID</p>
          <FieldValue value="Passport" />
        </div>
        <div className="w-full  ">
          <p className="mb-1.5 text-xs font-normal">ID Number</p>
          <FieldValue value="54133134166416414646" />
        </div>
        <div className="w-full ">
          <p className="mb-1.5 text-xs font-normal">Type of Proof/ID</p>
          <FieldValue value="Passport" />
        </div>
        <div className="w-full ">
          <p className="mb-1.5 text-xs font-normal">ID Number</p>
          <FieldValue value="54133134166416414646" />
        </div>
        <div className="w-full  ">
          <p className="mb-1.5 text-xs font-normal">Type of Proof/ID</p>
          <FieldValue value="Passport" />
        </div>
        <div className="w-full ">
          <p className="mb-1.5 text-xs font-normal">ID Number</p>
          <FieldValue value="54133134166416414646" />
        </div>
      </div>
    </div>
  );
};

export default VerificationTab;
