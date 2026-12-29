'use client';

import CityExplorer from './city/CityExplorer';
import * as city from '../data/botadData';

export default function BotadExplorer() {
  return <CityExplorer city={city} />;
}
