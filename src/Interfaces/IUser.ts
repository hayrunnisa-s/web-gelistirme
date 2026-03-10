export interface IUser {
  id: string | number;
  name: string;
  email: string;
  phone: string;
  company: string;
  source: 'api' | 'local'; // İstatistik kartları için kullanıcının nereden geldiğini tutacağız
}