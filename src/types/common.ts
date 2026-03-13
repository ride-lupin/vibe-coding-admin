import { z } from 'zod'

export const paginationSchema = z.object({
  page: z.number(),
  size: z.number(),
  total: z.number(),
})

export const apiResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    data: dataSchema,
    pagination: paginationSchema.optional(),
  })

export type Pagination = z.infer<typeof paginationSchema>
