import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { SelectCheckBoxField, SelectField, TextField } from '@/components/ui/FormField';
import { numberRequired } from '@/lib/validations/validation.utility';
import { useTokenPaymentStore } from '@/stores/TokenPaymentStore';
import type { FCC } from '@/types';

import RadioItem from './RadioItem';
import StepWrapper from './StepWrapper';

const schema = z.object({
  currency: z.union([z.literal('USD'), z.literal('EUR'), z.literal('AUD'), z.literal('INR'), z.literal('HKD')]),
  time: z.union([z.literal('12years'), z.literal('24years'), z.literal('lifetime')]),
  tokenQuantity: numberRequired('Token quantity is required field'),
  amountUSD: numberRequired('Amount is required field'),
  amountBTC: numberRequired('Amount is required field'),
});
type ValidationSchema = z.infer<typeof schema>;

interface Props {}

const InitiationStep: FCC<Props> = () => {
  const {
    prevStep,
    nextStep,
    setPaymentInitData,
    states: { INITIATION },
  } = useTokenPaymentStore();

  const form = useForm<ValidationSchema>({
    defaultValues: INITIATION as ValidationSchema,
    resolver: zodResolver(schema),
  });

  const handleSubmit: SubmitHandler<ValidationSchema> = (data: ValidationSchema) => {
    setPaymentInitData(data);
    nextStep();
  };

  const handleChose = (label: '12years' | '24years' | 'lifetime') => {
    setPaymentInitData({ ...(INITIATION as ValidationSchema), time: label });
  };
  return (
    <FormWrapper form={form} onSubmit={handleSubmit}>
      <StepWrapper>
        <h1 className="mt-5 text-3xl">The Hashgraph Association</h1>
        <div className="mb-8 flex flex-col gap-5 sm:mx-44">
          <div className="flex flex-col items-center">
            <h1 className="my-5 text-2xl">Payment Initiation</h1>
            <p className="text-foreground max-w-[606px] text-sm">
              Please select your preferred token shares in The Hashgraph Association and confirm payment via IBAN,
              Credit/Debit Card or Crypto Wallet.
            </p>
          </div>
          <div className="flex justify-end">
            <div className="mr-0 w-52">
              <SelectCheckBoxField
                data={[
                  { value: 'USD', label: 'USD - United State Dollar' },
                  { value: 'EUR', label: 'Eur - Euro' },
                  { value: 'AUD', label: 'AUD - Australian Dollar' },
                  { value: 'INR', label: 'INR - Indian Rupee' },
                  { value: 'HKD', label: 'HKD - Hong Kong Dollar' },
                ]}
                name="currency"
                control={form.control}
              />
            </div>
          </div>
          <div className="gap-5">
            <RadioItem label={'ISI XY 12345 (12-Yrs)'} value="12years" onClick={handleChose} />
            <RadioItem label={'ISI XY 12345 (24-Yrs) '} value="24years" onClick={handleChose} />
            <RadioItem label={'ISI XY 12345 (Lifetime)'} value="lifetime" onClick={handleChose} />
          </div>
          <div className="mt-10 flex w-full flex-wrap gap-2 md:flex-nowrap">
            <div className="w-full">
              <TextField name="tokenQuantity" placeholder="Token Quantity" control={form.control} />
            </div>
            <div className="relative w-full">
              <div>
                <TextField name="amountUSD" placeholder="USD Amount" control={form.control} />
              </div>
              <div className="absolute right-0 top-0">
                <SelectField
                  className="min-w-[70px] border-none focus:shadow-none focus:ring-0 focus:ring-transparent focus:ring-offset-0"
                  name="currency"
                  control={form.control}
                  data={[{ value: 'USD', label: 'USD' }]}
                />
              </div>
            </div>
            <div className="relative w-full">
              <div>
                <TextField name="amountBTC" placeholder="BTC Amount" control={form.control} />
              </div>
              <div className="absolute right-0 top-0">
                <SelectField
                  className="min-w-[70px] border-none text-sm focus:shadow-none focus:ring-0 focus:ring-transparent focus:ring-offset-0"
                  name="currency"
                  control={form.control}
                  data={[{ value: 'USD', label: 'BTC' }]}
                />
              </div>
            </div>
          </div>
        </div>
      </StepWrapper>
      <div className="flex justify-between">
        <Button variant="outline" onClick={prevStep}>
          Back
        </Button>

        <Button variant="filled" type="submit">
          Continue
        </Button>
      </div>
    </FormWrapper>
  );
};

export default InitiationStep;
