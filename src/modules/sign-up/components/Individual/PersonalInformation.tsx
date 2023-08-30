import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { DatePickerField, SelectPhoneCodeField, TextField } from '@/components/ui/FormField';
import { Personal } from '@/icons';
import { COUNTRIES_LIST } from '@/lib/json/countries';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

import StepWrapper from './StepWrapper';

interface Props {}

const schema = z.object({
  firstName: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'First name is required field' };
      },
    })
    .min(1, 'First name is required field'),
  lastName: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Last name is required field' };
      },
    })
    .nonempty('Last name is required field'),
  phoneCode: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Phone code is required field' };
      },
    })
    .nonempty('Phone code is required field'),
  phoneNumber: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Phone number is required field' };
      },
    })
    .nonempty('Phone number is required field'),
  dob: z.date({
    errorMap: (error, ctx) => {
      return { message: 'Date of birth is required field' };
    },
  }),
});

type ValidationSchema = z.infer<typeof schema>;

const PersonalInformation: FCC<Props> = () => {
  const {
    nextStep,
    prevStep,
    setPersonalInfo,
    states: { PERSONAL_INFO },
  } = useSignUpStore();

  const form = useForm<ValidationSchema>({
    defaultValues: { ...PERSONAL_INFO, phoneCode: '1-US' } as ValidationSchema,
    resolver: zodResolver(schema),
  });

  const countries = COUNTRIES_LIST.map((item) => {
    return {
      label: `+${item.countryCallingCode}`,
      value: `${item.countryCallingCode}-${item.countryCode}`,
      image: `https://flagcdn.com/h24/${item.countryCode.toLocaleLowerCase()}.png`,
    };
  });

  const handleSubmit: SubmitHandler<ValidationSchema> = (data: ValidationSchema) => {
    setPersonalInfo(data);
    nextStep();
  };

  return (
    <FormWrapper form={form} onSubmit={handleSubmit}>
      <StepWrapper>
        <div className="my-12 pb-5 pl-[11px] shadow-md sm:my-0 sm:pt-[17px]">
          <div className="mb-[17px] flex items-center gap-[10px]">
            <Personal />
            <p className="text-xl">Personal Information</p>
          </div>
          <div className="grid grid-cols-1 gap-x-[26px] gap-y-[30px] pl-[34px] pr-[45px] sm:grid-cols-2">
            <div>
              <TextField name="firstName" placeholder="First Name" control={form.control} />
            </div>
            <div>
              <TextField name="lastName" placeholder="Last Name" control={form.control} />
            </div>
            <div className="flex gap-[10px]">
              <div className="w-1/4 min-w-[89px]">
                <SelectPhoneCodeField
                  name="phoneCode"
                  placeholder="Phone code"
                  control={form.control}
                  data={countries}
                />
              </div>
              <div className="w-3/4">
                <TextField name="phoneNumber" placeholder="Mobile Number" control={form.control} />
              </div>
            </div>
            <div>
              <DatePickerField name="dob" placeholder="Date of Birth" control={form.control} />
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
  );
};

export default PersonalInformation;
