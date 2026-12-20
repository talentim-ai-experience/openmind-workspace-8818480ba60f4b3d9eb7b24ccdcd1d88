import { Controller, Get } from '@nestjs/common';

@Controller('feedback')
export class FeedbackController {
  @Get('status')
  status() {
    return { status: 'ok', subsystem: 'feedback' };
  }
}
