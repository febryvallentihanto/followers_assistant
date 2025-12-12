import React from 'react';
import { ExternalLink, Calendar, User } from 'lucide-react';
import { InstagramUser } from '../types';

interface UserCardProps {
  user: InstagramUser;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl p-5 border border-slate-100 dark:border-slate-700 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full group">
      
      {/* Header Section: Avatar + (Username & Date) */}
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 shrink-0 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-400 dark:text-slate-400 group-hover:bg-blue-50 dark:group-hover:bg-blue-900/30 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
          <User size={20} />
        </div>
        
        <div className="flex flex-col min-w-0">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 truncate transition-colors duration-200" title={user.username}>
            {user.username}
          </h3>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 mt-0.5 transition-colors duration-200">
            <Calendar size={12} />
            <span>Sejak {user.dateStr}</span>
          </div>
        </div>
      </div>

      <a
        href={user.profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-2 bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors duration-200 shadow-sm hover:shadow"
      >
        <span>Kunjungi</span>
        <ExternalLink size={14} />
      </a>
    </div>
  );
};

export default UserCard;