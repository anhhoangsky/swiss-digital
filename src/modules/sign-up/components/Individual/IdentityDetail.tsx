import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import type { SubmitHandler } from 'react-hook-form';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { DatePickerField, SelectField, TextField } from '@/components/ui/FormField';
import { PersonalDetail } from '@/icons';
import { useSignUpStore } from '@/stores/SignUpStore';
import type { FCC } from '@/types';

import StepWrapper from './StepWrapper';

const schema = z.object({
  passport: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Passport is required field' };
      },
    })
    .min(1, 'Passport is required field'),
  issuingCountry: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Issuing country is required field' };
      },
    })
    .nonempty('Issuing country is required field'),
  issuanceDate: z.date({
    errorMap: (error, ctx) => {
      return { message: 'Issuance Date is required field' };
    },
  }),
  expDate: z.date({
    errorMap: (error, ctx) => {
      return { message: 'Expiration Date is required field' };
    },
  }),
  nationality: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Nationality is required field' };
      },
    })
    .min(1, 'Nationality is required field'),
  identificationType: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Identification is required field' };
      },
    })
    .min(1, 'Identification is required field'),
});
type ValidationSchema = z.infer<typeof schema>;

interface Props {}

const IdentityDetail: FCC<Props> = () => {
  const {
    prevStep,
    nextStep,
    setIDDetail,
    states: { ID_DETAIL },
  } = useSignUpStore();

  const form = useForm<ValidationSchema>({
    defaultValues: ID_DETAIL as ValidationSchema,
    resolver: zodResolver(schema),
  });

  const handleSubmit: SubmitHandler<ValidationSchema> = (data: ValidationSchema) => {
    setIDDetail(data);
    nextStep();
  };

  return (
    <>
      <FormWrapper form={form} onSubmit={handleSubmit}>
        <StepWrapper>
          <div className="my-12 pb-5 pl-[20px] pt-[17px] shadow-md sm:my-0">
            <div className="mb-[17px] flex items-center gap-[10px]">
              <PersonalDetail />
              <p className="text-xl">ID Details</p>
            </div>
            <div className="grid grid-cols-1 gap-x-[26px] gap-y-5 pl-[25px] pr-[45px] sm:grid-cols-2">
              <div>
                <TextField name="nationality" placeholder="Nationality" control={form.control} />
              </div>
              <div>
                <SelectField
                  name="identificationType"
                  placeholder="Identification Type"
                  control={form.control}
                  data={[
                    { label: 'Identification Type', value: 'default' },
                    { label: 'type 1', value: 'type 1' },
                    { label: 'type 2', value: 'type 2' },
                  ]}
                ></SelectField>
              </div>
              <div>
                <TextField name="passport" placeholder="Passport/ID Number" control={form.control} />
              </div>
              <div>
                <TextField name="issuingCountry" placeholder="Issuing Country" control={form.control} />
              </div>
              <div>
                <DatePickerField name="issuanceDate" placeholder="Issuance Date" control={form.control} />
              </div>
              <div>
                <DatePickerField name="expDate" placeholder="Expiration Date" control={form.control} />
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

export default IdentityDetail;
