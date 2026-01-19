import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"
import { formSchema } from "./schema";
import { z } from "zod";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { FileDropzone } from "@/components/dropzone";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils";
import { useFormValues } from "@/hooks/useFormValues";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

export type FormSchema = z.infer<typeof formSchema>;

export function AppForm() {

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      file: undefined,
      text: "",
    },
    mode: "onChange"
  })

  const { mutateAsync, isPending } = useFormValues()

  function onSubmit(data: FormSchema) {
    mutateAsync(data, {
      onSuccess: (response) => toast.success(
        response === "productive" ? "O texto é produtivo" : "O texto é improdutivo",
        { position: "top-center" }
      ),
      onError: (err) => toast.error(JSON.stringify(err))
    })
  }

  const file = form.watch("file");
  const text = form.watch("text");

  const isFileFilled = Boolean(file);
  const isTextFilled = Boolean(text?.trim());

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
      <FieldGroup>
        <Controller
          name="file"
          control={form.control}
          render={({ field, fieldState }) => {

            const isInvalid = fieldState.invalid && !isTextFilled;

            return (
              <Field data-invalid={isInvalid} className="mb-2">
                <FieldLabel className="sr-only" htmlFor="file-dropdown">
                  Upload de arquivo
                </FieldLabel>
                <FileDropzone
                  id="file-dropdown"
                  value={field.value}
                  onChange={field.onChange}
                  error={isInvalid}
                  disabled={isTextFilled}
                />
                {isInvalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )
          }}
        />

        <div className="flex items-center">
          <Separator className="flex-1" />
          <span className="shrink-0 px-2 text-xs uppercase text-muted-foreground">
            OU
          </span>
          <Separator className="flex-1" />
        </div>

        <Controller
          name="text"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field
              data-invalid={fieldState.invalid}
              className={cn(
                "gap-2",
                isFileFilled && "text-muted-foreground",
              )}
            >
              <FieldLabel htmlFor="text-content">
                Digite o conteúdo do e-mail
              </FieldLabel>
              <Textarea
                {...field}
                id="text-content"
                aria-invalid={fieldState.invalid}
                placeholder="Conteúdo do e-mail"
                className="min-h-30"
                disabled={isFileFilled}
              />
              {fieldState.invalid && (
                <FieldError errors={[fieldState.error]} />
              )}
            </Field>
          )}
        />
      </FieldGroup>
      <Button size="lg" className="px-8 py-4" disabled={isPending}>
        {isPending && (
          <Loader2 className="size-4 animate-spin" />
        )}
        Enviar
      </Button>
    </form>
  );
}