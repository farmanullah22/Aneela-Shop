import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { DEFAULT_CONTENT } from "../data/siteContent";

const SiteContext = createContext(null);

const CONTENT_KEY = "aneela_site_content_v1";
const CREDENTIALS_KEY = "aneela_admin_credentials_v1";
const SESSION_KEY = "aneela_admin";

const DEFAULT_CREDENTIALS = { username: "admin", password: "aneela123" };

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage may be unavailable; state still works for this session.
  }
}

export function SiteProvider({ children }) {
  const [content, setContent] = useState(() => load(CONTENT_KEY, DEFAULT_CONTENT));
  const [credentials, setCredentials] = useState(() =>
    load(CREDENTIALS_KEY, DEFAULT_CREDENTIALS)
  );

  useEffect(() => save(CONTENT_KEY, content), [content]);
  useEffect(() => save(CREDENTIALS_KEY, credentials), [credentials]);

  const value = useMemo(
    () => ({
      content,
      updateContent: (patch) => setContent((prev) => ({ ...prev, ...patch })),
      resetContent: () => setContent(DEFAULT_CONTENT),
      credentials,
      updateCredentials: (next) => setCredentials(next),
      isLoggedIn: () => localStorage.getItem(SESSION_KEY) === "1",
      login: () => localStorage.setItem(SESSION_KEY, "1"),
      logout: () => localStorage.removeItem(SESSION_KEY),
    }),
    [content, credentials]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const context = useContext(SiteContext);
  if (!context) throw new Error("useSite must be used inside SiteProvider");
  return context;
}
