import { envConfig } from "../config/envConfig";
import delay from "../utils/delay";


export const getRecentItems = async () => {

    const res = await fetch(
    `${envConfig.baseApi}/items?sortBy=-createdAt&limit=9`,
    {
      cache: "force-cache",
      next: { revalidate: 3600 },
    }
  )

  await delay(1000);
  
  const data = await res.json();

  return data;
}


export const apiServices = {
    getRecentItems
}