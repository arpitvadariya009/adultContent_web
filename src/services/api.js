import axios from 'axios';

// Use local API route to avoid Cross-Origin/AdBlock issues
const BASE_URL = '/api/reels';

export const fetchReels = async () => {
  try {
    const response = await axios.get(BASE_URL);
    // The proxy returns the data object directly or wrapped, let's ensure we get 'models'
    if (response.status === 200 && response.data && response.data.models) {
      const models = response.data.models;
      // Rewrite video URLs to use our local proxy
      return models.map(model => {
          // Priority: stream.url (primary for HLS), then fallback to videoUrl
          let videoUrl = model.stream?.url || model.videoUrl; 
          
          if (videoUrl) {
              if (videoUrl.includes('edge-hls.growcdnssedge.com')) {
                  videoUrl = videoUrl.replace('https://edge-hls.growcdnssedge.com', '/stream-proxy');
              } else if (videoUrl.includes('media-hls.growcdnssedge.com')) {
                  videoUrl = videoUrl.replace('https://media-hls.growcdnssedge.com', '/media-proxy');
              } else if (videoUrl.includes('static-proxy.strpst.com')) {
                  videoUrl = videoUrl.replace('https://static-proxy.strpst.com', '/static-proxy');
              }
          }

          return {
              ...model,
              videoUrl: videoUrl
          };
      });
    }
    return [];
  } catch (error) {
    console.error('Error fetching reels:', error);
    return [];
  }
};
