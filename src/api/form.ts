import { toBase64 } from "@/lib/utils";
import { http } from "./http";

type ResponseType = "productive" | "unproductive"

export async function formFile(formValueFile: File): Promise<ResponseType> {
    try {
        const response = await http.post(
            "/upload/",
            {
                filename: formValueFile.name,
                base64_data: await toBase64(formValueFile)
            }
        )

        return response.data
    } catch (err) {
        return Promise.reject(err);
    }
}

export async function formText(formStr: string): Promise<ResponseType> {
    try {
        const response = await http.post(
            "/text/",
            {
                text_to_classify: formStr
            }
        )

        return response.data
    } catch (err) {
        return Promise.reject(err);
    }
}