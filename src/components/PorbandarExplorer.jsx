'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/porbandarData';

export default function PorbandarExplorer() {
  return <CityExplorer city={city} />;
}
