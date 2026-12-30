import { CreateReviewDto, UpdateReviewDto } from '../dtos/review';
import { AppDataSource } from '../data-source';
import { Review } from '../entity/Review';
import { Game } from '../entity/Game';
import { User } from '../entity/User';
import { ReviewLike } from '../entity/ReviewLike';

export class ReviewService {
  private reviewRepository = AppDataSource.getRepository(Review);
  private gameRepository = AppDataSource.getRepository(Game);
  private userRepository = AppDataSource.getRepository(User);
  private reviewLikeRepository = AppDataSource.getRepository(ReviewLike);

  async all() {
    return this.reviewRepository.find();
  }

  async one(id: number) {
    return await this.reviewRepository.findOneBy({ id });
  }

  async save(createReviewDto: CreateReviewDto, userId: number) {
    const { title, description, gameName, gameId } = createReviewDto;
    
    let game;
    if (gameId) {
      game = await this.gameRepository.findOneBy({ id: gameId });
    } else if (gameName) {
      game = await this.gameRepository.findOneBy({ name: gameName });
    }
    
    if (!game) throw new Error('Game not found');

    const user = await this.userRepository.findOneBy({ id: userId });
    if (!user) throw new Error('User not found');

    const newReview = this.reviewRepository.create({
      title,
      description,
      likes: 0,
      game: game.id as any,
      user: user.id as any
    });
    return await this.reviewRepository.save(newReview);
  }

  async update(id: number, updateReviewDto: UpdateReviewDto, userId: number) {
    const { title, description, gameName } = updateReviewDto;
    const review = await this.reviewRepository.findOneBy({ id });
    if (!review) return null;

    if (review.user.id !== userId) {
      throw new Error('Unauthorized');
    }

    if (gameName) {
      const game = await this.gameRepository.findOneBy({ name: gameName });
      if (!game) throw new Error('Game not found');
      review.game = game.id as any;
    }

    if (title) review.title = title;
    if (description) review.description = description;

    return await this.reviewRepository.save(review);
  }

  async remove(id: number, userId: number) {
    const reviewToRemove = await this.reviewRepository.findOneBy({ id });
    if (!reviewToRemove) return null;

    if (reviewToRemove.user.id !== userId) {
      throw new Error('Unauthorized');
    }

    await this.reviewLikeRepository.delete({ review: id as any });
    await this.reviewRepository.remove(reviewToRemove);
    return true;
  }

  async getByUser(userId: number) {
    return await this.reviewRepository.find({
      where: { user: { id: userId } },
      relations: ['game', 'user']
    });
  }

  async likeReview(id: number, userId: number) {
    const review = await this.reviewRepository.findOneBy({ id });
    if (!review) throw new Error('Review not found');

    const existingLike = await this.reviewLikeRepository.findOne({
      where: {
        review: { id: review.id },
        user: { id: userId }
      }
    });

    if (existingLike) {
      // Toggle off
      await this.reviewLikeRepository.remove(existingLike);
      review.likes--;
      return await this.reviewRepository.save(review);
    } else {
      // Toggle on
      const newLike = this.reviewLikeRepository.create({
        review: { id: review.id } as any,
        user: { id: userId } as any
      });
      await this.reviewLikeRepository.save(newLike);
      review.likes++;
      return await this.reviewRepository.save(review);
    }
  }
}
