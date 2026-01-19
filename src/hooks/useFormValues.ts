import { formFile, formText } from "@/api/form";
import type { FormSchema } from "@/components/appform";
import { useMutation } from "@tanstack/react-query";

export function useFormValues() {
    return useMutation({
        mutationFn: (formData: FormSchema) => formData.file ? formFile(formData.file) : formText(formData.text ?? "" )
    })
}