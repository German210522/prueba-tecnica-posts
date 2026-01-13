import { Controller, Get, Post, Body, Param, Delete, Query } from '@nestjs/common';
import { CommentsService } from './comments.service';
import { ApiResponse } from '../common/dto/api-response.dto';

@Controller('comments')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post()
  async create(@Body() body: any) {
    const data = await this.commentsService.create(body);
    return ApiResponse.success(data, 'Comentario agregado');
  }

  @Get()
  async findByPost(@Query('postId') postId: string) {
    const data = await this.commentsService.findByPost(postId);
    return ApiResponse.success(data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.commentsService.remove(id);
    return ApiResponse.success(null, 'Comentario eliminado');
  }
}