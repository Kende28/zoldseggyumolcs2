import { Body, Controller, Get, Post, Redirect, Render } from '@nestjs/common';
import { AppService, FruitVegetable } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  @Render('index')
  async getLista() {
    const fruitsVegetables = await this.appService.getFruitsVegetables();
    return {
      title: 'Zöldségek és gyümölcsök listája:',
      fruitsVegetables,
    };
  }

  @Get('add')
  @Render('add-fruitvegetable')
  getAddForm() {
    return { title: 'Új gyümölcs/zöldség hozzáadása' };
  }

  @Post('add')
  @Redirect('/')
  async addFruitVegetable(@Body() fruitVegetable: any) {
    const newFruitVegetable: FruitVegetable = {
      name: fruitVegetable.name,
      fruit: fruitVegetable.fruit === 'true' || fruitVegetable.fruit === true,
      weight: fruitVegetable.weight,
      cost: fruitVegetable.cost,
      supplydate: fruitVegetable.supplydate
    }
    await this.appService.createFruitVegetable(newFruitVegetable)
  }
}
