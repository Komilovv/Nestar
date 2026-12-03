import { Module } from '@nestjs/common';
import { MemberModule } from './member/member.module';
import { PropertyModule } from './property/property.module';

@Module({
  imports: [
    MemberModule, // Member MVC
    PropertyModule, // Property MVC
  ]
})
export class ComponentsModule {}
