// React
import { Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
// Libs
import { AuthProvider, Skeleton } from 'bp-kit';
// Components
import { Layout } from '../shared/components/Layout';
import { PasswordGate } from '../shared/components/PasswordGate';
import { QueryCacheReset } from '../shared/components/QueryCacheReset';
import { ScrollRestoration } from '../shared/components/ScrollRestoration';
// Local
import { supabase } from '../shared/lib/supabase';
import { memberProfileSource } from '../shared/repositories/profiles';
import { HomeRedirect } from './HomeRedirect';
import { IdOrListRoute } from './IdOrListRoute';
import { AuthPages, ForgotPasswordPage, LoginPage, ResetPasswordPage } from './pages';
import { AppRoute } from './paths';
import { ProtectedRoute } from './ProtectedRoute';
import { PRIVATE_ROUTES, PUBLIC_ROUTES } from './table';

export function AppRouter() {
  return (
    <BrowserRouter>
      <AuthProvider client={supabase} profileSource={memberProfileSource}>
        <QueryCacheReset />
        <ScrollRestoration />
        <Suspense fallback={null}>
          <Routes>
            <Route element={<AuthPages />}>
              <Route path={AppRoute.Login} element={<LoginPage />} />
              <Route path={AppRoute.ForgotPassword} element={<ForgotPasswordPage />} />
              <Route path={AppRoute.ResetPassword} element={<ResetPasswordPage />} />
            </Route>
            {PUBLIC_ROUTES.map(({ path, element }) => (
              <Route key={path} path={path} element={element} />
            ))}
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <PasswordGate>
                    <Layout>
                      <Suspense fallback={<Skeleton $h="480px" />}>
                        <Routes>
                          {PRIVATE_ROUTES.map(({ path, element, roles, list }) => (
                            <Route
                              key={path}
                              path={path}
                              element={
                                list ? (
                                  <IdOrListRoute detail={{ element, roles }} list={list} />
                                ) : roles ? (
                                  <ProtectedRoute roles={roles}>{element}</ProtectedRoute>
                                ) : (
                                  element
                                )
                              }
                            />
                          ))}
                          <Route path="*" element={<HomeRedirect />} />
                        </Routes>
                      </Suspense>
                    </Layout>
                  </PasswordGate>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}
