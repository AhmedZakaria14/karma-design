"use client";
import Inbox from "./Inbox";
import { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { defaults, siteContent } from "@/data/defaults";
import { apikey, base, manager } from "@/lib/studio";

const labels: Record<string, string> = {
  HERO_SLIDES: "الرئيسية • صور الواجهة",
  projects: "الأعمال",
  services: "الخدمات",
  films: "الفيديوهات",
  BRAND_ASSETS: "الشعار وصور المصممة",
  DICTIONARY: "نصوص الصفحات والقوائم",
  STUDIO_CONTACT: "التواصل والسوشيال ميديا",
  PHILOSOPHY_PILLARS: "فلسفة التصميم",
  DESIGN_PROCESS: "مراحل العمل",
  TRANSFORMATION_STUDIES: "مراحل التحول",
  STUDIO_MATERIAL_LIBRARY: "مكتبة الخامات",
  MENU_ITEMS: "صور القائمة",
  DISCIPLINES: "الشريط المتحرك",
  ctaImage: "صورة التواصل الرئيسية",
  SCOPE_OPTIONS: "خيارات نطاق العمل",
  MOOD_OPTIONS: "خيارات الطابع",
  CATEGORY_LABELS: "تصنيفات الأعمال",
  STATUS_LABELS: "حالات المشاريع",
  FILM_CATEGORY_LABELS: "تصنيفات الفيديو",
  additionalText: "نصوص إضافية",
  ar: "العربية",
  en: "الإنجليزية",
  title: "العنوان",
  description: "الوصف",
  preview: "المعاينة",
  videoUrl: "ملف الفيديو",
  projectSlug: "المشروع المرتبط",
  poster: "غلاف الفيديو",
  image: "الصورة",
  heroImage: "الغلاف",
  gallery: "معرض الصور",
  src: "ملف الصورة",
  previewImage: "صورة الخدمة",
  shortLine: "الملخص",
  deliverables: "مخرجات الخدمة",
  caption: "التعليق",
  featured: "عرض في الرئيسية",
  number: "الترتيب المعروض",
  slug: "رابط المشروع",
  alt: "النص البديل",
  duration: "المدة",
  status: "الحالة",
  primaryCategory: "التصنيف الرئيسي",
  categories: "التصنيفات",
  subtitle: "العنوان الفرعي",
  scope: "النطاق",
  concept: "الفكرة",
  materials: "الخامات",
  architecturalNotes: "ملاحظات التصميم",
  channels: "قنوات التواصل",
  href: "الرابط",
  value: "القيمة",
  whatsappDigits: "رقم واتساب بمفتاح الدولة",
  logo: "الشعار",
  founderPortrait: "صورة المصممة",
  sitePortraits: "صور الموقع",
  brand: "الهوية",
  nav: "التنقل",
  sections: "الأقسام",
  about: "عن المصممة",
  contact: "التواصل",
  footer: "تذييل الصفحة",
  hero: "الواجهة",
};
const sections = Object.keys(labels).filter(key => Object.hasOwn(defaults,key));
const title = (x: any) =>
  x?.title?.ar ||
  x?.caption?.ar ||
  x?.label?.ar ||
  x?.name?.ar ||
  x?.ar ||
  x?.key ||
  x?.id;
const mediaRoot = base + "/storage/v1/object/public/ka-media/";
function validate(d: any) {
  const slugs = d.projects.map((x: any) => x.slug);
  if (
    new Set(slugs).size !== slugs.length ||
    slugs.some((s: string) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s))
  )
    throw Error(
      "روابط المشاريع يجب أن تكون فريدة وبحروف إنجليزية صغيرة وأرقام وشرطات",
    );
  function check(v: any, key: string) {
    if (v && typeof v === "object")
      Object.entries(v).forEach(([k, x]) => check(x, k));
    if (key === "projectSlug" && !slugs.includes(v))
      throw Error(
        "راجع ارتباط المشروع " + v + " في الشرائح والفيديوهات والخامات",
      );
    if (key === "href" && v && !/^(https:\/\/|mailto:|tel:|\/(?!\/))/i.test(v))
      throw Error("راجع رابط التواصل " + v);
    if (
      typeof v === "string" &&
      /image$|^src$|^logo$|^poster$|^preview$|portrait$|^videoUrl$|suiteInspection|dressingRoom|^lounge$/i.test(
        key,
      ) &&
      !(v.startsWith(mediaRoot) || /^\/(assets|portfolio|karma)\//.test(v))
    )
      throw Error("اختر ملفًا صالحًا للحقل " + key);
  }
  if (d.films.some((film: {videoUrl?: string}) => !film.videoUrl)) throw Error("ارفع الفيديو قبل الحفظ");
  check(d, "");
}
export default function Editor() {
  const [db] = useState(() =>
    createClient(base, apikey, {
      auth: { persistSession: false, detectSessionInUrl: false },
    }),
  );
  const [doc, setDoc] = useState<any>(null),
    [rev, setRev] = useState(0),
    [section, select] = useState(sections[0]);
  const [msg, say] = useState(""),
    [busy, lock] = useState(false),
    [dirty, mark] = useState(false),
    [history, versions] = useState<any[]>([]);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = true;
      }
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  async function task(fn: () => Promise<void>) {
    if (busy) return;
    lock(true);
    say("");
    try {
      await fn();
    } catch (e) {
      say(e instanceof Error ? e.message : "تعذّر تنفيذ العملية");
    } finally {
      lock(false);
    }
  }
  async function login(form: FormData) {
    const { data, error } = await db.auth.signInWithPassword({
      email: String(form.get("email")).trim(),
      password: String(form.get("pass")),
    });
    if (error || data.user?.id !== manager) {
      await db.auth.signOut({ scope: "local" });
      throw Error("تعذّر الدخول. تحقق من بيانات المدير والاتصال.");
    }
    const row = await db.from("ka_content").select().eq("id", 1).single();
    if (row.error) throw Error("تعذر تحميل المحتوى");
    setDoc(siteContent(row.data.body));
    setRev(row.data.revision);
  }
  async function save() {
    validate(doc);
    const r = await db
      .from("ka_content")
      .update({ body: doc })
      .eq("id", 1)
      .eq("revision", rev)
      .select("revision")
      .maybeSingle();
    if (r.error) throw Error("تعذّر الحفظ. تحقق من الاتصال وصلاحية الجلسة.");
    if (!r.data)
      throw Error(
        "تم تعديل النسخة من جلسة أخرى. راجع التغييرات قبل إعادة الدخول.",
      );
    setRev(r.data.revision);
    mark(false);
    versions([]);
    say("تم الحفظ والنشر. افتح الموقع لمشاهدة النسخة الجديدة.");
  }
  function edit(path: string[], v: any) {
    const d = structuredClone(doc);
    let obj = d;
    for (const k of path.slice(0, -1)) obj = obj[k];
    const k = path[path.length - 1];
    if (k === "slug") {
      const old = obj[k];
      for (const group of [
        d.HERO_SLIDES,
        d.films,
        d.TRANSFORMATION_STUDIES,
        d.STUDIO_MATERIAL_LIBRARY,
      ])
        for (const item of group)
          if (item.projectSlug === old) item.projectSlug = v;
    }
    obj[k] = v;
    setDoc(d);
    mark(true);
    say("");
  }
  async function upload(file: File, path: string[], video: boolean) {
    const ext: Record<string, string> = {
      "image/jpeg": "jpg",
      "image/webp": "webp",
      "image/png": "png",
      "image/avif": "avif",
      "video/mp4": "mp4",
      "video/webm": "webm",
    };
    if (
      !ext[file.type] ||
      file.type.startsWith("video") !== video ||
      file.size > 52428800
    )
      throw Error("اختر ملفًا مدعومًا حتى 50 ميجابايت");
    const key = crypto.randomUUID() + "." + ext[file.type];
    const bucket = db.storage.from("ka-media");
    const r = await bucket.upload(key, file, { contentType: file.type });
    if (r.error) throw Error("تعذر رفع الملف. تحقق من الحجم والاتصال.");
    edit(path, bucket.getPublicUrl(key).data.publicUrl);
    say("اكتمل الرفع. اضغط حفظ ونشر لتحديث الموقع.");
  }
  function field(x: any, path: string[]): React.ReactNode {
    const k = path[path.length - 1],
      name = labels[k] || k,
      change = (v: any) => edit(path, v);
    if (Array.isArray(x)) {
      const fixed = ["channels", "MENU_ITEMS"].includes(k);
      if (!x.length && k === 'films' && doc.projects.length) {
        const project = doc.projects[0];
        return <button type="button" onClick={() => change([{
          id: crypto.randomUUID(), number: '01', projectSlug: project.slug,
          title: project.title, subtitle: project.subtitle, description: project.subtitle,
          category: 'walkthrough', aspect: 'landscape', duration: '00:00',
          poster: project.heroImage, videoUrl: '', frames: [],
        }])}>إضافة فيديو</button>;
      }
      if (!x.length) return null;
      return (
        <section key={k}>
          {x.map((a, i) => {
            const move = (j: number) => {
              const next = x.slice();
              next.splice(j, 0, ...next.splice(i, 1));
              change(next);
            };
            return (
              <details key={i}>
                <summary>
                  {i + 1} · {title(a) || name}
                </summary>
                <div className="actions">
                  <button disabled={!i} onClick={() => move(i - 1)}>
                    تقديم
                  </button>
                  <button
                    disabled={i === x.length - 1}
                    onClick={() => move(i + 1)}
                  >
                    تأخير
                  </button>
                  {!fixed && (
                    <>
                      <button
                        onClick={() => {
                          const b = structuredClone(a),
                            id = crypto.randomUUID().slice(0, 8);
                          if (b.id) b.id = "item-" + id;
                          if (b.slug) b.slug = "project-" + id;
                          if (b.number)
                            b.number = String(x.length + 1).padStart(2, "0");
                          if (b.title?.ar) b.title.ar += " (نسخة)";
                          change([...x, b]);
                        }}
                      >
                        إضافة نسخة
                      </button>
                      <button
                        className="removeItem"
                        disabled={x.length === 1 && k !== 'films'}
                        onClick={() => {
                          if (confirm("حذف هذا العنصر من المسودة؟"))
                            change(x.filter((_, j) => j !== i));
                        }}
                      >
                        حذف
                      </button>
                    </>
                  )}
                </div>
                {field(a, [...path, String(i)])}
              </details>
            );
          })}
        </section>
      );
    }
    if (x && typeof x === "object")
      return (
        <div key={k}>
          {Object.entries(x).map(([key, val]) =>
            typeof val === "object" &&
            val &&
            !("ar" in val && "en" in val && typeof val.ar === "string") ? (
              Array.isArray(val) && !val.length ? null : (
                <details key={key}>
                  <summary>{labels[key] || key}</summary>
                  {field(val, [...path, key])}
                </details>
              )
            ) : (
              <div key={key}>
                {typeof val === "object" && <h3>{labels[key] || key}</h3>}
                {field(val, [...path, key])}
              </div>
            ),
          )}
        </div>
      );
    if (
      ["id", "key", "mode"].includes(k) ||
      (section === "MENU_ITEMS" && k === "href")
    )
      return null;
    if (typeof x === "boolean")
      return (
        <label key={k}>
          <input
            type="checkbox"
            checked={x}
            onChange={(e) => change(e.target.checked)}
          />{" "}
          {name}
        </label>
      );
    const video = k === "videoUrl";
    if (
      video ||
      (typeof x === "string" &&
        (/^\/(assets|portfolio|karma)\//.test(x) || x.startsWith(mediaRoot)))
    )
      return (
        <label key={k}>
          {name}
          {video ? (
            x ? <video src={x} controls preload="metadata" /> : null
          ) : (
            <img src={x} alt={name} loading="lazy" />
          )}
          <input
            type="file"
            accept={
              video
                ? "video/mp4,video/webm"
                : "image/png,image/jpeg,image/webp,image/avif"
            }
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) task(() => upload(f, path, video));
              e.target.value = "";
            }}
          />
        </label>
      );
    const choices: any = {
      projectSlug: Object.fromEntries(
        doc.projects.map((a: any) => [a.slug, a.title]),
      ),
      category: doc.FILM_CATEGORY_LABELS,
      primaryCategory: doc.CATEGORY_LABELS,
      status: doc.STATUS_LABELS,
      orientation: { landscape: "أفقي", portrait: "رأسي", square: "مربع" },
      aspect: { landscape: "أفقي", portrait: "رأسي" },
      coverOrientation: { landscape: "أفقي", portrait: "رأسي" },
    };
    const options =
      path[path.length - 2] === "categories" ? doc.CATEGORY_LABELS : choices[k];
    if (options && x in options)
      return (
        <label key={k}>
          {name}
          <select value={x} onChange={(e) => change(e.target.value)}>
            {Object.entries<any>(options).map(([key, v]) => (
              <option key={key} value={key}>
                {v.ar || v}
              </option>
            ))}
          </select>
        </label>
      );
    return (
      <label key={k}>
        {name}
        <textarea
          dir={k === "ar" ? "rtl" : "auto"}
          rows={String(x).length > 75 ? 4 : 1}
          value={x}
          onChange={(e) =>
            change(
              typeof x === "number" ? Number(e.target.value) : e.target.value,
            )
          }
        />
      </label>
    );
  }
  function switchSection(next: string) {
    select(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  return (
    <div className="studioAdmin" dir="rtl" lang="ar">
      {!doc ? (
        <form
          className="login"
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget);
            task(() => login(f));
          }}
        >
          <small dir="ltr">KARMA AHMED DESIGN</small>
          <h1>إدارة الموقع</h1>
          <label>
            البريد الإلكتروني
            <input
              dir="ltr"
              name="email"
              type="email"
              required
              autoComplete="username"
            />
          </label>
          <label>
            كلمة المرور
            <input
              dir="ltr"
              name="pass"
              type="password"
              required
              autoComplete="current-password"
            />
          </label>
          <button className="publish" disabled={busy}>
            {busy ? "جارٍ الدخول…" : "تسجيل الدخول"}
          </button>
          <p role="status">{msg}</p>
        </form>
      ) : (
        <>
          <header>
            <div className="toolbar">
              <strong>إدارة الموقع · {rev}</strong>
              <select
                className="sectionPicker"
                aria-label="اختر قسم التحرير"
                value={section}
                disabled={busy}
                onChange={(event) => switchSection(event.target.value)}
              >
                {sections.map((key) => (
                  <option key={key} value={key}>{labels[key]}</option>
                ))}
                <option value="inbox">طلبات التواصل</option>
                <option value="security">تغيير كلمة المرور</option>
              </select>
              <button
                className="publish"
                disabled={busy || !dirty}
                onClick={() => task(save)}
              >
                حفظ ونشر
              </button>
            </div>
            <p role="status">
              {busy
                ? "جارٍ التنفيذ…"
                : msg || (dirty ? "تعديلات غير منشورة" : "النسخة المنشورة")}
            </p>
          </header>
          <nav aria-label="أدوات الإدارة" className="utilities">
              <a href="/" target="_blank" rel="noreferrer">
                عرض الموقع ↗
              </a>
              <button
                disabled={busy}
                onClick={() =>
                  task(async () => {
                    const r = await db
                      .from("ka_history")
                      .select("revision,updated_at")
                      .gt("revision", 0)
                      .order("revision", { ascending: false })
                      .limit(30);
                    if (r.error) throw Error("تعذر قراءة السجل");
                    versions(r.data);
                    window.scrollTo({ top: 0, behavior: "instant" });
                    say(
                      r.data.length
                        ? "اختر نسخة لاستعادتها كمسودة"
                        : "لا توجد نسخ سابقة",
                    );
                  })
                }
              >
                سجل النسخ
              </button>
              <button
                disabled={busy}
                onClick={() => {
                  if (!dirty || confirm("الخروج دون حفظ؟"))
                    task(async () => {
                      await db.auth.signOut({ scope: "local" });
                      location.replace("/admin");
                    });
                }}
              >
                خروج
              </button>
          </nav>
          <fieldset disabled={busy}>
            {history.length > 0 && (
              <select
                aria-label="استعادة نسخة سابقة"
                value=""
                onChange={(e) => {
                  const id = Number(e.target.value);
                  if (id && confirm("استبدال المسودة بهذه النسخة؟"))
                    task(async () => {
                      const r = await db
                        .from("ka_history")
                        .select("body")
                        .eq("revision", id)
                        .single();
                      if (r.error) throw Error("تعذر استرجاع النسخة");
                      setDoc(siteContent(r.data.body));
                      mark(true);
                      versions([]);
                    });
                }}
              >
                <option value="">استعادة نسخة سابقة</option>
                {history.map((h) => (
                  <option key={h.revision} value={h.revision}>
                    {h.revision} ·{" "}
                    {new Date(h.updated_at).toLocaleString("ar-EG")}
                  </option>
                ))}
              </select>
            )}
            <div className="workspace">
              <aside>
                <button aria-pressed={section === "inbox"} onClick={() => switchSection("inbox")}>طلبات التواصل</button>
                {sections.map((key) => (
                  <button
                    key={key}
                    aria-pressed={key === section}
                    onClick={() => switchSection(key)}
                  >
                    {labels[key]}
                  </button>
                ))}
                <button aria-pressed={section === "security"} onClick={() => switchSection("security")}>
                  تغيير كلمة المرور
                </button>
              </aside>
              <article key={section}>
                {section === "inbox" ? <Inbox db={db} /> : section === "security" ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const el = e.currentTarget,
                        f = new FormData(el);
                      task(async () => {
                        const password = String(f.get("new"));
                        if (password !== f.get("again"))
                          throw Error("كلمتا المرور مختلفتان");
                        const r = await db.auth.updateUser({ password });
                        if (r.error)
                          throw Error(
                            "تعذر تغيير كلمة المرور. أعد تسجيل الدخول وحاول مرة أخرى.",
                          );
                        el.reset();
                        say("تم تغيير كلمة المرور");
                      });
                    }}
                  >
                    <h1>تغيير كلمة المرور</h1>
                    {["new", "again"].map((s, i) => (
                      <label key={s}>
                        {i
                          ? "تأكيد كلمة المرور"
                          : "كلمة المرور الجديدة • 14 حرفًا على الأقل"}
                        <input
                          name={s}
                          type="password"
                          required
                          minLength={14}
                          autoComplete="new-password"
                        />
                      </label>
                    ))}
                    <button>تغيير كلمة المرور</button>
                  </form>
                ) : (
                  <>
                    <h1>{labels[section]}</h1>
                    <p>
                      افتح العنصر للتعديل. لإضافة عنصر جديد اختر «إضافة نسخة» ثم
                      عدّلها في آخر القائمة.
                    </p>
                    {field(doc[section], [section])}
                  </>
                )}
              </article>
            </div>
          </fieldset>
        </>
      )}
    </div>
  );
}
