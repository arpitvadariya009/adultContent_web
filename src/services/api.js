import axios from 'axios';

const BASE_URL = 'https://go.xxxiijmp.com/api/models?modelsLanguage=in&streamOrientation=vertical&gender=female&limit=1000&shuffleList=randomAfterLimit';

export const fetchReels = async () => {
  try {
    const response = await axios.get(BASE_URL);
    if (response.status === 200 && response.data.models) {
      return response.data.models;
    }
    return [];
  } catch (error) {
    console.error('Error fetching reels:', error);
    return [];
  }
};
