export type Ink = "red" | "blue" | "green" | "ochre" | "ink";
export type WorkCategory = "apparel" | "tableware" | "stationery" | "other";
export type WorkFilter = "photo" | "equipment" | "logo" | "client-print";

export type Work = {
  id: string;
  image: string;
  client: string;
  method: string;
  filter: WorkFilter;
  category: WorkCategory;
  story?: string;
  featured?: boolean;
  ink: Ink;
};

const KAMCHATKA_STORY =
  "Постоянный заказчик за тысячи километров от Москвы: почти к каждой партии мы придумываем новый дизайн, согласовываем макет и отправляем тираж самолётом.";

export const works: Work[] = [
  {
    id: "sibir-jersey-front",
    image: "/works/work-13.jpg",
    client: "ХК «Сибирь»",
    method: "экипировка, лого клуба",
    filter: "equipment",
    category: "apparel",
    story:
      "Командные джерси для новосибирского клуба: лого, номера, фамилии.",
    featured: true,
    ink: "blue",
  },
  {
    id: "sibir-jersey-back",
    image: "/works/work-14.jpg",
    client: "ХК «Сибирь»",
    method: "номера и фамилии",
    filter: "equipment",
    category: "apparel",
    ink: "blue",
  },
  {
    id: "rossiya-black",
    image: "/works/work-11.jpg",
    client: "«Россия»",
    method: "сувенирный тираж",
    filter: "logo",
    category: "apparel",
    ink: "ink",
  },
  {
    id: "rossiya-folded",
    image: "/works/work-06.jpg",
    client: "«Россия»",
    method: "герб, триколор",
    filter: "logo",
    category: "apparel",
    featured: true,
    ink: "ink",
  },
  {
    id: "kamchatka-volcano",
    image: "/works/work-39.jpg",
    client: "«Камчатка»",
    method: "фотопечать, серия",
    filter: "photo",
    category: "apparel",
    story: KAMCHATKA_STORY,
    featured: true,
    ink: "green",
  },
  {
    id: "kamchatka-bear",
    image: "/works/work-03.jpg",
    client: "«Камчатка»",
    method: "фотопечать, медведь",
    filter: "photo",
    category: "apparel",
    ink: "green",
  },
  {
    id: "encore-birthday",
    image: "/works/work-16.jpg",
    client: "Encore Fitness",
    method: "мерч для команды",
    filter: "logo",
    category: "apparel",
    story: "Постоянный клиент — печатаем мерч для команды уже много лет.",
    ink: "ochre",
  },
  {
    id: "zebra-print",
    image: "/works/work-17.jpg",
    client: "Частный заказ",
    method: "принт клиента",
    filter: "client-print",
    category: "apparel",
    ink: "red",
  },
  {
    id: "concert-25",
    image: "/works/work-38.jpg",
    client: "Юбилейный концерт",
    method: "плотный принт к событию",
    filter: "logo",
    category: "apparel",
    featured: true,
    ink: "red",
  },
];
