import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { FormWrapper } from '@/components/ui/form';
import { PasswordField } from '@/components/ui/FormField';
import { Wallet } from '@/icons';
import Check from '@/icons/Check';
import { cn } from '@/lib/utils';
import type { FCC } from '@/types';

import ActionSteps from './ActionSteps';
import StepWrapper from './StepWrapper';

interface Props {}
interface IFromValue {
  password: string;
  confirmPassword: string;
}

const TokenWallet: FCC<Props> = () => {
  const schema = z
    .object({
      password: z
        .string()
        .min(8)
        .refine((value) => /[A-Z]/.test(value), {
          message: 'uppercase',
          path: ['password'],
        })
        .refine((value) => /[a-z]/.test(value), {
          message: 'lowercase',
          path: ['password'],
        })
        .refine((value) => /[^a-zA-Z0-9]/.test(value), {
          message: 'special',
          path: ['password'],
        })
        .refine((value) => /[0-9]/.test(value), {
          message: 'number',
          path: ['password'],
        })
        .refine((value) => /^\S*$/.test(value), {
          message: 'spaces',
          path: ['password'],
        }),
      confirmPassword: z.string(),
    })
    .refine(
      ({ password, confirmPassword }) => {
        return password === confirmPassword;
      },
      {
        message: "Passwords don't match",
        path: ['confirmPassword'],
      }
    );
  const form = useForm<IFromValue>({
    defaultValues: {},
    resolver: zodResolver(schema),
    mode: 'onChange',
  });

  const handleSubmit: SubmitHandler<IFromValue> = (data: IFromValue) => {
    console.log(data);
  };
  return (
    <>
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <StepWrapper>
          <div className="my-12 pb-5 pl-[11px] pt-[17px] shadow-md sm:my-0">
            <div className="mb-[17px] flex items-center gap-[10px]">
              <Wallet />
              <p className="text-xl">Token Wallet</p>
            </div>
            <div className="grid grid-cols-1 gap-x-[26px] gap-y-[30px] pl-[34px] pr-[45px] sm:grid-cols-2">
              <div>
                <PasswordField
                  name="password"
                  placeholder="Create New Password"
                  control={form.control}
                  type="password"
                  showMessage={false}
                ></PasswordField>
              </div>
              <div>
                <PasswordField
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  control={form.control}
                  type="password"
                  // showMessage={false}
                ></PasswordField>
              </div>
              <div className="grid grid-cols-1 gap-y-1 sm:col-span-2 sm:grid-cols-4">
                <div className="flex gap-1 lg:items-center">
                  <Check
                    className="min-w-[18px]"
                    width={18}
                    height={18}
                    checked={/[a-z]/.test(form.watch('password') ?? '')}
                  />
                  <p className="text-sm font-medium">At Least one lowercase character</p>
                </div>
                <div className="flex gap-1 lg:items-center">
                  <Check
                    className="min-w-[18px]"
                    width={18}
                    height={18}
                    checked={/[0-9]/.test(form.watch('password') ?? '')}
                  />
                  <p className="text-sm font-medium">At least one number character</p>
                </div>
                <div
                  className={cn('flex gap-1 lg:items-center', {
                    'text-error': form.formState.errors.password?.type === 'too_small',
                  })}
                >
                  <Check
                    className="min-w-[18px]"
                    width={18}
                    height={18}
                    checked={(form.watch('password') ?? '').length >= 8}
                  />
                  <p className="text-sm font-medium">8 character’s minimum</p>
                </div>
                <div className="flex gap-1 lg:items-center">
                  <Check
                    className="min-w-[18px]"
                    width={18}
                    height={18}
                    checked={/[A-Z]/.test(form.watch('password') ?? '')}
                  />
                  <p className="text-sm font-medium">At least one uppercase character</p>
                </div>
                <div className="flex gap-1 lg:items-center">
                  <Check
                    className="min-w-[18px]"
                    width={18}
                    height={18}
                    checked={/[^a-zA-Z0-9]/.test(form.watch('password') ?? '')}
                  />
                  <p className="text-sm font-medium">At least one special character</p>
                </div>
                <div className="flex gap-1 lg:items-center">
                  <Check
                    className="min-w-[18px]"
                    width={18}
                    height={18}
                    checked={/^\S*$/.test(form.watch('password') ?? '')}
                  />
                  <p className="text-sm font-medium">Without any space</p>
                </div>
              </div>
            </div>
          </div>
          <ActionSteps />
        </StepWrapper>
      </FormWrapper>
    </>
  );
};

export default TokenWallet;
