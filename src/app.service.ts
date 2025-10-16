import { Injectable } from '@nestjs/common';
import mysql from 'mysql2/promise';

export interface FruitVegetable {
  id?: number;
  name: string;
  fruit: boolean;
  weight: number;
  cost: number;
  supplydate: Date;
}

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  db = mysql.createPool({
    host: process.env.DB_HOST ?? 'localhost',
    user: process.env.DB_USER ?? 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE ?? '13de_weboldal',
  });

  async getFruitsVegetables(): Promise<FruitVegetable[]> {
    const [result] = await this.db.query(
      `SELECT id, name, fruit, weight, cost, supplydate FROM fruitvegetable`,
    );
    return result as FruitVegetable[];
  }

  async createFruitVegetable(fruitVegetable: FruitVegetable): Promise<void> {
    const query = `INSERT INTO fruitvegetable (name, fruit, weight, cost, supplydate) VALUE (?, ?, ?, ?, ?)`;
    const param = [fruitVegetable.name, fruitVegetable.fruit, fruitVegetable.weight, fruitVegetable.cost, fruitVegetable.supplydate]
    await this.db.query(query, param)
  }
}
