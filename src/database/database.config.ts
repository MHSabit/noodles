import { TypeOrmModuleAsyncOptions } from '@nestjs/typeorm';

export const dbconfig: TypeOrmModuleAsyncOptions = {
  useFactory: () => ({
    type: 'postgres',
    host: 'localhost',
    port: 5432,
    username: 'postgres',
    password: '21292732',
    database: 'Noodles',
    synchronize: true, // disable in production
    autoLoadEntities: true,
  }),
};