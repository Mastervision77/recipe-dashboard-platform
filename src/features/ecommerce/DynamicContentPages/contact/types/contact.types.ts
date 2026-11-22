export type Localized = { ar: string; en: string };

export interface SocialItem {
  name: string; // facebook | instagram | whatsapp ...
  title: Localized;
  value: string; // رابط أو رقم (whatsapp)
}

// شكل الفورم (Formik values)
export interface ContactData {
  title: Localized;
  subtitle: Localized;
  social_media: SocialItem[];
  contact_form_title: Localized;
  contact_form_subtitle: Localized;
  map_url: string;
  map_title: Localized;
  map_subtitle: Localized;
  is_active: boolean;
}

// شكل الـ record اللي راجع من الـ API
// الـ API بيرجّع كل حقل مرتين: snake_case + نسخة من غير underscore
// (socialmadia, contactformtitle, mapurl ...) فبنقرا من الاتنين.
// ملحوظة: title جوه social ممكن يجي string في بعض الحالات.
type MaybeLocalized = Localized | string;

export interface ContactApi {
  id: number;
  title: Localized;
  subtitle: Localized;

  social_media?: Array<Omit<SocialItem, "title"> & { title: MaybeLocalized }>;
  socialmadia?: Array<Omit<SocialItem, "title"> & { title: MaybeLocalized }>;

  contact_form_title?: Localized;
  contactformtitle?: Localized;
  contact_form_subtitle?: Localized;
  contactformsubtitle?: Localized;

  map_url?: string | null;
  mapurl?: string | null;
  map_title?: Localized;
  maptitle?: Localized;
  map_subtitle?: Localized;
  mapsubtitle?: Localized;

  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ContactResponse {
  data: ContactApi[];
}

// الـ body اللي بيتبعت للباك (JSON) - نفس keys الـ Postman
export interface ContactPayload {
  title: Localized;
  subtitle: Localized;
  socialmadia: SocialItem[];
  contactformtitle: Localized;
  contactformsubtitle: Localized;
  mapurl: string;
  maptitle: Localized;
  mapsubtitle: Localized;
  is_active: boolean;
}
