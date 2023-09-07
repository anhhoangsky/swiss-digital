import React, { useState } from 'react';
import OTPInput from 'react-otp-input';

import ModalWrapper from '@/components/ModalWrapper';
import { Button } from '@/components/ui/button';
import { Successful } from '@/icons';
import { usePasswordTabStore } from '@/stores/PasswordTabStore';
import type { FCC } from '@/types';

import OTPInputRender from './OTPInputRender';

interface Props {}

const OTPForm: FCC<Props> = () => {
  const { setOtp, states } = usePasswordTabStore();
  const [open, setOpen] = useState(false);
  const handleOpen = () => {
    setOpen(!open);
  };
  return (
    <>
      <h2 className="mt-5 pl-5 text-3xl">Enter OTP</h2>
      <div className="flex flex-col items-center justify-center gap-4 text-sm">
        <p className="mx-2">Please enter One-Time Password send to your register email id.</p>
        <OTPInput
          value={states.OTP as string}
          onChange={setOtp}
          numInputs={6}
          renderSeparator={<span className="w-2 sm:w-5"></span>}
          renderInput={({ style, ...props }) => <OTPInputRender {...props} />}
        />
        <div className="mb-2 flex gap-5">
          <Button onClick={handleOpen} variant="filled">
            Validate
          </Button>
          <Button
            variant="outline"
            className="text-primary"
            onClick={() => {
              setOtp('');
            }}
          >
            Resend OTP
          </Button>
        </div>
      </div>
      {open && (
        <ModalWrapper>
          <div className="flex w-[439px] flex-col items-center justify-center gap-2 px-12 py-5">
            <Successful className="rounded-haft border-success-light h-24 w-24 border-[10px]" />
            <p className="text-base font-normal">Password changed Successfully!</p>
            <div className="mt-1">
              <Button type="submit" onClick={handleOpen}>
                Confirm
              </Button>
            </div>
          </div>
        </ModalWrapper>
      )}
    </>
  );
};

export default OTPForm;
