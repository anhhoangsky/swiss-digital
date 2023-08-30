import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { PersonalDetail, Signature, Webcam } from '@/icons';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

import StepWrapper from './StepWrapper';

interface Props {}

const KYCStep: FCC<Props> = () => {
  const nextStep = useSignUpStore.use.nextStep();
  const prevStep = useSignUpStore.use.prevStep();

  const form = useForm<any>({
    defaultValues: {},
    resolver: zodResolver(z.object({})),
  });

  const handleSubmit: SubmitHandler<any> = (data: any) => {};

  return (
    <>
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <StepWrapper>
          <div className="my-12 pb-5 pl-[20px] pt-[17px] shadow-md sm:my-0">
            <div className="mb-[17px] flex items-center gap-[10px]">
              <PersonalDetail />
              <p className="text-xl">KYC Verification</p>
            </div>
            <div className="grid grid-cols-1 gap-x-[26px] pl-[34px] pr-[45px] sm:grid-cols-3 sm:gap-y-[30px]">
              <div className="flex flex-col items-center pb-[23px] pt-[15px]">
                <h3 className="mb-[10px] font-medium">Step 1</h3>
                <p className="mb-[23px] text-sm">Register and provide details.</p>
                <PersonalDetail width={80} height={80} fill="#74777A" />
              </div>
              <div className="mb-[10px] flex flex-col items-center pb-[23px] pt-[15px]">
                <h3 className="mb-[10px] font-medium">Step 2</h3>
                <p className="mb-[23px] text-sm">Identify yourself with video call</p>
                <Webcam />
              </div>
              <div className="mb-[10px] flex flex-col items-center pb-[23px] pt-[15px]">
                <h3 className="mb-[10px] font-medium">Step 3</h3>
                <p className="mb-[23px] text-sm">Execute with e-signature</p>
                <Signature />
              </div>
            </div>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={prevStep}>
              Back
            </Button>
            <Button variant="filled" onClick={nextStep}>
              Start Verification
            </Button>
          </div>
        </StepWrapper>
      </FormWrapper>
    </>
  );
};

export default KYCStep;
