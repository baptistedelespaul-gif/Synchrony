import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Company } from './companies/company.entity';
import { CompanyModule } from './companies/company.module';
import { SyncModule } from './sync/sync.module';

const useSqlite = process.env.DB_DRIVER === 'sqlite';

@Module({
  imports: [
    TypeOrmModule.forRoot(
      useSqlite
        ? {
            type: 'sqljs',
            autoSave: false,
            autoLoadEntities: true,
            synchronize: true,
            entities: [Company],
          }
        : {
            type: 'postgres',
            host: 'db',
            port: 5432,
            username: 'postgres',
            password: 'postgres',
            database: 'logistics',
            autoLoadEntities: true,
            synchronize: true,
            entities: [Company],
          },
    ),
    CompanyModule,
    SyncModule,
  ],
})
export class AppModule {}
