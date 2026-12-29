'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/surendranagarData';

// This city's explorer page. All behaviour lives in the shared CityExplorer; only the data differs.
export default function SurendranagarExplorer() {
  return <CityExplorer city={city} />;
}
