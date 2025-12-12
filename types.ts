// Raw JSON structures matching Instagram Data Export
export interface StringListData {
  href: string;
  value: string; // This is the username
  timestamp: number; // Unix timestamp in seconds
}

export interface ItemData {
  title?: string; // Fallback for username
  string_list_data: StringListData[];
}

export interface FollowingResponse {
  relationships_following: ItemData[];
}

export type FollowersResponse = ItemData[];

// Internal Data Structure
export interface InstagramUser {
  username: string;
  timestamp: number;
  dateStr: string;
  profileUrl: string;
}

export type TabType = 'followers' | 'notFollowingBack';