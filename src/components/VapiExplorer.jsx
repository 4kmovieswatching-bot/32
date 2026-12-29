'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/vapiData';

export default function VapiExplorer() {
  return <CityExplorer city={city} />;
}
