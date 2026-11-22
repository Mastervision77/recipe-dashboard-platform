import * as Yup from "yup";

const REQUIRED = "هذا الحقل مطلوب";

// حقل ثنائي اللغة: عربي + انجليزي الاتنين مطلوبين
const loc = (arMsg = REQUIRED, enMsg = REQUIRED) =>
  Yup.object({
    ar: Yup.string().trim().required(arMsg),
    en: Yup.string().trim().required(enMsg),
  });

// ---------- الخطوة 1: المعلومات الأساسية ----------
const basicSchema = Yup.object({
  title: loc("عنوان الصفحة بالعربي مطلوب", "عنوان الصفحة بالإنجليزي مطلوب"),
  subtitle: loc("الوصف بالعربي مطلوب", "الوصف بالإنجليزي مطلوب"),
});

// ---------- الخطوة 2: التواصل الاجتماعي ----------
const PHONE_REGEX = /^\+?[0-9\s-]{7,20}$/;

const socialItemSchema = Yup.object({
  name: Yup.string().trim().required("اختر المنصة"),
  title: loc("اسم المنصة بالعربي مطلوب", "اسم المنصة بالإنجليزي مطلوب"),
  value: Yup.string()
    .trim()
    .required("الرابط / الرقم مطلوب")
    .when("name", ([name], schema) =>
      name === "whatsapp"
        ? schema.matches(PHONE_REGEX, "رقم الواتساب غير صحيح")
        : schema.url("الرابط غير صحيح (لازم يبدأ بـ https://)"),
    ),
});

const socialSchema = Yup.object({
  social_media: Yup.array()
    .of(socialItemSchema)
    .min(1, "أضف وسيلة تواصل واحدة على الأقل"),
});

// ---------- الخطوة 3: عنوان نموذج التواصل ----------
const formSchema = Yup.object({
  contact_form_title: loc(
    "عنوان النموذج بالعربي مطلوب",
    "عنوان النموذج بالإنجليزي مطلوب",
  ),
  contact_form_subtitle: loc(
    "وصف النموذج بالعربي مطلوب",
    "وصف النموذج بالإنجليزي مطلوب",
  ),
});

// ---------- الخطوة 4: الخريطة ----------
const mapSchema = Yup.object({
  map_url: Yup.string()
    .trim()
    .url("رابط الخريطة غير صحيح (لازم يبدأ بـ https://)")
    .required("رابط الخريطة مطلوب"),
  map_title: loc("عنوان الخريطة بالعربي مطلوب", "عنوان الخريطة بالإنجليزي مطلوب"),
  map_subtitle: loc(
    "وصف الخريطة بالعربي مطلوب",
    "وصف الخريطة بالإنجليزي مطلوب",
  ),
});

// بنفس ترتيب الـ steps في الـ stepper
export const contactStepSchemas = [
  basicSchema,
  socialSchema,
  formSchema,
  mapSchema,
];
