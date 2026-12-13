export type ActionIcon = "whatsapp" | "catalog" | "instagram";

export type SellerAction = {
  icon: ActionIcon;
  title: string;
  subtitle: string;
  href: string;
  ariaLabel: string;
};

export type SellerData = {
  name: string;
  role: string;
  photo: string;
  motorcycleImage: string;
  slogan: string;
  whatsapp: string;
  catalog: string;
  instagram: string;
  address: string;
  latitude: string;
  longitude: string;
  dealerName: string;
  logo: string;
  profileMessage: string;
  locationTitle: string;
  mapsButtonLabel: string;
  shareButtonLabel: string;
  shareTitle: string;
  shareText: string;
  shareSuccessMessage: string;
  copySuccessMessage: string;
  shareErrorMessage: string;
  qrCodeLabel: string;
  qrCodeUrl: string;
  pageUrl: string;
  seoDescription: string;
  actions: SellerAction[];
};

export const sellerData: SellerData = {
  name: "Yan Mota",
  role: "Consultor de vendas",
  photo: "/yanperfil.png",
  motorcycleImage: "/kawasakimoto.png",
  slogan: "Sua próxima aventura começa aqui.",
  whatsapp:
    "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20Yan!%20Quero%20conhecer%20as%20motocicletas%20Kawasaki.",
  catalog: "https://www.kawasakibrasil.com/",
  instagram: "https://www.instagram.com/yan.kawasakii/",
  address: "Estr. Francisco da Cruz Nunes, 8300 - Piratininga, Niterói - RJ, 24350-310 - 3X55+7P Niterói, Rio de Janeiro",
  latitude: "-22.94168",
  longitude: "-43.05772",
  dealerName: "Kawasaki Euroville Niteroi",
  logo: "/kawasakilogo.png",
  profileMessage:
    "Estou aqui para ajudar você a encontrar a motocicleta ideal.",
  locationTitle: "Onde me encontrar",
  mapsButtonLabel: "Abrir no Google Maps",
  shareButtonLabel: "Compartilhe meu cartão",
  shareTitle: "Cartão digital de Yan Mota",
  shareText: "Fale com Yan Mota, consultor da Kawasaki Euroville Niteroi.",
  shareSuccessMessage: "Cartão compartilhado!",
  copySuccessMessage: "Link copiado!",
  shareErrorMessage: "Não foi possível compartilhar.",
  qrCodeLabel: "Aponte a câmera e salve meu contato",
  qrCodeUrl: "https://w.app/vendedoryanmotakawasaki",
  pageUrl: "https://seu-dominio.com.br/yan-mota",
  seoDescription:
    "Cartão digital de Yan Mota, consultor de vendas da Kawasaki Euroville Niteroi. Conheça modelos, catálogo e entre em contato.",
  actions: [
    {
      icon: "whatsapp",
      title: "Fale comigo",
      subtitle: "Atendimento rápido pelo WhatsApp",
      href: "https://w.app/vendedoryanmotakawasaki",
      ariaLabel: "Conversar com Yan pelo WhatsApp",
    },
    {
      icon: "catalog",
      title: "Veja o catálogo",
      subtitle: "Encontre a moto que combina com você",
      href: "https://www.kawasakibrasil.com/",
      ariaLabel: "Abrir catálogo de motocicletas Kawasaki",
    },
    {
      icon: "instagram",
      title: "Siga no Instagram",
      subtitle: "Novidades, lançamentos e ofertas",
      href: "https://www.instagram.com/yan.kawasakii/",
      ariaLabel: "Abrir perfil no Instagram",
    },
  ],
};
