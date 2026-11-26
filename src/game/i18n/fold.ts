/** Strip Vietnamese diacritics so typed answers like “HỒNG” compare as “HONG”. */
export const foldAccents = (s: string) =>
  s.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D');
