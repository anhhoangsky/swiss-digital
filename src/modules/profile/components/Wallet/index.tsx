import { zodResolver } from '@hookform/resolvers/zod';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import ModalWrapper from '@/components/ModalWrapper';
import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { TextField } from '@/components/ui/FormField';
import { Exit } from '@/icons';
import type { FCC } from '@/types';

import AccountId from './components/AccountId';
import PrivateKey from './components/PrivateKey';

interface Props {}

const Wallet: FCC = (props: Props) => {
  const [isSecrect, setIsSecrect] = useState(true);
  const [openModalEnterPW, setOpenModalEnterPW] = useState(false);
  const schema = z.object({
    password: z
      .string({
        errorMap: (error, ctx) => {
          return { message: 'Password is required field' };
        },
      })
      .nonempty('Password is required field'),
  });
  type ValidationSchema = z.infer<typeof schema>;

  const form = useForm<ValidationSchema>({
    defaultValues: {},
    resolver: zodResolver(schema),
  });

  const handleSubmit = (values: ValidationSchema) => {
    setOpenModalEnterPW(false);
    setIsSecrect(false);
  };

  return (
    <div className="p-[20px]">
      <p className="text-2xl">Wallet</p>
      <div className="mt-[20px] md:grid md:grid-cols-2 md:gap-4">
        <AccountId />
        <PrivateKey isSecrect={isSecrect} setIsSecrect={setIsSecrect} setOpenModalEnterPW={setOpenModalEnterPW} />
      </div>
      {openModalEnterPW && (
        <ModalWrapper>
          <FormWrapper form={form} onSubmit={handleSubmit}>
            <div className="flex flex-row items-center justify-between p-[20px] shadow shadow-black/30">
              <p className="text-base font-normal">Password</p>
              <Exit onClick={() => setOpenModalEnterPW(false)} />
            </div>
            <div className="w-[350px] p-[20px] text-right">
              <TextField className="text-left" name="password" placeholder="Enter Password" control={form.control} />
              <Button className="mt-[30px]" type="submit">
                Confirm
              </Button>
            </div>
          </FormWrapper>
        </ModalWrapper>
      )}
    </div>
  );
};

export default Wallet;
