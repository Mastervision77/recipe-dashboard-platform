import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import type { ContactData, ContactResponse } from "../types/contact.types";
import { buildContactPayload } from "../utils/contact.utils";
import { api } from "../../../../../lib/axios";

const URL = "/ecommerce-contact-us";
const KEY = ["ecommerce-contact-us"];

export const useContactQuery = () =>
  useQuery({
    queryKey: KEY,
    queryFn: async () => (await api.get<ContactResponse>(URL)).data,
  });

// id موجود => تعديل (PUT) | مفيش => إنشاء (POST) — الاتنين JSON مش FormData
export const useSaveContact = (id?: number) => {
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (values: ContactData) => {
      const payload = buildContactPayload(values);

      const res = id
        ? await api.put(`${URL}/${id}`, payload)
        : await api.post(URL, payload);

      return res.data;
    },

    onSuccess: () => {
      qc.invalidateQueries({ queryKey: KEY });
      toast.success("تم حفظ المحتوى بنجاح");
    },

    onError: (error: any) => {
      toast.error(
        error?.response?.data?.data?.message ||
          error?.response?.data?.message ||
          "حدث خطأ أثناء حفظ المحتوى",
      );
    },
  });
};
