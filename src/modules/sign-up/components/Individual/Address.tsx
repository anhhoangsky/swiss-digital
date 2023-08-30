import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { TextField } from '@/components/ui/FormField';
import { Address } from '@/icons';
import type { IAddress } from '@/stores/SignUpStore';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

import StepWrapper from './StepWrapper';

interface Props {}

const AddressStep: FCC<Props> = () => {
  const {
    nextStep,
    prevStep,
    setAddress,
    states: { ADDRESS },
  } = useSignUpStore();

  const schema = z.object({
    address: z
      .string({
        errorMap: (error, ctx) => {
          return { message: 'First name is required field' };
        },
      })
      .min(1, 'First name is required field'),
    city: z
      .string({
        errorMap: (error, ctx) => {
          return { message: 'City is required field' };
        },
      })
      .min(1, 'City is required field'),
    zipCode: z
      .string({
        errorMap: (error, ctx) => {
          return { message: 'ZIP Code is required field' };
        },
      })
      .min(1, 'ZIP Code is required field'),
    country: z
      .string({
        errorMap: (error, ctx) => {
          return { message: 'Country of Residence is required field' };
        },
      })
      .min(1, 'Country of Residence is required field'),
  });

  type ValidationSchema = z.infer<typeof schema>;

  const form = useForm<ValidationSchema>({
    defaultValues: ADDRESS as IAddress,
    resolver: zodResolver(schema),
  });

  const handleSubmit: SubmitHandler<ValidationSchema> = (data: ValidationSchema) => {
    setAddress(data);
    nextStep();
  };

  return (
    <>
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <StepWrapper>
          <div className="my-12 pb-5 pl-[11px] pt-[17px] shadow-md sm:my-0">
            <div className="mb-[17px] flex items-center gap-[10px]">
              <Address />
              <p className="text-xl">Address</p>
            </div>
            <div className="grid grid-cols-1 gap-x-[26px] gap-y-5 pl-[34px] pr-[45px] sm:grid-cols-2">
              <div>
                <TextField name="address" placeholder="Address" control={form.control} />
              </div>
              <div>
                <TextField name="city" placeholder="City" control={form.control} />
              </div>
              <div>
                <TextField name="zipCode" placeholder="ZIP Code" control={form.control} />
              </div>
              <div>
                <TextField name="country" placeholder="Country of Residence" control={form.control} />
              </div>
            </div>
          </div>
          <div className="flex justify-between">
            <Button variant="outline" onClick={prevStep}>
              Back
            </Button>
            <Button variant="filled" type="submit">
              Continue
            </Button>
          </div>
        </StepWrapper>
      </FormWrapper>
    </>
  );
};

export default AddressStep;
