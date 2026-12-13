import CategoryLink from '~/features/home/components/CategoryLink';
import ProductSection from './ProductSection';
import { Link } from 'react-router';

function Home() {
  return (
    <>
      <Link to="product/nike-dunk">
        <div className="px-6">
          <div className="categories flex gap-3 my-3">
            <CategoryLink text="All Category" link={'#'} active={true} />
            <CategoryLink text="Gadget" link={'#'} />
            <CategoryLink text="Furniture" link={'#'} />
            <CategoryLink text="Sport" link={'#'} />
          </div>
          <ProductSection />
        </div>
      </Link>
    </>
  );
}

export default Home;
