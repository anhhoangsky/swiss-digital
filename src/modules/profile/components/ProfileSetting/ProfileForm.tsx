import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { SelectPhoneCodeField, TextField } from '@/components/ui/FormField';
import { COUNTRIES_LIST } from '@/lib/json/countries';
import type { FCC } from '@/types';

import Radio from './Radio';

interface Props {}

const ProfileForm: FCC<Props> = () => {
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
    email: z
      .string({
        errorMap: (error, ctx) => {
          return { message: 'Email is required field' };
        },
      })
      .email(),
    id: z.string({
      errorMap: (error, ctx) => {
        return { message: 'ID is required field' };
      },
    }),
    mobile: z.string({
      errorMap: (error, ctx) => {
        return { message: 'Mobile is required field' };
      },
    }),
    gender: z.union([z.literal('male'), z.literal('female')]),
    phoneCode: z.string({
      errorMap: (error, ctx) => {
        return { message: 'Phone code is required field' };
      },
    }),
  });
  type ValidationSchema = z.infer<typeof schema>;
  const form = useForm<ValidationSchema>({
    defaultValues: {
      gender: 'male',
      phoneCode: '1-US',
      firstName: 'Devesh',
      lastName: 'Kumar',
      email: 'Example @gm.com',
      id: '1559 2536 20055 6046 ',
    },
    resolver: zodResolver(schema),
  });
  const handleSubmit = (values: ValidationSchema) => {
    console.log(values);
  };
  const handleChoseGender = (gender: 'male' | 'female') => {
    form.setValue('gender', gender);
  };
  const countries = COUNTRIES_LIST.map((item) => {
    return {
      label: `+${item.countryCallingCode}`,
      value: `${item.countryCallingCode}-${item.countryCode}`,
    };
  });
  const handleDiscard = () => {
    form.reset();
  };
  return (
    <>
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <div className="">
          <div className="grid grid-cols-1 sm:grid-cols-2 sm:gap-x-[26px] sm:gap-y-[30px] sm:pl-[34px] sm:pr-[45px]">
            <div>
              <TextField
                className="text-foreground border-dark-gray disabled:bg-[#E7E7E7]"
                label="First Name"
                name="firstName"
                disabled
                placeholder="First Name"
                control={form.control}
              />
            </div>
            <div>
              <TextField
                label="Last Name"
                className="text-foreground border-dark-gray disabled:bg-[#E7E7E7]"
                name="lastName"
                disabled
                placeholder="Last Name"
                control={form.control}
              />
            </div>
            <div>
              <TextField label="Email" name="email" placeholder="Email" control={form.control} />
            </div>
            <div className="relative">
              <div>
                <TextField
                  className="pl-16"
                  label="Mobile No."
                  name="mobile"
                  placeholder="Mobile No."
                  control={form.control}
                />
              </div>
              <div className="absolute top-0 translate-y-[93%]">
                <SelectPhoneCodeField
                  className="min-w-[70px] border-none focus:shadow-none focus:ring-0 focus:ring-transparent focus:ring-offset-0"
                  name="phoneCode"
                  control={form.control}
                  data={countries}
                />
              </div>
            </div>
            <div className="flex flex-col justify-start gap-1">
              <p className="my-2 cursor-default font-medium">Gender</p>
              <div className="flex gap-4">
                <Radio label="male" checked={form.watch('gender') === 'male'} onClick={handleChoseGender} />
                <Radio label="female" checked={form.watch('gender') === 'female'} onClick={handleChoseGender} />
              </div>
            </div>
            <div>
              <TextField
                label="ID"
                className="text-foreground border-dark-gray disabled:bg-[#E7E7E7]"
                name="id"
                disabled
                placeholder="ID"
                control={form.control}
              />
            </div>
          </div>
          <div className="mt-5 flex gap-5 pl-[34px]">
            <Button>Save Changes</Button>
            <Button variant="outline" type="button" onClick={handleDiscard}>
              Discard
            </Button>
          </div>
        </div>
      </FormWrapper>
    </>
  );
};

export default ProfileForm;
