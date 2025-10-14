import { Button } from "@heroui/button";
import { Card as NextUiCard, CardHeader, CardFooter, Card } from "@heroui/card";
import { Skeleton } from "@heroui/skeleton";
import { Image } from "@heroui/image";
import Container from "../../UI/Container";
import Link from "next/link";


function Landing() {
    return (
        <>
            <Container>
                <div className="section-title my-8">
                    <h2 className="mb-2 text-center text-2xl">Recently Found Items</h2>
                    <p className="text-center">
                        A list of items that have been recently found and reported.
                    </p>
                </div>
                <div className="my-8 grid justify-center gap-10 sm:grid-cols-1 md:grid-cols-4">
                    <Card className="w-[200px] space-y-5 p-4" radius="lg">
      <Skeleton className="rounded-lg">
        <div className="h-24 rounded-lg bg-default-300" />
      </Skeleton>
      <div className="space-y-3">
        <Skeleton className="w-3/5 rounded-lg">
          <div className="h-3 w-3/5 rounded-lg bg-default-200" />
        </Skeleton>
        <Skeleton className="w-4/5 rounded-lg">
          <div className="h-3 w-4/5 rounded-lg bg-default-200" />
        </Skeleton>
        <Skeleton className="w-2/5 rounded-lg">
          <div className="h-3 w-2/5 rounded-lg bg-default-300" />
        </Skeleton>
      </div>
    </Card>
                </div>
                <div className="flex justify-center">
                    <Button className="rounded-md bg-default-900 text-default" size="md">
                        <Link href="/found-items">See all</Link>
                    </Button>
                </div>
            </Container>

        </>
    )
}


export default Landing;