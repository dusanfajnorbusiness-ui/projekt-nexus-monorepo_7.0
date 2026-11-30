import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import BlogPage from "@blog/pages/BlogPage.jsx";
import SharedPage from "@shared/pages/SharedPage.jsx";
import { supabase } from "@shared/services/NexusDB_Supabase.js";

const isSubpath = typeof window !== "undefined" && window.location.pathname.startsWith("/blog");
const routerBasename = isSubpath ? "/blog" : "";

export const App = () => {
  // 🛡️ Lokálny držiteľ operátora pre samostatný Blog sub-app
  const [userState, setUserState] = useState(() => {
    try {
      const cached = localStorage.getItem("nexus_user_profile") || localStorage.getItem("sb-user-profile");
      return cached ? JSON.parse(cached) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    // Overenie a načítanie ostrej Supabase session
    if (supabase) {
      supabase.auth.getSession().then(({ data: { session } }) => {
        if (session?.user) {
          const tier = session.user.user_metadata?.tier || session.user.app_metadata?.tier || "PRO";
          setUserState({
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.full_name || session.user.email.split("@"),
            tier: tier,
            isGuest: false
          });
        }
      });

      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          const tier = session.user.user_metadata?.tier || session.user.app_metadata?.tier || "PRO";
          setUserState({
            id: session.user.id,
            email: session.user.email,
            name: session.user.user_metadata?.full_name || session.user.email.split("@"),
            tier: tier,
            isGuest: false
          });
        }
      });

      return () => subscription?.unsubscribe();
    }
  }, []);

  return (
    <HelmetProvider>
      <BrowserRouter basename={routerBasename}>
        <Routes>
          <Route 
            path="/*" 
            element={
              <BlogPage 
                userState={userState} 
                themeColor="#FF1493"
              />
            } 
          />
          <Route path="*" element={<SharedPage nodeTitle="BLOG NODE" subId="404 STANDBY" />} />
        </Routes>
      </BrowserRouter>
    </HelmetProvider>
  );
};

export default App;