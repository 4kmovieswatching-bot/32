'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/amreliData';

export default function AmreliExplorer() {
  return <CityExplorer city={city} />;
}
