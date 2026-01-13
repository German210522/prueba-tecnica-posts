import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Comment } from './schemas/comment.schema';

@Injectable()
export class CommentsService {
  constructor(@InjectModel(Comment.name) private commentModel: Model<Comment>) {}

  async create(createCommentDto: any) {
    return this.commentModel.create(createCommentDto);
  }

  async findByPost(postId: string) {
    return this.commentModel.find({ postId }).sort({ createdAt: -1 }).exec();
  }

  async remove(id: string) {
    return this.commentModel.findByIdAndDelete(id).exec();
  }
}