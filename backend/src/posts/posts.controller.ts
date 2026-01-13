import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseFilters } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { ApiResponse } from '../common/responses/api-response';
import { AllExceptionsFilter } from '../common/filters/http-exception.filter';

@Controller('posts')
@UseFilters(AllExceptionsFilter)
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  async create(@Body() createPostDto: CreatePostDto) {
    const data = await this.postsService.create(createPostDto);
    return ApiResponse.success(data, 'Post creado');
  }

  @Post('bulk')
  async createBulk(@Body() body: CreatePostDto[]) {
    const data = await this.postsService.createBulk(body);
    return ApiResponse.success(data, 'Carga masiva exitosa');
  }

  // EXTRA: Paginación Real
  @Get()
  async findAll(@Query('page') page: number = 1, @Query('limit') limit: number = 10) {
    const data = await this.postsService.findAll(Number(page), Number(limit));
    return ApiResponse.success(data);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    const data = await this.postsService.findOne(id);
    return ApiResponse.success(data);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: any) {
    const data = await this.postsService.update(id, body);
    return ApiResponse.success(data, 'Post actualizado');
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    await this.postsService.remove(id);
    return ApiResponse.success(null, 'Post eliminado');
  }
}