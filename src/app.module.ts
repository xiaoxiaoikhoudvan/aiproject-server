import { AppController } from './app.controller';
import { Module } from '@nestjs/common';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    // ConfigModule.forRoot({
    //   isGlobal: true,
    // }),
    // MongooseModule.forRootAsync({
    //   imports: [ConfigModule],
    //   useFactory: async (configService: ConfigService) => ({
    //     uri:
    //       configService.get<string>('MONGODB_URI') ||
    //       'MONGODB_URI=mongodb://localhost:27017/AIDB',
    //   }),
    //   inject: [ConfigService],
    // }),
    MongooseModule.forRoot('mongodb://localhost:27017/aiproject'),
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
