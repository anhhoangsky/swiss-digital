import React from 'react';
import { ProgressBar, Step } from 'react-step-progress-bar';

import { cn } from '@/lib/utils';
import { type SignUpStep, signUpSteps, useSignUpStore } from '@/stores/SignUpStore';

interface IStepBarProps {}
interface IStepItemProps {
  accomplished: boolean;
  index: number;
}

const MAPPING_PROGRESS: Record<SignUpStep, number> = {
  CHOOSE_TYPE: 0,
  PERSONAL_INFO: 12.5,
  ADDRESS: 37.5,
  ID_DETAIL: 62.5,
  KYC: 87.5,
  TOKEN_WALLET: 100,
  KYC_VERIFICATION: 87.5,
};

const MultiStepProgressBar: React.FC<IStepBarProps> = () => {
  const { current } = useSignUpStore();
  return (
    <ProgressBar percent={MAPPING_PROGRESS[current]}>
      <Step>
        {({ accomplished, index }: IStepItemProps) => (
          <>
            <div className="flex translate-y-[30%] flex-col items-center justify-end gap-[5px]">
              <div
                className={cn('indexedStep', {
                  accomplished: accomplished && signUpSteps.indexOf(current) > index,
                  currentStep: index === signUpSteps.indexOf(current),
                })}
              >
                {index + 1}
              </div>
              <p
                className={cn('max-w-[87px] text-center text-sm font-medium sm:text-base', {
                  'text-dark-gray': !accomplished,
                })}
              >
                Personal Information
              </p>
            </div>
          </>
        )}
      </Step>
      <Step>
        {({ accomplished, index }: IStepItemProps) => (
          <>
            <div className="flex translate-y-1/4 flex-col items-center justify-end gap-[5px]">
              <div
                className={cn('indexedStep', {
                  accomplished: accomplished && signUpSteps.indexOf(current) > index,
                  currentStep: index === signUpSteps.indexOf(current),
                })}
              >
                {index + 1}
              </div>
              <p
                className={cn('max-w-[87px] text-center text-sm font-medium sm:text-base', {
                  'text-dark-gray': !accomplished,
                })}
              >
                Address
              </p>
            </div>
          </>
        )}
      </Step>
      <Step>
        {({ accomplished, index }: IStepItemProps) => (
          <>
            <div className="flex translate-y-1/4 flex-col items-center justify-end gap-[5px]">
              <div
                className={cn('indexedStep', {
                  accomplished: accomplished && signUpSteps.indexOf(current) > index,
                  currentStep: index === signUpSteps.indexOf(current),
                })}
              >
                {index + 1}
              </div>
              <p
                className={cn('max-w-[87px] text-center text-sm font-medium sm:text-base', {
                  'text-dark-gray': !accomplished,
                })}
              >
                ID Details
              </p>
            </div>
          </>
        )}
      </Step>
      <Step>
        {({ accomplished, index }: IStepItemProps) => (
          <>
            <div className="flex translate-y-1/4 flex-col items-center justify-end gap-[5px]">
              <div
                className={cn('indexedStep', {
                  accomplished: accomplished && signUpSteps.indexOf(current) > index,
                  currentStep: index === signUpSteps.indexOf(current),
                })}
              >
                {index + 1}
              </div>
              <p
                className={cn('max-w-[87px] text-center text-sm font-medium sm:text-base', {
                  'text-dark-gray': !accomplished,
                })}
              >
                KYC
              </p>
            </div>
          </>
        )}
      </Step>
      <Step>
        {({ accomplished, index }: IStepItemProps) => (
          <>
            <div className="flex translate-y-[30%] flex-col items-center justify-end gap-[5px]">
              <div
                className={cn('indexedStep', {
                  accomplished: accomplished && signUpSteps.indexOf(current) > index,
                  currentStep: index === signUpSteps.indexOf(current),
                })}
              >
                {index + 1}
              </div>
              <p
                className={cn('max-w-[87px] text-center text-sm font-medium sm:text-base', {
                  'text-dark-gray': accomplished,
                })}
              >
                Token Wallet
              </p>
            </div>
          </>
        )}
      </Step>
    </ProgressBar>
  );
};

export default MultiStepProgressBar;
