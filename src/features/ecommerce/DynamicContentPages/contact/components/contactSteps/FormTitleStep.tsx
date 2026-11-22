import { BilingualField } from "../../../../../informative-website/shared/BilingualField/BilingualField";
import { labelClass, textareaClass } from "../../../../../informative-website/shared/stylings/ClassesCss";
import { BilingualError } from "../../../../../informative-website/shared/fielderrors/Fielderrors";

export function FormTitleStep() {
  return (
    <div className="space-y-6" dir="rtl">
      <div className="space-y-4 rounded-2xl border border-neutral-200 bg-white p-5">
        <h3 className="text-base font-bold text-[#0d5c34]">نموذج التواصل</h3>

        <div className="space-y-2">
          <BilingualField
            name="contact_form_title"
            label="عنوان النموذج"
            labelName={labelClass}
            className={textareaClass}
            as="textarea"
          />
          <BilingualError name="contact_form_title" />
        </div>

        <div className="space-y-2">
          <BilingualField
            name="contact_form_subtitle"
            label="وصف النموذج"
            labelName={labelClass}
            className={textareaClass}
            as="textarea"
          />
          <BilingualError name="contact_form_subtitle" />
        </div>
      </div>
    </div>
  );
}
