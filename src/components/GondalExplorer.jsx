'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/gondalData';

export default function GondalExplorer() {
  return <CityExplorer city={city} />;
}
