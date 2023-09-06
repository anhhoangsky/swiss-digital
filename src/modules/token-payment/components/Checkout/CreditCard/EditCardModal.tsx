import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import ModalWrapper from '@/components/ModalWrapper';
import { Button } from '@/components/ui/button';
import { FormWrapper } from '@/components/ui/form';
import { CheckboxField, TextField } from '@/components/ui/FormField';
import { NumberField } from '@/components/ui/FormField/NumberField';
import type { FCC } from '@/types';

interface Props {
  onClose: () => void;
  cardNumber: string;
}

const schema = z.object({
  cardHolderName: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Card holder name is required field' };
      },
    })
    .min(1, 'Card holder name is required field'),
  cardExpiry: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'Expiry is required field' };
      },
    })
    .min(1, 'Expiry is required field'),
  isDefault: z.boolean().default(false),
});

type ValidationSchema = z.infer<typeof schema>;

const EditCardModal: FCC<Props> = ({ onClose, cardNumber }) => {
  const form = useForm<ValidationSchema>({
    defaultValues: {},
    resolver: zodResolver(schema),
  });
  return (
    <ModalWrapper>
      <FormWrapper onSubmit={onClose} form={form}>
        <div className="min-w-[506px] p-6">
          <p className="text-2xl">Edit Credit Card</p>
          <p className="mb-6 mt-2 text-sm">Card ending with 8573</p>
          <div className="flex flex-col gap-6">
            <div>
              <TextField control={form.control} placeholder="Card Holder Name" name="cardHolderName" />
            </div>
            <div>
              <NumberField format="##/##" control={form.control} placeholder="Expiry Date" name="cardExpiry" />
            </div>
            <div>
              <div>
                <CheckboxField control={form.control} label="Make this my default credit card." name="isDefault" />
              </div>
            </div>
          </div>
          <div className="mt-6 flex justify-between">
            <Button
              variant="outline"
              onClick={() => {
                onClose();
              }}
              type="button"
            >
              Cancel
            </Button>
            <Button
              variant="filled"
              onClick={() => {
                onClose();
              }}
              type="submit"
            >
              Confirm
            </Button>
          </div>
        </div>
      </FormWrapper>
    </ModalWrapper>
  );
};

export default EditCardModal;
