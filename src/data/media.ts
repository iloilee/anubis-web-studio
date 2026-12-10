import type { MediaAssetKey } from '../types/template';

const BASE_URL = (typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL) || '/';
const assetUrl = (relativePath: string) =>
  `${BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`}${relativePath.replace(/^\/+/, '')}`;

export const MEDIA_ASSETS: Record<MediaAssetKey, { src: string; alt: string; gradient: string }> = {
  studio: {
    src: assetUrl('src/assets/images/hero_design_studio_1796909078578.jpg'),
    alt: 'Không gian thiết kế website chuyên nghiệp với màn hình trình bày bố cục giao diện hiện đại',
    gradient: 'from-slate-800 via-slate-700 to-slate-900',
  },
  culinary: {
    src: assetUrl('src/assets/images/photo_culinary_dining_1796909064360.jpg'),
    alt: 'Không gian ẩm thực và bàn ăn tinh tế trong ánh sáng ấm áp',
    gradient: 'from-stone-900 via-amber-950 to-stone-900',
  },
  fashion: {
    src: assetUrl('src/assets/images/photo_fashion_editorial_1796909065584.jpg'),
    alt: 'Sản phẩm thời trang, nước hoa và trang sức trên nền đá tự nhiên',
    gradient: 'from-stone-800 via-neutral-700 to-stone-900',
  },
  architecture: {
    src: assetUrl('src/assets/images/photo_architecture_villa_1796909066898.jpg'),
    alt: 'Kiến trúc biệt thự hiện đại với hồ bơi vô cực và ánh sáng hoàng hôn',
    gradient: 'from-slate-900 via-sky-950 to-slate-800',
  },
  wellness: {
    src: assetUrl('src/assets/images/photo_wellness_studio_1796909067388.jpg'),
    alt: 'Không gian spa và studio chăm sóc sức khỏe tràn ngập ánh sáng tự nhiên',
    gradient: 'from-emerald-950 via-stone-800 to-stone-900',
  },
  tech: {
    src: assetUrl('src/assets/images/photo_tech_workspace_1796909083180.jpg'),
    alt: 'Không gian làm việc công nghệ và văn phòng doanh nghiệp hiện đại',
    gradient: 'from-slate-950 via-blue-950 to-slate-900',
  },
};
