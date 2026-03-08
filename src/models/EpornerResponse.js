export class EpornerResponse {
  constructor(data) {
    this.count = data.count || 0;
    this.start = data.start || 0;
    this.per_page = data.per_page || 100;
    this.page = data.page || 1;
    this.time_ms = data.time_ms || 0;
    this.total_count = data.total_count || 0;
    this.total_pages = data.total_pages || 0;
    this.videos = this.processVideos(data.videos || []);
  }

  processVideos(videos) {
    return videos.map(video => new VideoModel(video));
  }

  toJSON() {
    return {
      count: this.count,
      start: this.start,
      per_page: this.per_page,
      page: this.page,
      time_ms: this.time_ms,
      total_count: this.total_count,
      total_pages: this.total_pages,
      videos: this.videos.map(video => video.toJSON())
    };
  }
}

export class VideoModel {
  constructor(data) {
    this.id = data.id || '';
    this.title = data.title || '';
    this.keywords = data.keywords || '';
    this.views = data.views || 0;
    this.rate = data.rate || '5.00';
    this.url = data.url || '';
    this.added = data.added || '';
    this.length_sec = data.length_sec || 0;
    this.length_min = data.length_min || '00:00';
    this.embed = data.embed || '';
    this.default_thumb = this.processThumbnail(data.default_thumb);
    this.thumbs = this.processThumbs(data.thumbs || []);
  }

  processThumbnail(thumb) {
    if (!thumb) return { src: '', width: 640, height: 360, size: 'big' };
    return {
      src: thumb.src || '',
      width: thumb.width || 640,
      height: thumb.height || 360,
      size: thumb.size || 'big'
    };
  }

  processThumbs(thumbs) {
    return thumbs.map(thumb => ({
      src: thumb.src || '',
      width: thumb.width || 640,
      height: thumb.height || 360,
      size: thumb.size || 'big'
    }));
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      keywords: this.keywords,
      views: this.views,
      rate: this.rate,
      url: this.url,
      added: this.added,
      length_sec: this.length_sec,
      length_min: this.length_min,
      embed: this.embed,
      default_thumb: this.default_thumb,
      thumbs: this.thumbs
    };
  }
}
