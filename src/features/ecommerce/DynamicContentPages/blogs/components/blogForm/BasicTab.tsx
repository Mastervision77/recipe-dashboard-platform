import { Field } from "formik";
import { BilingualField } from "../../../../../informative-website/shared/BilingualField/BilingualField";
import {
  BilingualError,
  FieldError,
} from "../../../../../informative-website/shared/fielderrors/Fielderrors";
import {
  labelClass,
  textareaClass,
} from "../../../../../informative-website/shared/stylings/ClassesCss";
import { useCategoryOptions } from "../../../categories/api/categories.api";

export function BasicTab() {
  const { data: categories = [], isLoading } = useCategoryOptions();

  return (
    <div className="space-y-6" dir="rtl">
      <div className="space-y-2">
  <label className={labelClass} htmlFor="category_id">
    التصنيف
  </label>

  <div className="relative">
    <Field
      as="select"
      id="category_id"
      name="category_id"
      disabled={isLoading}
      className="w-full appearance-none rounded-xl border border-gray-200 bg-white px-4 py-3.5 pr-4 pl-10 text-sm text-gray-700 shadow-sm outline-none transition-all duration-200 hover:border-gray-300 focus:border-primary focus:ring cursor-pointer focus:ring-primary/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400"
    >
      <option value="">
        {isLoading ? "جاري التحميل..." : "اختار التصنيف"}
      </option>

      {categories.map((c) => (
        <option key={c.id} value={c.id}>
          {c.name?.ar || c.name?.en}
        </option>
      ))}
    </Field>

    <svg
      className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </div>

  <FieldError name="category_id" />
</div>

      <div className="space-y-2">
        <BilingualField
          name="title"
          label="عنوان المقال"
          labelName={labelClass}
          className={textareaClass}
          as="textarea"
        />
        <BilingualError name="title" />
      </div>

      <div className="space-y-2">
        <BilingualField
          name="subtitle"
          label="العنوان الفرعي"
          labelName={labelClass}
          className={textareaClass}
          as="textarea"
        />
        <BilingualError name="subtitle" />
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <Field
            type="checkbox"
            name="is_featured"
            className="h-4 w-4 accent-[#0d5c34]"
          />
          مقال مميز
        </label>

        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <Field
            type="checkbox"
            name="is_tips_secrets"
            className="h-4 w-4 accent-[#0d5c34]"
          />
          نصائح وأسرار
        </label>
      </div>
    </div>
  );
}
