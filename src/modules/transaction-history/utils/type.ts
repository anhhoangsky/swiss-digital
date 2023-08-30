import type { z } from 'zod';

import type { filterSchema } from './validate';

export type ValidationFilterFromSchema = z.infer<typeof filterSchema>;
