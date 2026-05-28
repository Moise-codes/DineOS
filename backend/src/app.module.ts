import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { PrismaModule } from './database/prisma.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { TenantsModule } from './modules/tenants/tenants.module';
import { RestaurantsModule } from './modules/restaurants/restaurants.module';
import { MenusModule } from './modules/menus/menus.module';
import { OrdersModule } from './modules/orders/orders.module';
import { PaymentsModule } from './modules/payments/payments.module';
import { ChatbotModule } from './modules/chatbot/chatbot.module';
import { AnalyticsModule } from './modules/analytics/analytics.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (c: ConfigService) => ({
        throttlers: [{ ttl: c.get('THROTTLE_TTL') || 60, limit: c.get('THROTTLE_LIMIT') || 10 }],
      }),
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    TenantsModule,
    RestaurantsModule,
    MenusModule,
    OrdersModule,
    PaymentsModule,
    ChatbotModule,
    AnalyticsModule,
  ],
})
export class AppModule {}