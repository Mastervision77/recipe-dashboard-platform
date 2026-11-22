import { CiGlobe, CiSettings } from "react-icons/ci";
import type { IconType } from "react-icons/lib";
import { LuFileText, LuLayoutDashboard, LuShieldCheck, LuShoppingBag, LuTags } from "react-icons/lu";
import { PiUsers } from "react-icons/pi";
import { GrArticle, GrContact } from "react-icons/gr";


export type NavItem = {
  title: string;
  /** For a group with children, this is just the URL prefix used to detect "active". */
  href: string;
  icon?: IconType;
  /** Match the exact path only (use for dashboard / index pages). */
  exact?: boolean;
  children?: NavItem[];
};

export type NavSection = { title?: string; items: NavItem[] };

export type AdminModule = {
  key: "main" | "ecommerce" | "website" | "recipes";
  title: string;
  icon: IconType;
  /** URL prefix that owns this module. `main` is the fallback module. */
  basePath: string;
  sections: NavSection[];
};

/**
 * Single source of truth for: the module rail, the module panel,
 * the page title and the breadcrumbs.
 * Adding a page = adding one line here.
 */
export const adminModules: AdminModule[] = [
  {
    key: "main",
    title: "الرئيسية",
    icon: LuLayoutDashboard,
    basePath: "/admin/settings",
    sections: [
      {
        items: [
          { title: "لوحة التحكم", href: "/admin/settings/dashboard", icon: LuLayoutDashboard, exact: true },
          {
            title: "الإعدادات",
            href: "/admin/settings",
            icon: CiSettings,
            children: [
              { title: "الأدوار", href: "/admin/settings/roles", icon: LuShieldCheck },
              { title: "الموظفين", href: "/admin/settings/users", icon: PiUsers },
            ],
          },
          // { title: "المستخدمين", href: "/admin/users", icon: LuUsers },
          // { title: "الإعدادات", href: "/admin/settings", icon: CiSettings },
        ],
      },
    ],
  },
  {
    key: "website",
    title: "الموقع التعريفي",
    icon: CiGlobe,
    basePath: "/admin/website",
    sections: [
      {
        items: [
          { title: "الصفحات", href: "/admin/website", icon: LuFileText, exact: true },
          { title: "استمارة التواصل", href: "/admin/website/contact-form", icon: LuFileText },
          { title: " الاستبيان التشخيصي للمطبخ", href: "/admin/website/survey", icon: LuFileText },
          // { title: "المدونة", href: "/admin/website/blog", icon: LuNewspaper },
          // { title: "رسائل التواصل", href: "/admin/website/messages", icon: LuMessageSquare },
        ],
      },
    ],
  },
  {
    key: "ecommerce",
    title: "المتجر",
    icon: LuShoppingBag,
    basePath: "/admin/shop",
    sections: [
      {
        items: [
          { title: "نظرة عامة", href: "/admin/shop/dashboard", icon: LuLayoutDashboard, exact: true },
          {
            title: "ادارة المحتوي",
            href: "/admin/shop",
            icon: CiSettings,
            children: [
              { title: "محتوي من نحن", href: "/admin/shop/about-page", icon: LuLayoutDashboard },
              { title: "محتوي تواصل معنا", href: "/admin/shop/contact-us-page", icon: GrContact },
              {
              title: "المدونات",
              href: "/admin/shop",
              icon: GrArticle,
              children: [
                {
                  title: "كل المدونات",
                  href: "/admin/shop/blog-page",
                  icon: GrArticle,
                },
                {
                  title: "تصنيفات المدونات",
                  href: "/admin/shop/blog-categories",
                  icon: LuTags,
                },
              ],
            },
            ],
          },
        ],
      },
    ],
  },
  // {
  //   key: "recipes",
  //   title: "منصة الوصفات",
  //   icon: LuChefHat,
  //   basePath: "/admin/recipes",
  //   sections: [
  //     {
  //       items: [
  //         { title: "الوصفات", href: "/admin/recipes/list", icon: LuUtensils },
  //         { title: "التصنيفات", href: "/admin/recipes/categories", icon: LuTags },
  //       ],
  //     },
  //   ],
  // },
];
