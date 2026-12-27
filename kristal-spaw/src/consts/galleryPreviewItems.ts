export interface GalleryPreviewItem {
  src: string;
  alt: string;
  category: string;
  width: number;
  height: number;
}

export const featuredPreview: GalleryPreviewItem = {
  src: "/galleryPreview/taras.webp",
  alt: "Taras z balustradą oraz zadaszeniem",
  category: "Tarasy",
  width: 921,
  height: 2048,
};

export const galleryPreviewItems: GalleryPreviewItem[] = [
  {
    src: "/galleryPreview/balustrada_szklana.webp",
    alt: "Balustrady Szklane",
    category: "Balustrady",
    width: 1600,
    height: 719,
  },
  {
    src: "/galleryPreview/balustrada_schodowa.webp",
    alt: "Balustrada schodowa",
    category: "Balustrady",
    width: 1600,
    height: 739,
  },
  {
    src: "/galleryPreview/brama_ogrodzenie.webp",
    alt: "Brama dwuskrzydłowa z ogrodzeniem frontowym",
    category: "Bramy",
    width: 2048,
    height: 921,
  },
];
