import axios from 'axios';

export const getReelsData = async () => {
  const EXTERNAL_API_URL = 'https://go.xxxiijmp.com/api/models?modelsLanguage=in&streamOrientation=vertical&gender=female&limit=1000&shuffleList=randomAfterLimit';

  try {
    const response = await axios.get(EXTERNAL_API_URL);
    
    // Process the data immediately if needed, matching client-side logic
    if (response.status === 200 && response.data && response.data.models) {
        const models = response.data.models;
        return models.map(model => {
            // Priority: stream.url (primary for HLS), then fallback to videoUrl
            let videoUrl = model.stream?.url || model.videoUrl; 
            
            if (videoUrl) {
                if (videoUrl.includes('edge-hls.growcdnssedge.com')) {
                    videoUrl = videoUrl.replace('https://edge-hls.growcdnssedge.com', '/stream-proxy');
                } else if (videoUrl.includes('edge-hls.saawsedge.com')) {
                    videoUrl = videoUrl.replace('https://edge-hls.saawsedge.com', '/saaws-proxy');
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
    console.error('Error fetching data from external API:', error);
    return [];
  }
};
