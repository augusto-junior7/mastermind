import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { PrismaModule } from './prisma/prisma.module'
import { CoursesController } from './modules/courses/courses.controller'
import { CoursesService } from './modules/courses/courses.service'
import { CoursesModule } from './modules/courses/courses.module'
import { CurriculumsModule } from './modules/curriculums/curriculums.module'
import { SubjectsModule } from './modules/subjects/subjects.module';
import { UsersController } from './modules/users/users.controller';
import { UsersService } from './modules/users/users.service';
import { UsersModule } from './modules/users/users.module';
import { EnrollmentsController } from './modules/enrollments/enrollments.controller';
import { EnrollmentsService } from './modules/enrollments/enrollments.service';
import { EnrollmentsModule } from './modules/enrollments/enrollments.module';

@Module({
  imports: [PrismaModule, CoursesModule, CurriculumsModule, SubjectsModule, UsersModule, EnrollmentsModule],
  controllers: [AppController, CoursesController, UsersController, EnrollmentsController],
  providers: [AppService, CoursesService, UsersService, EnrollmentsService],
})
export class AppModule {}
