import axios from "axios";
const Access_Key = "5nZCHC8kBq8Vc_xdk2tmDAMdpneALlrsNgGt2Ekq__4";
export const RequestAllPHotos = async () => {
  const data = await axios.get(
    `https://api.unsplash.com/search/photos?page=1&query=random&client_id=${Access_Key}`
  );
  return data;
};
export const RequestBySearchName = async (query, page) => {
  const data = await axios.get(
    `https://api.unsplash.com/search/photos?&per_page=24&page=${page}&query=${query}&client_id=${Access_Key}`
  );
  return data;
};
