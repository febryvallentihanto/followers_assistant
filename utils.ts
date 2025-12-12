import { InstagramUser, ItemData } from './types';

export const formatTimestamp = (timestamp: number): string => {
  // Instagram timestamps are usually in seconds
  const date = new Date(timestamp * 1000);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const parseUserData = (items: ItemData[]): InstagramUser[] => {
  return items.map((item) => {
    // Safely access string_list_data[0]
    const data = item.string_list_data && item.string_list_data.length > 0
      ? item.string_list_data[0]
      : null;

    // Use value from data, or fallback to item.title, or a default string
    const username = data?.value || item.title || "Username Tidak Ditemukan";
    const timestamp = data?.timestamp || 0;
    
    return {
      username: username,
      timestamp: timestamp,
      dateStr: timestamp ? formatTimestamp(timestamp) : 'Tanggal Tidak Tersedia',
      profileUrl: `https://www.instagram.com/${username}`,
    };
  });
};

export const sortUsersByDateDesc = (users: InstagramUser[]): InstagramUser[] => {
  return [...users].sort((a, b) => b.timestamp - a.timestamp);
};