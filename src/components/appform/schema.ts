import { z } from "zod";

export const formSchema = z
  .object({
    file: z
      .instanceof(File)
      .refine((file) => ["application/pdf", "message/rfc822", "text/plain"].includes(file.type), {
        message: "Formatos aceitos: pdf, txt ou eml",
      })
      .optional(),

    text: z.string().trim().optional(),
  })
  .refine((data) => Boolean(data.file || data.text), {
    message: "Adicione um arquivo ou digite o conteúdo do e-mail",
    path: ["file"],
  });