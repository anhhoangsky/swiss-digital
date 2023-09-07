import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { PasswordField } from '@/components/ui/FormField';
import Check from '@/icons/Check';
import { cn } from '@/lib/utils';
import { usePasswordTabStore } from '@/stores/PasswordTabStore';
import type { FCC } from '@/types';

interface Props {}

const PasswordForm: FCC<Props> = () => {
  const { setStep } = usePasswordTabStore();
  const [isForgotPassword, setForgotPassword] = useState(false);
  const schema = z
    .object({
      password: z
        .string({
          errorMap: (error, ctx) => {
            return { message: 'Password is required field' };
          },
        })
        .min(8, 'Password must be at least 8 characters')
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
      confirmPassword: z.string({
        errorMap: (error, ctx) => {
          return { message: 'Confirm password is required field' };
        },
      }),
      oldPassword: z.string({
        errorMap: (error, ctx) => {
          return { message: 'Old password is required field' };
        },
      }),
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
  type ValidationSchema = z.infer<typeof schema>;

  const form = useForm<ValidationSchema>({
    defaultValues: { oldPassword: '', confirmPassword: '', password: '' },
    resolver: zodResolver(schema),
    mode: 'onChange',
  });
  const handleSubmit: SubmitHandler<ValidationSchema> = (data: ValidationSchema) => {
    setStep('OTP');
  };
  const handleCancel = () => {
    setForgotPassword(false);
    form.reset();
  };
  const handleForgot = () => {
    form.reset();
    setForgotPassword(true);
  };
  return (
    <>
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <h2 className="mt-5 pl-5 text-3xl">Change Password</h2>
        <div className="flex flex-wrap space-x-1 p-5 sm:flex-nowrap">
          <div className="w-full sm:w-1/2 md:w-1/3">
            <div className="mt-2 grid grid-cols-1 gap-y-1">
              <div className="flex items-center gap-1">
                <Check
                  className="min-w-[18px]"
                  width={18}
                  height={18}
                  checked={/[a-z]/.test(form.watch('password') ?? '')}
                />
                <p className="text-sm font-medium">At Least one lowercase character</p>
              </div>
              <div className="flex items-center gap-1">
                <Check
                  className="min-w-[18px]"
                  width={18}
                  height={18}
                  checked={/[0-9]/.test(form.watch('password') ?? '')}
                />
                <p className="text-sm font-medium">At least one number character</p>
              </div>
              <div
                className={cn('flex items-center gap-1', {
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
              <div className="flex items-center gap-1">
                <Check
                  className="min-w-[18px]"
                  width={18}
                  height={18}
                  checked={/[A-Z]/.test(form.watch('password') ?? '')}
                />
                <p className="text-sm font-medium">At least one uppercase character</p>
              </div>
              <div className="flex items-center gap-1">
                <Check
                  className="min-w-[18px]"
                  width={18}
                  height={18}
                  checked={/[^a-zA-Z0-9]/.test(form.watch('password') ?? '')}
                />
                <p className="text-sm font-medium">At least one special character</p>
              </div>
              <div className="flex items-center gap-1">
                <Check
                  className="min-w-[18px]"
                  width={18}
                  height={18}
                  checked={/^\S*$/.test(form.watch('password') ?? '')}
                />
                <p className="text-sm font-medium">Without any space</p>
              </div>
              <div className="flex items-center gap-1">
                <Check
                  className="min-w-[18px]"
                  width={18}
                  height={18}
                  checked={
                    form.watch('password').length > 0 && form.watch('password') === form.watch('confirmPassword')
                  }
                />
                <p className="text-sm font-medium">Confirm password does not match new password</p>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col gap-5 sm:w-1/2 md:w-2/3">
            <div className={cn({ hidden: isForgotPassword })}>
              <PasswordField
                name="oldPassword"
                label="Enter Old Password"
                placeholder="Enter Old Password"
                control={form.control}
                type="password"
                showMessage={true}
              ></PasswordField>
            </div>
            <div>
              <PasswordField
                name="password"
                label="Create New Password"
                placeholder="Create New Password"
                control={form.control}
                type="password"
                showMessage={true}
              ></PasswordField>
            </div>
            <div>
              <PasswordField
                name="confirmPassword"
                label="Confirm New Password"
                placeholder="Confirm Password"
                control={form.control}
                type="password"
                showMessage={true}
              ></PasswordField>
            </div>
            <div className="flex flex-wrap gap-5">
              <Button variant="filled">Save</Button>
              <Button variant="outline" type="button" onClick={handleCancel}>
                Cancel
              </Button>
              {!isForgotPassword && (
                <Button variant="ghost" onClick={handleForgot}>
                  Forgot Password?
                </Button>
              )}
            </div>
          </div>
        </div>
      </FormWrapper>
    </>
  );
};

export default PasswordForm;
