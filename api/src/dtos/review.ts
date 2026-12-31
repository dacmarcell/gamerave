export interface CreateReviewDto {
  title: string;
  description: string;
  gameName?: string;
  gameId?: number;
}

export interface UpdateReviewDto extends Partial<CreateReviewDto> {}
