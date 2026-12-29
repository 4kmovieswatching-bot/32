'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/jetpurData';

export default function JetpurExplorer() {
  return <CityExplorer city={city} />;
}
