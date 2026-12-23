import { Route, Routes } from "react-router-dom";

import ForgotPasswordPage from "@/features/auth/pages/ForgotPasswordPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import RegisterPage from "@/features/auth/pages/RegisterPage";
import ResetPasswordPage from "@/features/auth/pages/ResetPasswordPage";
import VerifyRegistrationPage from "@/features/auth/pages/VerifyRegistrationPage";
import { AppShell } from "@/layouts/AppShell";
import CatalogBrowsePage from "@/pages/CatalogBrowsePage";
import IndexPage from "@/pages/index";
import LibraryPlaylistsPage from "@/pages/LibraryPlaylistsPage";
import NotFoundPage from "@/pages/NotFoundPage";
import ActorDetailPage from "@/pages/ActorDetailPage";
import AlbumDetailPage from "@/pages/AlbumDetailPage";
import ArtistDetailPage from "@/pages/ArtistDetailPage";
import LanguageDetailPage from "@/pages/LanguageDetailPage";
import PlaylistDetailPage from "@/pages/PlaylistDetailPage";
import SearchPage from "@/pages/SearchPage";
import { HYAKUTAKE_HOME_PATH } from "@/features/hyakutake/hyakutake-paths";
import { HyakutakeLayout } from "@/layouts/HyakutakeLayout";
import HyakutakeAllAlbumsPage from "@/pages/HyakutakeAllAlbumsPage";
import HyakutakeHistoryPage from "@/pages/HyakutakeHistoryPage";
import HyakutakeAlbumDetailPage from "@/pages/HyakutakeAlbumDetailPage";
import HyakutakePage from "@/pages/HyakutakePage";
import HyakutakePlayPage from "@/pages/HyakutakePlayPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<HyakutakeLayout />}>
        <Route element={<HyakutakePage />} path={HYAKUTAKE_HOME_PATH} />
        <Route element={<HyakutakeHistoryPage />} path="/hyakutake/history" />
        <Route element={<HyakutakeAllAlbumsPage />} path="/hyakutake/album/all" />
        <Route element={<HyakutakeAlbumDetailPage />} path="/hyakutake/album/:id" />
        <Route element={<HyakutakePlayPage />} path="/hyakutake/play/:id" />
      </Route>
      <Route element={<AppShell />}>
        <Route element={<IndexPage />} path="/" />
        <Route element={<CatalogBrowsePage />} path="/browse/:section" />
        <Route element={<LibraryPlaylistsPage />} path="/library/playlists" />
        <Route element={<PlaylistDetailPage />} path="/playlist/:id" />
        <Route element={<SearchPage />} path="/search" />
        <Route element={<ArtistDetailPage />} path="/artist/:id" />
        <Route element={<AlbumDetailPage />} path="/album/:id" />
        <Route element={<ActorDetailPage />} path="/actor/:id" />
        <Route element={<LanguageDetailPage />} path="/language/:id" />
        <Route element={<NotFoundPage />} path="*" />
      </Route>
      <Route element={<LoginPage />} path="/auth/login" />
      <Route element={<RegisterPage />} path="/auth/register" />
      <Route element={<VerifyRegistrationPage />} path="/auth/verify-registration" />
      <Route element={<ForgotPasswordPage />} path="/auth/forgot-password" />
      <Route element={<ResetPasswordPage />} path="/auth/reset-password" />
    </Routes>
  );
}