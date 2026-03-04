'use client';

import { StarBorderOutlined } from '@mui/icons-material';
import { BiSolidTrophy } from 'react-icons/bi';

export default function BigStatsCards() {
  return (
    <div className="space-y-2">
      <div className="bg-primary p-3 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xl font-bold mb-1">4000+</p>
            <p className="text-sm">Ratings Received</p>
          </div>
          <StarBorderOutlined className="w-8 h-8" />
        </div>
      </div>

      <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-3 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xl font-bold mb-1">17</p>
            <p className="text-sm">Achievements</p>
          </div>
          <BiSolidTrophy className="w-8 h-8" />
        </div>
      </div>
    </div>
  );
}
