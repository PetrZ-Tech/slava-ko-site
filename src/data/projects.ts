export type ProjectPhoto = { src: string; alt: string; position?: string };
export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  demo: boolean;
  summary: string;
  description: string;
  cover: ProjectPhoto;
  photos: ProjectPhoto[];
};

const realPhotos: ProjectPhoto[] = Array.from({ length: 7 }, (_, i) => ({
  src: "/images/projects/real-order-01/photo-" + String(i + 1).padStart(2, "0") + ".webp",
  alt: "Интерьер реального объекта — фото " + (i + 1),
}));

export const projects: PortfolioProject[] = [
  {
    slug: "interior-renovation",
    title: "Интерьер квартиры",
    category: "Ремонт и отделка",
    demo: false,
    summary: "Готовый жилой интерьер. Семь фотографий реального объекта.",
    description: "Фотографии показывают оформленный жилой интерьер: спальню, ванную комнату и другие помещения. В отделке заметны спокойные природные оттенки, древесные фактуры и декоративное освещение. Адрес, площадь, сроки и точный перечень работ будут добавлены после подтверждения.",
    cover: { ...realPhotos[2], position: "50% 53%" },
    photos: realPhotos,
  },
  {
    slug: "country-house",
    title: "Загородный дом",
    category: "Строительство",
    demo: true,
    summary: "Пример оформления проекта строительства частного дома.",
    description: "Демонстрационная страница для будущего кейса: проектирование, строительство и сдача дома. Изображения иллюстративные; сведения о конкретном заказе пока не предоставлены.",
    cover: { src: "/images/hero-slider/hero-03-finished.png", alt: "Иллюстрация загородного дома" },
    photos: [
      { src: "/images/hero-slider/hero-03-finished.png", alt: "Иллюстрация готового дома" },
      { src: "/images/hero-slider/hero-02-construction.png", alt: "Иллюстрация строительства дома" },
      { src: "/images/hero-slider/hero-01-project.png", alt: "Иллюстрация проектирования дома" },
    ],
  },
  {
    slug: "landscaping",
    title: "Благоустройство участка",
    category: "Ландшафтные работы",
    demo: true,
    summary: "Пример будущего кейса по организации придомовой территории.",
    description: "Демонстрационная страница о благоустройстве территории: планировка, дорожки, освещение и озеленение. Фотографии конкретного участка и данные заказа пока не предоставлены.",
    cover: { src: "/images/hero-slider/hero-03-finished.png", alt: "Иллюстрация загородной территории", position: "50% 95%" },
    photos: [{ src: "/images/hero-slider/hero-03-finished.png", alt: "Иллюстрация загородной территории" }],
  },
  {
    slug: "house-finishing",
    title: "Отделка загородного дома",
    category: "Комплексная отделка",
    demo: true,
    summary: "Пример оформления проекта внутренней отделки.",
    description: "Демонстрационная страница для будущего объекта внутренней отделки дома. Изображения иллюстративные; точный состав работ, сроки и площадь не указаны.",
    cover: { src: "/images/work-steps/step-06-handover.png", alt: "Иллюстрация готового интерьера" },
    photos: [
      { src: "/images/work-steps/step-06-handover.png", alt: "Иллюстрация готового интерьера" },
      { src: "/images/work-steps/step-05-finish.png", alt: "Иллюстрация отделочных работ" },
    ],
  },
];
