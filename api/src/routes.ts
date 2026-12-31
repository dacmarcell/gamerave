import { GameController } from './controller/GameController';
import { ReviewController } from './controller/ReviewController';
import { AuthController } from './controller/AuthController';

export const Routes = [
  //Games
  {
    method: 'get',
    route: '/games',
    controller: GameController,
    action: 'all'
  },
  {
    method: 'get',
    route: '/games/:id',
    controller: GameController,
    action: 'one'
  },
  {
    method: 'post',
    route: '/games',
    controller: GameController,
    action: 'save',
    auth: true
  },
  {
    method: 'delete',
    route: '/games/:id',
    controller: GameController,
    action: 'remove',
    auth: true
  },
  // Likes and Dislikes
  {
    method: 'post',
    route: '/like/:id',
    controller: GameController,
    action: 'like',
    auth: true
  },
  // Reviews
  {
    method: 'get',
    route: '/reviews',
    controller: ReviewController,
    action: 'all'
  },
  {
    method: 'get',
    route: '/reviews/:id',
    controller: ReviewController,
    action: 'one'
  },
  {
    method: 'post',
    route: '/reviews',
    controller: ReviewController,
    action: 'save',
    auth: true
  },
  {
    method: 'put',
    route: '/reviews/:id',
    controller: ReviewController,
    action: 'update',
    auth: true
  },
  {
    method: 'delete',
    route: '/reviews/:id',
    controller: ReviewController,
    action: 'remove',
    auth: true
  },
  // Review Likes and Dislikes
  {
    method: 'post',
    route: '/like-review/:id',
    controller: ReviewController,
    action: 'likeReview',
    auth: true
  },
  // Auth
  {
    method: 'get',
    route: '/users/:id/likes',
    controller: AuthController,
    action: 'getUserLikes'
  },
  {
    method: 'get',
    route: '/users/:id/reviews',
    controller: ReviewController,
    action: 'getByUser'
  },
  {
    method: 'post',
    route: '/auth/register',
    controller: AuthController,
    action: 'register'
  },
  {
    method: 'post',
    route: '/auth/login',
    controller: AuthController,
    action: 'login'
  }
];
