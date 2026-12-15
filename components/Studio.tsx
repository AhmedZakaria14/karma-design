"use client";
import { createContext, useContext } from "react";
import { usePathname } from "next/navigation";
import { defaults, type Content } from "@/data/defaults";
import { getProjectBySlug, getActiveCategories } from "@/data/projects";
import { buildWhatsAppHref } from "@/data/contact";
const Context = createContext<Content>(defaults);
export function Studio({
  content,
  children,
  admin,
}: {
  content: Content;
  children: React.ReactNode;
  admin: React.ReactNode;
}) {
  const path = usePathname();
  return (
    <Context.Provider value={content}>
      {path === "/admin" ? admin : children}
    </Context.Provider>
  );
}
export function useStudio() {
  const data = useContext(Context);
  return {
    ...data,
    getProjectBySlug: (slug: string) => getProjectBySlug(slug, data.projects),
    getActiveCategories: () => getActiveCategories(data.projects),
    buildWhatsAppHref: (message: string) =>
      buildWhatsAppHref(message, data.STUDIO_CONTACT),
  };
}
