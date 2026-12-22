import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { StorageService } from '../storage/storage.service';
import type { CreateUploadDto } from './dto/create-upload.dto';

const VIDEO_PREFIX = 'videos/';
const UPLOAD_URL_TTL_SECONDS = 15 * 60;
const PLAYBACK_URL_TTL_SECONDS = 60 * 60;

export type VideoItem = {
  key: string;
  fileName: string;
  size: number;
  uploadedAt: string;
  url: string;
};

function sanitizeFileName(fileName: string) {
  const cleaned = fileName
    .normalize('NFKD')
    .replace(/[^\w.-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'video';
}

function fileNameFromKey(key: string) {
  return key.slice(VIDEO_PREFIX.length).replace(/^[0-9a-f-]{36}-/, '');
}

@Injectable()
export class VideosService {
  constructor(private readonly storage: StorageService) {}

  async createUpload({ fileName, contentType }: CreateUploadDto) {
    const key = `${VIDEO_PREFIX}${randomUUID()}-${sanitizeFileName(fileName)}`;
    const uploadUrl = await this.storage.createUploadUrl(
      key,
      contentType,
      UPLOAD_URL_TTL_SECONDS,
    );
    return { key, uploadUrl, expiresIn: UPLOAD_URL_TTL_SECONDS };
  }

  async list(): Promise<VideoItem[]> {
    const objects = await this.storage.listObjects(VIDEO_PREFIX);
    const sorted = objects
      .filter((object) => object.Key && object.Key !== VIDEO_PREFIX)
      .sort(
        (a, b) =>
          (b.LastModified?.getTime() ?? 0) - (a.LastModified?.getTime() ?? 0),
      );

    return Promise.all(
      sorted.map(async (object) => {
        const key = object.Key as string;
        return {
          key,
          fileName: fileNameFromKey(key),
          size: object.Size ?? 0,
          uploadedAt: (object.LastModified ?? new Date()).toISOString(),
          url: await this.storage.createDownloadUrl(
            key,
            PLAYBACK_URL_TTL_SECONDS,
          ),
        };
      }),
    );
  }

  async get(key: string): Promise<VideoItem> {
    if (!key.startsWith(VIDEO_PREFIX)) {
      throw new NotFoundException('Video not found');
    }

    try {
      const head = await this.storage.headObject(key);
      return {
        key,
        fileName: fileNameFromKey(key),
        size: head.ContentLength ?? 0,
        uploadedAt: (head.LastModified ?? new Date()).toISOString(),
        url: await this.storage.createDownloadUrl(
          key,
          PLAYBACK_URL_TTL_SECONDS,
        ),
      };
    } catch {
      throw new NotFoundException('Video not found');
    }
  }
}
