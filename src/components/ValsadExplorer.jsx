'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/valsadData';

export default function ValsadExplorer() {
  return <CityExplorer city={city} />;
}
