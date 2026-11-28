import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Bitte Namen angeben.").max(100),
  phone: z.string().trim().min(6, "Bitte Telefonnummer angeben.").max(40).regex(/^[0-9+()\-\s/]+$/, "Nur Ziffern und + ( ) - /"),
  message: z.string().trim().max(1000).optional(),
  privacy: z.literal(true, { errorMap: () => ({ message: "Bitte Datenschutz bestätigen." }) }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;