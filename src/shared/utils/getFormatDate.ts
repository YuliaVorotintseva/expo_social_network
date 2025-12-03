import { format, parseISO } from 'date-fns';

export const getFormatDate = (date: string) =>
  format(parseISO(date), 'd.M.yyyy');
