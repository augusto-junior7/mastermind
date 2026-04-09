import { Controller, Delete, Get, Patch, Post } from '@nestjs/common'
import { TranscriptsService } from './transcripts.service'
import { CreateTranscriptDto } from './dto/create-transcript.dto'
import { UpdateTranscriptDto } from './dto/update-transcript.dto'

@Controller('transcripts')
export class TranscriptsController {
  constructor(private readonly transcriptsService: TranscriptsService) {}

  @Get(':id')
  findById(id: string) {
    return this.transcriptsService.findById(id)
  }

  @Get('enrollment/:enrollmentId')
  findByEnrollmentId(enrollmentId: string) {
    return this.transcriptsService.findByEnrollmentId(enrollmentId)
  }

  @Get('enrollment/:enrollmentId/semester/:semester')
  findByEnrollmentIdAndSemester(enrollmentId: string, semester: string) {
    return this.transcriptsService.findByEnrollmentIdAndSemester(
      enrollmentId,
      semester,
    )
  }

  @Post()
  create(createTranscriptDto: CreateTranscriptDto) {
    return this.transcriptsService.create(createTranscriptDto)
  }

  @Patch(':id')
  update(id: string, updateTranscriptDto: UpdateTranscriptDto) {
    return this.transcriptsService.update(id, updateTranscriptDto)
  }

  @Delete(':id')
  delete(id: string) {
    return this.transcriptsService.delete(id)
  }
}
