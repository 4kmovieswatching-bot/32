'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/kalolData';

export default function KalolExplorer() {
  return <CityExplorer city={city} />;
}
