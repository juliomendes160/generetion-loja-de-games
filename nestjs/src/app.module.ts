import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Produto } from './produto/entities/produto.entity';
import { ProdutoModule } from './produto/produto.module';
import { Categoria } from './categoria/entities/categoria.entity';
import { CategoriaModule } from './categoria/categoria.module';

@Module({
	imports: [
		TypeOrmModule.forRoot({
			type: 'mysql',
			host: process.env.DB_HOST || 'localhost',
			port: Number(process.env.DB_PORT) || 3306,
			username: process.env.DB_USERNAME || 'root',
			password: process.env.DB_PASSWORD || 'root',
			database: process.env.DB_NAME || 'db_loja_de_games',
			entities: [Produto, Categoria],
			synchronize: true,
			logging: true,
		}),
		ProdutoModule,
		CategoriaModule
  	],
	controllers: [],
	providers: [],
})
export class AppModule { }