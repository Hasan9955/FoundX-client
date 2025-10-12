import { Button } from "@heroui/button";
import Container from "../../UI/Container";
import Link from "next/link";
import { apiServices } from "@/src/services";



async function RecentItems() {

  const data = await apiServices.getRecentItems();
  console.log("data", data); 
  

  return (
    <Container>
      <div className="section-title my-8">
        <h2 className="mb-2 text-center text-2xl">Recently Found Items</h2>
        <p className="text-center">
          A list of items that have been recently found and reported.
        </p>
      </div>
      <div className="my-8 grid justify-center gap-10 sm:grid-cols-1 md:grid-cols-4">
        {
          data?.data?.map((item: any) => (
            <div key={item._id} className="card w-80 bg-base-100 shadow-xl">
              <figure><img src={item.images[0]} alt="Shoes" /></figure>
              <div className="card-body">
                <h2 className="card-title">{item.title}</h2>
                <p>{item.description}</p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary">Buy Now</button>
                </div>
              </div>
            </div>
          ))
        }
      </div>
      <div className="flex justify-center">
        <Button className="rounded-md bg-default-900 text-default" size="md">
          <Link href="/found-items">See all</Link>
        </Button>
      </div>
    </Container>
  )
}


export default RecentItems;