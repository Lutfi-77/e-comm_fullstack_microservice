import { Button } from '~/components/ui/button';
import ThumbDetail from './components/ThumbDetail';
import Review from './components/Review';

function ProductDetail() {
  return (
    <div className="px-6">
      <div className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-3">
        <div className="flex flex-col md:flex-row gap-3">
          <ThumbDetail />
        </div>
        <div className="detail">
          <h2 className="text-lg font-bold">Nike Dunk</h2>
          <h3 className="my-2 font-semibold">Rp. 1.500.000</h3>
          <div className="description">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laudantium
            aliquid possimus necessitatibus mollitia quia velit? In, deserunt
            illo a soluta reiciendis, at fuga, rem ex nisi tenetur beatae
            numquam nobis, Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Reiciendis officiis corrupti facere quia qui eius fugiat ullam
            libero mollitia in. Laborum consequuntur quod amet quia vel.
            Deleniti fugit ipsa inventore?
          </div>
          <div className="flex gap-3 my-3">
            <Button className="w-full flex-1 rounded-none py-2">
              Checkout
            </Button>
            <Button className="w-full flex-1 rounded-none py-2 bg-transparent border-primary">
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
      {/* Review Section */}
      <Review />
    </div>
  );
}

export default ProductDetail;
