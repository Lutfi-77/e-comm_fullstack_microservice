import React from 'react';
import { FaStar } from 'react-icons/fa';
import PriceRangeChart from '~/components/PriceRangeChart';
import { Slider } from '~/components/ui/slider';

function FilterPanel() {
  return (
    <div className="filter hidden md:flex md:flex-col md:gap-3 sticky w-72 max-w-lg top-20">
      <div className="bg-surface rounded-lg p-3">
        <div className="flex justify-between items-center">
          <h2 className="text-base font-semibold text-main">Price Range</h2>
          <button className="text-sm font-light text-main">Reset</button>
        </div>
        <PriceRangeChart />
        <Slider
          defaultValue={[25, 50]}
          max={100}
          step={5}
          className="mx-auto w-full max-w-xs"
        />
      </div>

      <div className="bg-surface p-3 rounded-lg">
        <h2 className="text-base font-semibold text-main">Star Rating</h2>
        <div className="flex justify-between">
          <div className="star flex gap-1 mt-2">
            <FaStar color="yellow" />
            <FaStar color="yellow" />
            <FaStar color="yellow" />
          </div>
          <div className="rating-text">
            <div className="text-sm font-light">4 star & up</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FilterPanel;
