import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { CreateUploadDto } from './dto/create-upload.dto';
import { VideosService } from './videos.service';

@Controller('videos')
export class VideosController {
  constructor(private readonly videosService: VideosService) {}

  @Post('uploads')
  createUpload(@Body() dto: CreateUploadDto) {
    return this.videosService.createUpload(dto);
  }

  @Get()
  list() {
    return this.videosService.list();
  }

  @Get('object')
  get(@Query('key') key: string) {
    return this.videosService.get(key ?? '');
  }
}
