import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardLayout from './features/dashboard/DashboardLayout.jsx';
import MyWebsites from './features/dashboard/MyWebsites/index.jsx';
import TemplatesGallery from './features/dashboard/TemplatesGallery/index.jsx';
import BusinessProfile from './features/dashboard/BusinessProfile.jsx';
import IndustryConfig from './features/dashboard/IndustryConfig/index.jsx';
import MediaLibrary from './features/dashboard/MediaLibrary/index.jsx';
import WebsiteSettings from './features/dashboard/WebsiteSettings/index.jsx';
import BuilderLayout from './features/builder/BuilderLayout.jsx';
import PublicWebsitePage from './features/public/PublicWebsitePage.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard/websites" replace />} />

      {/* Quản trị Doanh nghiệp, Danh sách Website & Cấu hình */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Navigate to="websites" replace />} />
        <Route path="websites" element={<MyWebsites />} />
        <Route path="templates" element={<TemplatesGallery />} />
        <Route path="profile" element={<BusinessProfile />} />
        <Route path="industry" element={<IndustryConfig />} />
        <Route path="media" element={<MediaLibrary />} />
        <Route path="settings" element={<WebsiteSettings />} />
      </Route>

      {/* Visual Web Builder Studio (Hỗ trợ cả /builder và /builder/:websiteId) */}
      <Route path="/builder" element={<BuilderLayout />} />
      <Route path="/builder/:websiteId" element={<BuilderLayout />} />

      {/* Public Route hiển thị Website xuất bản / xem trước (isEditMode = false) */}
      <Route path="/site/:subdomain/:slug?" element={<PublicWebsitePage />} />
    </Routes>
  );
}
