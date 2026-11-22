import { Field, FieldArray, useField } from "formik";

import { createEmptySocial, SOCIAL_OPTIONS } from "../../utils/contact.utils";
import { BilingualField } from "../../../../../informative-website/shared/BilingualField/BilingualField";
import { labelClass, textareaClass } from "../../../../../informative-website/shared/stylings/ClassesCss";
import { ArrayError, BilingualError, FieldError } from "../../../../../informative-website/shared/fielderrors/Fielderrors";
import { Button } from "../../../../../../shared/components/Button/Button";

export function SocialStep() {
  const [field] = useField("social_media");
  const items = field.value || [];

  return (
    <FieldArray name="social_media">
      {({ push, remove }) => (
        <div className="space-y-5" dir="rtl">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0d5c34]">
              وسائل التواصل الاجتماعي
            </h3>

            <button
              type="button"
              onClick={() => push(createEmptySocial())}
              className="rounded-full bg-[#0d5c34] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#094a29]"
            >
              + إضافة وسيلة تواصل
            </button>
          </div>

          <ArrayError name="social_media" />

          {items.map((item: { name: string }, index: number) => (
            <div
              key={index}
              className="space-y-5 rounded-2xl border border-neutral-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-neutral-800">
                  وسيلة التواصل {index + 1}
                </h4>

                {items.length > 1 && (
                  <Button
                    type="button"
                    onClick={() => remove(index)}
                    className="rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    حذف
                  </Button>
                )}
              </div>

              <div className="space-y-2">
                <label
                  className={labelClass}
                  htmlFor={`social_media[${index}].name`}
                >
                  المنصة
                </label>
                <Field
                  as="select"
                  id={`social_media[${index}].name`}
                  name={`social_media[${index}].name`}
                  className={textareaClass}
                >
                  <option value="">اختر المنصة</option>
                  {SOCIAL_OPTIONS.map((o) => (
                    <option key={o.name} value={o.name}>
                      {o.label}
                    </option>
                  ))}
                </Field>
                <FieldError name={`social_media[${index}].name`} />
              </div>

              <div className="space-y-2">
                <BilingualField
                  name={`social_media[${index}].title`}
                  label="اسم المنصة (يظهر في الموقع)"
                  labelName={labelClass}
                  className={textareaClass}
                  as="textarea"
                />
                <BilingualError name={`social_media[${index}].title`} />
              </div>

              <div className="space-y-2">
                <label
                  className={labelClass}
                  htmlFor={`social_media[${index}].value`}
                >
                  {item?.name === "whatsapp" ? "رقم الواتساب" : "الرابط"}
                </label>
                <Field
                  id={`social_media[${index}].value`}
                  name={`social_media[${index}].value`}
                  dir="ltr"
                  placeholder={
                    item?.name === "whatsapp"
                      ? "+201000000000"
                      : "https://facebook.com/..."
                  }
                  className={textareaClass}
                />
                <FieldError name={`social_media[${index}].value`} />
              </div>
            </div>
          ))}
        </div>
      )}
    </FieldArray>
  );
}
