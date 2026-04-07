-- CreateEnum
CREATE TYPE "EnrollmentStatus" AS ENUM ('ACTIVE', 'SUSPENDED', 'GRADUATED', 'DISMISSED');

-- CreateEnum
CREATE TYPE "TranscriptStatus" AS ENUM ('APPROVED', 'FAILED_GRADE', 'FAILED_ATTENDANCE', 'SUSPENDED', 'EXEMPTED', 'REVALIDATED', 'ACCREDITED', 'INCOMPLETE', 'COMPLEMENTARY_ACTIVITY');

-- CreateEnum
CREATE TYPE "SubjectType" AS ENUM ('MANDATORY', 'ELECTIVE', 'EXTRACURRICULAR', 'COMPLEMENTARY_ACTIVITY', 'INTERNSHIP', 'THESIS');

-- CreateEnum
CREATE TYPE "PrerequisiteGroupType" AS ENUM ('AND', 'OR');

-- CreateTable
CREATE TABLE "users" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "enrollments" (
    "id" TEXT NOT NULL,
    "registrationNumber" TEXT NOT NULL,
    "campus" TEXT NOT NULL,
    "entry_semester" TEXT NOT NULL,
    "status" "EnrollmentStatus" NOT NULL DEFAULT 'ACTIVE',
    "user_id" TEXT NOT NULL,
    "curriculum_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "enrollments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "departments" (
    "id" TEXT NOT NULL,
    "acronym" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "departments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "courses" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "department_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "courses_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "curriculums" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT,
    "course_id" TEXT NOT NULL,
    "total_hours" INTEGER NOT NULL,
    "min_semesters" INTEGER NOT NULL,
    "max_semesters" INTEGER NOT NULL,
    "min_weekly_hours" INTEGER NOT NULL,
    "max_weekly_hours" INTEGER NOT NULL,

    CONSTRAINT "curriculums_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "curriculum_subjects" (
    "id" TEXT NOT NULL,
    "curriculum_id" TEXT NOT NULL,
    "subject_id" TEXT NOT NULL,
    "term" INTEGER NOT NULL,
    "type" "SubjectType" NOT NULL DEFAULT 'MANDATORY',
    "isElective" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "curriculum_subjects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "subjects" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "workload" INTEGER NOT NULL,
    "department_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "subjects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prerequisite_groups" (
    "id" TEXT NOT NULL,
    "curriculum_id" TEXT NOT NULL,
    "target_subject_id" TEXT NOT NULL,
    "type" "PrerequisiteGroupType" NOT NULL,

    CONSTRAINT "prerequisite_groups_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "prerequisite_items" (
    "id" TEXT NOT NULL,
    "group_id" TEXT NOT NULL,
    "requirement_subject_id" TEXT NOT NULL,

    CONSTRAINT "prerequisite_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "equivalences" (
    "id" TEXT NOT NULL,
    "curriculum_id" TEXT NOT NULL,
    "origin_subject_id" TEXT NOT NULL,
    "target_subject_id" TEXT NOT NULL,
    "notes" TEXT,

    CONSTRAINT "equivalences_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "complementary_activities" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "curriculum_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "complementary_activities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "sections" (
    "id" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "semester" TEXT NOT NULL,
    "subject_id" TEXT NOT NULL,
    "offered_seats" INTEGER NOT NULL DEFAULT 0,
    "occupied_seats" INTEGER NOT NULL DEFAULT 0,
    "special_seats" INTEGER NOT NULL DEFAULT 0,
    "waitlist_requests" INTEGER NOT NULL DEFAULT 0,
    "is_cancelled" BOOLEAN NOT NULL DEFAULT false,
    "scraped_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "sections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "professors" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "professors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "section_professors" (
    "id" TEXT NOT NULL,
    "section_id" TEXT NOT NULL,
    "professor_id" TEXT NOT NULL,

    CONSTRAINT "section_professors_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "time_slots" (
    "id" INTEGER NOT NULL,
    "start_time" TEXT NOT NULL,
    "end_time" TEXT NOT NULL,
    "period" TEXT NOT NULL,
    "break_before" TEXT,

    CONSTRAINT "time_slots_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "section_schedules" (
    "id" TEXT NOT NULL,
    "section_id" TEXT NOT NULL,
    "day_of_week" INTEGER NOT NULL,
    "slot_id" INTEGER NOT NULL,
    "location" TEXT,

    CONSTRAINT "section_schedules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "transcripts" (
    "id" TEXT NOT NULL,
    "semester" TEXT NOT NULL,
    "grade" DOUBLE PRECISION,
    "attendance" TEXT,
    "status" "TranscriptStatus" NOT NULL,
    "workload" INTEGER,
    "enrollment_id" TEXT NOT NULL,
    "subject_id" TEXT,
    "complementary_activity_id" TEXT,
    "notes" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "transcripts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "semester_enrollments" (
    "id" TEXT NOT NULL,
    "semester" TEXT NOT NULL,
    "enrollment_id" TEXT NOT NULL,
    "subject_id" TEXT NOT NULL,
    "section_id" TEXT,
    "partial_grade" DOUBLE PRECISION,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "semester_enrollments_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "planned_schedules" (
    "id" TEXT NOT NULL,
    "name" TEXT,
    "semester" TEXT NOT NULL,
    "is_active" BOOLEAN NOT NULL DEFAULT false,
    "enrollment_id" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "planned_schedules_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "availabilities" (
    "id" TEXT NOT NULL,
    "planned_schedule_id" TEXT NOT NULL,
    "day_of_week" INTEGER NOT NULL,
    "slot_id" INTEGER NOT NULL,

    CONSTRAINT "availabilities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "schedule_items" (
    "id" TEXT NOT NULL,
    "planned_schedule_id" TEXT NOT NULL,
    "subject_id" TEXT NOT NULL,
    "section_id" TEXT,
    "conflicts" TEXT[],

    CONSTRAINT "schedule_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "notices" (
    "id" TEXT NOT NULL,
    "title" TEXT,
    "content" TEXT NOT NULL,
    "type" TEXT NOT NULL,
    "priority" INTEGER NOT NULL DEFAULT 0,
    "subject_id" TEXT,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "notices_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "settings" (
    "id" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3),

    CONSTRAINT "settings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "users_email_key" ON "users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "enrollments_registrationNumber_key" ON "enrollments"("registrationNumber");

-- CreateIndex
CREATE UNIQUE INDEX "departments_acronym_key" ON "departments"("acronym");

-- CreateIndex
CREATE UNIQUE INDEX "courses_code_key" ON "courses"("code");

-- CreateIndex
CREATE UNIQUE INDEX "curriculums_course_id_code_key" ON "curriculums"("course_id", "code");

-- CreateIndex
CREATE UNIQUE INDEX "curriculum_subjects_curriculum_id_subject_id_key" ON "curriculum_subjects"("curriculum_id", "subject_id");

-- CreateIndex
CREATE UNIQUE INDEX "subjects_code_key" ON "subjects"("code");

-- CreateIndex
CREATE UNIQUE INDEX "complementary_activities_code_key" ON "complementary_activities"("code");

-- CreateIndex
CREATE UNIQUE INDEX "sections_subject_id_semester_code_key" ON "sections"("subject_id", "semester", "code");

-- CreateIndex
CREATE UNIQUE INDEX "professors_name_key" ON "professors"("name");

-- CreateIndex
CREATE UNIQUE INDEX "section_professors_section_id_professor_id_key" ON "section_professors"("section_id", "professor_id");

-- CreateIndex
CREATE UNIQUE INDEX "section_schedules_section_id_day_of_week_slot_id_key" ON "section_schedules"("section_id", "day_of_week", "slot_id");

-- CreateIndex
CREATE UNIQUE INDEX "semester_enrollments_enrollment_id_subject_id_semester_key" ON "semester_enrollments"("enrollment_id", "subject_id", "semester");

-- CreateIndex
CREATE UNIQUE INDEX "availabilities_planned_schedule_id_day_of_week_slot_id_key" ON "availabilities"("planned_schedule_id", "day_of_week", "slot_id");

-- CreateIndex
CREATE UNIQUE INDEX "schedule_items_planned_schedule_id_subject_id_key" ON "schedule_items"("planned_schedule_id", "subject_id");

-- CreateIndex
CREATE UNIQUE INDEX "settings_key_key" ON "settings"("key");

-- AddForeignKey
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "enrollments" ADD CONSTRAINT "enrollments_curriculum_id_fkey" FOREIGN KEY ("curriculum_id") REFERENCES "curriculums"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "courses" ADD CONSTRAINT "courses_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "curriculums" ADD CONSTRAINT "curriculums_course_id_fkey" FOREIGN KEY ("course_id") REFERENCES "courses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "curriculum_subjects" ADD CONSTRAINT "curriculum_subjects_curriculum_id_fkey" FOREIGN KEY ("curriculum_id") REFERENCES "curriculums"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "curriculum_subjects" ADD CONSTRAINT "curriculum_subjects_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "subjects" ADD CONSTRAINT "subjects_department_id_fkey" FOREIGN KEY ("department_id") REFERENCES "departments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prerequisite_groups" ADD CONSTRAINT "prerequisite_groups_curriculum_id_fkey" FOREIGN KEY ("curriculum_id") REFERENCES "curriculums"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prerequisite_groups" ADD CONSTRAINT "prerequisite_groups_target_subject_id_fkey" FOREIGN KEY ("target_subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prerequisite_items" ADD CONSTRAINT "prerequisite_items_group_id_fkey" FOREIGN KEY ("group_id") REFERENCES "prerequisite_groups"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "prerequisite_items" ADD CONSTRAINT "prerequisite_items_requirement_subject_id_fkey" FOREIGN KEY ("requirement_subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equivalences" ADD CONSTRAINT "equivalences_curriculum_id_fkey" FOREIGN KEY ("curriculum_id") REFERENCES "curriculums"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equivalences" ADD CONSTRAINT "equivalences_origin_subject_id_fkey" FOREIGN KEY ("origin_subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "equivalences" ADD CONSTRAINT "equivalences_target_subject_id_fkey" FOREIGN KEY ("target_subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "complementary_activities" ADD CONSTRAINT "complementary_activities_curriculum_id_fkey" FOREIGN KEY ("curriculum_id") REFERENCES "curriculums"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "sections" ADD CONSTRAINT "sections_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "section_professors" ADD CONSTRAINT "section_professors_section_id_fkey" FOREIGN KEY ("section_id") REFERENCES "sections"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "section_professors" ADD CONSTRAINT "section_professors_professor_id_fkey" FOREIGN KEY ("professor_id") REFERENCES "professors"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "section_schedules" ADD CONSTRAINT "section_schedules_section_id_fkey" FOREIGN KEY ("section_id") REFERENCES "sections"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "section_schedules" ADD CONSTRAINT "section_schedules_slot_id_fkey" FOREIGN KEY ("slot_id") REFERENCES "time_slots"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transcripts" ADD CONSTRAINT "transcripts_enrollment_id_fkey" FOREIGN KEY ("enrollment_id") REFERENCES "enrollments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transcripts" ADD CONSTRAINT "transcripts_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "transcripts" ADD CONSTRAINT "transcripts_complementary_activity_id_fkey" FOREIGN KEY ("complementary_activity_id") REFERENCES "complementary_activities"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "semester_enrollments" ADD CONSTRAINT "semester_enrollments_enrollment_id_fkey" FOREIGN KEY ("enrollment_id") REFERENCES "enrollments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "semester_enrollments" ADD CONSTRAINT "semester_enrollments_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "semester_enrollments" ADD CONSTRAINT "semester_enrollments_section_id_fkey" FOREIGN KEY ("section_id") REFERENCES "sections"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "planned_schedules" ADD CONSTRAINT "planned_schedules_enrollment_id_fkey" FOREIGN KEY ("enrollment_id") REFERENCES "enrollments"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "availabilities" ADD CONSTRAINT "availabilities_planned_schedule_id_fkey" FOREIGN KEY ("planned_schedule_id") REFERENCES "planned_schedules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "availabilities" ADD CONSTRAINT "availabilities_slot_id_fkey" FOREIGN KEY ("slot_id") REFERENCES "time_slots"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "schedule_items" ADD CONSTRAINT "schedule_items_planned_schedule_id_fkey" FOREIGN KEY ("planned_schedule_id") REFERENCES "planned_schedules"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "schedule_items" ADD CONSTRAINT "schedule_items_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "schedule_items" ADD CONSTRAINT "schedule_items_section_id_fkey" FOREIGN KEY ("section_id") REFERENCES "sections"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "notices" ADD CONSTRAINT "notices_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE SET NULL ON UPDATE CASCADE;
