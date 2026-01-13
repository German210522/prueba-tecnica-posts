import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<Post>) {}

  async create(createPostDto: CreatePostDto) {
    return this.postModel.create(createPostDto);
  }

  async createBulk(posts: CreatePostDto[]) {
    return this.postModel.insertMany(posts);
  }

  // EXTRA: Lógica de Paginación
  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    return this.postModel.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .exec();
  }

  async findOne(id: string) {
    return this.postModel.findById(id).exec();
  }

  async update(id: string, updatePostDto: any) {
    return this.postModel.findByIdAndUpdate(id, updatePostDto, { new: true }).exec();
  }

  async remove(id: string) {
    return this.postModel.findByIdAndDelete(id).exec();
  }
}