import { Injectable } from '@nestjs/common';
import { HttpAdapter } from '../interfaces/http.interface';
import axios from 'redaxios';

@Injectable()
export class AxiosAdapter implements HttpAdapter {
  private readonly http = axios;
  async get<T>(url: string): Promise<T> {
    try {
      const { data } = await this.http.get<T>(url);
      return data;
    } catch (error) {
      throw new Error('Error fetching data');
    }
  }
}
