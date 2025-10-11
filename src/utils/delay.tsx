 
export default function delay(num: number) {
  
    const delay = new Promise((resolve) => setTimeout(resolve, num));
    
    return delay
}
