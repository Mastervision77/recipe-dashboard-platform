import type {
  ContactApi,
  ContactData,
  ContactPayload,
  Localized,
  SocialItem,
} from "../types/contact.types";

const emptyLoc = (): Localized => ({ ar: "", en: "" });

// منصات السوشيال المتاحة في الـ select
export const SOCIAL_OPTIONS: { name: string; label: string }[] = [
  { name: "facebook", label: "فيسبوك" },
  { name: "instagram", label: "انستجرام" },
  { name: "whatsapp", label: "واتساب" },
  { name: "twitter", label: "تويتر / X" },
  { name: "linkedin", label: "لينكدإن" },
  { name: "youtube", label: "يوتيوب" },
  { name: "tiktok", label: "تيك توك" },
  { name: "snapchat", label: "سناب شات" },
  { name: "telegram", label: "تيليجرام" },
];

// دالة بترجع object جديد كل مرة عشان الـ arrays متشاركش نفس الـ reference
export const createEmptySocial = (): SocialItem => ({
  name: "",
  title: emptyLoc(),
  value: "",
});

export const contactInitialValues = (): ContactData => ({
  title: emptyLoc(),
  subtitle: emptyLoc(),
  social_media: [createEmptySocial()],
  contact_form_title: emptyLoc(),
  contact_form_subtitle: emptyLoc(),
  map_url: "",
  map_title: emptyLoc(),
  map_subtitle: emptyLoc(),
  is_active: true,
});

// بيحوّل أي قيمة (Localized | string | null) لـ Localized
const toLoc = (v: Localized | string | null | undefined): Localized => {
  if (!v) return emptyLoc();
  if (typeof v === "string") return { ar: v, en: v };
  return { ar: v.ar ?? "", en: v.en ?? "" };
};

// من الـ API للفورم: بنشيل الـ id/timestamps ونظبط الـ null
export const mapContactToForm = (d: ContactApi): ContactData => {
  const init = contactInitialValues();
  const social = d.social_media ?? d.socialmadia ?? [];

  return {
    title: toLoc(d.title),
    subtitle: toLoc(d.subtitle),
    social_media: social.length
      ? social.map((s) => ({
          name: s.name ?? "",
          title: toLoc(s.title),
          value: s.value ?? "",
        }))
      : init.social_media,
    contact_form_title: toLoc(d.contact_form_title ?? d.contactformtitle),
    contact_form_subtitle: toLoc(
      d.contact_form_subtitle ?? d.contactformsubtitle,
    ),
    map_url: d.map_url ?? d.mapurl ?? "",
    map_title: toLoc(d.map_title ?? d.maptitle),
    map_subtitle: toLoc(d.map_subtitle ?? d.mapsubtitle),
    is_active: d.is_active ?? true,
  };
};

// ---------- JSON body بنفس keys الـ Postman ----------
const trimLoc = (v: Localized): Localized => ({
  ar: v.ar.trim(),
  en: v.en.trim(),
});

export const buildContactPayload = (v: ContactData): ContactPayload => ({
  title: trimLoc(v.title),
  subtitle: trimLoc(v.subtitle),
  socialmadia: v.social_media.map((s) => ({
    name: s.name.trim(),
    title: trimLoc(s.title),
    value: s.value.trim(),
  })),
  contactformtitle: trimLoc(v.contact_form_title),
  contactformsubtitle: trimLoc(v.contact_form_subtitle),
  mapurl: v.map_url.trim(),
  maptitle: trimLoc(v.map_title),
  mapsubtitle: trimLoc(v.map_subtitle),
  is_active: v.is_active,
});
