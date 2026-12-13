import { BsCart4 } from 'react-icons/bs';
import { Badge } from '~/components/ui/badge';
import { Button } from '~/components/ui/button';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '~/components/ui/card';

function ProductPanel() {
  return (
    <div className="product flex-1 p-3">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        <Card className="bg-surface shadow-2xl gap-4 py-5">
          <img
            className="mt-3 mx-3 rounded-b-4xl rounded-bl-4xl"
            src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
            alt="product"
          />
          <CardContent className="px-4">
            <div className="flex items-center justify-between my-2">
              <Badge variant="secondary">Nike</Badge>
              <CardDescription className="text-xs">4.56 (125)</CardDescription>
            </div>

            <CardTitle className="text-base mb-3">
              SB Dunk Low Grateful Dead Bear White
            </CardTitle>
            <div className="price text-lg font-bold">Rp. 1.500.000,00</div>

            <div className="flex justify-between gap-2 items-center my-2">
              <Button className="rounded-lg flex-1">Buy Now</Button>
              <Button className="rounded-lg">
                <BsCart4 />
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-surface shadow-2xl gap-4 py-5">
          <img
            className="mt-3 mx-3 rounded-b-4xl rounded-bl-4xl"
            src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
            alt="product"
          />
          <CardContent className="px-4">
            <div className="flex items-center justify-between my-2">
              <Badge variant="secondary">Nike</Badge>
              <CardDescription className="text-xs">4.56 (125)</CardDescription>
            </div>

            <CardTitle className="text-base mb-3">
              SB Dunk Low Grateful Dead Bear White
            </CardTitle>
            <div className="price text-lg font-bold">Rp. 1.500.000,00</div>

            <div className="flex justify-between gap-2 items-center my-2">
              <Button className="rounded-lg flex-1">Buy Now</Button>
              <Button className="rounded-lg">
                <BsCart4 />
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-surface shadow-2xl gap-4 py-5">
          <img
            className="mt-3 mx-3 rounded-b-4xl rounded-bl-4xl"
            src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
            alt="product"
          />
          <CardContent className="px-4">
            <div className="flex items-center justify-between my-2">
              <Badge variant="secondary">Nike</Badge>
              <CardDescription className="text-xs">4.56 (125)</CardDescription>
            </div>

            <CardTitle className="text-base mb-3">
              SB Dunk Low Grateful Dead Bear White
            </CardTitle>
            <div className="price text-lg font-bold">Rp. 1.500.000,00</div>

            <div className="flex justify-between gap-2 items-center my-2">
              <Button className="rounded-lg flex-1">Buy Now</Button>
              <Button className="rounded-lg">
                <BsCart4 />
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-surface shadow-2xl gap-4 py-5">
          <img
            className="mt-3 mx-3 rounded-b-4xl rounded-bl-4xl"
            src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
            alt="product"
          />
          <CardContent className="px-4">
            <div className="flex items-center justify-between my-2">
              <Badge variant="secondary">Nike</Badge>
              <CardDescription className="text-xs">4.56 (125)</CardDescription>
            </div>

            <CardTitle className="text-base mb-3">
              SB Dunk Low Grateful Dead Bear White
            </CardTitle>
            <div className="price text-lg font-bold">Rp. 1.500.000,00</div>

            <div className="flex justify-between gap-2 items-center my-2">
              <Button className="rounded-lg flex-1">Buy Now</Button>
              <Button className="rounded-lg">
                <BsCart4 />
              </Button>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-surface shadow-2xl gap-4 py-5">
          <img
            className="mt-3 mx-3 rounded-b-4xl rounded-bl-4xl"
            src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
            alt="product"
          />
          <CardContent className="px-4">
            <div className="flex items-center justify-between my-2">
              <Badge variant="secondary">Nike</Badge>
              <CardDescription className="text-xs">4.56 (125)</CardDescription>
            </div>

            <CardTitle className="text-base mb-3">
              SB Dunk Low Grateful Dead Bear White
            </CardTitle>
            <div className="price text-lg font-bold">Rp. 1.500.000,00</div>

            <div className="flex justify-between gap-2 items-center my-2">
              <Button className="rounded-lg flex-1">Buy Now</Button>
              <Button className="rounded-lg">
                <BsCart4 />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default ProductPanel;
