import {
  IsInt,
  IsNotEmpty,
  IsString,
  Matches,
  Max,
  Min,
} from 'class-validator';

export const MAX_VIDEO_SIZE_BYTES = 5 * 1024 * 1024 * 1024;

export class CreateUploadDto {
  @IsString()
  @IsNotEmpty()
  fileName!: string;

  @IsString()
  @Matches(/^video\//, { message: 'contentType must be a video MIME type' })
  contentType!: string;

  @IsInt()
  @Min(1)
  @Max(MAX_VIDEO_SIZE_BYTES)
  size!: number;
}
