function ThumbDetail() {
  return (
    <>
      <div className="selection-thumb flex md:flex-col gap-3 shrink-0 md:order-1 order-2 flex-row">
        <img
          className="w-16 rounded-lg"
          src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
          alt="product"
        />
        <img
          className="w-16 rounded-lg"
          src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
          alt="product"
        />
        <img
          className="w-16 rounded-lg"
          src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
          alt="product"
        />
      </div>
      <div className="thumb w-fit order-1 md:order-2">
        <img
          className="md:max-w-md rounded-lg"
          src="https://adn-static1.nykaa.com/nykdesignstudio-images/pub/media/catalog/product/a/d/ad22b92Nike-IR0817-100_9.jpg?rnd=20200526195200&tr=w-1536"
          alt="product"
        />
      </div>
    </>
  );
}

export default ThumbDetail;
