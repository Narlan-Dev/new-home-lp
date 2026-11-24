import pixQrCode from 'assets/images/pix-qrcode.png';

export const CONTACT: { phoneDisplay: string; whatsappNumber: string; email: string; instagram?: string } = {
  phoneDisplay: '(73) 99127-8761',
  whatsappNumber: '5573991278761',
  email: 'langadita123@gmail.com'
};

export const PIX = {
  key: 'langadita123@gmail.com',
  holder: 'Luanderson Santos de Jesus',
  payload:
    '00020126850014br.gov.bcb.pix0122langadita123@gmail.com0237Cofrinho de LUANDERSON SANTOS DE JESU5204000053039865802BR5925LUANDERSON SANTOS DE JESU6010Jaguaquara61084534500062270523COFRVjIwMTVHUUdNMDAwMDM6304AA12',
  qrImage: pixQrCode
} as const;

export const AUTHOR = {
  name: 'Narlan Softwares',
  url: 'https://www.linkedin.com/in/narlan-menezes-838936257/'
} as const;
