import { Field } from "formik";

import { BilingualField } from "../../../../../informative-website/shared/BilingualField/BilingualField";
import { labelClass, textareaClass } from "../../../../../informative-website/shared/stylings/ClassesCss";
import { BilingualError, FieldError } from "../../../../../informative-website/shared/fielderrors/Fielderrors";

export function MapStep() {
  return (
    <div className="space-y-6" dir="rtl">
      <div className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5">
        <h3 className="text-base font-bold text-[#0d5c34]">الخريطة</h3>

        <div className="space-y-2">
          <label className={labelClass} htmlFor="map_url">
            رابط الخريطة
          </label>
          <Field
            id="map_url"
            name="map_url"
            dir="ltr"
            placeholder="https://maps.google.com/?q=30.0444,31.2357"
            className={textareaClass}
          />
          <FieldError name="map_url" />
        </div>

        <div className="space-y-2">
          <BilingualField
            name="map_title"
            label="عنوان الخريطة"
            labelName={labelClass}
            className={textareaClass}
            as="textarea"
          />
          <BilingualError name="map_title" />
        </div>

        <div className="space-y-2">
          <BilingualField
            name="map_subtitle"
            label="وصف الخريطة (العنوان)"
            labelName={labelClass}
            className={textareaClass}
            as="textarea"
          />
          <BilingualError name="map_subtitle" />
        </div>
      </div>
    </div>
  );
}
