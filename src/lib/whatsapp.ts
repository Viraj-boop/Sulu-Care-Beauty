const WHATSAPP_NUMBER = "97334660178";

export const getWhatsAppUrl = (message = "Hi, I want to book an appointment at Sulu Care Beauty") => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const getWhatsAppServiceUrl = (serviceName: string) => {
  return getWhatsAppUrl(`Hi, I'd like to book ${serviceName} at Sulu Care Beauty`);
};
