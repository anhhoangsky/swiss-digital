import { z } from 'zod';

export const filterSchema = z.object({
  from: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'From Date is required field' };
      },
    })
    .min(1, 'From Date is required field'),
  to: z
    .string({
      errorMap: (error, ctx) => {
        return { message: 'To Date is required field' };
      },
    })
    .nonempty('To Date is required field'),
});
