import { Test, TestingModule } from '@nestjs/testing';
import { PostsService } from './posts.service';
import { getModelToken } from '@nestjs/mongoose';
import { Post } from './schemas/post.schema';

describe('PostsService', () => {
  let service: PostsService;
  
  const mockPostModel = {
    find: jest.fn().mockReturnValue({
      sort: jest.fn().mockReturnValue({
        skip: jest.fn().mockReturnValue({
          limit: jest.fn().mockReturnValue({
            exec: jest.fn().mockResolvedValue([{ title: 'Test Post' }])
          })
        })
      })
    }),
    create: jest.fn().mockImplementation(dto => Promise.resolve({ _id: '1', ...dto })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PostsService,
        {
          provide: getModelToken(Post.name),
          useValue: mockPostModel,
        },
      ],
    }).compile();

    service = module.get<PostsService>(PostsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('findAll should return array of posts', async () => {
    const result = await service.findAll();
    expect(result).toEqual([{ title: 'Test Post' }]);
    expect(mockPostModel.find).toHaveBeenCalled();
  });
});