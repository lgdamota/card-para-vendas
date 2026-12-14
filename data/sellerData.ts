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
  photo: "/yanperfil.jpeg",
  motorcycleImage: "/images/kawasakimoto.png",
  slogan: "Sua próxima aventura começa aqui.",
  whatsapp:
    "https://wa.me/5521966170499?text=Ol%C3%A1%2C%20Yan!%20Gostaria%20de%20saber%20mais%20sobre%20a%20kawasaki!",
  catalog: "https://www.kawasakibrasil.com/",
  instagram: "https://www.instagram.com/yan.kawasakii/",
  address: "Estr. Francisco da Cruz Nunes, 8300 - Piratininga, Niterói - RJ, 24350-310",
  latitude: "-22.9417978",
  longitude: "-43.0406463",
  dealerName: "Kawasaki Euroville Niterói",
  logo: "/images/kawasakilogo.png",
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
  qrCodeUrl: "https://wa.me/5521966170499?text=Ol%C3%A1%2C%20Yan!%20Gostaria%20de%20saber%20mais%20sobre%20a%20kawasaki!",
  pageUrl: "https://seu-dominio.com.br/yan-mota",
  seoDescription:
    "Cartão digital de Yan Mota, consultor de vendas da Kawasaki Euroville Niteroi. Conheça modelos, catálogo e entre em contato.",
  actions: [
    {
      icon: "whatsapp",
      title: "Fale comigo",
      subtitle: "Atendimento rápido pelo WhatsApp",
      href: "https://wa.me/5521966170499?text=Ol%C3%A1%2C%20Yan!%20Gostaria%20de%20saber%20mais%20sobre%20a%20kawasaki!",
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
